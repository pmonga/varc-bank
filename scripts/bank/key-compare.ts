/**
 * Our answers and the key of the second site compared, by code (the bank's note 0032):
 *
 *   npx tsx scripts/bank/key-compare.ts --paper 2025-1
 *   npx tsx scripts/bank/key-compare.ts --all          (every paper with a key file in past_papers/keys/)
 *
 * It reads past_papers/keys/<year>-slot<slot>.json (source 2iim, not official), each question's solution.json (its answer and its
 * sure), and, where they exist, the read file's key (the first site's mark; from note 0036 read there, since metadata.key now holds the
 * 2iim key) and checks/<year>-slot<slot>/second-solve.json. It does not read status. It writes
 * checks/<year>-slot<slot>/key-compare.json and nothing else:
 *   - for each question: id, ours, sure, key (the 2iim value, or null), result (agree, differ or no key); second (the second solve's
 *     answer) where there is a second solve; first_site {key, agrees_with_2iim} where the first site marks a key;
 *   - the totals: agree, differ, no key; the same split by sure and not sure; the first site's marks against the 2iim key;
 *   - the spread: over the questions with four choices, how many times each choice position (1 to 4) is our answer, and the key's.
 * A typed answer agrees only if its digits are the same, in the same order (agrees in records.ts).
 *
 * Nothing is settled: a differ is listed, never changed; no record and no status is touched. It ends with 1, and writes nothing, if
 * the paper's records do not pass check-records --solved, if its key file is not there or not in shape, or if the key file names a
 * question that is not of the paper. Written in a stable order: a second run writes the same bytes.
 */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { checkRecords } from "./check-records.js";
import { checksDir } from "./compare.js";
import { agrees, parsePaper, qDir, qid, readJson, readPaper, toJson, type Paper } from "./records.js";

export type Result = "agree" | "differ" | "no key";
export interface KeyRow { id: string; ours: string; sure: string; key: string | null; result: Result; second?: string; first_site?: { key: string; agrees_with_2iim: boolean | null } }
interface Split { questions: number; agree: number; differ: number; no_key: number }
export interface KeyTotals extends Split { sure: Split; not_sure: Split; first_site: { marks: number; agree_with_2iim: number; differ_from_2iim: number; no_2iim_key: number } }
export interface Spread { questions: number; ours: Record<string, number>; key: Record<string, number> }
export interface KeyCompareResult { code: 0 | 1; problems: string[]; rows: KeyRow[]; totals: KeyTotals | null; spread: Spread | null }

export const keyFile = (p: Paper): string => join(p.root, "past_papers", "keys", `${p.year}-slot${p.slot}.json`);
const split = (): Split => ({ questions: 0, agree: 0, differ: 0, no_key: 0 });
const count = (s: Split, r: Result): void => { s.questions++; if (r === "agree") s.agree++; else if (r === "differ") s.differ++; else s.no_key++; };
const positions = (): Record<string, number> => ({ "1": 0, "2": 0, "3": 0, "4": 0 });

