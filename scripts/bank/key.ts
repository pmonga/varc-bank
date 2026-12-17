/**
 * The key of one paper's records (the bank's note 0002; run in 0003, only after the solve is committed):
 *
 *   npx tsx scripts/bank/key.ts --paper 2025-1
 *
 * It fills metadata.key of each question from its read file: the key the kept page marks, `from: "the kept page"`, `official: false`,
 * and `agrees_with_ours` set by code from our solution's answer. A question whose page marks no key keeps an empty key.
 * It will not run until the paper's records pass `check-records.ts --solved`, and, from the command line, until the solve is committed
 * (no change to the paper's records left out of git). It writes nothing else.
 */
import { execFileSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { checkRecords } from "./check-records.js";
import { KEY_FROM, agrees, parsePaper, passagesDir, qDir, questionsDir, readJson, readPaper, toJson, type Paper } from "./records.js";

export interface KeyOptions extends Paper { today?: string }
export interface KeyResult { code: 0 | 1; problems: string[]; counts: { questions: number; with_key: number; agrees: number; differs: number } }

export function fillKey(o: KeyOptions): KeyResult {
  const p: Paper = { root: resolve(o.root), year: o.year, slot: o.slot };
  const day = o.today ?? new Date().toISOString().slice(0, 10);
  const counts = { questions: 0, with_key: 0, agrees: 0, differs: 0 };
  const before = checkRecords({ ...p, solved: true });
  if (before.code !== 0) return { code: 1, problems: ["the solve is not whole: check-records --solved does not pass, so no key is filled", ...before.problems], counts };
  const r = readPaper(p);
  for (const q of r.questions) {
    counts.questions++;
    const d = qDir(p, q.number);
    const sol = readJson(join(d, "solution.json"));
    const mpath = join(d, "metadata.json");
    const m = readJson(mpath);
    const key = q.key === null ? { value: null, from: null, official: false, agrees_with_ours: null }
      : { value: q.key, from: KEY_FROM, official: false, agrees_with_ours: agrees(sol.answer, q.key) };
    if (key.value !== null) { counts.with_key++; if (key.agrees_with_ours) counts.agrees++; else counts.differs++; }
    if (toJson(m.key) === toJson(key)) continue;
    m.key = key; m.updated = day;
    writeFileSync(mpath, toJson(m));
  }
  const after = checkRecords({ ...p, solved: true });
  return { code: after.code, problems: after.problems, counts };
}

/**
 * The guard of the command line (note 0006): are the paper's records (its question and passage folders) built, and is every change
 * to them committed (`git status --porcelain` on them is empty, so nothing is changed or left out of git)? `why` says why not.
 */
export function committed(o: Paper): { ok: boolean; why: string | null } {
  const p: Paper = { root: resolve(o.root), year: o.year, slot: o.slot };
  const paths = [questionsDir(p), passagesDir(p)].filter(existsSync).map((x) => relative(p.root, x));
  if (!paths.length) return { ok: false, why: "is not built" };
  const dirty = execFileSync("git", ["status", "--porcelain", "--", ...paths], { cwd: p.root, encoding: "utf8" }).trim();
  return dirty ? { ok: false, why: "is not committed" } : { ok: true, why: null };
}

function main(): void {
  const { values } = parseArgs({ options: { paper: { type: "string" }, root: { type: "string", default: "." } } });
  if (!values.paper) { console.log("give --paper <year>-<slot>, as 2025-1"); process.exitCode = 1; return; }
  const { year, slot } = parsePaper(values.paper);
  const p: Paper = { root: resolve(values.root!), year, slot };
  const c = committed(p);
  if (!c.ok) { console.log(`FAIL the solve of ${year} slot ${slot} ${c.why}: commit it first; no key is filled`); process.exitCode = 1; return; }
  const r = fillKey({ ...p });
  console.log(`${year} slot ${slot}: ${r.counts.questions} questions, ${r.counts.with_key} with a key from the kept page (not official): ${r.counts.agrees} agree with ours, ${r.counts.differs} differ`);
  for (const x of r.problems) console.log(`FAIL ${x}`);
  process.exitCode = r.code;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
