/**
 * The check of the learning notes (the bank's note 0089), run on every note after:
 *
 *   npx tsx scripts/bank/check-notes.ts                 every note in study/notes/
 *   npx tsx scripts/bank/check-notes.ts --skill <id>    study/notes/<id>.json only
 *
 * A learning note is one JSON file, study/notes/<skill id>.json: "status", "skill" (its file's name), "note", "shape", and "pieces",
 * each with a "kind", in this order: idea; know; two or three examples; mistakes; try. It ends with 0, or with 1 and names each fault
 * (never a past paper's words), when:
 *   1. the file cannot be read, has no status, or its skill is not its file's name;
 *   2. a piece is missing or out of order, or there are fewer than two or more than three examples;
 *   3. the idea is not one to six lines;
 *   4. an example or the try has not four choices with distinct ids, or its answer is not one of them, or a wrong choice has no line
 *      (each choice but the answer has a "why" and a "fault" from K-choice-faults' six); the try keeps its answer, steps and wrong
 *      lines in a field of their own, "kept_apart";
 *   5. a passage of an example or of the try is outside 120 to 220 words (wordCount of records.ts);
 *   6. an id named anywhere in it (S-.. or K-..) is not on study/skills.md or study/knowledge.md;
 *   7. the knowledge entries the skill rests on (study/skills.md) are not all in know;
 *   8. any string of it holds eight words in a row of a passage, question or choice of the bank (past_papers/read: pastShingles of
 *      check-records.ts, the same test check-records runs on our records).
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { SHINGLE, pastShingles, readLists } from "./check-records.js";
import { wordCount } from "./records.js";

export const NOTES_DIR = join("study", "notes");
export const STATUS = "a proposal, until the planning chat decides it";
export const KINDS = ["idea", "know", "example", "mistakes", "try"] as const;
/** The six faults of K-choice-faults (study/knowledge.md), by the names a note gives them. */
export const FAULTS = ["too strong", "outside the text", "part for the whole", "twist or reversal", "half right", "true but not what is asked"];
export const PASSAGE_WORDS = { least: 120, most: 220 };

export interface NotesResult { code: 0 | 1; problems: string[]; checked: string[] }

const words = (s: string): string[] => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
function shingles(w: string[], n = SHINGLE): string[] { const out: string[] = []; for (let i = 0; i + n <= w.length; i++) out.push(w.slice(i, i + n).join(" ")); return out; }
const ID = /\b([SK]-[a-z][a-z0-9]*(?:-[a-z0-9]+)+)\b/g;
const SKILL_LINE = /^- `(S-[a-z0-9-]+)` — .+? — .+? — rests on: (.*)$/;

/** What each skill of study/skills.md rests on. */
function restsOn(root: string): Map<string, string[]> {
  const out = new Map<string, string[]>();
  const p = join(root, "study", "skills.md");
  if (!existsSync(p)) return out;
  for (const l of readFileSync(p, "utf8").split("\n")) {
    const m = SKILL_LINE.exec(l);
    if (m) out.set(m[1], [...m[2].matchAll(/`(K-[a-z0-9-]+)`/g)].map((x) => x[1]));
  }
  return out;
}

function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) for (const x of v) strings(x, out);
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) { out.push(k); strings(x, out); }
  return out;
}

/** Choices, answer and wrong lines of an example or of the try. */
function checkItem(at: string, passage: unknown, choices: unknown, answer: unknown, wrong: unknown, problems: string[]): void {
  const n = typeof passage === "string" ? wordCount(passage) : 0;
  if (n < PASSAGE_WORDS.least || n > PASSAGE_WORDS.most) problems.push(`${at}: the passage has ${n} words, not ${PASSAGE_WORDS.least} to ${PASSAGE_WORDS.most}`);
  const cs = Array.isArray(choices) ? choices : [];
  const ids = cs.map((c: any) => (typeof c?.id === "string" ? c.id : ""));
  if (cs.length !== 4 || new Set(ids).size !== 4 || ids.includes("") || cs.some((c: any) => typeof c?.text !== "string" || !c.text.trim()))
    problems.push(`${at}: not four choices, each with its own id and a text`);
  if (typeof answer !== "string" || !ids.includes(answer)) problems.push(`${at}: the answer is not one of its choices`);
  const ws = Array.isArray(wrong) ? wrong : [];
  for (const id of ids) {
    if (id === answer || id === "") continue;
    const w = ws.filter((x: any) => x?.choice === id);
    if (w.length !== 1 || typeof w[0].why !== "string" || !w[0].why.trim()) problems.push(`${at}: wrong choice ${id} has no line`);
    else if (!FAULTS.includes(w[0].fault)) problems.push(`${at}: wrong choice ${id} names no fault of K-choice-faults (${FAULTS.join(", ")})`);
  }
  for (const x of ws) if (!ids.includes(x?.choice) || x?.choice === answer) problems.push(`${at}: a wrong choice line for ${String(x?.choice)}, which is not a wrong choice`);
}

