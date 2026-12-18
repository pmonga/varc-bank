/**
 * The bank's note 0001: reading the kept pages with no request made (`--kept-only`), the reader's VARC layout, and the check of what
 * was read (scripts/pastpapers/check.ts). Every word of the page here is made up; the layout is the source's, and the reading rules
 * are the real ones from config/pastpapers.json. No site is started: any request at all fails a test.
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { check } from "../scripts/pastpapers/check.js";
import { loadConfig, paperAddress, run, type Config, type Options, type World } from "../scripts/pastpapers/fetch.js";
import { cutPairs, joinCut, passageDirection, readPage } from "../scripts/pastpapers/read.js";

const REPO = resolve(import.meta.dirname, "..");
const REAL = loadConfig(REPO);
const NAME = Object.keys(REAL.sources)[0];
const BASE = "http://made-up-site.invalid";
const config = (): Config => ({ ...REAL, sources: { [NAME]: { ...REAL.sources[NAME], base: BASE, slot_word: { default: "slot" }, slots: { default: 2 } } } });
const solution = (n: number): string => `Made-up site solution words that explain question number ${n} at some length here`;

// ---- a made-up paper in the source's layout ----
type Q = { n: number; text: string; choices?: string[]; key?: number; img?: string };
type Block = { block?: string; qs: Q[] };
const article = (q: Q): string => `
<article class="bg-white" data-qid="${9000 + q.n}" data-question-index="${q.n}">
  <a href="/made-up-${q.n}" class="inline-flex">Question ${q.n}</a>
  <div class="question-text mt-5"><div>${q.text}${q.img ? `<img src="${q.img}">` : ""}</div></div>
  ${q.choices ? `<div class="options-box mt-5" id="options${q.n}" data-qid="${q.n}"${q.key ? ` data-answer="${q.key}"` : ""}>
    ${q.choices.map((c, i) => `<button type="button" data-option="${i + 1}" class="option-button"><span class="opt-no"><span>${"ABCD"[i]}</span></span><div class="option-content"><p>${c}</p></div></button>`).join("\n")}
  </div>` : `<div class="answer-box mt-5"><input id="answer${q.n}" type="text" readonly="true"><button class="tita-btn login-required">Submit</button></div>`}
  <div class="mt-5 flex"><button type="button" class="expl-btn">View Solution</button></div>
</article>
<div class="hidden" id="explanation${q.n}"><div class="flex"><span>Solution</span><a href="/downloads/1">Download Solution PDF</a></div>
  <div class="mt-4 solution-body"><p>${solution(q.n)}</p></div></div>`;
const page = (secs: { label: string; blocks: Block[] }[]): string => {
  const palette = `<div class="palette-accordion">${secs.map((s, i) => `<div><label for="p${i}"><span>${s.label}</span></label><div>${s.blocks.flatMap((b) => b.qs).map((q) => `<a data-question-target="${q.n}">${q.n}</a>`).join("")}</div></div>`).join("")}</div>`;
  const main = secs.flatMap((s) => s.blocks).map((b) => `${b.block !== undefined ? `<div class="bg-white"><button class="instructions-toggle"><span>Instructions</span></button><div class="instructions-body px-5 py-5">${b.block}</div></div>` : ""}${b.qs.map(article).join("\n")}`).join("\n");
  return `<!doctype html><html><body>${palette}<div class="grid"><div class="space-y-5">${main}</div></div></body></html>`;
};
const four = (w: string): string[] => [1, 2, 3, 4].map((i) => `${w} choice ${i}`);
const para = (k: number): string => Array.from({ length: 60 }, (_, i) => `made${k}up${i}`).join(" ") + ".";
const PASSAGE_HTML = `<p><strong>Made-up line before the passage:</strong></p><p>${para(1)}</p><p>${para(2)}</p><p>${para(3)}</p>`;
const JUMBLE = `<p>Made-up direction of a jumble.<br>1. Made-up first sentence.<br>2. Made-up second sentence.<br>3. Made-up third sentence.<br>4. Made-up fourth sentence.</p>`;
const DIRECTION = "The four sentences (labelled 1, 2, 3, 4) given below, when properly sequenced would yield a coherent paragraph. Made-up rest of the direction.";
/** VARC: two questions standing alone, one under a direction, then a passage (its paragraphs run together in the source) with three
 * questions; LRDI: a question with no block of its own after the passage (it must not be given the passage); Quant: one alone. */
