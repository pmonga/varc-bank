/**
 * The list for a person, made by code from the records (the bank's note 0088):
 *
 *   npx tsx scripts/bank/for-a-person.ts            writes checks/for-a-person.json
 *   npx tsx scripts/bank/for-a-person.ts --check    writes nothing; ends with 1 if the file on disk is not what it would write
 *
 * It reads, for every paper in questions/, each question's metadata.json (id, year, slot, number, kind, status, review) and
 * solution.json (answer, sure, doubt), and checks/<year>-slot<slot>/key-compare.json (the key and the result). Three groups, closed
 * rules; a question is in one group only, and nothing else goes on the list:
 *
 *   settle:  key-compare.json says "differ". A person decides between the two cases in the record (solution.json doubt).
 *   glance:  key-compare.json says "agree", and the record has a review entry "re-solved after the key was read". Its status stays
 *            "solved" until a person looks (note 0037). A person checks that the new solution holds.
 *   no_key:  key-compare.json says "no key". A person gives the answer, or confirms ours.
 *
 * Each entry holds ids and short fields only: id, year, slot, number, group, kind, ours, key (or null), sure, status, and cases_in (the
 * paths of the fields of the record where the cases are written). No text of a passage, a question, a choice or a solution is written.
 * Order: settle, glance, no_key; then newest paper first; then by number. Counts by group and by paper at the top.
 *
 * Nothing is settled and no record is changed. It ends with 1, and writes nothing, if a paper has no key-compare.json, or a record and
 * its compare row do not match (answer or sure: the compare is stale), or a question cannot be placed by the rules.
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { RESOLVED_AFTER_KEY, readJson, toJson } from "./records.js";

export const LIST_FILE = join("checks", "for-a-person.json");
export const GROUPS = ["settle", "glance", "no_key"] as const;
export type Group = (typeof GROUPS)[number];

export interface Entry { id: string; year: number; slot: number; number: number; group: Group; kind: string; ours: string; key: string | null; sure: string; status: string; cases_in: string[] }
export interface PersonList {
  made_by: string; settled: false; key_source: "2iim"; key_official: false;
  counts: { all: number } & Record<Group, number>;
  by_paper: Record<string, Record<Group, number>>;
  questions: Entry[];
}
export interface ListResult { code: 0 | 1; problems: string[]; list: PersonList | null }

const filled = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";

/** The list, from the records; or the problems that keep it from being made. */
export function forAPerson(rootIn: string): ListResult {
  const root = resolve(rootIn);
  const problems: string[] = [];
  const entries: Entry[] = [];
  const papers: { name: string; year: number; slot: number }[] = [];
  const qroot = join(root, "questions");
  if (!existsSync(qroot)) return { code: 1, problems: ["questions/ is not there"], list: null };

  for (const name of readdirSync(qroot).filter((x) => statSync(join(qroot, x)).isDirectory()).sort()) {
    const m = /^(\d{4})-slot(\d)$/.exec(name);
    if (!m) { problems.push(`questions/${name}: not a paper's folder`); continue; }
    const year = Number(m[1]), slot = Number(m[2]);
    papers.push({ name, year, slot });
    const kcPath = join(root, "checks", name, "key-compare.json");
    if (!existsSync(kcPath)) { problems.push(`${name}: checks/${name}/key-compare.json is not there`); continue; }
    let kc: any;
    try { kc = readJson(kcPath); } catch { problems.push(`${name}: checks/${name}/key-compare.json is not JSON`); continue; }
    const rows = new Map<string, any>();
    for (const r of Array.isArray(kc?.questions) ? kc.questions : []) if (r && typeof r.id === "string") rows.set(r.id, r);
    const seen = new Set<string>();

    for (const q of readdirSync(join(qroot, name)).filter((x) => /^q\d+$/.test(x)).sort()) {
      const d = join(qroot, name, q), at = `questions/${name}/${q}`;
      let md: any, sol: any;
      try { md = readJson(join(d, "metadata.json")); sol = readJson(join(d, "solution.json")); }
      catch { problems.push(`${at}: metadata.json or solution.json is missing or not JSON`); continue; }
      const id = String(md?.id);
      seen.add(id);
      const row = rows.get(id);
      if (!row) { problems.push(`${id}: no row in checks/${name}/key-compare.json`); continue; }
      const ours = String(sol?.answer), sure = String(sol?.sure);
      if (ours !== String(row.ours)) { problems.push(`${id}: solution.json answer ${ours} is not key-compare.json ours ${row.ours}: run key-compare again`); continue; }
      if (sure !== String(row.sure)) { problems.push(`${id}: solution.json sure is not key-compare.json sure: run key-compare again`); continue; }
      const resolved = Array.isArray(md?.review) && md.review.some((e: any) => e?.what === RESOLVED_AFTER_KEY);
      let group: Group | null;
      if (row.result === "differ") group = "settle";
      else if (row.result === "no key") group = "no_key";
      else if (row.result === "agree") group = resolved ? "glance" : null;
      else { problems.push(`${id}: key-compare.json result ${String(row.result)} is not agree, differ or no key`); continue; }
      if (group === null) continue;
      if (group === "settle" && !filled(sol?.doubt)) { problems.push(`${id}: differs from the key, and solution.json doubt holds no cases`); continue; }
      const src = md?.source ?? {};
      if (typeof md?.kind !== "string" || src.year !== year || src.slot !== slot || typeof src.number !== "number") {
        problems.push(`${id}: metadata.json has no kind, or its source is not of ${name}`); continue;
      }
      entries.push({ id, year, slot, number: src.number, group, kind: md.kind, ours, key: typeof row.key === "string" ? row.key : null, sure,
        status: String(md.status), cases_in: [...(filled(sol?.doubt) ? ["solution.json: doubt"] : []), "solution.json: ways"] });
    }
    for (const id of rows.keys()) if (!seen.has(id)) problems.push(`${id}: in checks/${name}/key-compare.json, but no record`);
  }
  if (problems.length) return { code: 1, problems, list: null };

  const rank = (g: Group): number => GROUPS.indexOf(g);
  entries.sort((a, b) => rank(a.group) - rank(b.group) || b.year - a.year || b.slot - a.slot || a.number - b.number);
  const zero = (): Record<Group, number> => ({ settle: 0, glance: 0, no_key: 0 });
  const counts = { all: entries.length, ...zero() };
  const byPaper: Record<string, Record<Group, number>> = {};
  for (const p of [...papers].sort((a, b) => b.year - a.year || b.slot - a.slot)) byPaper[`${p.year}-${p.slot}`] = zero();
  for (const e of entries) { counts[e.group]++; byPaper[`${e.year}-${e.slot}`][e.group]++; }
  return { code: 0, problems, list: { made_by: "scripts/bank/for-a-person.ts", settled: false, key_source: "2iim", key_official: false, counts, by_paper: byPaper, questions: entries } };
}