export function keyCompare(o: Paper): KeyCompareResult {
  const p: Paper = { root: resolve(o.root), year: o.year, slot: o.slot };
  const problems: string[] = [];
  const fail = (): KeyCompareResult => ({ code: 1, problems, rows: [], totals: null, spread: null });
  const at = `past_papers/keys/${p.year}-slot${p.slot}.json`;

  const check = checkRecords({ ...p, solved: true });
  if (check.code !== 0) { problems.push("the records do not pass check-records --solved, so nothing is compared", ...check.problems); return fail(); }
  const r = readPaper(p);
  if (r.problems.length || !r.questions.length) { problems.push(...r.problems, ...(r.questions.length ? [] : [`no questions read for ${p.year} slot ${p.slot}`])); return fail(); }

  if (!existsSync(keyFile(p))) { problems.push(`${at} is not there`); return fail(); }
  let kf: any;
  try { kf = readJson(keyFile(p)); } catch { problems.push(`${at} is not JSON`); return fail(); }
  if (!kf || typeof kf !== "object" || kf.source !== "2iim" || kf.official !== false || !kf.questions || typeof kf.questions !== "object" || Array.isArray(kf.questions)) {
    problems.push(`${at}: not a key file of the second site (source 2iim, official false, questions by id)`); return fail();
  }
  const ids = new Set(r.questions.map((q) => qid(p.year, p.slot, q.number)));
  for (const [k, v] of Object.entries<any>(kf.questions)) {
    if (!ids.has(k)) problems.push(`${at}: ${k} is not a question of the paper`);
    else if (!v || typeof v !== "object" || !(v.key === null || (typeof v.key === "string" && v.key.trim() !== ""))) problems.push(`${at}: ${k}: key is neither a value nor null`);
  }

  let second: Map<string, string> | null = null;
  const sp = join(checksDir(p), "second-solve.json");
  if (existsSync(sp)) {
    let list: unknown;
    try { list = readJson(sp); } catch { list = null; }
    if (!Array.isArray(list)) problems.push(`checks/${p.year}-slot${p.slot}/second-solve.json is not a list`);
    else {
      second = new Map();
      for (const e of list) if (e && typeof e.id === "string" && typeof e.answer === "string") second.set(e.id, e.answer);
    }
  }
  if (problems.length) return fail();

  const rows: KeyRow[] = [];
  const totals: KeyTotals = { ...split(), sure: split(), not_sure: split(), first_site: { marks: 0, agree_with_2iim: 0, differ_from_2iim: 0, no_2iim_key: 0 } };
  const spread: Spread = { questions: 0, ours: positions(), key: positions() };
  for (const q of r.questions) {
    const id = qid(p.year, p.slot, q.number);
    const s = readJson(join(qDir(p, q.number), "solution.json"));
    const ours = String(s.answer);
    const sure = String(s.sure);
    const k = kf.questions[id];
    const key: string | null = k && typeof k.key === "string" ? k.key : null;
    const result: Result = key === null ? "no key" : agrees(ours, key) ? "agree" : "differ";
    const row: KeyRow = { id, ours, sure, key, result };
    if (second && second.has(id)) row.second = second.get(id)!;
    const fs = typeof q.key === "string" && q.key.trim() ? q.key : null;
    if (fs !== null) {
      const a = key === null ? null : agrees(fs, key);
      row.first_site = { key: fs, agrees_with_2iim: a };
      totals.first_site.marks++;
      if (a === null) totals.first_site.no_2iim_key++; else if (a) totals.first_site.agree_with_2iim++; else totals.first_site.differ_from_2iim++;
    }
    rows.push(row);
    count(totals, result);
    count(sure === "sure" ? totals.sure : totals.not_sure, result);
    if (q.kind === "choices" && q.choices.length === 4) {
      spread.questions++;
      const pos = (v: string): string | null => { const i = q.choices.findIndex((c) => c.id === v.trim()); return i < 0 ? null : String(i + 1); };
      const po = pos(ours);
      if (po) spread.ours[po]++;
      else problems.push(`${id}: our answer is not one of its four choices`);
      if (key !== null) { const pk = pos(key); if (pk) spread.key[pk]++; else problems.push(`${id}: the key is not one of its four choices`); }
    }
  }
  if (problems.length) return fail();
  mkdirSync(checksDir(p), { recursive: true });
  writeFileSync(join(checksDir(p), "key-compare.json"), toJson({ paper: `${p.year}-${p.slot}`, key_source: "2iim", key_official: false, settled: false, questions: rows, totals, spread }));
  return { code: 0, problems, rows, totals, spread };
}

/** Every paper with a key file, in order of year then slot. */
export function keyedPapers(root: string): { year: number; slot: number }[] {
  const dir = join(resolve(root), "past_papers", "keys");
  if (!existsSync(dir)) return [];
  return readdirSync(dir).map((f) => /^(\d{4})-slot(\d)\.json$/.exec(f)).filter((x): x is RegExpExecArray => !!x)
    .map((x) => ({ year: Number(x[1]), slot: Number(x[2]) })).sort((a, b) => a.year - b.year || a.slot - b.slot);
}

function main(): void {
  const { values } = parseArgs({ options: { paper: { type: "string" }, all: { type: "boolean", default: false }, root: { type: "string", default: "." } } });
  if (!values.paper && !values.all) { console.log("give --paper <year>-<slot>, as 2025-1, or --all"); process.exitCode = 1; return; }
  const papers = values.all ? keyedPapers(values.root!) : [parsePaper(values.paper!)];
  let code: 0 | 1 = 0;
  for (const { year, slot } of papers) {
    const r = keyCompare({ root: values.root!, year, slot });
    for (const x of r.problems) console.log(`FAIL ${year}-${slot}: ${x}`);
    if (r.code) code = 1;
    if (!r.totals || !r.spread) continue;
    const t = r.totals, s = r.spread;
    console.log(`${year} slot ${slot}: ${t.questions} questions, ${t.agree} agree, ${t.differ} differ, ${t.no_key} no key; sure ${t.sure.agree}/${t.sure.differ}, not sure ${t.not_sure.agree}/${t.not_sure.differ}; first site ${t.first_site.agree_with_2iim}/${t.first_site.marks} agree; spread ours ${Object.values(s.ours).join("/")}, key ${Object.values(s.key).join("/")}`);
    for (const x of r.rows.filter((y) => y.result === "differ")) console.log(`  differ ${x.id}: ours ${x.ours} (${x.sure}), key ${x.key}${x.second !== undefined ? `, second ${x.second}` : ""}`);
  }
  process.exitCode = code;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
