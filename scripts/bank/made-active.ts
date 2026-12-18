/**
 * Validated made units made "active" (the bank's note 0143), run from the repo root:
 *
 *   npx tsx scripts/bank/made-active.ts [--dry] [--root <repo>]
 *
 * The owner, 18 Dec 2026, 1:22 pm: "Yes only our sets are shown". A made unit that is "validated" by check-made.ts rule 8 is fit to
 * show, so it becomes "active" in the same step. Past questions and passages are held: none is "active" (check-records.ts rule 11).
 *
 * It walks made/ through check-made.ts's own result (its units and, for each, the faults it would have as "active": rule 8 read once,
 * never copied here). For each unit whose passage and questions are all "validated" and which would pass as "active", it sets:
 *   - status "active", version +1 and updated (today) on the passage (a set's) and on each question's metadata.json;
 *   - one entry in each question's review: by "owner", note "0143", what "active: the owner's word, 18 Dec 2026, 1:22 pm: only our
 *     sets are shown", on today. A passage has no review.
 * A set is made active whole or not at all. A unit that is "validated" (whole or in part) but would fail as "active" is not changed: it
 * is printed, by id, with the part of the rule it fails, and the run ends with 1. With --dry it prints what it would change and writes
 * nothing. Run again, it changes nothing: no "validated" unit is left that meets the rule.
 *
 * It never touches a "draft" or "active" unit, a past record, a blind or compare file, a fact list, a text, a choice or an answer: it
 * writes only the status, version and updated fields, and the one review entry. After it writes, it runs check-made.ts again and ends
 * with 1 if any unit it changed is named by a fault. Every line names ids and numbers only.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { STATUS_ACTIVE, STATUS_MADE, STATUS_VALIDATED, checkMade, type MadeUnit } from "./check-made.js";
import { MADE_DIR } from "./made.js";

export const NOTE = "0143";
export const OWNER_WORD = "active: the owner's word, 18 Dec 2026, 1:22 pm: only our sets are shown";

export interface ActiveResult {
  code: 0 | 1;
  /** The units made active (or, with dry, that would be), by id. */
  made: string[];
  /** The units left as they are, "validated" in whole or in part, that would fail as "active". */
  refused: string[];
  /** The files written (or, with dry, that would be), from the root. */
  files: string[];
  /** The units by status, after the run (with dry, as they stand). */
  counts: Record<string, number>;
  lines: string[];
}

const read = (p: string): any => JSON.parse(readFileSync(p, "utf8"));
const write = (p: string, v: unknown): void => writeFileSync(p, JSON.stringify(v, null, 2) + "\n");
const day = (d = new Date()): string => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const countOf = (units: MadeUnit[]): Record<string, number> => {
  const out: Record<string, number> = { [STATUS_ACTIVE]: 0, [STATUS_VALIDATED]: 0, [STATUS_MADE]: 0, mixed: 0 };
  for (const u of units) out[u.status] = (out[u.status] ?? 0) + 1;
  return out;
};

/** The files of one unit that the run writes: its passage (a set's) and each question's metadata. */
function filesOf(u: MadeUnit): string[] {
  return [...(u.passage ? [join(MADE_DIR, "passages", u.passage, "passage.json")] : []), ...u.questions.map((q) => join(MADE_DIR, "questions", q, "metadata.json"))];
}

export function madeActive(rootIn: string, opts: { dry?: boolean; today?: string } = {}): ActiveResult {
  const root = resolve(rootIn);
  const today = opts.today ?? day();
  const r = checkMade(root);
  const made: string[] = [], refused: string[] = [], files: string[] = [], lines: string[] = [];
  const todo: MadeUnit[] = [];
  for (const u of r.units) {
    if (!u.statuses.includes(STATUS_VALIDATED)) continue; // draft or active: never touched
    if (u.status === STATUS_VALIDATED && !u.asActive.length) { todo.push(u); made.push(u.id); continue; }
    refused.push(u.id);
    for (const p of u.asActive) lines.push(`${u.id}: stays "${STATUS_VALIDATED}"; as "${STATUS_ACTIVE}" it would fail: ${p}`);
  }
  for (const u of todo) {
    for (const f of filesOf(u)) {
      files.push(f);
      if (opts.dry) continue;
      const v = read(join(root, f));
      if (v.status !== STATUS_VALIDATED) throw new Error(`${f}: not "${STATUS_VALIDATED}" as the check read it`);
      v.status = STATUS_ACTIVE;
      v.version = Number(v.version) + 1;
      v.updated = today;
      if (f.endsWith("metadata.json")) v.review = [...(Array.isArray(v.review) ? v.review : []), { by: "owner", note: NOTE, what: OWNER_WORD, on: today }];
      write(join(root, f), v);
    }
  }
  lines.push(`${made.length} unit(s) to make active${opts.dry ? " (dry: nothing written)" : ", made active"}${made.length ? `: ${made.join(", ")}` : ""}`);
  lines.push(`${files.length} file(s) ${opts.dry ? "it would write" : "written"}`);
  let code: 0 | 1 = refused.length ? 1 : 0;
  let counts = countOf(r.units);
  if (!opts.dry && todo.length) {
    const after = checkMade(root);
    const changed = todo.flatMap((u) => [u.id, ...u.questions]);
    const faults = after.problems.filter((p) => changed.some((id) => p.includes(`/${id}:`)));
    for (const p of faults) lines.push(`after the run, a unit it changed fails: ${p}`);
    if (faults.length) code = 1;
    counts = countOf(after.units);
  }
  lines.push(`made units${opts.dry ? " now" : ""}: ${counts[STATUS_ACTIVE]} active, ${counts[STATUS_VALIDATED]} validated, ${counts[STATUS_MADE]} draft${counts.mixed ? `, ${counts.mixed} mixed` : ""}`);
  if (refused.length) lines.push(`${refused.length} validated unit(s) left as they are: ${refused.join(", ")}`);
  return { code, made, refused, files, counts, lines };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { root: { type: "string", default: "." }, dry: { type: "boolean", default: false } } });
  const res = madeActive(values.root!, { dry: values.dry });
  for (const l of res.lines) console.log(l);
  process.exit(res.code);
}