/** The bytes the program writes; null where the list cannot be made. */
export function listText(root: string): string | null {
  const r = forAPerson(root);
  return r.list ? toJson(r.list) : null;
}

/** Writes checks/for-a-person.json, and nothing where the list cannot be made. */
export function writeList(root: string): ListResult {
  const r = forAPerson(root);
  if (r.list) writeFileSync(join(resolve(root), LIST_FILE), toJson(r.list));
  return r;
}

/** Whether the file on disk is what the program would write now. Writes nothing. */
export function checkList(root: string): { code: 0 | 1; problems: string[] } {
  const r = forAPerson(root);
  if (!r.list) return { code: 1, problems: r.problems };
  const file = join(resolve(root), LIST_FILE);
  if (!existsSync(file) || readFileSync(file, "utf8") !== toJson(r.list)) return { code: 1, problems: [`${LIST_FILE} is not what for-a-person.ts writes now: run it again`] };
  return { code: 0, problems: [] };
}

function main(): void {
  const { values } = parseArgs({ options: { root: { type: "string", default: "." }, check: { type: "boolean", default: false } } });
  const root = values.root!;
  const r = values.check ? checkList(root) : writeList(root);
  for (const x of r.problems) console.log(`FAIL ${x}`);
  if (r.code === 0) {
    const l = forAPerson(root).list!;
    const c = l.counts;
    console.log(`${values.check ? `${LIST_FILE} is what the program writes` : `wrote ${LIST_FILE}`}: ${c.all} questions for a person; settle ${c.settle}, glance ${c.glance}, no key ${c.no_key}`);
  }
  process.exitCode = r.code;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
