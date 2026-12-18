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
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { MADE_DIR } from "./made.js";

const str = (v: unknown): string => (typeof v === "string" ? v : "");
const read = (p: string): any => JSON.parse(readFileSync(p, "utf8"));
const dirs = (d: string): string[] => (existsSync(d) ? readdirSync(d).filter((f) => statSync(join(d, f)).isDirectory()).sort() : []);

function questionLines(q: any, label: string): string[] {
  const out = [`--- ${label} ---`, "", str(q?.text), ""];
  if (q?.answer_form === "typed") out.push("(typed answer)");
  else for (const c of Array.isArray(q?.choices) ? q.choices : []) out.push(`(${str(c?.id)}) ${str(c?.text)}`);
  out.push("");
  return out;
}

/** The sheet: every made set (its passage, then its questions), then every standing-alone question. */
export function madeSheet(rootIn: string): string {
  const root = resolve(rootIn);
  const pRoot = join(root, MADE_DIR, "passages"), qRoot = join(root, MADE_DIR, "questions");
  if (!existsSync(join(root, MADE_DIR))) throw new Error(`${MADE_DIR}/ is not there`);
  const out: string[] = [];
  const tied = new Set<string>();
  dirs(pRoot).forEach((pid, i) => {
    const p = read(join(pRoot, pid, "passage.json"));
    out.push(`=== set ${i + 1} ===`, "", str(p?.text), "");
    (Array.isArray(p?.questions) ? p.questions : []).forEach((qid: string, j: number) => {
      tied.add(qid);
      out.push(...questionLines(read(join(qRoot, qid, "question.json")), `set ${i + 1}, question ${j + 1}`));
    });
  });
  let n = 0;
  for (const qid of dirs(qRoot)) {
    if (tied.has(qid)) continue;
    const q = read(join(qRoot, qid, "question.json"));
    if (q?.passage) continue;
    n++;
    out.push(`=== alone ${n} ===`, "", ...questionLines(q, `alone ${n}`));
  }
  return out.join("\n");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { root: { type: "string", default: "." } } });
  try { process.stdout.write(madeSheet(values.root!)); }
  catch (e) { console.log(e instanceof Error ? e.message : String(e)); process.exit(1); }
}
