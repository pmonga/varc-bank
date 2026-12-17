/**
 * The check of what was read out of the kept pages (the bank's note 0001), run by every later note:
 *
 *   npx tsx scripts/pastpapers/check.ts [--out past_papers] [--source cracku] [--section varc] [--years 2017-2025]
 *
 * It ends with 0 only if all of these hold, and with 1 if any fails (each failure is named):
 *   1. every paper has its count of questions (EXPECTED below), and its question files are numbered 1 to that count;
 *   2. every question file is whole: its number, its text, its choices (two or more, each with an id and words or a picture) or that it
 *      is typed; a key, if any, is one of its choices and marked not official; the passage it names exists, and names it back;
 *   3. no passage is empty: each has words (at least MIN_PASSAGE_WORDS: a shorter block is a direction, not a reading passage), and
 *      at least one question; a typed question (a VARC question that stands alone) has none; each passage has its `direction` (the
 *      paper's line before it, a string on the source's `passage_direction` list, or null), and its text does not begin with a line on
 *      that list (note 0005); and its text holds no two paragraphs in a row that the reader's rule joins (`isCut`: the first ends with no
 *      sentence end, the next begins lower-case; note 0055);
 *   4. no read file holds a word of the site's solution fields. The kept page's solution fields (the source's `site_solution`) are
 *      looked at here by code only, never printed: no run of SHINGLE words from them, that is not also in the paper's own words on
 *      the same page, is in a read file; no read file has a field named for them, or the marks of their place on the page.
 * It prints, for each paper, counts only: questions, passages, questions tied to a passage, questions standing alone, typed, with a key.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { parse, type HTMLElement } from "node-html-parser";
import { loadConfig, numbers, papers, type Config, type Section } from "./fetch.js";
import { cutPairs, textOf } from "./read.js";

/** The questions each paper's section should hold, by year ("default" for the rest). VARC as the note 0001 expected it, and as read. */
export const EXPECTED: Record<string, Record<string, number>> = {
  varc: { "2017": 34, "2018": 34, "2019": 34, "2020": 26, default: 24 },
};
export const MIN_PASSAGE_WORDS = 150;
export const SHINGLE = 8;
/** Field names and marks of the site's solution fields: none may be in a read file. */
const SOLUTION_FIELDS = /^(solution|solutions|explanation|explanations|video|videos|hint|hints)$/i;
const SOLUTION_MARKS = ["solution-body", "data-yt-code", "expl-btn", "View Solution", "Download Solution"];

export interface PaperRow { year: number; slot: number; questions: number; passages: number; tied: number; alone: number; typed: number; with_key: number }
export interface Result { code: 0 | 1; problems: string[]; rows: PaperRow[] }
export interface CheckOptions { out: string; source: string; section: Section; years: number[]; expected?: Record<string, number> }

const words = (s: string): string[] => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
const shingles = (w: string[], n: number): Set<string> => {
  const out = new Set<string>();
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" "));
  return out;
};
/** Every string in a JSON value, and every key, walked. */
function walk(v: unknown, onKey: (k: string) => void, onString: (s: string) => void): void {
  if (typeof v === "string") onString(v);
  else if (Array.isArray(v)) for (const x of v) walk(x, onKey, onString);
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) { onKey(k); walk(x, onKey, onString); }
}
const readJson = (p: string): { ok: true; v: any } | { ok: false; why: string } => {
  try { return { ok: true, v: JSON.parse(readFileSync(p, "utf8")) }; } catch (e) { return { ok: false, why: String((e as Error).message) }; }
};

/** The kept page for an address: the latest final answer of status 200 in raw/index.jsonl. */
function keptPage(out: string, address: string): string | null {
  const index = join(out, "raw", "index.jsonl");
  if (!existsSync(index)) return null;
  let file: string | null = null;
  for (const line of readFileSync(index, "utf8").split("\n").filter(Boolean)) {
    const k = JSON.parse(line) as { address: string; status: number; file: string | null; error: string | null };
    if (k.address === address && k.status === 200 && k.file && !k.error) file = k.file;
  }
  return file && existsSync(join(out, "raw", file)) ? readFileSync(join(out, "raw", file), "utf8") : null;
}