function checkOne(root: string, skill: string, lists: { skills: Set<string>; knowledge: Set<string> }, rests: Map<string, string[]>, past: Set<string>): string[] {
  const at = `${NOTES_DIR}/${skill}.json`.split("\\").join("/");
  const path = join(root, NOTES_DIR, `${skill}.json`);
  if (!existsSync(path)) return [`${at}: not there`];
  let note: any;
  try { note = JSON.parse(readFileSync(path, "utf8")); } catch { return [`${at}: not JSON`]; }
  const problems: string[] = [];
  if (note?.status !== STATUS) problems.push(`${at}: status is not "${STATUS}"`);
  if (note?.skill !== skill) problems.push(`${at}: its skill is not its file's name (${skill})`);
  if (!lists.skills.has(skill)) problems.push(`${at}: ${skill} is not on study/skills.md`);
  if (typeof note?.note !== "string" || !note.note.trim()) problems.push(`${at}: no note number`);
  const pieces: any[] = Array.isArray(note?.pieces) ? note.pieces : [];

  // 2. the pieces and their order
  const seq = pieces.map((p) => (typeof p?.kind === "string" ? p.kind : "?")).join(" ");
  const nEx = pieces.filter((p) => p?.kind === "example").length;
  if (!/^idea know (example )+mistakes try$/.test(seq)) problems.push(`${at}: the pieces are not idea, know, examples, mistakes, try, in that order (found: ${seq || "none"})`);
  if (nEx < 2 || nEx > 3) problems.push(`${at}: ${nEx} examples, not two or three`);

  for (const [i, p] of pieces.entries()) {
    const pat = `${at} piece ${i + 1} (${p?.kind})`;
    if (p?.kind === "idea") {
      const ls = Array.isArray(p.lines) ? p.lines.filter((x: unknown) => typeof x === "string" && x.trim()) : [];
      if (ls.length < 1 || ls.length > 6 || ls.length !== p.lines.length) problems.push(`${pat}: the idea is not one to six lines`);
    } else if (p?.kind === "know") {
      const ids = (Array.isArray(p.entries) ? p.entries : []).map((e: any) => e?.id);
      for (const k of rests.get(skill) ?? []) if (!ids.includes(k)) problems.push(`${pat}: ${k}, which ${skill} rests on, is not in know`);
      for (const e of Array.isArray(p.entries) ? p.entries : []) if (typeof e?.for_this !== "string" || !e.for_this.trim()) problems.push(`${pat}: ${String(e?.id)} has no line of what she needs from it`);
    } else if (p?.kind === "example") {
      checkItem(pat, p.passage, p.choices, p.answer, p.wrong, problems);
      if (!Array.isArray(p.steps) || !p.steps.length) problems.push(`${pat}: no steps`);
    } else if (p?.kind === "try") {
      const k = p.kept_apart;
      if (!k || typeof k !== "object") problems.push(`${pat}: its answer and steps are not in a field of their own (kept_apart)`);
      else if (!Array.isArray(k.steps) || !k.steps.length) problems.push(`${pat}: no steps in kept_apart`);
      if ("answer" in p || "steps" in p || "wrong" in p) problems.push(`${pat}: answer, steps or wrong lines outside kept_apart`);
      checkItem(pat, p.passage, p.choices, k?.answer, k?.wrong, problems);
    }
  }

  // 6. every id named is on the lists
  const all = strings(note);
  const named = new Set<string>();
  for (const s of all) for (const m of s.matchAll(ID)) named.add(m[1]);
  for (const id of [...named].sort()) if (!(id.startsWith("S-") ? lists.skills : lists.knowledge).has(id)) problems.push(`${at}: names ${id}, which is not on study/${id.startsWith("S-") ? "skills" : "knowledge"}.md`);

  // 8. no eight words in a row of the bank
  let runs = 0;
  for (const s of all) runs += shingles(words(s)).filter((x) => past.has(x)).length;
  if (runs) problems.push(`${at}: holds eight words in a row of a past passage or question (${runs} runs)`);
  return problems;
}

/** Every note, or the one of a skill. */
export function checkNotes(rootIn: string, skill?: string): NotesResult {
  const root = resolve(rootIn);
  const lists = readLists(root);
  const problems: string[] = [...lists.problems];
  const dir = join(root, NOTES_DIR);
  const skills = skill ? [skill] : existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort() : [];
  const past = pastShingles(root), rests = restsOn(root);
  for (const s of skills) problems.push(...checkOne(root, s, lists, rests, past));
  return { code: problems.length ? 1 : 0, problems, checked: skills };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { root: { type: "string", default: "." }, skill: { type: "string" } } });
  const r = checkNotes(values.root!, values.skill);
  for (const p of r.problems) console.log(p);
  console.log(r.checked.length ? `${r.checked.length} note(s) looked at: ${r.checked.join(", ")}` : `no notes in ${NOTES_DIR}`);
  console.log(r.code ? `${r.problems.length} problem(s)` : "all checks pass");
  process.exit(r.code);
}
