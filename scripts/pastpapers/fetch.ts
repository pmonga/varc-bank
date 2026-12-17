/**
 * The program that fetches past CAT papers (note 0134b in the product's repo; made the bank's own in the bank's note 0001). Run
 * on the dev box, by hand:
 *
 *   ATP_PASTPAPERS_CONTACT='<a contact>' npx tsx scripts/pastpapers/fetch.ts --source <name> --section qa,varc \
 *     --years 2017-2025 [--slots 1-3] --out past_papers [--dry]
 *
 * It writes into this repo's past_papers/ folder, or into a folder outside any git work tree; any other folder is refused.
 *
 * Sources are settings (config/pastpapers.json): a base address, how a year and slot's paper is found from it, how a page is read.
 * Good manners, held here and tested (tests/pastpapers.test.ts):
 *   - robots.txt first; nothing it disallows for us is fetched; a paper's page disallowed stops the run before any is fetched
 *   - one request at a time, `wait_seconds` between them (or the site's Crawl-delay, if longer), a user agent that names us
 *   - no sign-in, no cookie, no gate got around: a page that asks for one is "not open" and skipped
 *   - a 429 stops the run; so does a run of `forbidden_in_a_row` 403s; nothing is retried
 *   - what was kept is not fetched again, so a run can be stopped and taken up
 * What is kept: each answer as it came (raw/: its bytes, address, time, status and headers but no set-cookie; raw/index.jsonl), then one file per
 * question read from it (read/), its pictures (pictures/), and inventory.json, each marked `use: "show as it is"` (the owner, 16 Dec
 * 2026: a past question is shown as it was, with our own solution). The read form never holds the site's solution,
 * explanation, video, hints or own words: read.ts reads only the question's fields. `--dry`: robots.txt only, and the list of what
 * would be fetched, in dry-run.json; nothing else is fetched or written.
 *
 * `--kept-only` (the bank's note 0001): read only what is already kept in raw/, and make no request of any kind, not even robots.txt
 * (the kept robots.txt, the latest, is still obeyed). A page or a picture that is not kept stops the run, which names it. No contact is
 * needed, since nothing is sent. Without the flag, every manner above holds as it was.
 *
 * The second source, for the key (note 0015), by the same client and the same manners:
 *
 *   ATP_PASTPAPERS_CONTACT='<a contact>' npx tsx scripts/pastpapers/fetch.ts --keys <name> --out past_papers/raw-keys \
 *     (--dry | --papers 2025-1,2025-2)
 *
 * robots.txt, its index, and the section's page or pages of each paper that the index links by the rule `choose` (the section is the
 * rule's: the bank's note 0023): nothing else, ever, nothing on another host, and at most `most_requests` in all runs together. An
 * index with no such link for a paper, or more than `pages_a_paper_most`, or a robots.txt that disallows the index or any of the pages,
 * stops the run with nothing more fetched. A page is fetched only for a paper named in --papers, and a named paper is refused, before
 * any request, unless its records are built, pass check-records --solved and are committed: so a solve stays blind. Without --papers
 * only --dry runs (robots.txt and the index). A redirect is followed only to an address on that list. Everything is kept in the
 * source's `folder` (past_papers/raw-keys/), which git ignores: its answers as they came (no set-cookie), index.jsonl, dry-run.json,
 * inventory.json. Nothing is read from those pages here; no key file is written.
 */