export function check(o: CheckOptions, config: Config = loadConfig()): Result {
  const problems: string[] = [], rows: PaperRow[] = [];
  const s = config.sources[o.source];
  if (!s) return { code: 1, problems: [`no source named ${o.source}`], rows };
  const expected = o.expected ?? EXPECTED[o.section];
  if (!expected) return { code: 1, problems: [`no expected counts for the section ${o.section}`], rows };
  const out = resolve(o.out);

  for (const p of papers(s, { years: o.years, slots: null })) {
    const name = `${p.year} slot ${p.slot}`;
    const dir = join(out, "read", o.source, String(p.year), `slot${p.slot}`);
    const qdir = join(dir, o.section), pdir = join(dir, "passages");
    const want = expected[String(p.year)] ?? expected.default;
    const row: PaperRow = { year: p.year, slot: p.slot, questions: 0, passages: 0, tied: 0, alone: 0, typed: 0, with_key: 0 };
    rows.push(row);
    const qfiles = existsSync(qdir) ? readdirSync(qdir).filter((f) => f.endsWith(".json")).sort() : [];
    const pfiles = existsSync(pdir) ? readdirSync(pdir).filter((f) => f.endsWith(".json")).sort() : [];
    row.questions = qfiles.length;
    // 1. the count
    if (qfiles.length !== want) problems.push(`${name}: ${qfiles.length} questions, ${want} expected`);
    const wantNames = Array.from({ length: want }, (_, i) => `q${String(i + 1).padStart(3, "0")}.json`);
    const missing = wantNames.filter((f) => !qfiles.includes(f)), extra = qfiles.filter((f) => !wantNames.includes(f));
    if (missing.length) problems.push(`${name}: no file for ${missing.join(", ")}`);
    if (extra.length) problems.push(`${name}: files beyond the count: ${extra.join(", ")}`);

    // the passages, as written
    const passages = new Map<string, { file: string; v: any }>();
    for (const f of pfiles) {
      const r = readJson(join(pdir, f));
      if (!r.ok) { problems.push(`${name} ${f}: not readable (${r.why})`); continue; }
      if (typeof r.v.id !== "string" || !r.v.id) { problems.push(`${name} ${f}: a passage without an id`); continue; }
      passages.set(r.v.id, { file: f, v: r.v });
    }
    const named = new Map<string, number[]>();
    const all: { file: string; v: unknown }[] = [];

    // 2. each question whole
    for (const f of qfiles) {
      const r = readJson(join(qdir, f));
      if (!r.ok) { problems.push(`${name} ${f}: not readable (${r.why})`); continue; }
      const q = r.v;
      all.push({ file: `${o.section}/${f}`, v: q });
      const at = `${name} ${o.section} ${f}`;
      if (!Number.isInteger(q.number) || `q${String(q.number).padStart(3, "0")}.json` !== f) problems.push(`${at}: its number is not ${f}'s`);
      if (q.year !== p.year || q.slot !== p.slot || q.section !== o.section) problems.push(`${at}: its year, slot or section is not its folder's`);
      if (q.use !== "show as it is") problems.push(`${at}: not marked "show as it is"`);
      if (typeof q.text !== "string" || !words(q.text).length) problems.push(`${at}: no text`);
      if (q.kind === "choices") {
        const cs = Array.isArray(q.choices) ? q.choices : [];
        if (cs.length < 2) problems.push(`${at}: kind choices, but ${cs.length} choices`);
        const ids = cs.map((c: any) => c?.id);
        if (ids.some((id: unknown) => typeof id !== "string" || !id) || new Set(ids).size !== ids.length) problems.push(`${at}: a choice without an id of its own`);
        const picOf = (c: any): boolean => (Array.isArray(q.pictures) ? q.pictures : []).some((x: any) => x?.in === `choice ${c.id}`);
        if (cs.some((c: any) => !(typeof c?.text === "string" && words(c.text).length) && !picOf(c))) problems.push(`${at}: a choice with no words and no picture`);
        if (q.key !== null && q.key !== undefined && !ids.includes(q.key)) problems.push(`${at}: its key is not one of its choices`);
      } else if (q.kind === "typed") {
        row.typed++;
        if (Array.isArray(q.choices) && q.choices.length) problems.push(`${at}: typed, but with choices`);
        if (q.key !== null && q.key !== undefined) problems.push(`${at}: typed, but with a key from the choices`);
      } else problems.push(`${at}: neither choices nor typed`);
      if (q.key !== null && q.key !== undefined) { row.with_key++; if (q.key_official !== false && !s.key_official) problems.push(`${at}: a key not marked not official`); }
      if (q.passage === null) row.alone++;
      else if (typeof q.passage !== "string") problems.push(`${at}: its passage is neither null nor an id`);
      else {
        row.tied++;
        if (!passages.has(q.passage)) problems.push(`${at}: names the passage ${q.passage}, which is not there`);
        named.set(q.passage, [...(named.get(q.passage) ?? []), q.number]);
        if (q.kind === "typed") problems.push(`${at}: typed, yet tied to a passage`);
      }
    }

    // 3. each passage: words, its questions, named back
    row.passages = passages.size;
    for (const [id, { file, v }] of passages) {
      all.push({ file: `passages/${file}`, v });
      const at = `${name} passage ${file}`;
      const n = typeof v.text === "string" ? words(v.text).length : 0;
      if (n === 0) problems.push(`${at}: empty`);
      else if (n < MIN_PASSAGE_WORDS) problems.push(`${at}: ${n} words, fewer than ${MIN_PASSAGE_WORDS}: a direction, not a reading passage`);
      const mine = (named.get(id) ?? []).sort((a, b) => a - b);
      if (!mine.length) problems.push(`${at}: no question names it`);
      const onList = (t: string): boolean => (s.read.passage_direction ?? []).some((rx) => new RegExp(rx, "i").test(t));
      if (!("direction" in v) || (v.direction !== null && typeof v.direction !== "string")) problems.push(`${at}: its direction is neither null nor a string`);
      else if (typeof v.direction === "string" && !v.direction.split("\n").every(onList)) problems.push(`${at}: its direction is not lines on the direction list`);
      if (typeof v.text === "string" && onList(v.text.split("\n")[0])) problems.push(`${at}: its text begins with a line on the direction list`);
      const cuts = typeof v.text === "string" ? cutPairs(v.text) : [];
      if (cuts.length) problems.push(`${at}: its text holds a paragraph cut mid-sentence, not joined: paragraphs ${cuts.map((k) => `${k}/${k + 1}`).join(", ")}`);
      const listed = Array.isArray(v.questions) ? [...v.questions].sort((a: number, b: number) => a - b) : null;
      if (!listed || listed.join(",") !== mine.join(",")) problems.push(`${at}: its list of questions is not the questions that name it`);
    }

    // 4. none of the site's solution words
    for (const { file, v } of all) walk(v, (k) => { if (SOLUTION_FIELDS.test(k)) problems.push(`${name} ${file}: a field named ${k}`); },
      (str) => { for (const m of SOLUTION_MARKS) if (str.includes(m)) problems.push(`${name} ${file}: holds a mark of the site's solution fields`); });
    const address = (all.find((x) => typeof (x.v as any)?.address === "string")?.v as any)?.address as string | undefined;
    if (!all.length) continue;
    if (!address) { problems.push(`${name}: no address to find its kept page by`); continue; }
    const html = keptPage(out, address);
    if (html === null) { problems.push(`${name}: its kept page is not in raw/: the solution words cannot be checked`); continue; }
    const d = parse(html);
    const sel = s.site_solution ?? [];
    const solNodes = sel.flatMap((x) => d.querySelectorAll(x));
    if (!solNodes.length) { problems.push(`${name}: no solution field found on its kept page (site_solution): the check cannot be made`); continue; }
    const inSolution = (n: HTMLElement): boolean => sel.some((x) => n.closest(x) !== null);
    const paper = [s.read.text, s.read.choice_text, s.read.passage].flatMap((x) => d.querySelectorAll(x.split("@")[0])).filter((n) => !inSolution(n));
    const own = new Set<string>(), ownJoined = ` ${paper.map((n) => words(textOf(n)).join(" ")).join(" | ")} `;
    for (const n of paper) for (const x of shingles(words(textOf(n)), SHINGLE)) own.add(x);
    const long = new Set<string>(), short: string[] = [];
    for (const n of solNodes) {
      const w = words(textOf(n));
      if (w.length >= SHINGLE) { for (const x of shingles(w, SHINGLE)) if (!own.has(x)) long.add(x); }
      else if (w.length >= 4 && !ownJoined.includes(` ${w.join(" ")} `)) short.push(w.join(" "));
    }
    for (const { file, v } of all) {
      const strs: string[] = [];
      walk(v, () => {}, (x) => { if (!/^https?:\/\//.test(x)) strs.push(x); });
      const joined = ` ${strs.map((x) => words(x.replace(/<[^>]*>/g, " ")).join(" ")).join(" | ")} `;
      const mine = shingles(joined.split(" ").filter(Boolean), SHINGLE);
      const hits = [...mine].filter((x) => long.has(x)).length + short.filter((x) => joined.includes(` ${x} `)).length;
      if (hits) problems.push(`${name} ${file}: holds words of the site's solution fields (${hits} runs)`);
    }
  }
  return { code: problems.length ? 1 : 0, problems, rows };
}

function main(): void {
  const { values } = parseArgs({ options: { out: { type: "string", default: "past_papers" }, source: { type: "string", default: "cracku" }, section: { type: "string", default: "varc" }, years: { type: "string", default: "2017-2025" } } });
  const r = check({ out: values.out!, source: values.source!, section: values.section as Section, years: numbers(values.years!) });
  const t = { questions: 0, passages: 0, tied: 0, alone: 0, typed: 0, with_key: 0 };
  console.log("paper         questions passages tied alone typed key");
  for (const x of r.rows) {
    console.log(`${x.year} slot ${x.slot}   ${String(x.questions).padStart(9)} ${String(x.passages).padStart(8)} ${String(x.tied).padStart(4)} ${String(x.alone).padStart(5)} ${String(x.typed).padStart(5)} ${String(x.with_key).padStart(3)}`);
    for (const k of Object.keys(t) as (keyof typeof t)[]) t[k] += x[k];
  }
  console.log(`total         ${String(t.questions).padStart(9)} ${String(t.passages).padStart(8)} ${String(t.tied).padStart(4)} ${String(t.alone).padStart(5)} ${String(t.typed).padStart(5)} ${String(t.with_key).padStart(3)}`);
  for (const p of r.problems) console.log(`FAIL ${p}`);
  console.log(r.code === 0 ? `all checks pass (${r.rows.length} papers)` : `${r.problems.length} problems`);
  process.exitCode = r.code;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
