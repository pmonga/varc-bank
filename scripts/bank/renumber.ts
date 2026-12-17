/**
 * The mend of our paragraph numbers once a passage's direction line is taken out of its text (the bank's note 0005):
 *
 *   npx tsx scripts/bank/renumber.ts --paper 2025-1 [--write]
 *
 * Run after the reader and before the build. A passage lost its direction line when its passage.json still counts that line as its
 * paragraph 1: it has no `direction` field, and its first paragraph is the read file's direction. For each such passage, every
 * paragraph number in its reading.json (`run[].paragraphs`) and in the css.json of each of its questions (`rests_on.paragraphs`) is
 * lowered by one. A number that pointed at the direction line itself is taken out of its list and named: it is mended by hand, by
 * reading the passage. Nothing else of a record is touched. Once the build has written `direction`, a second run lowers nothing.
 *
 * It also lists, by code, every mention of a paragraph by number in our sentences (solution.json, css.json, reading.json: "paragraph
 * 3", "para 3", "P3", "the third paragraph", "the record's third"), and those in checks/<paper>/, which are left as they are. The
 * mentions are mended by hand; this only finds them. Without --write it writes nothing.
 */
import { existsSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { parsePaper, pDir, qDir, readJson, readPaper, toJson, type Paper, type ReadPassage } from "./records.js";

/** A list of paragraph numbers lowered by `by`; a number that falls below 1 pointed at the direction line: it is left out, and named. */
export function lowerParagraphs(nums: number[], by: number): { numbers: number[]; atDirection: number[] } {
  const numbers: number[] = [], atDirection: number[] = [];
  for (const n of nums) (n - by < 1 ? atDirection : numbers).push(n - by < 1 ? n : n - by);
  return { numbers, atDirection };
}

/** Whether a passage's record still counts the read file's direction line as its paragraph 1. */
export function lostDirection(old: any, read: Pick<ReadPassage, "direction">): boolean {
  return !!old && typeof old === "object" && !("direction" in old) && read.direction !== null
    && Array.isArray(old.paragraphs) && old.paragraphs[0] === read.direction;
}

const ORD = "first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|1st|2nd|3rd|[4-9]th";
const WORD = "one|two|three|four|five|six|seven|eight|nine|ten";
const MENTION = new RegExp([
  `\\b(?:record|paper)'s\\s+(?:${ORD})(?:\\s+paragraphs?)?\\b`,
  `\\b(?:${ORD})(?:\\s+(?:and|or|to)\\s+(?:${ORD}))*\\s+(?:paragraphs?|paras?)\\b`,
  `\\b(?:paragraphs?|paras?)\\.?\\s*(?:\\d+|${WORD})\\b(?:\\s*(?:,|and|or|to|-|–)\\s*(?:\\d+|${WORD})\\b)*`,
  `\\bP\\d+\\b`,
].join("|"), "gi");

/** Every mention of a paragraph by number in a text. "P3" is matched in capitals only. */
export function mentions(text: string): string[] {
  return [...text.matchAll(MENTION)].map((m) => m[0]).filter((m) => !/^p\d+$/.test(m));
}

/** Every mention in a JSON value, with the path of the string it is in. */
export function mentionsIn(v: unknown, path = ""): { path: string; phrase: string }[] {
  if (typeof v === "string") return mentions(v).map((phrase) => ({ path, phrase }));
  if (Array.isArray(v)) return v.flatMap((x, i) => mentionsIn(x, `${path}[${i}]`));
  if (v && typeof v === "object") return Object.entries(v).flatMap(([k, x]) => mentionsIn(x, path ? `${path}.${k}` : k));
  return [];
}

export interface RenumberResult {
  shifted: string[]; lowered: number;
  atDirection: { file: string; path: string; number: number }[];
  mentions: { file: string; path: string; phrase: string }[];
  checks: { file: string; path: string; phrase: string }[];
}

export function renumber(o: Paper & { write?: boolean }): RenumberResult {
  const p: Paper = { root: resolve(o.root), year: o.year, slot: o.slot };
  const rel = (x: string): string => relative(p.root, x).split("\\").join("/");
  const r = readPaper(p);
  const res: RenumberResult = { shifted: [], lowered: 0, atDirection: [], mentions: [], checks: [] };
  const lower = (file: string, path: string, nums: unknown): number[] | null => {
    if (!Array.isArray(nums) || nums.some((n) => !Number.isInteger(n))) return null;
    const x = lowerParagraphs(nums as number[], 1);
    res.lowered += x.numbers.length;
    for (const n of x.atDirection) res.atDirection.push({ file, path, number: n });
    return x.numbers;
  };
  for (const x of r.passages) {
    const d = pDir(p, x.n), pj = join(d, "passage.json");
    if (!existsSync(pj) || !lostDirection(readJson(pj), x)) continue;
    res.shifted.push(x.id);
    const rj = join(d, "reading.json");
    if (existsSync(rj)) {
      const g = readJson(rj);
      if (Array.isArray(g.run)) g.run.forEach((part: any, i: number) => { const nums = lower(rel(rj), `run[${i}].paragraphs`, part?.paragraphs); if (nums) part.paragraphs = nums; });
      if (o.write) writeFileSync(rj, toJson(g));
    }
    for (const q of r.questions.filter((y) => y.passage === x.id)) {
      const cj = join(qDir(p, q.number), "css.json");
      if (!existsSync(cj)) continue;
      const c = readJson(cj);
      const nums = lower(rel(cj), "rests_on.paragraphs", c?.rests_on?.paragraphs);
      if (nums) c.rests_on.paragraphs = nums;
      if (o.write) writeFileSync(cj, toJson(c));
    }
  }
  for (const q of r.questions) for (const f of ["solution.json", "css.json"]) {
    const path = join(qDir(p, q.number), f);
    if (existsSync(path)) for (const m of mentionsIn(readJson(path))) res.mentions.push({ file: rel(path), ...m });
  }
  for (const x of r.passages) {
    const path = join(pDir(p, x.n), "reading.json");
    if (existsSync(path)) for (const m of mentionsIn(readJson(path))) res.mentions.push({ file: rel(path), ...m });
  }
  const checks = join(p.root, "checks", `${p.year}-slot${p.slot}`);
  for (const f of ["second-solve.json", "compare.json"]) {
    const path = join(checks, f);
    if (existsSync(path)) for (const m of mentionsIn(readJson(path))) res.checks.push({ file: rel(path), ...m });
  }
  return res;
}

function main(): void {
  const { values } = parseArgs({ options: { paper: { type: "string" }, root: { type: "string", default: "." }, write: { type: "boolean", default: false } } });
  if (!values.paper) { console.log("give --paper <year>-<slot>, as 2025-1"); process.exitCode = 1; return; }
  const { year, slot } = parsePaper(values.paper);
  const r = renumber({ root: values.root!, year, slot, write: values.write });
  console.log(`${year} slot ${slot}: passages that lost their direction line: ${r.shifted.length} (${r.shifted.join(", ") || "none"}); paragraph numbers lowered: ${r.lowered}${values.write ? "" : " (not written: give --write)"}`);
  console.log(`numbers that pointed at the direction line: ${r.atDirection.length}`);
  for (const x of r.atDirection) console.log(`  ${x.file} ${x.path}: ${x.number}`);
  console.log(`mentions of a paragraph by number in our sentences: ${r.mentions.length}`);
  for (const x of r.mentions) console.log(`  ${x.file} ${x.path}: "${x.phrase}"`);
  console.log(`mentions in checks/ (left as they are): ${r.checks.length}`);
  for (const x of r.checks) console.log(`  ${x.file} ${x.path}: "${x.phrase}"`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
