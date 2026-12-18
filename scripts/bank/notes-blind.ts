/**
 * The blind sheet of a learning note (the bank's note 0092), for the blind session of note 0093:
 *
 *   npx tsx scripts/bank/notes-blind.ts --skill <id>
 *
 * It prints, for each example and the try of study/notes/<id>.json, in the order the note holds them, only: its order (example 1,
 * example 2, ..., the try), its passage, its question and its choices (id and text). Nothing else of the note: no answer, step, wrong
 * line, fault, kept_apart, shown_in, subject, mistake, idea or know. It ends with 1 if the note is not there or cannot be read.
 *
 *   npx tsx scripts/bank/notes-blind.ts --compare --note <NNNN>      (note 0093; --note from note 0103)
 *
 * reads each note of study/notes/ and its blind answers, checks/notes/<id>-blind.json (readBlind of check-notes.ts), and writes
 * checks/notes/compare.json: for each item {skill, item, note_answer, blind_answer, agree, blind_sure}, the totals, and for each skill
 * its counts, the items that differ or were not sure, and whether the note may be "validated". It changes no note. It ends with 1, and
 * writes nothing, when a blind file is at fault or any string of it holds eight words in a row of a past passage, question or choice
 * (pastShingles of check-records.ts) or of a note's passage, question or choice (the same eight-words test). --note is the bank's
 * note that runs the compare, four digits; it is written as "note" at the top of compare.json. Without it, or with a value that is not
 * four digits, it writes nothing and ends with 1.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { BLIND_DIR, COMPARE_FILE, NOTES_DIR, blindFile, noteItems, readBlind, shingles, words } from "./check-notes.js";
import { pastShingles } from "./check-records.js";

const str = (v: unknown): string => (typeof v === "string" ? v : "");

/** The sheet of a note: only the order, passage, question and choices of each example and of the try. */
export function blindSheet(note: any): string {
  const out: string[] = [];
  let nEx = 0;
  for (const p of Array.isArray(note?.pieces) ? note.pieces : []) {
    if (p?.kind !== "example" && p?.kind !== "try") continue;
    const order = p.kind === "example" ? `example ${++nEx}` : "the try";
    out.push(`=== ${order} ===`, "", str(p.passage), "", `Question: ${str(p.question)}`, "");
    for (const c of Array.isArray(p.choices) ? p.choices : []) out.push(`(${str(c?.id)}) ${str(c?.text)}`);
    out.push("");
  }
  return out.join("\n");
}

export interface CompareRow { skill: string; item: string; note_answer: unknown; blind_answer: string; agree: boolean; blind_sure: string }
export interface CompareResult { code: 0 | 1; problems: string[]; rows: CompareRow[] }

/** Every string under a value, keys aside. */
function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) for (const x of v) strings(x, out);
  else if (v && typeof v === "object") for (const x of Object.values(v)) strings(x, out);
  return out;
}

