/**
 * The check of the learning notes (the bank's note 0089, made stricter by note 0092), run on every note after:
 *
 *   npx tsx scripts/bank/check-notes.ts                 every note in study/notes/
 *   npx tsx scripts/bank/check-notes.ts --skill <id>    study/notes/<id>.json only
 *
 * A learning note is one JSON file, study/notes/<skill id>.json: "status", "skill" (its file's name), "note", "shape", and "pieces",
 * each with a "kind", in this order: idea; know; two or three examples; mistakes; try. It ends with 0, or with 1 and names each fault
 * (never a past paper's words), when:
 *   1. the file cannot be read, its status is not "draft" or "validated" (note 0092), or its skill is not its file's name;
 *   2. a piece is missing or out of order, or there are fewer than two or more than three examples;
 *   3. the idea is not one to six lines;
 *   4. an example or the try has not four choices with distinct ids, or its answer is not one of them, or a wrong choice has no line
 *      (each choice but the answer has a "why" and a "fault" from K-choice-faults' seven); the try keeps its answer, steps and wrong
 *      lines in a field of their own, "kept_apart"; (note 0283) five choices, not four, in a note of S-odd-sentence (FIVE_CHOICES), whose
 *      items give one choice for each of five numbered sentences; four in every other note, as before;
 *   5. a passage of an example or of the try is outside 120 to 220 words (wordCount of records.ts);
 *   6. an id named anywhere in it (S-.. or K-..) is not on study/skills.md or study/knowledge.md;
 *   7. the knowledge entries the skill rests on (study/skills.md) are not all in know;
 *   8. any string of it holds eight words in a row of a passage, question or choice of the bank (past_papers/read: pastShingles of
 *      check-records.ts, the same test check-records runs on our records).
 * And, from note 0092, over a note's examples and try together (its items):
 *   9. the right choice is the longest of its item's choices (by words, wordCount; a tie for longest counts) in more than one item;
 *      an item whose choices all have the same number of words (the labels of a gap question) is not counted, a part tie still is
 *      (note 0277, the rule of check-made's longestIsRight from note 0138);
 *  10. a choice id is the answer of more than two items;
 *  11. a mistake has no fault, or one that is neither of the seven nor "misread question" (allowed in mistakes only); a mistake's
 *      shown_in names a place that is not "example N, choice C" or "the try, choice C", or a choice that is not a wrong choice of that
 *      item, or one whose fault is not the mistake's; a "misread question" mistake points to anything but an example ("example N",
 *      whose steps show the stem read rightly);
 *  12. for the habit S-eliminate (by its id): one of the six faults (HABIT_FAULTS, the first six; note 0136) is named on no wrong choice
 *      of its items.
 * And, from note 0093:
 *  13. a note says "validated" and its blind answers (checks/notes/<id>-blind.json) are missing or at fault, or checks/notes/compare.json
 *      is missing, or an item of the note is not in it, or it is stale (its answers are not the note's and the blind file's now), or an
 *      item does not agree or its blind answer was not "sure". The blind file is read again, so an edited compare.json does not pass.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { SHINGLE, pastShingles, readLists } from "./check-records.js";
import { wordCount } from "./records.js";

export const NOTES_DIR = join("study", "notes");
/** A note is a draft until a blind session has answered its items (note 0093 says when "validated" may stand). */
export const STATUSES = ["draft", "validated"];
export const KINDS = ["idea", "know", "example", "mistakes", "try"] as const;
/** The faults the habit S-eliminate must name (rule 12): the first six of K-choice-faults. Kept apart by note 0136: the seventh, "too
 *  weak", came after the habit's note was validated, so the habit is not asked for it. */
export const HABIT_FAULTS = ["too strong", "outside the text", "part for the whole", "twist or reversal", "half right", "true but not what is asked"];
/** The seven faults of K-choice-faults (study/knowledge.md), by the names a note gives them; the seventh, "too weak", from note 0136. */
export const FAULTS = [...HABIT_FAULTS, "too weak"];
export const PASSAGE_WORDS = { least: 120, most: 220 };
/** The fault of a usual mistake that is a question read wrongly; allowed in mistakes only (note 0092). */
export const MISREAD = "misread question";
/** The habit whose items must name each of the six faults on some wrong choice (note 0092), by its id. */
export const HABIT_ALL_FAULTS = "S-eliminate";
/** The most items a choice id may be the answer of, and the most items whose right choice may be the longest (note 0092). */
export const MOST_SAME_ANSWER = 2;
export const MOST_RIGHT_LONGEST = 1;
/** The skill whose items have five choices, "Sentence 1" to "Sentence 5", and its number (note 0283); every other note's items have four. */
export const FIVE_CHOICES = { skill: "S-odd-sentence", choices: 5 };
export const DEFAULT_CHOICES = 4;
const choicesFor = (skill: string): number => (skill === FIVE_CHOICES.skill ? FIVE_CHOICES.choices : DEFAULT_CHOICES);
const NUMBER_WORDS: Record<number, string> = { 4: "four", 5: "five" };