import { createHash } from "node:crypto";
import { appendFileSync, existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { parse as parseHtml } from "node-html-parser";
import { readPage, type ReadPaths } from "./read.js";
import { allowed, OPEN, parseRobots, type Robots } from "./robots.js";
import { checkRecords } from "../bank/check-records.js";
import { committed } from "../bank/key.js";
import { parsePaper } from "../bank/records.js";

export const SECTIONS = ["qa", "varc", "dilr"] as const;
export type Section = (typeof SECTIONS)[number];
export const USE = "show as it is";
/** The one folder inside a git work tree the program writes into: the bank's own, at its root. */
export const BANK_FOLDER = "past_papers";

export interface Source {
  base: string; paper: string; slot_word: Record<string, string>; slots: Record<string, number>;
  sections: Record<Section, string[]>; key_official: boolean; read: ReadPaths;
  not_open: { status: number[]; paths: string[]; marks: string[] };
  /** The site's solution fields on a page (its solution, explanation, video, hints). Never read into the form; scripts/pastpapers/check.ts
   * looks at them only to prove that none of their words is in it. */
  site_solution?: string[];
}
/** A second source (note 0015): an index of papers, and the page or pages of a paper's section that print its key. Only robots.txt, the
 * index and the pages chosen from it by `choose` for the papers named are ever fetched, at most `most_requests` in all (every run
 * counted, from its index.jsonl). */
export interface KeySource {
  base: string; index: string; years: [number, number]; slots: Record<string, number>;
  choose: { year: string; slot: string; section: string; not: string };
  folder: string; key_official: boolean; most_requests: number;
  /** The most pages a paper's section may be on (the owner allows more than one: say, the passages on one, the questions that stand
   * alone on another). A paper with no link, or more than this, stops the run before any page is fetched (note 0023). */
  pages_a_paper_most: number;
  not_open: { status: number[]; paths: string[]; marks: string[] };
}
export interface Config { wait_seconds: number; user_agent: string; forbidden_in_a_row: number; redirects_most: number; sources: Record<string, Source>; key_sources: Record<string, KeySource> }
export interface Options { source: string; sections: Section[]; years: number[]; slots: number[] | null; out: string; dry: boolean; contact: string; keptOnly?: boolean }
/** What the program needs of the world; a test gives its own clock. */
export interface World { fetch: typeof fetch; now: () => number; sleep: (ms: number) => Promise<void>; log: (line: string) => void }
export interface Outcome { code: 0 | 2 | 3 | 4; message: string }

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
export const loadConfig = (root = ROOT): Config => JSON.parse(readFileSync(join(root, "config", "pastpapers.json"), "utf8")) as Config;

/** Is this folder, or the nearest folder above it that exists, inside a git work tree? */
export function insideGitTree(folder: string): boolean {
  let d = resolve(folder);
  while (!existsSync(d)) d = dirname(d);
  d = realpathSync(d);
  for (;;) {
    if (existsSync(join(d, ".git"))) return true;
    const up = dirname(d);
    if (up === d) return false;
    d = up;
  }
}

/** A folder as it really is: the nearest part of it that exists, its links followed, and the rest after it. */
function real(folder: string): string {
  let d = resolve(folder), rest = "";
  while (!existsSync(d)) { rest = join(basename(d), rest); d = dirname(d); }
  return join(realpathSync(d), rest);
}

/** May the program write here? The bank's own folder for this source (at `root`, this repo: past_papers/ for the papers,
 * past_papers/raw-keys/ for the key pages), or a folder outside any git work tree. */
export function mayWrite(folder: string, root = ROOT, own = BANK_FOLDER): boolean {
  return real(folder) === join(realpathSync(root), own) || !insideGitTree(folder);
}

/** "2017-2025", "2018,2020" or "2024". */
export function numbers(spec: string): number[] {
  const out: number[] = [];
  for (const part of spec.split(",").map((s) => s.trim()).filter(Boolean)) {
    const m = /^(\d+)(?:-(\d+))?$/.exec(part);
    if (!m) throw new Error(`not a number or a range: ${part}`);
    const a = Number(m[1]), b = Number(m[2] ?? m[1]);
    for (let n = Math.min(a, b); n <= Math.max(a, b); n++) out.push(n);
  }
  return [...new Set(out)];
}

const pick = <T>(byYear: Record<string, T>, year: number): T => byYear[String(year)] ?? byYear.default;
export function paperAddress(s: Source, year: number, slot: number): string {
  return s.base.replace(/\/+$/, "") + s.paper.replace("{year}", String(year)).replace("{slot_word}", pick(s.slot_word, year)).replace("{slot}", String(slot));
}
export function papers(s: Source, o: Pick<Options, "years" | "slots">): { year: number; slot: number; address: string }[] {
  return o.years.flatMap((year) => {
    const most = pick(s.slots, year);
    return (o.slots ?? Array.from({ length: most }, (_, i) => i + 1)).filter((slot) => slot >= 1 && slot <= most)
      .map((slot) => ({ year, slot, address: paperAddress(s, year, slot) }));
  });
}

const hash = (s: string | Buffer): string => createHash("sha256").update(s).digest("hex");
const REFUSED = new Set([403, 429]);

/** One answer of the server, as kept in raw/index.jsonl. */
interface Kept { address: string; at: string; status: number; location: string | null; type: string | null; file: string | null; bytes: number; sha256: string | null; error: string | null }
/** It is final: it will not be fetched again. A refusal, a server's fault or no answer at all is not. */
export const final = (k: Kept): boolean => k.error === null && !REFUSED.has(k.status) && k.status < 500;

/** The headers kept beside an answer: all the site sent, but its cookies (set-cookie, in any case). We never send a cookie back, so
 * keeping one serves nothing (note 0003). */
export const keptHeaders = (h: Headers): Record<string, string> =>
  Object.fromEntries([...h.entries()].filter(([k]) => k.toLowerCase() !== "set-cookie"));

class Stop extends Error {}

/** One request at a time, the wait kept between them, our user agent, no cookie; every answer kept as it came. */
class Client {
  #last: number | null = null;
  #forbidden = 0;
  readonly kept = new Map<string, Kept>();
  requests = 0;
  /** Requests made by earlier runs into the same folder (its index.jsonl): they count against `most`. */
  before = 0;
  constructor(private readonly w: World, private readonly agent: string, public waitMs: number, private readonly raw: string | null, private readonly forbiddenMost: number, private readonly most: number | null = null, private readonly keptOnly = false) {
    if (raw && existsSync(join(raw, "index.jsonl")))
      for (const line of readFileSync(join(raw, "index.jsonl"), "utf8").split("\n").filter(Boolean)) {
        const k = JSON.parse(line) as Kept;
        this.before++;
        if (final(k)) this.kept.set(k.address, k);
      }
  }
  async get(address: string, redirect: RequestRedirect = "manual"): Promise<{ k: Kept; body: Buffer }> {
    if (this.keptOnly) throw new Stop(`not kept: ${address}. A kept-only run makes no request`);
    if (this.most !== null && this.before + this.requests >= this.most) throw new Stop(`the most requests allowed (${this.most}, every run counted) are made: the run stops here`);
    if (this.#last !== null) {
      const due = this.#last + this.waitMs - this.w.now();
      if (due > 0) await this.w.sleep(due);
    }
    this.requests++;
    const at = new Date(this.w.now()).toISOString();
    let k: Kept, body = Buffer.alloc(0);
    try {
      const res = await this.w.fetch(address, { redirect, credentials: "omit", headers: { "user-agent": this.agent, accept: "*/*" } });
      body = Buffer.from(await res.arrayBuffer());
      k = { address, at, status: res.status, location: res.headers.get("location"), type: res.headers.get("content-type"), file: null, bytes: body.length, sha256: hash(body), error: null };
      if (this.raw) {
        const name = `${hash(address).slice(0, 16)}-${at.replace(/[-:.]/g, "")}`;
        writeFileSync(join(this.raw, `${name}.body`), body);
        writeFileSync(join(this.raw, `${name}.json`), JSON.stringify({ ...k, headers: keptHeaders(res.headers) }, null, 1));
        k.file = `${name}.body`;
      }
    } catch (e) {
      k = { address, at, status: 0, location: null, type: null, file: null, bytes: 0, sha256: null, error: String((e as Error).message ?? e) };
    } finally { this.#last = this.w.now(); }
    if (this.raw) appendFileSync(join(this.raw, "index.jsonl"), JSON.stringify(k) + "\n");
    if (final(k)) this.kept.set(address, k);
    if (k.status === 429) throw new Stop(`the site answered 429 (too many requests) at ${address}: the run stops here; nothing is retried`);
    if (k.status === 403) { if (++this.#forbidden >= this.forbiddenMost) throw new Stop(`the site refused ${this.#forbidden} requests in a row (403): the run stops here`); }
    else this.#forbidden = 0;
    return { k, body };
  }
  body(k: Kept): Buffer { return k.file && this.raw ? readFileSync(join(this.raw, k.file)) : Buffer.alloc(0); }
}

type Got = { is: "ok"; k: Kept; body: Buffer } | { is: "not_open" | "missing" | "failed" | "disallowed" | "refused"; why: string };

/** One address, kept or fetched, its redirects followed (each one checked as the first was), sorted into what it turned out to be. */
async function obtain(c: Client, s: Source, robots: Robots, maxHops: number, start: string): Promise<Got> {
  const host = new URL(s.base).host;
  let address = start;
  for (let hop = 0; hop <= maxHops; hop++) {
    const u = new URL(address);
    if (u.host !== host) return { is: "failed", why: "on another host: not fetched" };
    if (s.not_open.paths.some((p) => u.pathname.startsWith(p))) return { is: "not_open", why: "a sign-in or payment address" };
    if (!allowed(robots, u.pathname + u.search)) return { is: "disallowed", why: "robots.txt disallows it" };
    const had = c.kept.get(address);
    const { k, body } = had ? { k: had, body: c.body(had) } : await c.get(address);
    if (k.error) return { is: "failed", why: k.error };
    if (REFUSED.has(k.status)) return { is: "refused", why: `answered ${k.status}` };
    if (s.not_open.status.includes(k.status)) return { is: "not_open", why: `answered ${k.status}` };
    if (k.status >= 300 && k.status < 400 && k.location) { address = new URL(k.location, address).toString(); continue; }
    if (k.status === 404 || k.status === 410) return { is: "missing", why: `answered ${k.status}` };
    if (k.status !== 200) return { is: "failed", why: `answered ${k.status}` };
    return { is: "ok", k, body };
  }
  return { is: "failed", why: "too many redirects" };
}

interface Row { year: number; slot: number; section: Section | "unknown"; page: string; questions: number; with_picture: number; with_key: number; with_official_key: number; not_open: number; unread: number }

const EXT: Record<string, string> = { "image/png": ".png", "image/jpeg": ".jpg", "image/gif": ".gif", "image/webp": ".webp", "image/svg+xml": ".svg" };

export async function run(o: Options, w: World, config: Config = loadConfig(), root = ROOT): Promise<Outcome> {
  const s = config.sources[o.source];
  if (!s) return { code: 2, message: `no source named ${o.source} in config/pastpapers.json` };
  const keptOnly = o.keptOnly === true;
  if (keptOnly && o.dry) return { code: 2, message: "--kept-only and --dry do not go together: a kept-only run makes no request to list" };
  if (!keptOnly && (!o.contact.trim() || /[\r\n]/.test(o.contact))) return { code: 2, message: "the user agent needs a contact: set ATP_PASTPAPERS_CONTACT on the box" };
  const out = resolve(o.out);
  if (!mayWrite(out, root)) return { code: 2, message: `refused: ${out} is inside a git work tree; give this repo's ${BANK_FOLDER}/ or a folder outside any` };
  const agent = config.user_agent.replace("{contact}", o.contact.trim());
  const token = agent.split(/[\s/]/)[0];
  const list = papers(s, o);
  if (keptOnly) {
    // nothing is sent: every page asked for must be kept already, as a final answer, or the run stops here with nothing written
    const raw = join(out, "raw");
    const c = new Client(w, agent, 0, existsSync(raw) ? raw : null, config.forbidden_in_a_row, null, true);
    const missing = list.filter((p) => !c.kept.has(p.address));
    if (missing.length) return { code: 3, message: `kept-only: ${missing.length} of the ${list.length} papers' pages are not kept in ${raw} (${missing.map((p) => `${p.year} slot ${p.slot}`).join(", ")}): nothing read, no request made` };
    const kr = c.kept.get(new URL("/robots.txt", s.base).toString());
    const robots = kr && kr.status === 200 ? parseRobots(c.body(kr).toString("utf8"), token) : OPEN;
    const barred = list.filter((p) => { const u = new URL(p.address); return !allowed(robots, u.pathname + u.search); });
    if (barred.length) return { code: 3, message: `the kept robots.txt disallows ${barred.length} of the papers' pages (${barred.map((p) => `${p.year} slot ${p.slot}`).join(", ")}): nothing read` };
    return readAll(o, w, config, s, c, robots, list.map((p) => ({ ...p, allowed: true, kept_already: true })), out, true);
  }
  mkdirSync(out, { recursive: true });
  const raw = o.dry ? null : join(out, "raw");
  if (raw) mkdirSync(raw, { recursive: true });
  const c = new Client(w, agent, config.wait_seconds * 1000, raw, config.forbidden_in_a_row);

  // robots.txt first, every run
  let robots: Robots;
  try {
    const { k, body } = await c.get(new URL("/robots.txt", s.base).toString(), "follow");
    if (k.error) return { code: 3, message: `robots.txt could not be reached (${k.error}): nothing fetched` };
    if (k.status === 401 || k.status === 403) return { code: 3, message: `robots.txt answered ${k.status}: we take it as all disallowed; nothing fetched` };
    if (k.status >= 500) return { code: 3, message: `robots.txt answered ${k.status}: we take it as all disallowed; nothing fetched` };
    robots = k.status === 200 ? parseRobots(body.toString("utf8"), token) : OPEN;
  } catch (e) {
    if (e instanceof Stop) return { code: 4, message: e.message };
    throw e;
  }
  if (robots.crawlDelaySeconds !== null && robots.crawlDelaySeconds * 1000 > c.waitMs) c.waitMs = robots.crawlDelaySeconds * 1000;
  const marked = list.map((p) => { const u = new URL(p.address); return { ...p, allowed: allowed(robots, u.pathname + u.search), kept_already: c.kept.has(p.address) }; });
  const barred = marked.filter((p) => !p.allowed);

  if (o.dry) {
    const toFetch = marked.filter((p) => p.allowed && !p.kept_already).length;
    const seconds = toFetch * c.waitMs / 1000;
    writeFileSync(join(out, "dry-run.json"), JSON.stringify({
      source: o.source, sections: o.sections, at: new Date(w.now()).toISOString(), user_agent: agent, wait_seconds: c.waitMs / 1000,
      papers: marked, to_fetch: toFetch, seconds_at_least: seconds,
      pictures: "not counted: each picture of the chosen sections is one more request and one more wait",
    }, null, 1));
    for (const p of marked) w.log(`${p.allowed ? "would fetch" : "DISALLOWED "} ${p.year} slot ${p.slot}  ${p.address}`);
    w.log(`${toFetch} paper pages to fetch, at least ${Math.ceil(seconds / 60)} minutes at ${c.waitMs / 1000} s between requests, and one wait more for each picture`);
    if (barred.length) return { code: 3, message: `robots.txt disallows ${barred.length} of the papers' pages: a real run would stop` };
    return { code: 0, message: `dry run: the list is in ${join(out, "dry-run.json")}` };
  }
  if (barred.length) return { code: 3, message: `robots.txt disallows ${barred.length} of the papers' pages (${barred.map((p) => `${p.year} slot ${p.slot}`).join(", ")}): nothing fetched` };
  return readAll(o, w, config, s, c, robots, marked, out, false);
}

/** Each paper's page got (kept, or fetched by the manners above), read, and written; then the inventory. */
async function readAll(o: Options, w: World, config: Config, s: Source, c: Client, robots: Robots, marked: { year: number; slot: number; address: string }[], out: string, keptOnly: boolean): Promise<Outcome> {
  const rows: Row[] = [];
  const pictureFiles = new Map<string, string | null>();
  const labelOf = (label: string | null): Section | null => label === null ? null : SECTIONS.find((x) => s.sections[x]?.includes(label)) ?? null;
  const pictureDir = join(out, "pictures");
  let stopped: string | null = null;

  const picture = async (src: string, page: string): Promise<{ address: string; file: string | null }> => {
    let address: string;
    try { address = new URL(src, page).toString(); } catch { return { address: src, file: null }; }
    if (!pictureFiles.has(address)) {
      const g = await obtain(c, s, robots, config.redirects_most, address);
      if (g.is === "refused") throw new Stop(`a picture was refused (${g.why})`);
      let file: string | null = null;
      if (g.is === "ok") {
        file = `${hash(address).slice(0, 16)}${EXT[(g.k.type ?? "").split(";")[0].trim()] ?? ".bin"}`;
        mkdirSync(pictureDir, { recursive: true });
        writeFileSync(join(pictureDir, file), g.body);
      }
      pictureFiles.set(address, file);
    }
    return { address, file: pictureFiles.get(address) ?? null };
  };

  for (const p of marked) {
    const blank = (section: Row["section"], page: string): Row => ({ year: p.year, slot: p.slot, section, page, questions: 0, with_picture: 0, with_key: 0, with_official_key: 0, not_open: 0, unread: 0 });
    const mine = new Map<Row["section"], Row>(o.sections.map((x) => [x, blank(x, "not reached")]));
    rows.push(...mine.values());
    if (stopped) continue;
    try {
      const g = await obtain(c, s, robots, config.redirects_most, p.address);
      if (g.is !== "ok") {
        for (const r of mine.values()) { r.page = g.is; if (g.is === "not_open") r.not_open = 1; if (g.is === "failed") r.unread = 1; }
        w.log(`${p.year} slot ${p.slot}: ${g.is} (${g.why})`);
        continue;
      }
      const page = readPage(g.body.toString("utf8"), s.read, s.not_open);
      if (page.gated) { for (const r of mine.values()) { r.page = "not_open"; r.not_open = 1; } w.log(`${p.year} slot ${p.slot}: not open (the page asks for a sign-in)`); continue; }
      if (!page.questions.length) { for (const r of mine.values()) { r.page = "unread"; r.unread = 1; } w.log(`${p.year} slot ${p.slot}: no question could be read`); continue; }
      for (const r of mine.values()) r.page = "read";
      const dir = join(out, "read", o.source, String(p.year), `slot${p.slot}`);
      const passagesWritten = new Set<number>();
      const passageId = (i: number): string => `${o.source}-${p.year}-s${p.slot}-p${i}`;
      /** Each passage's questions, by their numbers on the paper: those of the sections asked for that will be written. */
      const passageQuestions = new Map<number, number[]>();
      for (const q of page.questions) {
        const section = labelOf(q.sectionLabel);
        if (q.passage === null || section === null || !o.sections.includes(section) || !Number.isInteger(q.number) || !q.text || !q.kind) continue;
        passageQuestions.set(q.passage, [...(passageQuestions.get(q.passage) ?? []), q.number]);
      }
      for (const q of page.questions) {
        const section = labelOf(q.sectionLabel);
        if (section !== null && !o.sections.includes(section)) continue;
        let row = mine.get(section ?? "unknown");
        if (!row) { row = blank("unknown", "read"); mine.set("unknown", row); rows.push(row); }
        if (section === null || !Number.isInteger(q.number) || !q.text || !q.kind) { row.unread++; continue; }
        const passage = q.passage === null ? null : page.passages[q.passage - 1];
        const pics = [
          ...q.pictures.map((src) => ({ src, in: "question" })),
          ...q.choices.flatMap((ch) => ch.pictures.map((src) => ({ src, in: `choice ${ch.id}` }))),
        ];
        const keptPics = [];
        for (const x of pics) keptPics.push({ ...(await picture(x.src, g.k.address)), in: x.in });
        if (passage && !passagesWritten.has(passage.index)) {
          const pp = [];
          for (const src of passage.pictures) pp.push(await picture(src, g.k.address));
          mkdirSync(join(dir, "passages"), { recursive: true });
          writeFileSync(join(dir, "passages", `p${passage.index}.json`), JSON.stringify({
            use: USE, id: passageId(passage.index), source: o.source, address: g.k.address, fetched_at: g.k.at,
            year: p.year, slot: p.slot, section, questions: passageQuestions.get(passage.index) ?? [], direction: passage.direction, text: passage.text, html: passage.html, pictures: pp,
          }, null, 1));
          passagesWritten.add(passage.index);
        }
        const key = q.kind === "choices" ? q.key : null;
        mkdirSync(join(dir, section), { recursive: true });
        writeFileSync(join(dir, section, `q${String(q.number).padStart(3, "0")}.json`), JSON.stringify({
          use: USE, source: o.source, address: g.k.address, fetched_at: g.k.at,
          year: p.year, slot: p.slot, section, number: q.number, kind: q.kind,
          text: q.text, html: q.html, choices: q.choices.map(({ id, text, html }) => ({ id, text, html })),
          key, key_official: key !== null && s.key_official,
          passage: passage ? passageId(passage.index) : null, direction: q.direction, pictures: keptPics,
        }, null, 1));
        row.questions++;
        if (keptPics.length || (passage?.pictures.length ?? 0) > 0) row.with_picture++;
        if (key !== null) { row.with_key++; if (s.key_official) row.with_official_key++; }
      }
      w.log(`${p.year} slot ${p.slot}: read`);
    } catch (e) {
      if (!(e instanceof Stop)) throw e;
      stopped = e.message;
      for (const r of mine.values()) if (r.page === "not reached" || r.page === "read") r.page = r.page === "read" ? "read, stopped in its pictures" : "refused";
      w.log(stopped);
    }
  }

  writeFileSync(join(out, "inventory.json"), JSON.stringify({
    source: o.source, at: new Date(w.now()).toISOString(), use: USE, ...(keptOnly ? { kept_only: true } : {}), requests: c.requests, stopped, rows,
    totals: rows.reduce((t, r) => ({ questions: t.questions + r.questions, with_picture: t.with_picture + r.with_picture, with_key: t.with_key + r.with_key, with_official_key: t.with_official_key + r.with_official_key, not_open: t.not_open + r.not_open, unread: t.unread + r.unread }),
      { questions: 0, with_picture: 0, with_key: 0, with_official_key: 0, not_open: 0, unread: 0 }),
  }, null, 1));
  for (const r of rows) w.log(`${r.year} slot ${r.slot} ${r.section.padEnd(7)} ${r.page.padEnd(11)} questions ${r.questions}, picture ${r.with_picture}, key ${r.with_key} (official ${r.with_official_key}), not open ${r.not_open}, unread ${r.unread}`);
  if (stopped) return { code: 4, message: keptOnly ? `stopped: ${stopped}. No request was made` : `stopped: ${stopped}. What was kept stays; run the same command later to take it up` };
  return { code: 0, message: `done: ${c.requests} requests${keptOnly ? " (kept-only)" : ""}; the inventory is in ${join(out, "inventory.json")}` };
}

// ---- the second source: the pages that print the key (note 0015; made fit for a section's pages in the bank's note 0023) ----

export interface KeyOptions { source: string; out: string; dry: boolean; contact: string; papers?: string[] | null }
export interface KeyPaper { year: number; slot: number; links: string[]; allowed: boolean }

/** The words of a link: its text, and its path with - _ / . as spaces. */
const linkWords = (text: string, u: URL): string => `${text} ${decodeURIComponent(u.pathname).replace(/[-_/.]+/g, " ")}`.replace(/\s+/g, " ").trim();

/** The index's links on the same host whose words name one year of the source's, one slot of that year, and the section the rule
 * `choose` names, and nothing `not` names (another section, a single question, a solution, a PDF, a video): for each paper, the
 * distinct addresses found. */
export function chooseLinks(html: string, indexAddress: string, s: KeySource): KeyPaper[] {
  const host = new URL(s.base).host;
  const rx = (p: string, g = ""): RegExp => new RegExp(p, "i" + g);
  const byPaper = new Map<string, Set<string>>();
  for (const a of parseHtml(html).querySelectorAll("a[href]")) {
    let u: URL;
    try { u = new URL(a.getAttribute("href") ?? "", indexAddress); } catch { continue; }
    if (u.host !== host || !/^https?:$/.test(u.protocol)) continue;
    u.hash = "";
    const words = linkWords(a.text, u);
    if (!rx(s.choose.section).test(words) || rx(s.choose.not).test(words)) continue;
    const years = new Set([...words.matchAll(rx(s.choose.year, "g"))].map((m) => Number(m[1])));
    const slots = new Set([...words.matchAll(rx(s.choose.slot, "g"))].map((m) => Number(m[1])));
    if (years.size !== 1 || slots.size !== 1) continue;
    const key = `${[...years][0]}-${[...slots][0]}`;
    if (!byPaper.has(key)) byPaper.set(key, new Set());
    byPaper.get(key)!.add(u.toString());
  }
  const out: KeyPaper[] = [];
  for (let year = s.years[0]; year <= s.years[1]; year++)
    for (let slot = 1; slot <= pick(s.slots, year); slot++) out.push({ year, slot, links: [...(byPaper.get(`${year}-${slot}`) ?? [])], allowed: true });
  return out;
}

/** May a paper's key pages be fetched (the bank's note 0023)? Only once its solve is committed: its records are built, nothing under its
 * questions/ and passages/ folders is changed or left out of git, and `check-records.ts --paper <p> --solved` passes. Null if so, else
 * why not. Nothing is fetched to find out. */
export function paperReady(root: string, year: number, slot: number): string | null {
  const p = { root: resolve(root), year, slot };
  const c = committed(p);
  if (!c.ok) return c.why;
  const r = checkRecords({ ...p, solved: true });
  return r.code === 0 ? null : `is not solved (check-records --solved fails: ${r.problems.length} problems)`;
}

/** The papers named by --papers ("2025-1,2025-2"), each one the source's and each ready; or why the run is refused. */
export function namedPapers(spec: string[], s: KeySource, root: string): { ok: { year: number; slot: number }[] } | { refused: string } {
  const ok: { year: number; slot: number }[] = [], refused: string[] = [];
  for (const one of spec.map((x) => x.trim()).filter(Boolean)) {
    let year: number, slot: number;
    try { ({ year, slot } = parsePaper(one)); } catch { refused.push(`${one}: not <year>-<slot>`); continue; }
    if (year < s.years[0] || year > s.years[1] || slot < 1 || slot > pick(s.slots, year)) { refused.push(`${year} slot ${slot}: not a paper of this source`); continue; }
    const why = paperReady(root, year, slot);
    if (why) { refused.push(`${year} slot ${slot} ${why}`); continue; }
    if (!ok.some((p) => p.year === year && p.slot === slot)) ok.push({ year, slot });
  }
  if (!ok.length && !refused.length) refused.push("no paper named");
  return refused.length ? { refused: refused.join("; ") } : { ok };
}

interface KeyRow { year: number; slot: number; page: number; got: "got" | "not got"; why: string | null; status: number | null; bytes: number | null; file: string | null }

export async function runKeys(o: KeyOptions, w: World, config: Config = loadConfig(), root = ROOT): Promise<Outcome> {
  const s = config.key_sources?.[o.source];
  if (!s) return { code: 2, message: `no key source named ${o.source} in config/pastpapers.json` };
  if (!o.contact.trim() || /[\r\n]/.test(o.contact)) return { code: 2, message: "the user agent needs a contact: set ATP_PASTPAPERS_CONTACT on the box" };
  const out = resolve(o.out);
  if (!mayWrite(out, root, s.folder)) return { code: 2, message: `refused: ${out} is inside a git work tree; give this repo's ${s.folder}/ or a folder outside any` };
  if (!(Number.isInteger(s.pages_a_paper_most) && s.pages_a_paper_most >= 1)) return { code: 2, message: "the key source needs pages_a_paper_most, 1 or more" };
  // the papers whose pages may be fetched: only those named, each solved and committed; checked before any request
  let named: { year: number; slot: number }[] = [];
  if (o.papers && o.papers.length) {
    const n = namedPapers(o.papers, s, root);
    if ("refused" in n) return { code: 2, message: `refused, nothing fetched: ${n.refused}. A paper's key pages are fetched only after its solve is committed` };
    named = n.ok;
  } else if (!o.dry) return { code: 2, message: "give --papers (each solved and committed), or --dry: without --papers no paper's page is fetched; nothing fetched" };
  const agent = config.user_agent.replace("{contact}", o.contact.trim());
  const token = agent.split(/[\s/]/)[0];
  const host = new URL(s.base).host;
  const robotsAddress = new URL("/robots.txt", s.base).toString(), indexAddress = new URL(s.index, s.base).toString();
  if (new URL(indexAddress).host !== host) return { code: 2, message: "the index is on another host than the source's base: nothing fetched" };
  mkdirSync(out, { recursive: true });
  const c = new Client(w, agent, config.wait_seconds * 1000, out, config.forbidden_in_a_row, s.most_requests);
  /** All that may be fetched: robots.txt, the index, and (once chosen) the named papers' pages. Nothing else, ever, and nothing on another host. */
  const list = new Set([robotsAddress, indexAddress]);
  const fetchListed = (address: string): Promise<{ k: Kept; body: Buffer }> => {
    if (!list.has(address) || new URL(address).host !== host) throw new Error(`not on the list, not fetched: ${address}`);
    return c.get(address, "manual");
  };
  // a sign-in asked for: by the status, or by a mark on the page, whatever type the page says it is (as the first source's reader does)
  const gated = (k: Kept, body: Buffer): boolean => s.not_open.status.includes(k.status)
    || (body.length > 0 && s.not_open.marks.some((m) => parseHtml(body.toString("utf8")).querySelector(m) !== null));
  const at = (): string => new Date(w.now()).toISOString();
  const dryFile = (papers: KeyPaper[], extra: object): void => writeFileSync(join(out, "dry-run.json"), JSON.stringify({
    source: o.source, at: at(), user_agent: agent, wait_seconds: c.waitMs / 1000, key_official: s.key_official,
    most_requests: s.most_requests, pages_a_paper_most: s.pages_a_paper_most, requests_so_far: c.before + c.requests,
    named: named.map((p) => `${p.year}-${p.slot}`), papers: papers.map((p) => ({ ...p, found: p.links.length })), ...extra,
  }, null, 1));
  const rows: KeyRow[] = [];
  let current: KeyRow | null = null;
  const inventory = (stopped: string | null): void => writeFileSync(join(out, "inventory.json"), JSON.stringify({
    source: o.source, at: at(), key_official: s.key_official, requests: c.requests, requests_all_runs: c.before + c.requests, stopped, rows,
    got: rows.filter((r) => r.got === "got").length,
  }, null, 1));

  try {
    // robots.txt first, every run; a redirect of it is not followed
    const { k, body } = await fetchListed(robotsAddress);
    if (k.error) return { code: 3, message: `robots.txt could not be reached (${k.error}): nothing more fetched` };
    if (k.status === 401 || k.status === 403 || k.status >= 500) return { code: 3, message: `robots.txt answered ${k.status}: we take it as all disallowed; nothing more fetched` };
    if (k.status >= 300 && k.status < 400) return { code: 3, message: `robots.txt answered ${k.status} (a redirect, not followed): nothing more fetched` };
    const robots = k.status === 200 ? parseRobots(body.toString("utf8"), token) : OPEN;
    if (robots.crawlDelaySeconds !== null && robots.crawlDelaySeconds * 1000 > c.waitMs) c.waitMs = robots.crawlDelaySeconds * 1000;
    const iu = new URL(indexAddress);
    if (!allowed(robots, iu.pathname + iu.search)) return { code: 3, message: "robots.txt disallows the index: nothing more fetched" };

    // the index: kept already (by an earlier run), or fetched once
    const had = c.kept.get(indexAddress);
    const idx = had ? { k: had, body: c.body(had) } : await fetchListed(indexAddress);
    if (idx.k.error) return { code: 3, message: `the index could not be reached (${idx.k.error}): nothing more fetched` };
    if (gated(idx.k, idx.body)) return { code: 3, message: "the index asks for a sign-in: nothing more fetched" };
    if (idx.k.status !== 200) return { code: 3, message: `the index answered ${idx.k.status}${idx.k.status >= 300 && idx.k.status < 400 ? " (a redirect, not followed)" : ""}: nothing more fetched` };

    // the section's links, by the rule: 1 to pages_a_paper_most for every paper, each allowed, or nothing more is fetched
    const papers = chooseLinks(idx.body.toString("utf8"), indexAddress, s);
    for (const p of papers) p.allowed = p.links.every((l) => { const u = new URL(l); return allowed(robots, u.pathname + u.search); });
    const badCount = papers.filter((p) => p.links.length < 1 || p.links.length > s.pages_a_paper_most);
    if (badCount.length) {
      dryFile(papers, { to_fetch: 0, stopped: `not 1 to ${s.pages_a_paper_most} links of the section a paper` });
      return { code: 3, message: `the index gives not 1 to ${s.pages_a_paper_most} links of the section a paper (${badCount.map((p) => `${p.year} slot ${p.slot}: ${p.links.length}`).join(", ")}): nothing more fetched` };
    }
    const barred = papers.filter((p) => !p.allowed);
    if (barred.length) {
      dryFile(papers, { to_fetch: 0, stopped: "robots.txt disallows a paper's page" });
      return { code: 3, message: `robots.txt disallows the pages of ${barred.length} of the ${papers.length} papers (${barred.map((p) => `${p.year} slot ${p.slot}`).join(", ")}): nothing more fetched` };
    }
    const mine = papers.filter((p) => named.some((n) => n.year === p.year && n.slot === p.slot));
    for (const p of mine) for (const l of p.links) list.add(l);
    if (o.dry) {
      const toFetch = mine.flatMap((p) => p.links).filter((l) => !c.kept.has(l)).length;
      dryFile(papers, { to_fetch: toFetch, seconds_at_least: toFetch * c.waitMs / 1000 });
      w.log(`dry run: ${papers.length} papers, ${papers.reduce((t, p) => t + p.links.length, 0)} links of the section (${papers.filter((p) => p.links.length > 1).length} papers with more than one), all allowed; ${toFetch} pages to fetch for the papers named; ${c.requests} requests made`);
      return { code: 0, message: `dry run: the list is in ${join(out, "dry-run.json")}` };
    }

    // the named papers' pages, one at a time; a redirect followed only to an address on the list
    for (const p of mine) p.links.forEach((_, i) => rows.push({ year: p.year, slot: p.slot, page: i + 1, got: "not got", why: "not reached", status: null, bytes: null, file: null }));
    const pages = mine.flatMap((p) => p.links);
    for (const [i, first] of pages.entries()) {
      const row = rows[i];
      current = row;
      let address = first;
      for (let hop = 0; ; hop++) {
        const u = new URL(address);
        if (u.host === host && s.not_open.paths.some((x) => u.pathname.startsWith(x))) { row.why = "not open"; break; }
        if (u.host !== host || !list.has(address)) { row.why = "off the list"; break; }
        if (!allowed(robots, u.pathname + u.search)) { row.why = "disallowed"; break; }
        if (hop > config.redirects_most) { row.why = "too many redirects"; break; }
        const kept = c.kept.get(address);
        const { k, body } = kept ? { k: kept, body: c.body(kept) } : await fetchListed(address);
        row.status = k.status;
        if (k.error) { row.why = "no answer"; break; }
        if (k.status >= 300 && k.status < 400 && k.location) { address = new URL(k.location, address).toString(); continue; }
        if (gated(k, body)) { row.why = "not open"; break; }
        if (k.status !== 200) { row.why = String(k.status); break; }
        Object.assign(row, { got: "got", why: null, bytes: k.bytes, file: k.file });
        break;
      }
      w.log(`${row.year} slot ${row.slot} page ${row.page}: ${row.got}${row.why ? ` (${row.why})` : ""}`);
    }
  } catch (e) {
    if (!(e instanceof Stop)) throw e;
    const stopped = e.message;
    // the page whose answer stopped the run is named by that answer; the rest stay "not reached"
    if (current && current.why === "not reached") { const m = /\b(429|403)\b/.exec(stopped); if (m) { current.why = m[1]; current.status = Number(m[1]); } }
    if (rows.length) inventory(stopped);
    w.log(stopped);
    return { code: 4, message: `stopped: ${stopped}. Nothing is tried again in this note` };
  }
  inventory(null);
  return { code: 0, message: `done: ${c.requests} requests; ${rows.filter((r) => r.got === "got").length} of ${rows.length} pages got; the inventory is in ${join(out, "inventory.json")}` };
}

async function main(): Promise<void> {
  const { values } = parseArgs({ options: {
    source: { type: "string" }, keys: { type: "string" }, papers: { type: "string" }, section: { type: "string" }, years: { type: "string" }, slots: { type: "string" }, out: { type: "string" }, dry: { type: "boolean", default: false }, "kept-only": { type: "boolean", default: false },
  } });
  if (values.keys) {
    if (values.source || values.section || values.years || values.slots || values["kept-only"] || !values.out) {
      console.error("usage: ATP_PASTPAPERS_CONTACT=... npx tsx scripts/pastpapers/fetch.ts --keys <name> --out past_papers/raw-keys (--dry | --papers 2025-1,2025-2)");
      process.exitCode = 2; return;
    }
    const r = await runKeys({ source: values.keys, out: values.out, dry: values.dry ?? false, contact: process.env.ATP_PASTPAPERS_CONTACT ?? "", papers: values.papers ? values.papers.split(",") : null },
      { fetch, now: () => Date.now(), sleep: (ms) => new Promise((ok) => setTimeout(ok, ms)), log: (l) => console.log(l) });
    console.log(r.message);
    process.exitCode = r.code; return;
  }
  const sections = (values.section ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  const bad = sections.filter((x) => !(SECTIONS as readonly string[]).includes(x));
  if (!values.source || !sections.length || bad.length || !values.years || !values.out || values.papers) {
    console.error(`usage: ATP_PASTPAPERS_CONTACT=... npx tsx scripts/pastpapers/fetch.ts --source <name> --section ${SECTIONS.join(",")} --years 2017-2025 [--slots 1-3] --out past_papers [--dry | --kept-only]${bad.length ? `\nnot a section: ${bad.join(", ")}` : ""}`);
    process.exitCode = 2; return;
  }
  const r = await run({ source: values.source, sections: sections as Section[], years: numbers(values.years), slots: values.slots ? numbers(values.slots) : null, out: values.out, dry: values.dry ?? false, contact: process.env.ATP_PASTPAPERS_CONTACT ?? "", keptOnly: values["kept-only"] ?? false },
    { fetch, now: () => Date.now(), sleep: (ms) => new Promise((ok) => setTimeout(ok, ms)), log: (l) => console.log(l) });
  console.log(r.message);
  process.exitCode = r.code;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
