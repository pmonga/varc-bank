/**
 * The blind sheet of the made units (the bank's note 0095), for the two blind sessions after it:
 *
 *   npx tsx scripts/bank/made-blind.ts [--root <repo>]
 *
 * It prints, for every made unit, only: a neutral label (set 1, set 2, ..., then alone 1, alone 2, ...; sets in the order of their ids,
 * each set's questions in the order its passage lists them, then the standing-alone questions in the order of their ids), the passage
 * of a set, and each question's text with its choices (id and text), or the words "typed answer" for a question whose answer is typed.
 * Nothing else of the records: no id (an id names the parent), no answer, way, wrong line, trap, fault, family, parent, kind, skill,
 * subject or status. It ends with 1 if made/ is not there or a record cannot be read.
 *
 *   npx tsx scripts/bank/made-blind.ts --compare --blind <n> --note <NNNN>      (note 0104)
 *
 * ties each label of the sheet to its made question's id by the same walk that prints the sheet (sheetItems), reads the blind answers
 * of checks/made/blind-<n>.json (a list of {item, answer, why, sure, doubt}) and each question's solution.json answer, and writes
 * checks/made/compare-<n>.json: the note, for each item {item, id, made_answer, blind_answer, agree, blind_sure}, and the totals. An
 * answer is compared as a string, as it is written. It changes no made file. It ends with 1, and writes nothing, when --note is not
 * four digits, --blind is not a number, the blind file is not there or not a list, an entry is at fault (an answer that is not a
 * string, a sure that is not "sure" or "not sure"), a label of the sheet is missing from it, a label is there twice or is not the
 * sheet's, or a why or a doubt holds eight words in a row of a made passage or question, a brief, a past passage or question, a
 * learning note or a kept key page (forbiddenShingles of check-made.ts and the same eight-words test).
 *
 *   npx tsx scripts/bank/made-blind.ts --readers --blinds <n>,<m> --note <NNNN>      (note 0105)
 *
 * sets the readings side by side: for each question, the made answer and each blind's answer and sure, from the compares; writes
 * checks/made/readers.json for blinds 1,2, or checks/made/readers-<n>-<m>.json for any other set (note 0110), with the totals (all
 * agree and every blind sure; any that part; any not sure). See readersMade.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { BRIEF_DIR, forbiddenShingles } from "./check-made.js";
import { SURE, shingles, words } from "./check-notes.js";
import { MADE_DIR } from "./made.js";

const str = (v: unknown): string => (typeof v === "string" ? v : "");
const read = (p: string): any => JSON.parse(readFileSync(p, "utf8"));
const dirs = (d: string): string[] => (existsSync(d) ? readdirSync(d).filter((f) => statSync(join(d, f)).isDirectory()).sort() : []);
function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) for (const x of v) strings(x, out);
  else if (v && typeof v === "object") for (const x of Object.values(v)) strings(x, out);
  return out;
}

/** The folder of the blind answers and of the compares. */
export const MADE_CHECKS_DIR = join("checks", "made");
export const blindFileOf = (n: string): string => `blind-${n}.json`;
export const compareFileOf = (n: string): string => `compare-${n}.json`;

/** One step of the walk of the sheet: a set's passage, or a question with its label and its made id. */
type Step = { set: number; passage: any } | { label: string; id: string; question: any };

/** The walk the sheet is printed from: every made set (its passage, then its questions), then every standing-alone question. */
function walk(rootIn: string): Step[] {
  const root = resolve(rootIn);
  const pRoot = join(root, MADE_DIR, "passages"), qRoot = join(root, MADE_DIR, "questions");
  if (!existsSync(join(root, MADE_DIR))) throw new Error(`${MADE_DIR}/ is not there`);
  const out: Step[] = [];
  const tied = new Set<string>();
  dirs(pRoot).forEach((pid, i) => {
    const p = read(join(pRoot, pid, "passage.json"));
    out.push({ set: i + 1, passage: p });
    (Array.isArray(p?.questions) ? p.questions : []).forEach((qid: string, j: number) => {
      tied.add(qid);
      out.push({ label: `set ${i + 1}, question ${j + 1}`, id: qid, question: read(join(qRoot, qid, "question.json")) });
    });
  });
  let n = 0;
  for (const qid of dirs(qRoot)) {
    if (tied.has(qid)) continue;
    const q = read(join(qRoot, qid, "question.json"));
    if (q?.passage) continue;
    n++;
    out.push({ label: `alone ${n}`, id: qid, question: q });
  }
  return out;
}