const PAPER = page([
  { label: "VARC", blocks: [
    { block: "<p>For the following questions answer them individually</p>", qs: [{ n: 1, text: JUMBLE }, { n: 2, text: "<p>Made-up summary question.</p>", choices: four("s") }] },
    { block: `<p>${DIRECTION}</p>`, qs: [{ n: 3, text: "<p>1. Made-up A.</p><p>2. Made-up B.</p><p>3. Made-up C.</p><p>4. Made-up D.</p>" }] },
    { block: PASSAGE_HTML, qs: [4, 5, 6].map((n) => ({ n, text: `<p>Made-up reading question ${n}?</p>`, choices: four(`r${n}`), ...(n === 4 ? { key: 2 } : {}) })) },
  ] },
  { label: "LRDI", blocks: [{ qs: [{ n: 7, text: "<p>Made-up set question with no block of its own.</p>", choices: four("d") }] }] },
  { label: "Quant", blocks: [{ block: "<p>For the following questions answer them individually</p>", qs: [{ n: 8, text: "<p>Made-up: 2 + 2?</p>", choices: ["3", "4", "5", "6"] }] }] },
]);

// ---- a kept folder: raw/ as the program keeps it ----
function keptFolder(pages: { slot: number; html: string }[], robots = "User-agent: *\nDisallow: /login/*\n"): string {
  const out = join(mkdtempSync(join(tmpdir(), "atp-test-")), "papers"), raw = join(out, "raw");
  mkdirSync(raw, { recursive: true });
  const lines: string[] = [];
  const keep = (address: string, body: string, type: string, i: number): void => {
    const file = `made-up-${i}.body`, at = `2026-12-16T03:0${i}:00.000Z`;
    writeFileSync(join(raw, file), body);
    lines.push(JSON.stringify({ address, at, status: 200, location: null, type, file, bytes: Buffer.byteLength(body), sha256: null, error: null }));
  };
  keep(`${BASE}/robots.txt`, robots, "text/plain", 0);
  pages.forEach((p, i) => keep(paperAddress(config().sources[NAME], 2030, p.slot), p.html, "text/html; charset=utf-8", i + 1));
  writeFileSync(join(raw, "index.jsonl"), lines.join("\n") + "\n");
  return out;
}

/** A world in which any request fails the test: its fetch, and the global fetch too. */
function noRequests(): World & { asked: string[]; sleeps: number[] } {
  const asked: string[] = [], sleeps: number[] = [];
  const fail = (async (input: unknown) => { asked.push(String(input)); throw new Error(`a request was made: ${String(input)}`); }) as typeof fetch;
  vi.stubGlobal("fetch", fail);
  return { fetch: fail, now: () => Date.UTC(2026, 11, 17, 10), sleep: async (ms) => { sleeps.push(ms); }, log: () => {}, asked, sleeps };
}
afterEach(() => { vi.unstubAllGlobals(); });
const opts = (o: Partial<Options>): Options => ({ source: NAME, sections: ["varc"], years: [2030], slots: [1], out: "", dry: false, contact: "", keptOnly: true, ...o });
const json = (p: string): any => JSON.parse(readFileSync(p, "utf8"));