/** The compare of every note's answers with its blind answers; writes checks/notes/compare.json when no blind file is at fault. */
export function compareNotes(rootIn: string, noteNumber: string): CompareResult {
  if (!/^\d{4}$/.test(noteNumber ?? "")) return { code: 1, problems: ["give --note <NNNN>: the bank's note that runs the compare, four digits"], rows: [] };
  const root = resolve(rootIn);
  const dir = join(root, NOTES_DIR);
  const skills = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort() : [];
  const notes = new Map<string, any>();
  const problems: string[] = [];
  for (const s of skills) {
    try { notes.set(s, JSON.parse(readFileSync(join(dir, `${s}.json`), "utf8"))); } catch { problems.push(`${NOTES_DIR}/${s}.json: not JSON`); }
  }
  // the eight-words test: the bank's past texts, and every note's passages, questions and choices
  const banned = pastShingles(root);
  for (const n of notes.values()) for (const p of Array.isArray(n?.pieces) ? n.pieces : []) {
    if (p?.kind !== "example" && p?.kind !== "try") continue;
    for (const t of [p.passage, p.question, ...(Array.isArray(p.choices) ? p.choices.map((c: any) => c?.text) : [])])
      if (typeof t === "string") for (const line of [t, ...t.split("\n")]) for (const x of shingles(words(line))) banned.add(x);
  }
  const rows: CompareRow[] = [];
  const notAnswered: string[] = [];
  const bySkill: Record<string, { items: number; agree: number; differ: number; not_sure: number; list: string[]; may_be_validated: boolean }> = {};
  for (const [skill, note] of notes) {
    if (!existsSync(join(root, BLIND_DIR, blindFile(skill)))) { notAnswered.push(skill); continue; }
    const { answers, problems: ps } = readBlind(root, skill, note);
    problems.push(...ps);
    if (!answers) continue;
    let runs = 0;
    for (const a of answers.values()) for (const t of strings([a.why, a.doubt])) runs += shingles(words(t)).filter((x) => banned.has(x)).length;
    if (runs) problems.push(`${BLIND_DIR}/${blindFile(skill)}: holds eight words in a row of a past passage or question or of a note's item (${runs} runs)`.split("\\").join("/"));
    const mine: CompareRow[] = [];
    for (const it of noteItems(note)) {
      const b = answers.get(it.item);
      if (!b) continue;
      mine.push({ skill, item: it.item, note_answer: it.answer, blind_answer: b.answer, agree: b.answer === it.answer, blind_sure: b.sure });
    }
    rows.push(...mine);
    const list = mine.filter((r) => !r.agree || r.blind_sure !== "sure").map((r) => r.item);
    bySkill[skill] = {
      items: mine.length, agree: mine.filter((r) => r.agree).length, differ: mine.filter((r) => !r.agree).length,
      not_sure: mine.filter((r) => r.blind_sure !== "sure").length, list, may_be_validated: mine.length === noteItems(note).length && list.length === 0,
    };
  }
  if (problems.length) return { code: 1, problems, rows };
  const totals = { items: rows.length, agree: rows.filter((r) => r.agree).length, differ: rows.filter((r) => !r.agree).length, not_sure: rows.filter((r) => r.blind_sure !== "sure").length };
  mkdirSync(join(root, BLIND_DIR), { recursive: true });
  writeFileSync(join(root, BLIND_DIR, COMPARE_FILE), JSON.stringify({ note: noteNumber, items: rows, totals, by_skill: bySkill, not_answered: notAnswered }, null, 2) + "\n");
  return { code: 0, problems, rows };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { root: { type: "string", default: "." }, skill: { type: "string" }, note: { type: "string" }, compare: { type: "boolean", default: false } } });
  if (values.compare) {
    const r = compareNotes(values.root!, values.note ?? "");
    for (const p of r.problems) console.log(p);
    if (!r.code) {
      const c = JSON.parse(readFileSync(join(resolve(values.root!), BLIND_DIR, COMPARE_FILE), "utf8"));
      console.log(`items ${c.totals.items}, agree ${c.totals.agree}, differ ${c.totals.differ}, not sure ${c.totals.not_sure}`);
      for (const [s, b] of Object.entries<any>(c.by_skill)) console.log(`${s}: ${b.agree}/${b.items} agree, ${b.not_sure} not sure${b.list.length ? `; listed: ${b.list.join(", ")}` : ""}; may be validated: ${b.may_be_validated}`);
      if (c.not_answered.length) console.log(`no blind answers: ${c.not_answered.join(", ")}`);
    }
    process.exit(r.code);
  }
  if (!values.skill) { console.log("give --skill <id>"); process.exit(1); }
  const path = join(resolve(values.root!), NOTES_DIR, `${values.skill}.json`);
  if (!existsSync(path)) { console.log(`${NOTES_DIR}/${values.skill}.json is not there`); process.exit(1); }
  let note: unknown;
  try { note = JSON.parse(readFileSync(path, "utf8")); } catch { console.log(`${NOTES_DIR}/${values.skill}.json is not JSON`); process.exit(1); }
  process.stdout.write(blindSheet(note));
}