function questionLines(q: any, label: string): string[] {
  const out = [`--- ${label} ---`, "", str(q?.text), ""];
  if (q?.answer_form === "typed") out.push("(typed answer)");
  else for (const c of Array.isArray(q?.choices) ? q.choices : []) out.push(`(${str(c?.id)}) ${str(c?.text)}`);
  out.push("");
  return out;
}

/** The sheet: every made set (its passage, then its questions), then every standing-alone question. */
export function madeSheet(rootIn: string): string {
  const out: string[] = [];
  for (const s of walk(rootIn)) {
    if ("set" in s) out.push(`=== set ${s.set} ===`, "", str(s.passage?.text), "");
    else if (s.label.startsWith("alone ")) out.push(`=== ${s.label} ===`, "", ...questionLines(s.question, s.label));
    else out.push(...questionLines(s.question, s.label));
  }
  return out.join("\n");
}

/** Each label of the sheet with its made question's id, in the sheet's order: from the walk that prints the sheet. */
export function sheetItems(rootIn: string): { label: string; id: string }[] {
  return walk(rootIn).flatMap((s) => ("label" in s ? [{ label: s.label, id: s.id }] : []));
}

export interface MadeCompareRow { item: string; id: string; made_answer: unknown; blind_answer: string; agree: boolean; blind_sure: string }
export interface MadeCompareResult { code: 0 | 1; problems: string[]; rows: MadeCompareRow[] }

/** The shingles a blind file must not hold: forbiddenShingles of check-made.ts, and every made passage, question and brief. */
function bannedShingles(root: string): Set<string> {
  const { set } = forbiddenShingles(root);
  const add = (v: unknown): void => { for (const t of strings(v)) for (const line of [t, ...t.split("\n")]) for (const x of shingles(words(line))) set.add(x); };
  const m = join(root, MADE_DIR);
  for (const id of dirs(join(m, "passages"))) { try { const p = read(join(m, "passages", id, "passage.json")); add([p?.text, p?.paragraphs]); } catch { /* the walk names it */ } }
  for (const id of dirs(join(m, "questions"))) {
    try { const q = read(join(m, "questions", id, "question.json")); add([q?.text, q?.choices, q?.sentences]); } catch { /* the walk names it */ }
  }
  const b = join(m, BRIEF_DIR);
  if (existsSync(b)) for (const f of readdirSync(b).filter((x) => x.endsWith(".json"))) { try { add(read(join(b, f))); } catch { /* check-made names it */ } }
  return set;
}

/** The compare of the made answers with the blind answers of checks/made/blind-<n>.json; writes checks/made/compare-<n>.json. */
export function compareMade(rootIn: string, blind: string, noteNumber: string): MadeCompareResult {
  if (!/^\d{4}$/.test(noteNumber ?? "")) return { code: 1, problems: ["give --note <NNNN>: the bank's note that runs the compare, four digits"], rows: [] };
  if (!/^\d+$/.test(blind ?? "")) return { code: 1, problems: ["give --blind <n>: the number of the blind session"], rows: [] };
  const root = resolve(rootIn);
  const at = `${MADE_CHECKS_DIR}/${blindFileOf(blind)}`.split("\\").join("/");
  const path = join(root, MADE_CHECKS_DIR, blindFileOf(blind));
  if (!existsSync(path)) return { code: 1, problems: [`${at} is not there`], rows: [] };
  let list: unknown;
  try { list = read(path); } catch { return { code: 1, problems: [`${at} is not JSON`], rows: [] }; }
  if (!Array.isArray(list)) return { code: 1, problems: [`${at} is not a list`], rows: [] };
  let items: { label: string; id: string }[];
  try { items = sheetItems(root); } catch (e) { return { code: 1, problems: [e instanceof Error ? e.message : String(e)], rows: [] }; }
  const labels = new Set(items.map((x) => x.label));
  const problems: string[] = [];
  const answers = new Map<string, { answer: string; sure: string }>();
  list.forEach((e: any, i: number) => {
    const item = typeof e?.item === "string" ? e.item : "";
    const tag = item ? `${at}: "${item}"` : `${at}: entry ${i + 1}`;
    if (!item) { problems.push(`${tag} has no item`); return; }
    if (!labels.has(item)) { problems.push(`${tag} is not a label of the sheet`); return; }
    if (answers.has(item)) { problems.push(`${tag} is there twice`); return; }
    if (typeof e?.answer !== "string" || !e.answer) problems.push(`${tag}: the answer is not a string`);
    if (!SURE.includes(e?.sure)) problems.push(`${tag}: sure is not "sure" or "not sure"`);
    if (typeof e?.why !== "string" || !e.why.trim()) problems.push(`${tag}: no why`);
    if (e?.doubt !== null && typeof e?.doubt !== "string") problems.push(`${tag}: the doubt is not a string or null`);
    answers.set(item, { answer: typeof e?.answer === "string" ? e.answer : "", sure: str(e?.sure) });
  });
  for (const x of items) if (!answers.has(x.label)) problems.push(`${at}: "${x.label}" of the sheet is not answered`);
  const banned = bannedShingles(root);
  let runs = 0;
  for (const e of list as any[]) for (const t of [e?.why, e?.doubt]) if (typeof t === "string") runs += shingles(words(t)).filter((x) => banned.has(x)).length;
  if (runs) problems.push(`${at}: holds eight words in a row of a made passage, question or brief, or of a past passage or question (${runs} runs)`);
  const rows: MadeCompareRow[] = [];
  for (const x of items) {
    let made: unknown;
    try { made = read(join(root, MADE_DIR, "questions", x.id, "solution.json"))?.answer; } catch { problems.push(`${MADE_DIR}/questions/${x.id}/solution.json cannot be read`); continue; }
    if (typeof made !== "string") { problems.push(`${MADE_DIR}/questions/${x.id}/solution.json: the answer is not a string`); continue; }
    const b = answers.get(x.label);
    if (!b) continue;
    rows.push({ item: x.label, id: x.id, made_answer: made, blind_answer: b.answer, agree: b.answer === made, blind_sure: b.sure });
  }
  if (problems.length) return { code: 1, problems, rows };
  const totals = { items: rows.length, agree: rows.filter((r) => r.agree).length, differ: rows.filter((r) => !r.agree).length, not_sure: rows.filter((r) => r.blind_sure !== "sure").length };
  mkdirSync(join(root, MADE_CHECKS_DIR), { recursive: true });
  writeFileSync(join(root, MADE_CHECKS_DIR, compareFileOf(blind)), JSON.stringify({ note: noteNumber, blind: Number(blind), items: rows, totals }, null, 2) + "\n");
  return { code: 0, problems, rows };
}

