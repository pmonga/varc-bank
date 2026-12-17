/**
 * The build of the records of one paper, by code, from its read files (the bank's note 0002):
 *
 *   npx tsx scripts/bank/build.ts --paper 2025-1
 *
 * It writes question.json, passage.json and metadata.json, and empty solution.json, css.json and reading.json. Run again, it never
 * wipes a solve: a record of ours that is there is left as it is; metadata keeps its key, status, review, dates and version, and takes
 * its kind, by code, from a filled css.json. No key and nothing of the site's solution is copied into any record.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import {
  SOURCE, emptyCss, emptyKey, emptyReading, emptySolution, isEmpty, paragraphsOf, parsePaper, pDir, pid, qDir, qid, readJson, readPaper,
  sentencesOf, toJson, wordCount, type Paper, type ReadPaper,
} from "./records.js";

export interface BuildOptions extends Paper { today?: string }
export interface BuildResult { code: 0 | 1; written: number; unchanged: number; problems: string[]; questions: number; passages: number }

const today = (): string => new Date().toISOString().slice(0, 10);

/** The question.json of a read question, by code. */
export function questionRecord(p: Paper, r: ReadPaper, n: number) {
  const q = r.questions.find((x) => x.number === n)!;
  const tie = q.passage === null ? null : r.passages.find((x) => x.id === q.passage);
  return {
    id: qid(p.year, p.slot, q.number), year: p.year, slot: p.slot, number: q.number,
    answer_form: q.kind === "typed" ? "typed" : "choice", direction: q.direction, text: q.text,
    choices: q.kind === "typed" ? [] : q.choices.map((c) => ({ id: c.id, text: c.text })),
    sentences: q.kind === "typed" ? sentencesOf(q.text) : [],
    passage: tie ? pid(p.year, p.slot, tie.n) : null, from: q.file,
  };
}

/** The passage.json of a read passage, by code: its direction line apart, as the read file has it; its paragraphs and counts of its own
 * text only (note 0005). */
export function passageRecord(p: Paper, r: ReadPaper, n: number) {
  const x = r.passages.find((y) => y.n === n)!;
  const paragraphs = paragraphsOf(x.text);
  return {
    id: pid(p.year, p.slot, x.n), year: p.year, slot: p.slot, direction: x.direction, text: x.text, paragraphs,
    questions: r.questions.filter((q) => q.passage === x.id).map((q) => qid(p.year, p.slot, q.number)),
    word_count: wordCount(x.text), paragraph_count: paragraphs.length, from: x.file,
  };
}

/** The fields of metadata.json that code owns, from the read file and the record's own css.json. */
export function metadataCode(p: Paper, r: ReadPaper, n: number, cssKind: string | null) {
  const q = r.questions.find((x) => x.number === n)!;
  return {
    id: qid(p.year, p.slot, n), section: "VARC", area: q.passage === null ? "VA" : "RC", kind: cssKind,
    source: { exam: "CAT", year: p.year, slot: p.slot, number: n, site: SOURCE, read_file: q.file },
  };
}

export function build(o: BuildOptions): BuildResult {
  const p: Paper = { root: resolve(o.root), year: o.year, slot: o.slot };
  const day = o.today ?? today();
  const r = readPaper(p);
  const res: BuildResult = { code: 0, written: 0, unchanged: 0, problems: [...r.problems], questions: r.questions.length, passages: r.passages.length };
  if (!r.questions.length) res.problems.push(`no questions read for ${p.year} slot ${p.slot}`);
  for (const q of r.questions) if (q.passage !== null && !r.passages.some((x) => x.id === q.passage)) res.problems.push(`question ${q.number} names a passage that is not read`);
  if (res.problems.length) { res.code = 1; return res; }

  /** Write a file only when its text would change. */
  const put = (path: string, v: unknown): void => {
    const text = toJson(v);
    if (existsSync(path) && readFileSync(path, "utf8") === text) { res.unchanged++; return; }
    writeFileSync(path, text); res.written++;
  };
  /** Write a record of ours only when it is not there: a solve is never wiped. */
  const seed = (path: string, v: unknown): void => { if (existsSync(path)) res.unchanged++; else { writeFileSync(path, toJson(v)); res.written++; } };

  for (const x of r.passages) {
    const d = pDir(p, x.n); mkdirSync(d, { recursive: true });
    put(join(d, "passage.json"), passageRecord(p, r, x.n));
    seed(join(d, "reading.json"), emptyReading());
  }
  for (const q of r.questions) {
    const d = qDir(p, q.number); mkdirSync(d, { recursive: true });
    put(join(d, "question.json"), questionRecord(p, r, q.number));
    seed(join(d, "solution.json"), emptySolution());
    seed(join(d, "css.json"), emptyCss());
    let cssKind: string | null = null;
    try { const c = readJson(join(d, "css.json")); if (!isEmpty(c) && typeof c.kind === "string" && c.kind) cssKind = c.kind; } catch { /* the check names it */ }
    const mpath = join(d, "metadata.json");
    let old: any = null;
    if (existsSync(mpath)) try { old = readJson(mpath); } catch { res.problems.push(`${mpath}: not readable; left as it is`); continue; }
    const code = metadataCode(p, r, q.number, cssKind ?? (old && typeof old.kind === "string" ? old.kind : null));
    if (!old) {
      put(mpath, { ...code, key: emptyKey(), status: "draft", review: [], made: "taken as it is", created: day, updated: day, version: 1 });
      continue;
    }
    const next = { ...code, key: old.key ?? emptyKey(), status: old.status ?? "draft", review: old.review ?? [], made: old.made ?? "taken as it is",
      created: old.created ?? day, updated: old.updated ?? day, version: old.version ?? 1 };
    if (toJson(next) !== toJson(old)) next.updated = day;
    put(mpath, next);
  }
  res.code = res.problems.length ? 1 : 0;
  return res;
}

function main(): void {
  const { values } = parseArgs({ options: { paper: { type: "string" }, root: { type: "string", default: "." } } });
  if (!values.paper) { console.log("give --paper <year>-<slot>, as 2025-1"); process.exitCode = 1; return; }
  const { year, slot } = parsePaper(values.paper);
  const r = build({ root: values.root!, year, slot });
  console.log(`${year} slot ${slot}: ${r.questions} questions, ${r.passages} passages; ${r.written} files written, ${r.unchanged} left as they were`);
  for (const x of r.problems) console.log(`FAIL ${x}`);
  process.exitCode = r.code;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
