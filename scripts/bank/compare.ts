/**
 * The compare of two blind solves of one paper (the bank's note 0004):
 *
 *   npx tsx scripts/bank/compare.ts --paper 2025-1
 *
 * It reads the second solve (checks/<year>-slot<slot>/second-solve.json) and each question's solution.json (its answer and its
 * sure), and writes checks/<year>-slot<slot>/compare.json: for each question {id, first, second, agree, first_sure, second_sure},
 * and the totals. A typed answer agrees only if its digits are the same, in the same order. It writes nothing else: no record
 * is changed, and a disagreement is never settled; it is listed for a person.
 *
 * It ends with 1, and writes no compare, if: the second solve is not there or not a list; a question of the paper is missing
 * from it, given twice, or not of the paper; an entry has no answer or no sure; or any file in checks/ holds eight words in a
 * row of a past passage or question (the same test check-records.ts runs over our records and study/).
 */
import { existsSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { copiedInFolder } from "./check-records.js";
import { SURE, agrees, parsePaper, qDir, qid, readJson, readPaper, toJson, type Paper } from "./records.js";

export interface CompareRow { id: string; first: string | null; second: string; agree: boolean; first_sure: string | null; second_sure: string }
export interface CompareTotals { questions: number; agree: number; disagree: number; disagree_rc: number; disagree_va: number; first_not_sure: number; second_not_sure: number; either_not_sure: number }
export interface CompareResult { code: 0 | 1; problems: string[]; rows: CompareRow[]; totals: CompareTotals | null }

export const checksDir = (p: Paper): string => join(p.root, "checks", `${p.year}-slot${p.slot}`);

export function compare(o: Paper): CompareResult {
  const p: Paper = { root: resolve(o.root), year: o.year, slot: o.slot };
  const problems: string[] = [];
  const fail = (): CompareResult => ({ code: 1, problems, rows: [], totals: null });
  const dir = checksDir(p);
  const at = `checks/${p.year}-slot${p.slot}/second-solve.json`;
  const r = readPaper(p);
  problems.push(...r.problems);
  if (!r.questions.length) { problems.push(`no questions read for ${p.year} slot ${p.slot}`); return fail(); }
  if (!existsSync(join(dir, "second-solve.json"))) { problems.push(`${at} is not there`); return fail(); }

  // the eight-words test, over the whole of checks/
  problems.push(...copiedInFolder(p.root, join(p.root, "checks")));

  let list: unknown;
  try { list = readJson(join(dir, "second-solve.json")); } catch { problems.push(`${at} is not JSON`); return fail(); }
  if (!Array.isArray(list)) { problems.push(`${at} is not a list`); return fail(); }
  const ids = new Set(r.questions.map((q) => qid(p.year, p.slot, q.number)));
  const second = new Map<string, any>();
  for (const [i, e] of list.entries()) {
    const id = e && typeof e === "object" ? (e as any).id : undefined;
    if (typeof id !== "string") { problems.push(`${at}[${i}]: no id`); continue; }
    if (!ids.has(id)) { problems.push(`${at}: ${id} is not a question of the paper`); continue; }
    if (second.has(id)) { problems.push(`${at}: ${id} is given twice`); continue; }
    if (typeof e.answer !== "string" || !e.answer.trim()) problems.push(`${at}: ${id} has no answer`);
    if (!SURE.includes(e.sure)) problems.push(`${at}: ${id}: sure not one of ${SURE.join(", ")}`);
    second.set(id, e);
  }
  for (const id of ids) if (!second.has(id)) problems.push(`${id} is not in the second solve`);
  if (problems.length) return fail();

  const rows: CompareRow[] = [];
  const totals: CompareTotals = { questions: 0, agree: 0, disagree: 0, disagree_rc: 0, disagree_va: 0, first_not_sure: 0, second_not_sure: 0, either_not_sure: 0 };
  for (const q of r.questions) {
    const id = qid(p.year, p.slot, q.number);
    const s = readJson(join(qDir(p, q.number), "solution.json"));
    const first = typeof s.answer === "string" && s.answer.trim() ? s.answer : null;
    const firstSure = typeof s.sure === "string" ? s.sure : null;
    const e = second.get(id);
    const agree = first !== null && agrees(first, e.answer);
    rows.push({ id, first, second: e.answer, agree, first_sure: firstSure, second_sure: e.sure });
    totals.questions++;
    if (agree) totals.agree++;
    else { totals.disagree++; if (q.passage) totals.disagree_rc++; else totals.disagree_va++; }
    if (firstSure !== "sure") totals.first_not_sure++;
    if (e.sure !== "sure") totals.second_not_sure++;
    if (firstSure !== "sure" || e.sure !== "sure") totals.either_not_sure++;
  }
  writeFileSync(join(dir, "compare.json"), toJson({ paper: `${p.year}-${p.slot}`, settled: false, questions: rows, totals }));
  return { code: 0, problems, rows, totals };
}

function main(): void {
  const { values } = parseArgs({ options: { paper: { type: "string" }, root: { type: "string", default: "." } } });
  if (!values.paper) { console.log("give --paper <year>-<slot>, as 2025-1"); process.exitCode = 1; return; }
  const { year, slot } = parsePaper(values.paper);
  const r = compare({ root: values.root!, year, slot });
  for (const x of r.problems) console.log(`FAIL ${x}`);
  if (r.totals) {
    const t = r.totals;
    console.log(`${year} slot ${slot}: ${t.questions} questions, ${t.agree} agree, ${t.disagree} disagree (${t.disagree_rc} RC, ${t.disagree_va} VA); not sure: first ${t.first_not_sure}, second ${t.second_not_sure}, either ${t.either_not_sure}`);
    for (const x of r.rows.filter((y) => !y.agree)) console.log(`  disagree ${x.id}: first ${x.first} (${x.first_sure}), second ${x.second} (${x.second_sure})`);
  }
  process.exitCode = r.code;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