export const READERS_FILE = "readers.json";
/** The file of a side by side (note 0110): blinds 1,2 keep readers.json, the record of note 0105; any other set is readers-<n>-<m>.json. */
export const readersFileOf = (blinds: string[]): string => (blinds.join(",") === "1,2" ? READERS_FILE : `readers-${blinds.join("-")}.json`);
export interface MadeReadersRow { item: string; id: string; made_answer: string; blinds: { blind: number; answer: string; sure: string }[]; all_agree: boolean; all_sure: boolean }
export interface MadeReadersResult { code: 0 | 1; problems: string[]; rows: MadeReadersRow[] }

/**
 * The readings side by side (note 0105): for each question of the sheet, the made answer and each blind session's answer and sure,
 * from checks/made/compare-<n>.json of each blind given; writes checks/made/readers.json for blinds 1,2, and readers-<n>-<m>.json for
 * any other set (readersFileOf, note 0110). Each compare must tie the sheet's labels to
 * the same ids, in the sheet's order, with the made answer the record gives now and the answer and sure its blind file gives now. It
 * changes no made file and no blind file. It ends with 1, and writes nothing, on any fault.
 */
export function readersMade(rootIn: string, blinds: string[], noteNumber: string): MadeReadersResult {
  if (!/^\d{4}$/.test(noteNumber ?? "")) return { code: 1, problems: ["give --note <NNNN>: the bank's note that runs the side by side, four digits"], rows: [] };
  if (!Array.isArray(blinds) || blinds.length < 2 || blinds.some((b) => !/^\d+$/.test(b)) || new Set(blinds).size !== blinds.length)
    return { code: 1, problems: ["give --blinds <n>,<m>: two or more blind sessions, numbers, each once"], rows: [] };
  const root = resolve(rootIn);
  let items: { label: string; id: string }[];
  try { items = sheetItems(root); } catch (e) { return { code: 1, problems: [e instanceof Error ? e.message : String(e)], rows: [] }; }
  const problems: string[] = [];
  const made = new Map<string, string>();
  for (const x of items) {
    try {
      const a = read(join(root, MADE_DIR, "questions", x.id, "solution.json"))?.answer;
      if (typeof a === "string") made.set(x.id, a); else problems.push(`${MADE_DIR}/questions/${x.id}/solution.json: the answer is not a string`);
    } catch { problems.push(`${MADE_DIR}/questions/${x.id}/solution.json cannot be read`); }
  }
  const byBlind = new Map<string, any[]>();
  for (const b of blinds) {
    const at = `${MADE_CHECKS_DIR}/${compareFileOf(b)}`.split("\\").join("/");
    const atB = `${MADE_CHECKS_DIR}/${blindFileOf(b)}`.split("\\").join("/");
    let c: any, bl: any;
    try { c = read(join(root, MADE_CHECKS_DIR, compareFileOf(b))); } catch { problems.push(`${at} is not there or not JSON`); continue; }
    try { bl = read(join(root, MADE_CHECKS_DIR, blindFileOf(b))); } catch { problems.push(`${atB} is not there or not JSON`); continue; }
    const rows: any[] = Array.isArray(c?.items) ? c.items : [];
    if (c?.blind !== Number(b)) problems.push(`${at}: its blind is not ${b}`);
    if (rows.length !== items.length || rows.some((r, i) => r?.item !== items[i].label || r?.id !== items[i].id)) { problems.push(`${at}: its items are not the sheet's, in the sheet's order`); continue; }
    const given = new Map<string, any>((Array.isArray(bl) ? bl : []).map((e: any) => [e?.item, e]));
    rows.forEach((r) => {
      if (made.has(r.id) && r.made_answer !== made.get(r.id)) problems.push(`${at}: "${r.item}": its made answer is not the record's now`);
      const e = given.get(r.item);
      if (!e || e.answer !== r.blind_answer || e.sure !== r.blind_sure) problems.push(`${at}: "${r.item}": its blind answer or sure is not ${atB}'s now`);
      if (!SURE.includes(r.blind_sure)) problems.push(`${at}: "${r.item}": blind_sure is not "sure" or "not sure"`);
    });
    byBlind.set(b, rows);
  }
  if (problems.length) return { code: 1, problems, rows: [] };
  const rows: MadeReadersRow[] = items.map((x, i) => {
    const bs = blinds.map((b) => ({ blind: Number(b), answer: String(byBlind.get(b)![i].blind_answer), sure: String(byBlind.get(b)![i].blind_sure) }));
    const m = made.get(x.id)!;
    return { item: x.label, id: x.id, made_answer: m, blinds: bs, all_agree: bs.every((y) => y.answer === m), all_sure: bs.every((y) => y.sure === "sure") };
  });
  const part = rows.filter((r) => !r.all_agree).map((r) => r.id), notSure = rows.filter((r) => !r.all_sure).map((r) => r.id);
  const totals = { items: rows.length, all_agree_and_sure: rows.filter((r) => r.all_agree && r.all_sure).length, part: part.length, not_sure: notSure.length };
  mkdirSync(join(root, MADE_CHECKS_DIR), { recursive: true });
  writeFileSync(join(root, MADE_CHECKS_DIR, readersFileOf(blinds)), JSON.stringify({ note: noteNumber, blinds: blinds.map(Number), items: rows, totals, part, not_sure: notSure }, null, 2) + "\n");
  return { code: 0, problems, rows };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { root: { type: "string", default: "." }, compare: { type: "boolean", default: false }, blind: { type: "string" }, note: { type: "string" }, readers: { type: "boolean", default: false }, blinds: { type: "string" } } });
  if (values.readers) {
    const given = (values.blinds ?? "").split(",").filter(Boolean);
    const r = readersMade(values.root!, given, values.note ?? "");
    for (const p of r.problems) console.log(p);
    if (!r.code) {
      const x = read(join(resolve(values.root!), MADE_CHECKS_DIR, readersFileOf(given)));
      console.log(`items ${x.totals.items}, all agree and sure ${x.totals.all_agree_and_sure}, part ${x.totals.part}, not sure ${x.totals.not_sure}`);
      if (x.part.length) console.log(`part: ${x.part.join(", ")}`);
      if (x.not_sure.length) console.log(`not sure: ${x.not_sure.join(", ")}`);
    }
    process.exit(r.code);
  }
  if (values.compare) {
    const r = compareMade(values.root!, values.blind ?? "", values.note ?? "");
    for (const p of r.problems) console.log(p);
    if (!r.code) {
      const c = read(join(resolve(values.root!), MADE_CHECKS_DIR, compareFileOf(values.blind!)));
      console.log(`items ${c.totals.items}, agree ${c.totals.agree}, differ ${c.totals.differ}, not sure ${c.totals.not_sure}`);
      const listed = c.items.filter((x: any) => !x.agree || x.blind_sure !== "sure").map((x: any) => x.id);
      if (listed.length) console.log(`differ or not sure: ${listed.join(", ")}`);
    }
    process.exit(r.code);
  }
  try { process.stdout.write(madeSheet(values.root!)); }
  catch (e) { console.log(e instanceof Error ? e.message : String(e)); process.exit(1); }
}