describe("the reader, on the VARC layout", () => {
  const r = readPage(PAPER, REAL.sources[NAME].read, REAL.sources[NAME].not_open);
  const q = (n: number) => r.questions.find((x) => x.number === n)!;

  it("a passage is held once, and only the questions after it in its section are tied to it", () => {
    expect(r.passages).toHaveLength(1);
    expect([1, 2, 3, 4, 5, 6, 7, 8].map((n) => q(n).passage)).toEqual([null, null, null, 1, 1, 1, null, null]);
  });
  it("a block that says the questions stand alone is not a passage, and nothing of it is kept; a direction is kept on its questions", () => {
    expect(r.passages.some((p) => /individually/.test(p.text))).toBe(false);
    expect(q(1).direction).toBeNull();
    expect(q(3).direction).toBe(DIRECTION);
  });
  it("paragraphs are kept apart, even when the page's source runs them together", () => {
    expect(PASSAGE_HTML).not.toMatch(/<\/p>\s+<p>/);
    expect(r.passages[0].text.split("\n")).toEqual(["Made-up line before the passage:", para(1), para(2), para(3)]);
  });
  it("sentences to put in order: whole, each on its line, in the order the page gives them; the answer typed", () => {
    expect(q(1).kind).toBe("typed");
    expect(q(1).text.split("\n")).toEqual(["Made-up direction of a jumble.", "1. Made-up first sentence.", "2. Made-up second sentence.", "3. Made-up third sentence.", "4. Made-up fourth sentence."]);
    expect(q(3).text.split("\n")).toEqual(["1. Made-up A.", "2. Made-up B.", "3. Made-up C.", "4. Made-up D."]);
  });
});

describe("--kept-only: the kept pages read, no request made", () => {
  it("(a) a run over kept pages makes no request of any kind, robots.txt included, and needs no contact", async () => {
    const out = keptFolder([{ slot: 1, html: PAPER }]), w = noRequests();
    const r = await run(opts({ out }), w, config());
    expect(r.code, r.message).toBe(0);
    expect(w.asked).toEqual([]);
    expect(w.sleeps).toEqual([]);
    const inv = json(join(out, "inventory.json"));
    expect(inv).toMatchObject({ kept_only: true, requests: 0, stopped: null });
    expect(inv.rows).toEqual([{ year: 2030, slot: 1, section: "varc", page: "read", questions: 6, with_picture: 0, with_key: 1, with_official_key: 0, not_open: 0, unread: 0 }]);
    const dir = join(out, "read", NAME, "2030", "slot1");
    expect(readdirSync(join(dir, "varc")).sort()).toEqual(["q001.json", "q002.json", "q003.json", "q004.json", "q005.json", "q006.json"]);
    expect(readdirSync(join(dir, "passages"))).toEqual(["p1.json"]);
    expect(json(join(dir, "passages", "p1.json"))).toMatchObject({ id: `${NAME}-2030-s1-p1`, section: "varc", questions: [4, 5, 6], fetched_at: "2026-12-16T03:01:00.000Z" });
    expect(json(join(dir, "varc", "q004.json"))).toMatchObject({ passage: `${NAME}-2030-s1-p1`, key: "2", key_official: false, direction: null });
    expect(json(join(dir, "varc", "q003.json"))).toMatchObject({ kind: "typed", passage: null, direction: DIRECTION });
    // the raw folder is as it was: nothing added
    expect(readdirSync(join(out, "raw")).sort()).toEqual(["index.jsonl", "made-up-0.body", "made-up-1.body"]);
  });

  it("(b) a page not kept: the run stops before reading, names the paper, and makes no request", async () => {
    const out = keptFolder([{ slot: 1, html: PAPER }]), w = noRequests();
    const r = await run(opts({ out, slots: [1, 2] }), w, config());
    expect(r.code).toBe(3);
    expect(r.message).toMatch(/not kept/);
    expect(r.message).toMatch(/2030 slot 2/);
    expect(r.message).not.toMatch(/2030 slot 1/);
    expect(w.asked).toEqual([]);
    expect(existsSync(join(out, "read"))).toBe(false);
    expect(existsSync(join(out, "inventory.json"))).toBe(false);
    // nothing kept at all: the same
    const empty = join(mkdtempSync(join(tmpdir(), "atp-test-")), "papers");
    const r2 = await run(opts({ out: empty }), w, config());
    expect(r2.code).toBe(3);
    expect(w.asked).toEqual([]);
  });

  it("a picture not kept: the run stops and names it; no request", async () => {
    const withPicture = page([{ label: "VARC", blocks: [{ block: PASSAGE_HTML, qs: [{ n: 1, text: "<p>Made-up?</p>", choices: four("p"), img: "/media/uploads/made-up.png" }] }] }]);
    const out = keptFolder([{ slot: 1, html: withPicture }]), w = noRequests();
    const r = await run(opts({ out }), w, config());
    expect(r.code).toBe(4);
    expect(r.message).toMatch(/not kept: .*made-up\.png/);
    expect(w.asked).toEqual([]);
  });

  it("the kept robots.txt is still obeyed; and --kept-only goes with no --dry", async () => {
    const out = keptFolder([{ slot: 1, html: PAPER }], "User-agent: *\nDisallow: /cat-\n"), w = noRequests();
    const r = await run(opts({ out }), w, config());
    expect(r.code).toBe(3);
    expect(r.message).toMatch(/kept robots\.txt disallows/);
    expect((await run(opts({ out, dry: true }), w, config())).code).toBe(2);
    expect(w.asked).toEqual([]);
  });
});

