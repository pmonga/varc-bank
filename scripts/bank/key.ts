/**
 * The key of one paper's records (the bank's note 0002; run in 0003, only after the solve is committed), mended in note 0036:
 *
 *   npx tsx scripts/bank/key.ts --paper 2025-1
 *   npx tsx scripts/bank/key.ts --all          (every paper with a key file in past_papers/keys/)
 *
 * It fills metadata.key of each question by rule 4 of note 0036 (keyOf in records.ts): the 2iim key where the paper's key file keys the
 * question (`from: "2iim"`); else the read file's key, the one the kept page marks (`from: "the kept page"`); else empty. Never official;
 * `agrees_with_ours` set by code from our solution's answer. Where the first site's mark and the 2iim key both exist and differ, it
 * chooses nothing: the paper is refused, each such question listed, and nothing of the paper is written.
 *
 * Then "validated", by code, only where rule 9 (a) of check-records.ts holds and the key is the 2iim key: the record is "solved", its
 * key agrees, and its review holds no entry "re-solved after the key was read". Such a record takes status "validated", one review
 * entry { by: "code", note, what, on }, updated = the day, and its version raised by one. what is "the 2iim key agrees with a sure
 * solve" for a sure solve and, from note 0053 (from-owner.md entry 3; the design copy v1.02, section 1), "the 2iim key agrees with a
 * not-sure solve; its doubt is kept" for a not sure one: its solution, with its doubt and its rival, is not touched. From note 0053 on,
 * every key run (--paper or --all) validates a not sure solve that agrees in the same way. A solve that differs stays "solved", with
 * only its key changed. A record already "validated" is not touched again. A key taken from the read file, with no key file, is filled
 * as before 0036 (key and updated) and validates nothing.
 *
 * A record whose review holds "re-solved after the key was read" (note 0043): its answer may have changed since its key was filled, so
 * its key is written again by rule 4, agrees_with_ours by code from the new answer. Its status is never changed (it stays "solved"; only
 * a person validates it, rule 9 (b)), no review entry is added, and only if the key's bytes change are updated (the day) and version
 * (raised by one) changed. Nothing else in the record changes.
 *
 * It will not run until the paper's records pass `check-records.ts --solved` (a key as written before 0036 is let by, and a stale
 * agrees_with_ours on rule 4's value and from (note 0043), since this mends them), and, from the command line, until the solve is
 * committed. It writes nothing but metadata.json, and a second run the same bytes.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { checkRecords } from "./check-records.js";
import { keyedPapers } from "./key-compare.js";
import { KEY_FROM_2IIM, RESOLVED_AFTER_KEY, keyOf, parsePaper, passagesDir, qDir, qid, questionsDir, readJson, readKeyFile, readPaper, toJson, type Paper } from "./records.js";

export const VALIDATED_WHAT = "the 2iim key agrees with a sure solve";
export const VALIDATED_NOT_SURE_WHAT = "the 2iim key agrees with a not-sure solve; its doubt is kept";
export interface KeyOptions extends Paper { today?: string; note?: string }
export interface KeyCounts { questions: number; with_key: number; from_2iim: number; agrees: number; differs: number; validated: number; validated_now: number; not_sure_agrees: number; re_solved: number }
export interface KeyResult { code: 0 | 1; problems: string[]; clashes: string[]; counts: KeyCounts }

export function fillKey(o: KeyOptions): KeyResult {
  const p: Paper = { root: resolve(o.root), year: o.year, slot: o.slot };
  const day = o.today ?? new Date().toISOString().slice(0, 10);
  const note = o.note ?? "0036";
  const counts: KeyCounts = { questions: 0, with_key: 0, from_2iim: 0, agrees: 0, differs: 0, validated: 0, validated_now: 0, not_sure_agrees: 0, re_solved: 0 };
  const clashes: string[] = [];
  const before = checkRecords({ ...p, solved: true, keyBeforeFill: true });
  if (before.code !== 0) return { code: 1, problems: ["the solve is not whole: check-records --solved does not pass, so no key is filled", ...before.problems], clashes, counts };
  const r = readPaper(p);
  const kf = readKeyFile(p);
  if (kf.problems.length) return { code: 1, problems: kf.problems, clashes, counts };

  // first, rule 4 for every question; a clash stops the paper before anything is written
  const plan = r.questions.map((q) => {
    const d = qDir(p, q.number);
    const sol = readJson(join(d, "solution.json"));
    return { q, d, sol, want: keyOf(p, q, kf, sol.answer) };
  });
  for (const x of plan) if (x.want.clash) clashes.push(qid(p.year, p.slot, x.q.number));
  if (clashes.length) return { code: 1, problems: clashes.map((x) => `${x}: the first site's mark and the 2iim key differ; nothing chosen, nothing of the paper written`), clashes, counts };

  for (const { d, sol, want } of plan) {
    counts.questions++;
    const key = want.key!;
    const mpath = join(d, "metadata.json");
    const old = readFileSync(mpath, "utf8");
    const m = JSON.parse(old);
    const resolved = Array.isArray(m.review) && m.review.some((e: any) => e && e.what === RESOLVED_AFTER_KEY);
    if (key.value !== null) {
      counts.with_key++;
      if (key.from === KEY_FROM_2IIM) counts.from_2iim++;
      if (key.agrees_with_ours) counts.agrees++; else counts.differs++;
      if (key.agrees_with_ours && sol.sure === "not sure") counts.not_sure_agrees++;
    }
    if (resolved) counts.re_solved++;
    if (toJson(m.key) !== toJson(key)) {
      m.key = key;
      if (resolved) { m.updated = day; m.version = m.version + 1; } // note 0043: the key follows a re-solved answer
      else if (key.from !== KEY_FROM_2IIM) m.updated = day; // as before note 0036
    }
    if (key.from === KEY_FROM_2IIM && key.agrees_with_ours === true && (sol.sure === "sure" || sol.sure === "not sure") && m.status === "solved" && !resolved) {
      m.status = "validated";
      m.review.push({ by: "code", note, what: sol.sure === "sure" ? VALIDATED_WHAT : VALIDATED_NOT_SURE_WHAT, on: day });
      m.updated = day;
      m.version = m.version + 1;
      counts.validated_now++;
    }
    if (m.status === "validated") counts.validated++;
    if (toJson(m) !== old) writeFileSync(mpath, toJson(m));
  }
  const after = checkRecords({ ...p, solved: true });
  return { code: after.code, problems: after.problems, clashes, counts };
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
  const { values } = parseArgs({ options: { paper: { type: "string" }, all: { type: "boolean", default: false }, note: { type: "string", default: "0036" }, root: { type: "string", default: "." } } });
  if (!values.paper && !values.all) { console.log("give --paper <year>-<slot>, as 2025-1, or --all"); process.exitCode = 1; return; }
  const papers = values.all ? keyedPapers(values.root!) : [parsePaper(values.paper!)];
  let code: 0 | 1 = 0;
  for (const { year, slot } of papers) {
    const p: Paper = { root: resolve(values.root!), year, slot };
    const c = committed(p);
    if (!c.ok) { console.log(`FAIL the solve of ${year} slot ${slot} ${c.why}: commit it first; no key is filled`); code = 1; continue; }
    const r = fillKey({ ...p, note: values.note });
    const n = r.counts;
    if (!r.problems.length || r.counts.questions) console.log(`${year} slot ${slot}: ${n.questions} questions, ${n.with_key} with a key (${n.from_2iim} from 2iim, not official): ${n.agrees} agree, ${n.differs} differ; validated ${n.validated} (${n.validated_now} now); not sure that agree ${n.not_sure_agrees}; re-solved after the key ${n.re_solved}`);
    for (const x of r.clashes) console.log(`CLASH ${x}: the first site and 2iim differ`);
    for (const x of r.problems) console.log(`FAIL ${year}-${slot}: ${x}`);
    if (r.code) code = 1;
  }
  process.exitCode = code;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
