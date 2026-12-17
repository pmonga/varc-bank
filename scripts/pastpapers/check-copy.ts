/**
 * The copy check of the kept key pages (the bank's note 0028), a script of its own, run in every note's gate:
 *
 *   npx tsx scripts/pastpapers/check-copy.ts
 *
 * Every run of eight words in a row of a kept key page (each file in past_papers/raw-keys/, which git ignores) that is not also in the
 * past papers' own read files (past_papers/read/, the papers as CAT set them: text, direction line and choices) must be in no file that git tracks, outside
 * past_papers/raw/ and past_papers/read/. It ends with 0, or with 1 and names each file that holds such a run (never the words).
 * Where past_papers/raw-keys/ is missing or holds no page it says so and ends with 0: a copy without the pages has nothing of them to copy.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse, HTMLElement, TextNode, type Node } from "node-html-parser";
import { SHINGLE } from "../bank/check-records.js";

const RAW_KEYS = join("past_papers", "raw-keys");
const NOT_LOOKED_AT = ["past_papers/raw/", "past_papers/read/"];
const words = (s: string): string[] => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
function shingles(w: string[], n = SHINGLE): string[] { const out: string[] = []; for (let i = 0; i + n <= w.length; i++) out.push(w.slice(i, i + n).join(" ")); return out; }

/** Every word of a kept page, in its order: each text of the page (scripts and styles too), its entities read; and its words with the
 *  tags simply taken out, so that a run is found however the page was cut into elements. */
function pageWords(body: string): string[][] {
  const doc = parse(body, { blockTextElements: { script: true, style: true, noscript: true, pre: true } });
  const parts: string[] = [];
  const go = (n: Node): void => { if (n instanceof TextNode) parts.push(n.text); else if (n instanceof HTMLElement) n.childNodes.forEach(go); };
  go(doc);
  return [words(parts.join(" ")), words(body.replace(/<[^>]*>/g, " "))];
}

/** Every 8-word run of the past papers' read files, as CAT set them: of each question's and passage's text, its direction line, and
 *  its choices; each line apart and the whole together. (check-records' own set leaves the direction line out; this one needs it, since
 *  the key pages print the paper's direction lines too.) */
export function readRuns(root: string): Set<string> {
  const out = new Set<string>();
  const visit = (d: string): void => {
    if (!existsSync(d)) return;
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) { visit(p); continue; }
      if (!f.endsWith(".json")) continue;
      let v: any; try { v = JSON.parse(readFileSync(p, "utf8")); } catch { continue; }
      const texts = [v.text, v.direction, ...(Array.isArray(v.choices) ? v.choices.map((c: any) => c?.text) : [])].filter((x): x is string => typeof x === "string");
      for (const t of texts) { for (const line of t.split("\n")) for (const s of shingles(words(line))) out.add(s); for (const s of shingles(words(t))) out.add(s); }
    }
  };
  visit(join(root, "past_papers", "read"));
  return out;
}

/** The 8-word runs of the kept key pages that the past papers' read files do not hold; null where there is no kept page. */
export function keyPageRuns(root: string): Set<string> | null {
  const dir = join(root, RAW_KEYS);
  if (!existsSync(dir)) return null;
  const files = readdirSync(dir).filter((f) => f.endsWith(".body")).sort();
  if (!files.length) return null;
  const past = readRuns(root), out = new Set<string>();
  for (const f of files) for (const ws of pageWords(readFileSync(join(dir, f), "utf8"))) for (const s of shingles(ws)) if (!past.has(s)) out.add(s);
  return out;
}

export interface CopyResult { code: 0 | 1; problems: string[]; message: string }

export function copyCheck(rootIn: string): CopyResult {
  const root = resolve(rootIn);
  const runs = keyPageRuns(root);
  if (runs === null) return { code: 0, problems: [], message: `no kept key pages in ${RAW_KEYS}: nothing of them to copy; the check ends with 0` };
  const tracked = execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8" }).split("\0").filter(Boolean).sort();
  const problems: string[] = [];
  let looked = 0;
  for (const f of tracked) {
    if (NOT_LOOKED_AT.some((x) => f.startsWith(x))) continue;
    const p = join(root, f);
    if (!existsSync(p) || !statSync(p).isFile()) continue;
    const text = readFileSync(p, "utf8");
    if (text.includes("\0")) continue;
    looked++;
    const n = shingles(words(text)).filter((s) => runs.has(s)).length;
    if (n) problems.push(`${f}: holds eight words in a row of a kept key page (${n} runs)`);
  }
  return { code: problems.length ? 1 : 0, problems, message: `${looked} tracked files looked at (past_papers/raw and past_papers/read left out); ${runs.size} runs of the kept key pages that the read files do not hold; ${problems.length} files hold one` };
}

function main(): void {
  const r = copyCheck(".");
  console.log(r.message);
  for (const x of r.problems) console.log(`FAIL ${x}`);
  process.exitCode = r.code;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