describe("scripts/pastpapers/check.ts", () => {
  /** A made-up bank, read by a kept-only run: one paper, six VARC questions. */
  async function bank(): Promise<string> {
    const out = keptFolder([{ slot: 1, html: PAPER }]);
    expect((await run(opts({ out }), noRequests(), config())).code).toBe(0);
    return out;
  }
  const checkIt = (out: string) => check({ out, source: NAME, section: "varc", years: [2030], expected: { default: 6 } }, { ...config(), sources: { [NAME]: { ...config().sources[NAME], slots: { default: 1 } } } });
  const broken = (good: string, change: (dir: string) => void): string => {
    const copy = join(mkdtempSync(join(tmpdir(), "atp-test-")), "papers");
    cpSync(good, copy, { recursive: true });
    change(join(copy, "read", NAME, "2030", "slot1"));
    return copy;
  };
  const edit = (p: string, f: (v: any) => void): void => { const v = json(p); f(v); writeFileSync(p, JSON.stringify(v)); };

  it("(d) ends with 0 on a bank read whole; and with 1 on each broken case", async () => {
    const good = await bank();
    const ok = checkIt(good);
    expect(ok.problems).toEqual([]);
    expect(ok.code).toBe(0);
    expect(ok.rows).toEqual([{ year: 2030, slot: 1, questions: 6, passages: 1, tied: 3, alone: 3, typed: 2, with_key: 1 }]);
    const cases: [string, (dir: string) => void, RegExp][] = [
      ["a count off", (d) => rmSync(join(d, "varc", "q006.json")), /5 questions, 6 expected/],
      ["a question with no text", (d) => edit(join(d, "varc", "q002.json"), (v) => { v.text = " "; }), /no text/],
      ["a question with no number", (d) => edit(join(d, "varc", "q002.json"), (v) => { delete v.number; }), /number/],
      ["choices missing", (d) => edit(join(d, "varc", "q002.json"), (v) => { v.choices = []; }), /0 choices/],
      ["neither choices nor typed", (d) => edit(join(d, "varc", "q001.json"), (v) => { v.kind = null; }), /neither choices nor typed/],
      ["a passage named that is not there", (d) => edit(join(d, "varc", "q005.json"), (v) => { v.passage = `${NAME}-2030-s1-p9`; }), /not there/],
      ["a passage file gone", (d) => rmSync(join(d, "passages", "p1.json")), /not there/],
      ["an empty passage", (d) => edit(join(d, "passages", "p1.json"), (v) => { v.text = ""; }), /empty/],
      ["a direction held as a passage", (d) => edit(join(d, "passages", "p1.json"), (v) => { v.text = "For the following questions answer them individually"; }), /a direction, not a reading passage/],
      ["a typed question tied to a passage", (d) => edit(join(d, "varc", "q001.json"), (v) => { v.passage = `${NAME}-2030-s1-p1`; }), /typed, yet tied/],
      ["the site's solution words in a question", (d) => edit(join(d, "varc", "q002.json"), (v) => { v.text += ` ${solution(2)}`; }), /words of the site's solution fields/],
      ["the site's solution words in a passage's html", (d) => edit(join(d, "passages", "p1.json"), (v) => { v.html += `<p>${solution(5)}</p>`; }), /words of the site's solution fields/],
      ["a field named for the solution", (d) => edit(join(d, "varc", "q004.json"), (v) => { v.explanation = "made up"; }), /a field named explanation/],
      ["a mark of the solution's place", (d) => edit(join(d, "varc", "q004.json"), (v) => { v.html += '<button class="expl-btn">View Solution</button>'; }), /mark of the site's solution fields/],
    ];
    for (const [what, change, why] of cases) {
      const r = checkIt(broken(good, change));
      expect(r.code, what).toBe(1);
      expect(r.problems.join("\n"), what).toMatch(why);
    }
  });

  it("the command ends with 1 when the bank is not whole", () => {
    const empty = join(mkdtempSync(join(tmpdir(), "atp-test-")), "papers");
    mkdirSync(empty);
    const r = spawnSync(process.execPath, ["--import", "tsx", join(REPO, "scripts", "pastpapers", "check.ts"), "--out", empty, "--years", "2025"], { cwd: REPO, encoding: "utf8" });
    expect(r.status).toBe(1);
    expect(r.stdout).toMatch(/0 questions, 24 expected/);
  }, 60_000);

  it("ends with 0 on this bank's past_papers/, as read", () => {
    const r = check({ out: join(REPO, "past_papers"), source: NAME, section: "varc", years: Array.from({ length: 9 }, (_, i) => 2017 + i) });
    expect(r.problems).toEqual([]);
    expect(r.rows.reduce((t, x) => t + x.questions, 0)).toBe(642);
  }, 120_000);
});

// ---- note 0005: the paper's direction line taken out of the passage; a made-up list, so no real direction line is in this file ----
const LINE = "Made-up direction line: a passage follows, with its questions.";
const LINE2 = "Made-up heading:";
const LIST = ["^Made-up direction line: a passage follows, with its questions\\.$", "^Made-up heading:$"];
const withList = (): Config => { const c = config(); const s = c.sources[NAME]; return { ...c, sources: { [NAME]: { ...s, read: { ...s.read, passage_direction: LIST } } } }; };
const DIRECTED = page([{ label: "VARC", blocks: [
  { block: `<p><strong>${LINE}</strong></p><p>${para(1)}</p><p>${para(2)}</p><p>${para(7)}</p>`, qs: [1, 2].map((n) => ({ n, text: `<p>Made-up reading question ${n}?</p>`, choices: four(`r${n}`) })) },
  { block: `<p>${LINE}</p><p>${LINE2}</p><p>${para(3)}</p><p>${para(4)}</p><p>${para(8)}</p>`, qs: [3].map((n) => ({ n, text: `<p>Made-up reading question ${n}?</p>`, choices: four(`r${n}`) })) },
  { block: `<p>${para(5)}</p><p>${para(6)}</p><p>${para(9)}</p>`, qs: [4].map((n) => ({ n, text: `<p>Made-up reading question ${n}?</p>`, choices: four(`r${n}`) })) },
] }]);

describe("the direction line out of the passage (note 0005)", () => {
  it("(a) the reader puts a listed direction line into direction and leaves it out of text; a passage with none keeps its text whole", () => {
    const s = withList().sources[NAME];
    const r = readPage(DIRECTED, s.read, s.not_open);
    expect(r.passages.map((x) => x.direction)).toEqual([LINE, `${LINE}\n${LINE2}`, null]);
    expect(r.passages[0].text.split("\n")).toEqual([para(1), para(2), para(7)]);
    expect(r.passages[1].text.split("\n")).toEqual([para(3), para(4), para(8)]);
    expect(r.passages[2].text.split("\n")).toEqual([para(5), para(6), para(9)]);
    expect(r.passages[0].html).toContain(LINE); // the page's block is kept whole in html
    // the source's own layout, under the real list: its made-up first line is not on it, so the text is whole
    const real = readPage(PAPER, REAL.sources[NAME].read, REAL.sources[NAME].not_open);
    expect(real.passages[0].direction).toBeNull();
    expect(real.passages[0].text.split("\n")[0]).toBe("Made-up line before the passage:");
  });
  it("(a) by the list only: a line not on it, a line on it later in the block, or a block that is only the line, keeps the text whole", () => {
    expect(passageDirection(`Made-up other line.\n${para(1)}`, LIST)).toEqual({ direction: null, rest: `Made-up other line.\n${para(1)}` });
    expect(passageDirection(`${para(1)}\n${LINE}`, LIST)).toEqual({ direction: null, rest: `${para(1)}\n${LINE}` });
    expect(passageDirection(LINE, LIST)).toEqual({ direction: null, rest: LINE });
    expect(passageDirection(`${LINE}\n${para(1)}`, undefined)).toEqual({ direction: null, rest: `${LINE}\n${para(1)}` });
    expect(passageDirection(`${LINE}\n${para(1)}`, LIST)).toEqual({ direction: LINE, rest: para(1) });
  });
  it("(a) a kept-only run writes direction in the passage's read file, a string or null", async () => {
    const out = keptFolder([{ slot: 1, html: DIRECTED }]), w = noRequests();
    expect((await run(opts({ out }), w, withList())).code).toBe(0);
    expect(w.asked).toEqual([]);
    const dir = join(out, "read", NAME, "2030", "slot1", "passages");
    expect(json(join(dir, "p1.json"))).toMatchObject({ direction: LINE, text: `${para(1)}\n${para(2)}\n${para(7)}` });
    expect(json(join(dir, "p3.json"))).toMatchObject({ direction: null, text: `${para(5)}\n${para(6)}\n${para(9)}` });
  });
  it("(b) check.ts ends with 0 on it, and with 1 when a passage's text begins with a listed line, or its direction is missing or not on the list", async () => {
    const out = keptFolder([{ slot: 1, html: DIRECTED }]);
    expect((await run(opts({ out }), noRequests(), withList())).code).toBe(0);
    const cfg = { ...withList(), sources: { [NAME]: { ...withList().sources[NAME], slots: { default: 1 } } } };
    const checkIt = (o: string) => check({ out: o, source: NAME, section: "varc", years: [2030], expected: { default: 4 } }, cfg);
    expect(checkIt(out).problems).toEqual([]);
    const edit = (p: string, f: (v: any) => void): void => { const v = json(p); f(v); writeFileSync(p, JSON.stringify(v)); };
    const cases: [string, (v: any) => void, RegExp][] = [
      ["the line left in the text", (v) => { v.text = `${v.direction}\n${v.text}`; v.direction = null; }, /its text begins with a line on the direction list/],
      ["a passage with none, given a listed line", (v) => { v.text = `${LINE2}\n${v.text}`; }, /its text begins with a line on the direction list/],
      ["no direction field", (v) => { delete v.direction; }, /its direction is neither null nor a string/],
      ["a direction not on the list", (v) => { v.direction = "Made-up line not on the list."; }, /its direction is not lines on the direction list/],
    ];
    for (const [what, change, why] of cases) {
      const copy = join(mkdtempSync(join(tmpdir(), "atp-test-")), "papers");
      cpSync(out, copy, { recursive: true });
      const f = join(copy, "read", NAME, "2030", "slot1", "passages", what === "a passage with none, given a listed line" ? "p3.json" : "p1.json");
      edit(f, change);
      const r = checkIt(copy);
      expect(r.code, what).toBe(1);
      expect(r.problems.join("\n"), what).toMatch(why);
    }
  });
});

// ---- note 0055: a paragraph cut mid-sentence by the page is one paragraph; made-up words only ----
/** A made-up paragraph cut in three by the page: the first two parts end with no sentence end, and the next part begins lower-case. */
const CUT_A = "Made-up keepers of a cape wrote their logs by lamp light and", CUT_B = "kept them dry in a tin box, as the rules of the", CUT_C = "service asked of them.";
const DASH_A = "Made-up gulls came in their hundreds every spring—", DASH_B = "indeed in some years in their thousands, to the same cliff.";
const CUT_HTML = `<p>${CUT_A}<br>${CUT_B}<br>${CUT_C}</p><p>${para(1)}</p><p>${DASH_A}<br>${DASH_B}</p><p>${para(2)}</p>`;
const CUT_PAGE = page([{ label: "VARC", blocks: [
  { block: CUT_HTML, qs: [1, 2].map((n) => ({ n, text: `<p>Made-up reading question ${n}?</p>`, choices: four(`r${n}`) })) },
] }]);

describe("a paragraph cut mid-sentence by the page, joined (note 0055)", () => {
  it("(a) the reader joins two paragraphs when the first ends with no sentence end and the next begins lower-case; one space, none after a dash", () => {
    const s = REAL.sources[NAME];
    const r = readPage(CUT_PAGE, s.read, s.not_open);
    expect(r.passages[0].text.split("\n")).toEqual([`${CUT_A} ${CUT_B} ${CUT_C}`, para(1), `${DASH_A}${DASH_B}`, para(2)]);
    expect(r.passages[0].html).toBe(CUT_HTML); // the page's block is kept whole in html
    expect(joinCut(["made-up one and", "two and", "three.", "Four."])).toEqual({ paragraphs: ["made-up one and two and three.", "Four."], map: [1, 1, 1, 2] });
  });
  it("(a) a kept-only run writes the joined text in the passage's read file", async () => {
    const out = keptFolder([{ slot: 1, html: CUT_PAGE }]), w = noRequests();
    expect((await run(opts({ out }), w, config())).code).toBe(0);
    expect(w.asked).toEqual([]);
    expect(json(join(out, "read", NAME, "2030", "slot1", "passages", "p1.json")).text).toBe(`${CUT_A} ${CUT_B} ${CUT_C}\n${para(1)}\n${DASH_A}${DASH_B}\n${para(2)}`);
  });
  it("(b) it does not join after a full stop, a question or exclamation mark, a colon, an ellipsis, or one of them before a closing quote or bracket; nor before a capital", () => {
    const keep = [
      ["Made-up line ends here.", "made-up next line."],
      ["Made-up line asks?", "made-up next line."],
      ["Made-up line cries!", "made-up next line."],
      ["Made-up line ends on a colon:", "made-up next line."],
      ["Made-up line trails off…", "made-up next line."],
      ["Made-up line trails off. . .", "made-up next line."],
      ["Made-up line ends in a quote.”", "made-up next line."],
      ["Made-up line ends in a bracket.)", "made-up next line."],
      ["Made-up line with no end", "Made-up next line begins with a capital."],
      ["Made-up line with no end", "“made-up next line begins with a quote.”"],
    ];
    for (const ps of keep) {
      expect(joinCut(ps), ps.join(" | ")).toEqual({ paragraphs: ps, map: [1, 2] });
      expect(cutPairs(ps.join("\n")), ps.join(" | ")).toEqual([]);
    }
    const s = REAL.sources[NAME];
    const kept = readPage(page([{ label: "VARC", blocks: [{ block: `<p>${para(1)}<br>made-up next line.</p><p>Made-up heading:</p><p>made-up line after a colon.</p>`, qs: [{ n: 1, text: "<p>Made-up?</p>", choices: four("r") }] }] }]), s.read, s.not_open);
    expect(kept.passages[0].text.split("\n")).toEqual([para(1), "made-up next line.", "Made-up heading:", "made-up line after a colon."]);
  });
  it("(c) check.ts ends with 1 on a passage whose text still holds a pair the rule would join, and with 0 once joined", async () => {
    const out = keptFolder([{ slot: 1, html: CUT_PAGE }]);
    expect((await run(opts({ out }), noRequests(), config())).code).toBe(0);
    const cfg = { ...config(), sources: { [NAME]: { ...config().sources[NAME], slots: { default: 1 } } } };
    const checkIt = (o: string) => check({ out: o, source: NAME, section: "varc", years: [2030], expected: { default: 2 } }, cfg);
    expect(checkIt(out).problems).toEqual([]);
    const f = join(out, "read", NAME, "2030", "slot1", "passages", "p1.json");
    const v = json(f);
    v.text = [CUT_A, CUT_B, CUT_C, para(1), DASH_A, DASH_B, para(2)].join("\n");
    writeFileSync(f, JSON.stringify(v));
    const r = checkIt(out);
    expect(r.code).toBe(1);
    expect(r.problems.join("\n")).toMatch(/passage p1\.json: its text holds a paragraph cut mid-sentence, not joined: paragraphs 1\/2, 2\/3, 5\/6/);
    expect(cutPairs(v.text)).toEqual([1, 2, 5]);
  });
});