export interface NotesResult { code: 0 | 1; problems: string[]; checked: string[] }

export const words = (s: string): string[] => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
export function shingles(w: string[], n = SHINGLE): string[] { const out: string[] = []; for (let i = 0; i + n <= w.length; i++) out.push(w.slice(i, i + n).join(" ")); return out; }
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
function checkItem(at: string, passage: unknown, choices: unknown, answer: unknown, wrong: unknown, problems: string[], want: number): void {
  const n = typeof passage === "string" ? wordCount(passage) : 0;
  if (n < PASSAGE_WORDS.least || n > PASSAGE_WORDS.most) problems.push(`${at}: the passage has ${n} words, not ${PASSAGE_WORDS.least} to ${PASSAGE_WORDS.most}`);
  const cs = Array.isArray(choices) ? choices : [];
  const ids = cs.map((c: any) => (typeof c?.id === "string" ? c.id : ""));
  if (cs.length !== want || new Set(ids).size !== want || ids.includes("") || cs.some((c: any) => typeof c?.text !== "string" || !c.text.trim()))
    problems.push(`${at}: not ${NUMBER_WORDS[want] ?? want} choices, each with its own id and a text`);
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

/** An example or the try, as the checks of note 0092 see it: its place's name, choices, answer and wrong lines. */
interface Item { name: string; example?: number; choices: { id: string; text: string }[]; answer: unknown; wrong: { choice?: unknown; fault?: unknown }[] }

function itemsOf(pieces: any[]): Item[] {
  const out: Item[] = [];
  let nEx = 0;
  for (const p of pieces) {
    if (p?.kind !== "example" && p?.kind !== "try") continue;
    const k = p.kind === "try" ? p.kept_apart ?? {} : p;
    const choices = (Array.isArray(p.choices) ? p.choices : []).filter((c: any) => typeof c?.id === "string" && typeof c?.text === "string");
    const wrong = Array.isArray(k.wrong) ? k.wrong.filter((w: unknown) => w && typeof w === "object") : [];
    if (p.kind === "example") { nEx++; out.push({ name: `example ${nEx}`, example: nEx, choices, answer: k.answer, wrong }); }
    else out.push({ name: "the try", choices, answer: k.answer, wrong });
  }
  return out;
}

/** The checks of note 0092 over a note's items: the longest choice, the answers' places, the mistakes' shown_in, the habit's faults. */
function checkItems(at: string, skill: string, pieces: any[]): string[] {
  const problems: string[] = [];
  const items = itemsOf(pieces);

  // 9. the right choice the longest in at most one item
  const longest = items.filter((it) => {
    const right = it.choices.find((c) => c.id === it.answer);
    if (!right) return false;
    const counts = it.choices.map((c) => wordCount(c.text));
    // (note 0277, as check-made's longestIsRight in note 0138) where every choice has the same number of words (the labels of a gap
    // question), the right one is "the longest" only because all tie; nothing in the choices gives the answer away, so the item is not
    // counted. A part tie still counts.
    if (counts.every((n) => n === counts[0])) return false;
    return wordCount(right.text) >= Math.max(...counts);
  });
  if (longest.length > MOST_RIGHT_LONGEST)
    problems.push(`${at}: the right choice is the longest (by words, ties counted) in ${longest.length} items (${longest.map((x) => x.name).join(", ")}), more than ${MOST_RIGHT_LONGEST}`);

  // 10. no choice id the answer more than twice
  const byId = new Map<string, string[]>();
  for (const it of items) if (typeof it.answer === "string") byId.set(it.answer, [...(byId.get(it.answer) ?? []), it.name]);
  for (const [id, where] of [...byId].sort()) if (where.length > MOST_SAME_ANSWER)
    problems.push(`${at}: choice ${id} is the answer more than twice (${where.join(", ")})`);

  // 11. the mistakes: their faults, and what they point at
  const mp = pieces.find((p) => p?.kind === "mistakes");
  const ms: any[] = Array.isArray(mp?.items) ? mp.items : [];
  for (const [i, m] of ms.entries()) {
    const mat = `${at} mistake ${i + 1}`;
    const fault = m?.fault;
    if (fault !== MISREAD && !FAULTS.includes(fault)) {
      problems.push(`${mat}: its fault (${String(fault)}) is neither one of the seven (${FAULTS.join(", ")}) nor "${MISREAD}"`);
      continue;
    }
    const shown: unknown[] = Array.isArray(m?.shown_in) ? m.shown_in : [];
    if (m?.shown_in !== undefined && !Array.isArray(m.shown_in)) problems.push(`${mat}: shown_in is not a list`);
    for (const s of shown) {
      const place = String(s);
      if (fault === MISREAD) {
        const e = /^example (\d+)$/.exec(place);
        if (!e) problems.push(`${mat}: a "${MISREAD}" mistake points to "${place}"; it may point only to an example ("example N"), never to a choice`);
        else if (!items.some((it) => it.example === Number(e[1]))) problems.push(`${mat}: shown_in names ${place}, which is not there`);
        continue;
      }
      const c = /^(example (\d+)|the try), choice (\S+)$/.exec(place);
      if (!c) { problems.push(`${mat}: shown_in names "${place}", not "example N, choice C" or "the try, choice C"`); continue; }
      const it = items.find((x) => x.name === c[1]);
      if (!it) { problems.push(`${mat}: shown_in names ${c[1]}, which is not there`); continue; }
      const w = it.wrong.find((x) => x.choice === c[3]);
      if (c[3] === it.answer || !it.choices.some((x) => x.id === c[3]) || !w) problems.push(`${mat}: shown_in names ${place}, which is not a wrong choice of ${it.name}`);
      else if (w.fault !== fault) problems.push(`${mat}: shown_in names ${place}, whose fault (${String(w.fault)}) is not the mistake's (${fault})`);
    }
  }

  // 12. the habit names each of the six faults (HABIT_FAULTS: not "too weak", note 0136)
  if (skill === HABIT_ALL_FAULTS) {
    const named = new Set(items.flatMap((it) => it.wrong.map((w) => w.fault)));
    const missing = HABIT_FAULTS.filter((f) => !named.has(f));
    if (missing.length) problems.push(`${at}: the habit ${skill} names no wrong choice of its examples and try with ${missing.join(", ")}`);
  }
  return problems;
}

/** Where a blind session's answers and the compare are kept (note 0093). */
export const BLIND_DIR = join("checks", "notes");
export const COMPARE_FILE = "compare.json";
export const SURE = ["sure", "not sure"];
export const blindFile = (skill: string): string => `${skill}-blind.json`;

/** A note's items as the blind file names them ("example N", "try"), with the note's answer (the try's from kept_apart) and choice ids. */
export function noteItems(note: any): { item: string; answer: unknown; ids: string[] }[] {
  return itemsOf(Array.isArray(note?.pieces) ? note.pieces : []).map((it) => ({ item: it.name === "the try" ? "try" : it.name, answer: it.answer, ids: it.choices.map((c) => c.id) }));
}

export interface BlindAnswer { item: string; answer: string; why: string; sure: string; doubt: string | null }
/** A blind file read against its note: each of the note's items once, an answer among its choices, a why, sure or not sure, and a doubt
 *  that is null or a line (a line when not sure). Problems name the item, never a passage's words. */
export function readBlind(root: string, skill: string, note: any): { answers: Map<string, BlindAnswer> | null; problems: string[] } {
  const at = `${BLIND_DIR}/${blindFile(skill)}`.split("\\").join("/");
  const path = join(root, BLIND_DIR, blindFile(skill));
  if (!existsSync(path)) return { answers: null, problems: [`${at}: not there`] };
  let b: unknown;
  try { b = JSON.parse(readFileSync(path, "utf8")); } catch { return { answers: null, problems: [`${at}: not JSON`] }; }
  if (!Array.isArray(b)) return { answers: null, problems: [`${at}: not a list`] };
  const problems: string[] = [];
  const items = noteItems(note);
  const answers = new Map<string, BlindAnswer>();
  for (const x of b as any[]) {
    const item = typeof x?.item === "string" ? x.item : "";
    const it = items.find((i) => i.item === item);
    if (!it) { problems.push(`${at}: an item "${item}" that the note has not`); continue; }
    if (answers.has(item)) { problems.push(`${at}: ${item} more than once`); continue; }
    if (typeof x.answer !== "string" || !it.ids.includes(x.answer)) problems.push(`${at}: ${item}: the answer is not one of its choices`);
    if (typeof x.why !== "string" || !x.why.trim()) problems.push(`${at}: ${item}: no why`);
    if (!SURE.includes(x.sure)) problems.push(`${at}: ${item}: sure is not "sure" or "not sure"`);
    if (x.doubt !== null && (typeof x.doubt !== "string" || !x.doubt.trim())) problems.push(`${at}: ${item}: the doubt is neither null nor a line`);
    else if (x.sure === "not sure" && x.doubt === null) problems.push(`${at}: ${item}: not sure, with no doubt said`);
    answers.set(item, { item, answer: x.answer, why: x.why, sure: x.sure, doubt: x.doubt });
  }
  for (const it of items) if (!answers.has(it.item)) problems.push(`${at}: no blind answer for ${it.item}`);
  return { answers, problems };
}

/** 13. A note that says "validated": its blind answers there and sound, and compare.json, fresh, showing every item agreeing and sure. */
function checkValidated(root: string, at: string, skill: string, note: any): string[] {
  if (note?.status !== "validated") return [];
  const { answers, problems } = readBlind(root, skill, note);
  const out = problems.map((p) => `${at}: says "validated", but its blind answers are at fault: ${p}`);
  if (!answers) return out;
  const cpath = join(root, BLIND_DIR, COMPARE_FILE);
  let rows: any[] | null = null;
  if (existsSync(cpath)) { try { const c = JSON.parse(readFileSync(cpath, "utf8")); if (Array.isArray(c?.items)) rows = c.items; } catch { /* below */ } }
  if (!rows) return [...out, `${at}: says "validated", but ${BLIND_DIR.split("\\").join("/")}/${COMPARE_FILE} is not there or cannot be read`];
  for (const it of noteItems(note)) {
    const b = answers.get(it.item);
    const row = rows.filter((r) => r?.skill === skill && r?.item === it.item);
    if (row.length !== 1) { out.push(`${at}: says "validated", but ${it.item} is not once in the compare`); continue; }
    if (row[0].note_answer !== it.answer || row[0].blind_answer !== b?.answer || row[0].blind_sure !== b?.sure || row[0].agree !== (it.answer === b?.answer))
      out.push(`${at}: says "validated", but the compare is stale for ${it.item} (run notes-blind.ts --compare)`);
    if (!b || b.answer !== it.answer) out.push(`${at}: says "validated", but ${it.item}: the blind answer does not agree with the note's`);
    else if (b.sure !== "sure") out.push(`${at}: says "validated", but ${it.item}: the blind answer was not sure`);
  }
  return out;
}

function checkOne(root: string, skill: string, lists: { skills: Set<string>; knowledge: Set<string> }, rests: Map<string, string[]>, past: Set<string>): string[] {
  const at = `${NOTES_DIR}/${skill}.json`.split("\\").join("/");
  const path = join(root, NOTES_DIR, `${skill}.json`);
  if (!existsSync(path)) return [`${at}: not there`];
  let note: any;
  try { note = JSON.parse(readFileSync(path, "utf8")); } catch { return [`${at}: not JSON`]; }
  const problems: string[] = [];
  if (!STATUSES.includes(note?.status)) problems.push(`${at}: status is not one of ${STATUSES.map((x) => `"${x}"`).join(", ")}`);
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
      checkItem(pat, p.passage, p.choices, p.answer, p.wrong, problems, choicesFor(skill));
      if (!Array.isArray(p.steps) || !p.steps.length) problems.push(`${pat}: no steps`);
    } else if (p?.kind === "try") {
      const k = p.kept_apart;
      if (!k || typeof k !== "object") problems.push(`${pat}: its answer and steps are not in a field of their own (kept_apart)`);
      else if (!Array.isArray(k.steps) || !k.steps.length) problems.push(`${pat}: no steps in kept_apart`);
      if ("answer" in p || "steps" in p || "wrong" in p) problems.push(`${pat}: answer, steps or wrong lines outside kept_apart`);
      checkItem(pat, p.passage, p.choices, k?.answer, k?.wrong, problems, choicesFor(skill));
    }
  }

  problems.push(...checkItems(at, skill, pieces));
  problems.push(...checkValidated(root, at, skill, note));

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
