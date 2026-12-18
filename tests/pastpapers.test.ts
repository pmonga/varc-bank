/**
 * The program that fetches past papers (note 0134b), on made-up pages served by a made-up site (tests/pastpapers_site.ts) that this
 * file starts as a process group of its own and stops by its saved id. Every question here is made up; the layout is the source's.
 * The reading rules are the real ones, from config/pastpapers.json; only the base address is the made-up site's.
 */
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { connect } from "node:net";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { chooseLinks, insideGitTree, loadConfig, mayWrite, paperAddress, run, runKeys, type Config, type KeyOptions, type KeySource, type Options, type World } from "../scripts/pastpapers/fetch.js";
import { Q, SLOT, YEAR, edit, fresh, solved } from "./bank_made_up.js";
import { allowed, parseRobots } from "../scripts/pastpapers/robots.js";

const REPO = resolve(import.meta.dirname, "..");
const REAL = loadConfig(REPO);
const NAME = Object.keys(REAL.sources)[0];
const CONTACT = "made-up contact for tests";
const SOLUTION = "MADE-UP-SITE-SOLUTION-WORDS", VIDEO = "MADE-UP-VIDEO-CODE", HINT = "MADE-UP-HINT-WORDS";
const PNG = Buffer.from("89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d4944415478da6364f8ffbf1e000502027f3d2c5d0b0000000049454e44ae426082", "hex");

// ---- the made-up pages, in the source's layout ----
type Q = { n: number; text: string; choices?: string[]; key?: number; img?: string; choiceImg?: string };
type Block = { passage?: string; passageImg?: string; qs: Q[] };
type Sec = { label: string; blocks: Block[] };
const article = (q: Q): string => `
<article class="bg-white" data-qid="${9000 + q.n}" data-question-index="${q.n}">
  <a href="/made-up-${q.n}" class="inline-flex">Question ${q.n}</a>
  <button type="button" class="report-question login-required">Report</button>
  <div class="question-text mt-5"><div><p>${q.text}</p>${q.img ? `<img class="img-responsive" src="${q.img}">` : ""}</div></div>
  ${q.choices ? `<div class="options-box mt-5" id="options${q.n}" data-qid="${q.n}"${q.key ? ` data-answer="${q.key}"` : ""}>
    ${q.choices.map((c, i) => `<button type="button" data-option="${i + 1}" class="option-button option-btn login-required"><span class="opt-no"><span>${"ABCD"[i]}</span></span><div class="option-content"><p>${c}</p>${i === 0 && q.choiceImg ? `<img src="${q.choiceImg}">` : ""}</div></button>`).join("\n")}
  </div>` : `<div class="answer-box mt-5"><input id="answer${q.n}" type="text" readonly="true"><span class="vKeyboardKeys">7</span><button class="tita-btn login-required">Submit</button></div>`}
  <div class="mt-5 flex"><button type="button" class="expl-btn"${q.key ? ` data-answer="${q.key}"` : ""}>View Solution</button><a href="/made-up-${q.n}">${HINT}</a></div>
</article>
<div class="hidden" id="explanation${q.n}"><span>Solution</span><a href="/downloads/1?save=1">Download Solution PDF</a>
  <div class="mt-4 solution-body"><p>${SOLUTION} ${q.n}</p><div data-yt-code="${VIDEO}"></div></div></div>`;
const page = (title: string, secs: Sec[], extra = ""): string => {
  const palette = `<div class="p-3 space-y-3 palette-accordion">${secs.map((s, i) => `<div class="rounded-mlg"><input id="p${i}" type="checkbox" class="peer hidden" checked><label for="p${i}"><span class="mt-1">${s.label}</span></label>
    <div class="grid"><div class="p-4">${s.blocks.flatMap((b) => b.qs).map((q) => `<a href="#" data-question-target="${q.n}" class="palette-bubble">${q.n}</a>`).join("")}</div></div></div>`).join("\n")}</div>`;
  const main = secs.flatMap((s) => s.blocks).map((b) => `${b.passage !== undefined ? `<div class="bg-white"><button type="button" class="instructions-toggle"><span>Instructions</span></button>
    <div class="instructions-body px-5 py-5"><p>${b.passage}</p>${b.passageImg ? `<img src="${b.passageImg}">` : ""}</div></div>` : ""}${b.qs.map(article).join("\n")}`).join("\n");
  return `<!doctype html><html><head><title>${title}</title></head><body><h1>${title}</h1>${extra}
<div id="mobile-palette">${palette}</div>
<div class="grid"><!-- Main content --><div class="space-y-5">${main}</div><aside>${palette}</aside></div>
<form id="report-question-form" class="px-5 py-4"></form></body></html>`;
};
const four = (w: string): string[] => [1, 2, 3, 4].map((i) => `${w} choice ${i}`);
/** A made-up paper: VARC (a passage with four questions, one question on its own), DILR (a set with a picture), QA (choices with a
 * key, a typed answer, a picture in the question, a picture in a choice). */
const PAPER = page("Made-up paper", [
  { label: "VARC", blocks: [
    { passage: "Made-up passage about lighthouses and their keepers.", qs: [1, 2, 3, 4].map((n) => ({ n, text: `Made-up reading question ${n}?`, choices: four(`r${n}`) })) },
    { passage: "Made-up direction for the question below.", qs: [{ n: 5, text: "Made-up odd sentence out.", }] },
  ] },
  { label: "LRDI", blocks: [{ passage: "Made-up set: five friends and their bicycles.", passageImg: "/media/uploads/set1.png", qs: [6, 7].map((n) => ({ n, text: `Made-up set question ${n}?`, choices: four(`s${n}`) })) }] },
  { label: "Quant", blocks: [{ passage: "Made-up direction for quant.", qs: [
    { n: 8, text: "Made-up: what is 2 + 2?", choices: ["3", "4", "5", "6"], key: 2 },
    { n: 9, text: "Made-up: type the number of sides of a square." },
    { n: 10, text: "Made-up: the triangle in the picture has which area?", choices: four("t"), img: "/media/uploads/tri.png" },
    { n: 11, text: "Made-up: which picture is a circle?", choices: four("c"), choiceImg: "https://elsewhere.example/c.png" },
  ] }] },
]);
const SIGN_IN = `<!doctype html><html><body><h1>Sign in to continue</h1><form action="/login/" method="post"><input name="u"></form></body></html>`;

// ---- the made-up site, a process group of its own ----
let site: { pid: number; port: number; dir: string; pidFile: string };
const routes = (r: Record<string, object>): void => writeFileSync(join(site.dir, "routes.json"), JSON.stringify(r));
const requests = (): { path: string; agent: string | null; cookie: string | null }[] =>
  existsSync(join(site.dir, "requests.jsonl")) ? readFileSync(join(site.dir, "requests.jsonl"), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)) : [];
const clearRequests = (): void => writeFileSync(join(site.dir, "requests.jsonl"), "");
const portFree = (port: number): Promise<boolean> => new Promise((ok) => {
  const s = connect(port, "127.0.0.1"); s.once("connect", () => { s.destroy(); ok(false); }); s.once("error", () => ok(true));
});
const alive = (pid: number): boolean => { try { process.kill(pid, 0); return true; } catch { return false; } };

beforeAll(async () => {
  const dir = mkdtempSync(join(tmpdir(), "atp-test-"));
  writeFileSync(join(dir, "routes.json"), "{}");
  writeFileSync(join(dir, "paper.html"), PAPER);
  writeFileSync(join(dir, "signin.html"), SIGN_IN);
  writeFileSync(join(dir, "pic.png"), PNG);
  const p = spawn(process.execPath, ["--import", "tsx", join(REPO, "tests", "pastpapers_site.ts"), dir], { cwd: REPO, detached: true, stdio: ["ignore", "pipe", "inherit"] });
  const pidFile = join(dir, "site.pid");
  writeFileSync(pidFile, String(p.pid));
  const port = await new Promise<number>((ok, no) => {
    let got = ""; p.stdout!.on("data", (b: Buffer) => { got += b.toString(); if (got.includes("\n")) ok(Number(got.trim())); });
    p.once("exit", () => no(new Error("the made-up site ended")));
  });
  p.stdout!.destroy(); p.unref();
  site = { pid: p.pid!, port, dir, pidFile };
});
afterAll(async () => {
  const pid = Number(readFileSync(site.pidFile, "utf8"));
  try { process.kill(-pid, "SIGTERM"); } catch { /* gone already */ }
  for (let i = 0; i < 50 && alive(pid); i++) await new Promise((ok) => setTimeout(ok, 100));
  expect(alive(pid)).toBe(false);
  expect(await portFree(site.port)).toBe(true);
});

// ---- a run, on a test clock ----
const config = (over: Partial<Config> = {}): Config => ({ ...REAL, ...over, sources: { [NAME]: { ...REAL.sources[NAME], base: `http://127.0.0.1:${site.port}`, slot_word: { default: "slot" }, slots: { default: 3 } } } });
const PATH = (y: number, s: number): string => REAL.sources[NAME].paper.replace("{year}", String(y)).replace("{slot_word}", "slot").replace("{slot}", String(s));
const ROBOTS_OK = { body: "User-agent: *\nDisallow: /login/*\nDisallow: /downloads/*\n", type: "text/plain" };
const baseRoutes = (more: Record<string, object> = {}): Record<string, object> => ({
  "/robots.txt": ROBOTS_OK, [PATH(2030, 1)]: { file: "paper.html" },
  "/media/uploads/set1.png": { file: "pic.png", type: "image/png" }, "/media/uploads/tri.png": { file: "pic.png", type: "image/png" }, ...more,
});
function world(): World & { sleeps: number[]; lines: string[] } {
  let t = Date.UTC(2026, 11, 9, 10);
  const sleeps: number[] = [], lines: string[] = [];
  return { fetch, now: () => t, sleep: async (ms) => { sleeps.push(ms); t += ms; }, log: (l) => lines.push(l), sleeps, lines };
}
const out = (): string => join(mkdtempSync(join(tmpdir(), "atp-test-")), "papers");
const opts = (o: Partial<Options>): Options => ({ source: NAME, sections: ["qa", "varc"], years: [2030], slots: [1], out: out(), dry: false, contact: CONTACT, ...o });
const files = (dir: string): string[] => !existsSync(dir) ? [] : readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => statSync(join(dir, f)).isFile()).sort();
const json = (p: string): any => JSON.parse(readFileSync(p, "utf8"));
const paperPaths = (): string[] => requests().map((r) => r.path).filter((p) => p !== "/robots.txt");

describe("robots.txt, read as RFC 9309 says", () => {
  it("our group if there is one, else *; the longest rule wins, Allow on a tie; * and $", () => {
    const r = parseRobots("User-agent: *\nAllow: /login/$\nDisallow: /login/*\nDisallow: *s=*\nDisallow: /a\nAllow: /a/b\n", "ATP-pastpapers");
    expect(allowed(r, "/login/")).toBe(true);
    expect(allowed(r, "/login/x")).toBe(false);
    expect(allowed(r, "/q?s=1")).toBe(false);
    expect(allowed(r, "/a/c")).toBe(false);
    expect(allowed(r, "/a/b/c")).toBe(true);
    expect(allowed(r, "/cat-2030-slot-1-paper")).toBe(true);
    const mine = parseRobots("User-agent: *\nDisallow: /\n\nUser-agent: atp-pastpapers\nCrawl-delay: 7\nDisallow: /private\n", "ATP-pastpapers");
    expect(allowed(mine, "/paper")).toBe(true);
    expect(allowed(mine, "/private/x")).toBe(false);
    expect(mine.crawlDelaySeconds).toBe(7);
  });
});

describe("the program that fetches past papers, on made-up pages", () => {
  it("a whole run: each question read into a file of its own, as found, marked to be shown as it is; no word of the site's solution; the inventory", async () => {
    routes(baseRoutes()); clearRequests();
    const o = opts({ sections: ["qa", "varc"] }), w = world();
    const r = await run(o, w, config());
    expect(r.code, r.message).toBe(0);
    const dir = join(o.out, "read", NAME, "2030", "slot1");
    // QA: choices, with the key the page marks; typed; a picture in the question; a picture in a choice on another host (not fetched)
    const q8 = json(join(dir, "qa", "q008.json"));
    expect(q8).toMatchObject({ use: "show as it is", year: 2030, slot: 1, section: "qa", number: 8, kind: "choices", text: "Made-up: what is 2 + 2?", key: "2", key_official: false });
    expect(q8.choices.map((c: any) => [c.id, c.text])).toEqual([["1", "3"], ["2", "4"], ["3", "5"], ["4", "6"]]);
    expect(q8.address).toBe(`http://127.0.0.1:${site.port}${PATH(2030, 1)}`);
    expect(q8.fetched_at).toBe("2026-12-09T10:00:05.000Z");
    expect(json(join(dir, "qa", "q009.json"))).toMatchObject({ kind: "typed", choices: [], key: null });
    const q10 = json(join(dir, "qa", "q010.json"));
    expect(q10.pictures).toHaveLength(1);
    expect(readFileSync(join(o.out, "pictures", q10.pictures[0].file))).toEqual(PNG);
    expect(json(join(dir, "qa", "q011.json")).pictures).toEqual([{ address: "https://elsewhere.example/c.png", file: null, in: "choice 1" }]);
    // VARC: four questions sharing the passage's id; the passage kept once
    const ids = [1, 2, 3, 4].map((n) => json(join(dir, "varc", `q00${n}.json`)).passage);
    expect(new Set(ids).size).toBe(1);
    expect(ids[0]).toBe(`${NAME}-2030-s1-p1`);
    expect(json(join(dir, "passages", "p1.json"))).toMatchObject({ use: "show as it is", id: ids[0], text: "Made-up passage about lighthouses and their keepers." });
    expect(json(join(dir, "varc", "q005.json")).passage).toBe(`${NAME}-2030-s1-p2`);
    // DILR was not asked for: none of it read, its picture not fetched
    expect(existsSync(join(dir, "dilr"))).toBe(false);
    expect(requests().map((x) => x.path)).not.toContain("/media/uploads/set1.png");
    // the read form, the inventory and the passages hold no word of the site's own
    for (const f of files(join(o.out, "read")).concat("../inventory.json")) {
      const text = readFileSync(join(o.out, "read", f), "utf8");
      for (const w2 of [SOLUTION, VIDEO, HINT, "View Solution", "Download Solution", "Report", "Submit"]) expect(text, f).not.toContain(w2);
    }
    // ... while the raw page, kept as found, holds them
    const index = readFileSync(join(o.out, "raw", "index.jsonl"), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
    const pageKept = index.find((k: any) => k.address.endsWith(PATH(2030, 1)));
    expect(pageKept).toMatchObject({ status: 200, at: "2026-12-09T10:00:05.000Z" });
    expect(readFileSync(join(o.out, "raw", pageKept.file), "utf8")).toContain(SOLUTION);
    expect(json(join(o.out, "raw", pageKept.file.replace(".body", ".json"))).headers["content-type"]).toContain("text/html");
    // the inventory, by year, slot and section; no text of a question in it
    const inv = json(join(o.out, "inventory.json"));
    expect(inv.rows).toEqual([
      { year: 2030, slot: 1, section: "qa", page: "read", questions: 4, with_picture: 2, with_key: 1, with_official_key: 0, not_open: 0, unread: 0 },
      { year: 2030, slot: 1, section: "varc", page: "read", questions: 5, with_picture: 0, with_key: 0, with_official_key: 0, not_open: 0, unread: 0 },
    ]);
    expect(inv.use).toBe("show as it is");
    expect(JSON.stringify(inv)).not.toMatch(/Made-up/);
    // good manners: robots.txt first, our user agent with its contact, no cookie sent back, one wait between each two requests
    const seen = requests();
    expect(seen[0].path).toBe("/robots.txt");
    expect(seen.map((x) => x.path)).toEqual(["/robots.txt", PATH(2030, 1), "/media/uploads/tri.png"]);
    for (const x of seen) { expect(x.agent).toMatch(/^ATP-pastpapers\/1\.0 .*made-up contact for tests/); expect(x.cookie).toBeNull(); }
    expect(w.sleeps).toEqual([5000, 5000]);
  });

  it("the sections by their other names on the source's pages (2018, 2019): Quantitative Aptitude is QA, Verbal Ability is VARC", async () => {
    const other = PAPER.replaceAll(">Quant<", ">Quantitative Aptitude<").replaceAll(">VARC<", ">Verbal Ability<");
    expect(other).toContain("Quantitative Aptitude");
    writeFileSync(join(site.dir, "paper-other.html"), other);
    routes(baseRoutes({ [PATH(2030, 1)]: { file: "paper-other.html" } })); clearRequests();
    const o = opts({ sections: ["qa", "varc"] });
    expect((await run(o, world(), config())).code).toBe(0);
    const inv = json(join(o.out, "inventory.json"));
    expect(inv.rows.map((r: any) => [r.section, r.questions, r.unread])).toEqual([["qa", 4, 0], ["varc", 5, 0]]);
    expect(json(join(o.out, "read", NAME, "2030", "slot1", "qa", "q008.json")).section).toBe("qa");
  });

  it("no cookie kept: the headers kept beside each answer leave out set-cookie, in any case; no cookie is sent on the next request", async () => {
    routes(baseRoutes({ [PATH(2030, 1)]: { file: "paper.html", headers: { "Set-Cookie": "csrftoken=made-up-cookie-value; Path=/", "X-Made-Up": "kept" } } })); clearRequests();
    const o = opts({ sections: ["qa"] });
    expect((await run(o, world(), config())).code).toBe(0);
    const kept = files(join(o.out, "raw")).filter((f) => f.endsWith(".json"));
    expect(kept.length).toBe(3);
    for (const f of kept) {
      const text = readFileSync(join(o.out, "raw", f), "utf8");
      expect(text, f).not.toMatch(/set-cookie/i);
      expect(text, f).not.toMatch(/made-up-cookie-value|sessionid/);
      const h = json(join(o.out, "raw", f)).headers;
      expect(Object.keys(h).some((k) => k.toLowerCase() === "set-cookie"), f).toBe(false);
      expect(h["content-type"], f).toBeTruthy();
    }
    const page = kept.map((f) => json(join(o.out, "raw", f))).find((k: any) => k.address.endsWith(PATH(2030, 1)));
    expect(page.headers["x-made-up"]).toBe("kept");
    const seen = requests();
    expect(seen.length).toBe(3);
    for (const x of seen) expect(x.cookie).toBeNull();
  });

  it("DILR too, when asked: its set's picture fetched once, and a picture of the passage counts the question as with a picture", async () => {
    routes(baseRoutes()); clearRequests();
    const o = opts({ sections: ["dilr"] });
    expect((await run(o, world(), config())).code).toBe(0);
    const inv = json(join(o.out, "inventory.json"));
    expect(inv.rows).toEqual([{ year: 2030, slot: 1, section: "dilr", page: "read", questions: 2, with_picture: 2, with_key: 0, with_official_key: 0, not_open: 0, unread: 0 }]);
    expect(requests().filter((x) => x.path === "/media/uploads/set1.png")).toHaveLength(1);
    const p = json(join(o.out, "read", NAME, "2030", "slot1", "passages", "p3.json"));
    expect(p.pictures[0].file).toMatch(/\.png$/);
  });

  it("a page that asks for a sign-in is not open: skipped, counted, the sign-in page never fetched", async () => {
    routes(baseRoutes({ [PATH(2030, 2)]: { status: 302, headers: { location: "/login/?next=/x" } }, [PATH(2030, 3)]: { file: "signin.html" }, "/login/?next=/x": { file: "signin.html" } }));
    clearRequests();
    const o = opts({ sections: ["qa"], slots: [2, 3] });
    const r = await run(o, world(), config());
    expect(r.code, r.message).toBe(0);
    expect(json(join(o.out, "inventory.json")).rows.map((x: any) => [x.slot, x.page, x.not_open, x.questions])).toEqual([[2, "not_open", 1, 0], [3, "not_open", 1, 0]]);
    expect(requests().map((x) => x.path)).not.toContain("/login/?next=/x");
    expect(existsSync(join(o.out, "read"))).toBe(false);
  });

  it("a robots.txt that disallows the papers' pages: nothing fetched but robots.txt, and it says so; the dry run lists it", async () => {
    routes(baseRoutes({ "/robots.txt": { body: "User-agent: *\nDisallow: /cat-\n", type: "text/plain" } }));
    clearRequests();
    const r = await run(opts({}), world(), config());
    expect(r.code).toBe(3);
    expect(r.message).toMatch(/robots\.txt disallows 1 of the papers' pages/);
    expect(paperPaths()).toEqual([]);
    clearRequests();
    const w = world(), o = opts({ dry: true });
    expect((await run(o, w, config())).code).toBe(3);
    expect(w.lines[0]).toMatch(/^DISALLOWED/);
    expect(paperPaths()).toEqual([]);
  });

  it("a 429 stops the run at once; nothing retried, nothing after it fetched", async () => {
    routes(baseRoutes({ [PATH(2030, 1)]: { status: 429, body: "slow down" } })); clearRequests();
    const o = opts({ slots: [1, 2, 3] });
    const r = await run(o, world(), config());
    expect(r.code).toBe(4);
    expect(r.message).toMatch(/429/);
    expect(paperPaths()).toEqual([PATH(2030, 1)]);
    expect(json(join(o.out, "inventory.json")).rows.map((x: any) => x.page)).toEqual(["refused", "refused", "not reached", "not reached", "not reached", "not reached"]);
  });

  it("a run of 403s stops the run", async () => {
    routes(baseRoutes({ [PATH(2030, 1)]: { status: 403 }, [PATH(2030, 2)]: { status: 403 }, [PATH(2030, 3)]: { status: 403 }, [PATH(2031, 1)]: { file: "paper.html" } }));
    clearRequests();
    const r = await run(opts({ years: [2030, 2031], slots: [1, 2, 3] }), world(), config());
    expect(r.code).toBe(4);
    expect(paperPaths()).toEqual([PATH(2030, 1), PATH(2030, 2), PATH(2030, 3)]);
  });

  it("a run stopped and taken up: nothing fetched twice", async () => {
    routes(baseRoutes({ [PATH(2030, 2)]: { status: 429 } })); clearRequests();
    const o = opts({ slots: [1, 2] });
    expect((await run(o, world(), config())).code).toBe(4);
    expect(paperPaths()).toEqual([PATH(2030, 1), "/media/uploads/tri.png", PATH(2030, 2)]);
    routes(baseRoutes({ [PATH(2030, 2)]: { file: "paper.html" } })); clearRequests();
    const w = world();
    expect((await run(o, w, config())).code).toBe(0);
    expect(paperPaths()).toEqual([PATH(2030, 2)]);         // slot 1's page and its picture were kept: not fetched again
    expect(json(join(o.out, "inventory.json")).rows.map((x: any) => [x.slot, x.section, x.questions])).toEqual([[1, "qa", 4], [1, "varc", 5], [2, "qa", 4], [2, "varc", 5]]);
    expect(w.sleeps).toEqual([5000]);                       // robots.txt, then the one page: one wait
  });

  it("the wait between requests is the setting, or the site's Crawl-delay if longer", async () => {
    routes(baseRoutes({ "/robots.txt": { body: "User-agent: ATP-pastpapers\nCrawl-delay: 9\n", type: "text/plain" } })); clearRequests();
    const w = world();
    expect((await run(opts({}), w, config())).code).toBe(0);
    expect(w.sleeps).toEqual([9000, 9000]);
    routes(baseRoutes()); clearRequests();
    const w2 = world();
    expect((await run(opts({}), w2, config({ wait_seconds: 12 }))).code).toBe(0);
    expect(w2.sleeps).toEqual([12000, 12000]);
  });

  it("the dry run: robots.txt only, the list of addresses and the time it would take; nothing else written", async () => {
    routes(baseRoutes()); clearRequests();
    const o = opts({ dry: true, years: [2030, 2031], slots: null }), w = world();
    const r = await run(o, w, config());
    expect(r.code, r.message).toBe(0);
    expect(requests().map((x) => x.path)).toEqual(["/robots.txt"]);
    expect(files(o.out)).toEqual(["dry-run.json"]);
    const d = json(join(o.out, "dry-run.json"));
    expect(d.papers).toHaveLength(6);
    expect(d).toMatchObject({ to_fetch: 6, seconds_at_least: 30, wait_seconds: 5 });
  });

  it("a folder inside a git work tree is refused; so is a run with no contact", async () => {
    const g = mkdtempSync(join(tmpdir(), "atp-test-"));
    expect(spawnSync("git", ["init", "-q", g]).status).toBe(0);
    mkdirSync(join(g, "deep"));
    expect(insideGitTree(join(g, "deep", "not-yet"))).toBe(true);
    expect(insideGitTree(join(REPO, "x"))).toBe(true);
    expect(insideGitTree(join(tmpdir(), "free"))).toBe(false);
    clearRequests();
    const r = await run(opts({ out: join(g, "deep", "papers") }), world(), config());
    expect(r).toMatchObject({ code: 2 });
    expect(r.message).toMatch(/inside a git work tree/);
    expect((await run(opts({ out: join(REPO, "papers-here") }), world(), config())).code).toBe(2);
    expect(existsSync(join(REPO, "papers-here"))).toBe(false);
    expect((await run(opts({ contact: " " }), world(), config())).code).toBe(2);
    expect(requests()).toEqual([]);
  }, 60_000);

  it("the bank's own past_papers/ folder is accepted, in this repo and in any bank's; any other folder in a work tree is refused", async () => {
    const g = mkdtempSync(join(tmpdir(), "atp-test-"));
    expect(spawnSync("git", ["init", "-q", g]).status).toBe(0);
    routes(baseRoutes()); clearRequests();
    const r = await run(opts({ out: join(g, "past_papers") }), world(), config(), g);
    expect(r.code, r.message).toBe(0);
    expect(json(join(g, "past_papers", "inventory.json")).totals.questions).toBe(9);
    for (const other of [join(g, "elsewhere"), join(g, "past_papers", "deeper"), join(g, "past_papers_2"), join(g, "scripts", "past_papers")]) {
      clearRequests();
      const no = await run(opts({ out: other }), world(), config(), g);
      expect(no.code, other).toBe(2);
      expect(no.message).toMatch(/inside a git work tree/);
      expect(requests()).toEqual([]);
    }
    // this repo's own: accepted by the same check (nothing is run into it here); its neighbours are not
    expect(mayWrite(join(REPO, "past_papers"))).toBe(true);
    expect(mayWrite(join(REPO, "past_papers", "x"))).toBe(false);
    expect(mayWrite(join(REPO, "scripts"))).toBe(false);
    expect(mayWrite(join(tmpdir(), "free"))).toBe(true);
  }, 60_000);

  it("no line of the repo holds a real paper's address, but past_papers/ may; the source's base address is in config/ only", () => {
    const host = new URL(REAL.sources[NAME].base).host;
    const lines = (repo: string, h = host): { host: string[]; papers: string[] } => {
      const grep = (args: string[]): string[] => spawnSync("git", ["grep", "-n", "--untracked", ...args, "--", ".", ":(exclude)past_papers"], { cwd: repo, encoding: "utf8" }).stdout.split("\n").filter(Boolean);
      return { host: [...new Set(grep(["-F", h]).map((l) => l.split(":")[0]))], papers: grep(["-E", "https?://[^ \"]*/cat-[0-9]{4}-(slot|shift)-[0-9]"]) };
    };
    expect(lines(REPO)).toEqual({ host: ["config/pastpapers.json"], papers: [] });
    // the key source's host too (note 0023): set, and in config/ only
    const keyHosts = Object.values(REAL.key_sources ?? {}).map((k) => new URL(k.base).host);
    expect(keyHosts.length).toBeGreaterThan(0);
    for (const h of keyHosts) expect(lines(REPO, h).host, h).toEqual(["config/pastpapers.json"]);
    // a made-up bank: a paper's address inside past_papers/ passes; the same address in any other file fails
    const g = mkdtempSync(join(tmpdir(), "atp-test-"));
    expect(spawnSync("git", ["init", "-q", g]).status).toBe(0);
    const address = paperAddress(REAL.sources[NAME], 2025, 1);
    mkdirSync(join(g, "past_papers", "read"), { recursive: true });
    writeFileSync(join(g, "past_papers", "read", "q001.json"), JSON.stringify({ address }));
    writeFileSync(join(g, "past_papers", "inventory.json"), address);
    expect(lines(g)).toEqual({ host: [], papers: [] });
    mkdirSync(join(g, "notes"));
    writeFileSync(join(g, "notes", "a.md"), `see ${address}\n`);
    writeFileSync(join(g, "past_papers.md"), `see ${address}\n`);
    expect(lines(g).host.sort()).toEqual(["notes/a.md", "past_papers.md"]);
    expect(lines(g).papers).toHaveLength(2);
  }, 60_000);
});

// ---- the second source, for the key (note 0023): made fit for a section's pages, held to solved papers, on the made-up site ----

const KNAME = Object.keys(REAL.key_sources ?? {})[0];
const KINDEX = "/made-up-papers/";
const kpath = (y: number, s: number, part = "varc"): string => `${KINDEX}cat-${y}-slot-${s}-${part}/`;
/** A made-up list of papers: for each paper of 2098 and 2099 (two slots), one link of the section, and the links the rule must leave out
 * (another section, a single question, a solution, a PDF, a video, another host). `more` adds links. */
const kindex = (more = "", skip: string[] = []): string => `<!doctype html><html><body><h1>Made-up list of papers</h1><ul>
${[2098, 2099].flatMap((y) => [1, 2].map((s) => [
    skip.includes(`${y}-${s}`) ? "" : `<li><a href="${kpath(y, s)}">CAT ${y} Slot ${s} VARC</a></li>`,
    `<li><a href="${kpath(y, s, "quant")}">CAT ${y} Slot ${s} Quant</a></li>`,
    `<li><a href="${kpath(y, s, "dilr")}">CAT ${y} Slot ${s} DILR</a></li>`,
    `<li><a href="${kpath(y, s)}question-1/">CAT ${y} Slot ${s} VARC Question 1</a></li>`,
    `<li><a href="${kpath(y, s, "varc-solutions")}">CAT ${y} Slot ${s} VARC Solutions</a></li>`,
    `<li><a href="/files/cat-${y}-slot-${s}-varc.pdf">CAT ${y} Slot ${s} VARC PDF</a></li>`,
    `<li><a href="${kpath(y, s, "varc-video")}">CAT ${y} Slot ${s} VARC video</a></li>`,
    `<li><a href="https://elsewhere.example${kpath(y, s)}">CAT ${y} Slot ${s} VARC</a></li>`,
  ].join("\n"))).join("\n")}${more}</ul></body></html>`;
const KPAGE = "<!doctype html><html><body><h1>Made-up section page</h1><p>Made-up question and its made-up answer.</p></body></html>";
const kroutes = (more: Record<string, object> = {}, index = kindex()): Record<string, object> => ({
  "/robots.txt": ROBOTS_OK, [KINDEX]: { body: index },
  ...Object.fromEntries([2098, 2099].flatMap((y) => [1, 2].map((s) => [kpath(y, s), { body: KPAGE }]))), ...more,
});
const kconfig = (over: Partial<KeySource> = {}, top: Partial<Config> = {}): Config => ({ ...REAL, ...top, key_sources: { [KNAME]: {
  ...REAL.key_sources[KNAME], base: `http://127.0.0.1:${site.port}`, index: KINDEX, years: [2098, 2099], slots: { default: 2 }, ...over } } });
const kpaths = (): string[] => requests().map((r) => r.path);

describe("the key program (note 0023), on the made-up site", () => {
  const made: string[] = [];
  const temp = (): string => { const d = mkdtempSync(join(tmpdir(), "varc-0023-test-")); made.push(d); return d; };
  afterEach(() => { for (const d of made.splice(0)) rmSync(d, { recursive: true, force: true }); });
  const git = (root: string, ...args: string[]): string => execFileSync("git", args, { cwd: root, encoding: "utf8" });
  /** A made-up bank in git (its made-up name set in that repo only), with 2099 slot 1 built, and solved if asked; committed if asked. */
  const bank = (o: { solve?: boolean; commit?: boolean } = {}): string => {
    const root = o.solve === false ? fresh() : solved();
    made.push(root);
    git(root, "init", "-q"); git(root, "config", "user.name", "made-up tester"); git(root, "config", "user.email", "made-up"); git(root, "config", "commit.gpgsign", "false");
    if (o.commit !== false) { git(root, "add", "-A"); git(root, "commit", "-q", "-m", "made-up commit"); }
    return root;
  };
  const kopts = (o: Partial<KeyOptions> = {}): KeyOptions => ({ source: KNAME, out: join(temp(), "raw-keys"), dry: true, contact: CONTACT, papers: null, ...o });
  const ONE = `${YEAR}-${SLOT}`;
  const keptHeaderFiles = (dir: string): string[] => files(dir).filter((f) => f.endsWith(".json") && !["dry-run.json", "inventory.json"].includes(f));

  it("the rule picks each paper's section page by its link's words, and leaves out another section, a question, a solution, a PDF, a video, another host", () => {
    const base = "http://made-up.invalid";
    const s = { ...REAL.key_sources[KNAME], base, index: KINDEX, years: [2098, 2099] as [number, number], slots: { default: 2 } };
    const got = chooseLinks(kindex(), base + KINDEX, s);
    expect(got.map((p) => [p.year, p.slot, p.links])).toEqual([2098, 2099].flatMap((y) => [1, 2].map((sl) => [y, sl, [base + kpath(y, sl)]])));
    // the settings: the one source named in the note, its folder, not official, 80 requests, two pages a paper, 24 papers
    const real = REAL.key_sources[KNAME];
    expect(real).toMatchObject({ index: "/CAT-question-paper/", years: [2017, 2025], folder: "past_papers/raw-keys", key_official: false, most_requests: 80, pages_a_paper_most: 2 });
    expect(real.not_open).toEqual(REAL.sources[NAME].not_open);
    expect(chooseLinks("", real.base + real.index, real)).toHaveLength(24);
  });

  it("(a) robots.txt first, every run; a robots.txt that disallows the list stops the run, nothing more fetched", async () => {
    routes(kroutes()); clearRequests();
    const o = kopts();
    expect((await runKeys(o, world(), kconfig())).code).toBe(0);
    expect((await runKeys(o, world(), kconfig())).code).toBe(0);
    expect(kpaths()).toEqual(["/robots.txt", KINDEX, "/robots.txt"]);
    routes(kroutes({ "/robots.txt": { body: `User-agent: *\nDisallow: ${KINDEX}\n`, type: "text/plain" } })); clearRequests();
    const r = await runKeys(kopts(), world(), kconfig());
    expect(r.code).toBe(3);
    expect(r.message).toMatch(/disallows the index/);
    expect(kpaths()).toEqual(["/robots.txt"]);
    // a chosen page disallowed: the run stops after the list, before any page
    routes(kroutes({ "/robots.txt": { body: `User-agent: *\nDisallow: ${kpath(2098, 2)}\n`, type: "text/plain" } })); clearRequests();
    const r2 = await runKeys(kopts({ dry: false, papers: [ONE] }), world(), kconfig(), bank());
    expect(r2.code).toBe(3);
    expect(r2.message).toMatch(/robots\.txt disallows the pages of 1 of the 4 papers \(2098 slot 2\)/);
    expect(kpaths()).toEqual(["/robots.txt", KINDEX]);
  }, 60_000);

  it("(b) one request at a time, with the wait between them, or the site's Crawl-delay if longer", async () => {
    const root = bank();
    routes(kroutes()); clearRequests();
    const w = world();
    expect((await runKeys(kopts({ dry: false, papers: [ONE] }), w, kconfig(), root)).code).toBe(0);
    expect(kpaths()).toEqual(["/robots.txt", KINDEX, kpath(YEAR, SLOT)]);
    expect(w.sleeps).toEqual([5000, 5000]);
    routes(kroutes({ "/robots.txt": { body: "User-agent: ATP-pastpapers\nCrawl-delay: 9\n", type: "text/plain" } })); clearRequests();
    const w2 = world();
    expect((await runKeys(kopts({ dry: false, papers: [ONE] }), w2, kconfig(), root)).code).toBe(0);
    expect(w2.sleeps).toEqual([9000, 9000]);
  }, 60_000);

  it("(c) no cookie sent on the next request; none kept in the headers kept", async () => {
    routes(kroutes({ [kpath(YEAR, SLOT)]: { body: KPAGE, headers: { "Set-Cookie": "csrftoken=made-up-cookie-value; Path=/" } } })); clearRequests();
    const o = kopts({ dry: false, papers: [ONE] });
    expect((await runKeys(o, world(), kconfig(), bank())).code).toBe(0);
    const seen = requests();
    expect(seen).toHaveLength(3);
    for (const x of seen) { expect(x.cookie).toBeNull(); expect(x.agent).toMatch(/^ATP-pastpapers\/1\.0 .*made-up contact for tests/); }
    const kept = keptHeaderFiles(o.out);
    expect(kept).toHaveLength(3);
    for (const f of kept) expect(readFileSync(join(o.out, f), "utf8"), f).not.toMatch(/set-cookie|made-up-cookie-value|sessionid/i);
  }, 60_000);

  it("(d) a 429 stops the run: nothing after it fetched, nothing retried", async () => {
    // the paper's section on two pages; the first answers 429
    const two = `<li><a href="${kpath(YEAR, SLOT, "varc-part-two")}">CAT ${YEAR} Slot ${SLOT} VARC part two</a></li>`;
    routes(kroutes({ [kpath(YEAR, SLOT)]: { status: 429, body: "slow down" }, [kpath(YEAR, SLOT, "varc-part-two")]: { body: KPAGE } }, kindex(two))); clearRequests();
    const o = kopts({ dry: false, papers: [ONE] });
    const r = await runKeys(o, world(), kconfig(), bank());
    expect(r.code).toBe(4);
    expect(r.message).toMatch(/429/);
    expect(kpaths()).toEqual(["/robots.txt", KINDEX, kpath(YEAR, SLOT)]);
    expect(json(join(o.out, "inventory.json")).rows.map((x: any) => [x.page, x.why])).toEqual([[1, "429"], [2, "not reached"]]);
    // robots.txt itself answering 429: nothing more
    routes(kroutes({ "/robots.txt": { status: 429 } })); clearRequests();
    expect((await runKeys(kopts(), world(), kconfig())).code).toBe(4);
    expect(kpaths()).toEqual(["/robots.txt"]);
  }, 60_000);

  it("(e) a run of 403s stops the run; a 403 for the list stops it too", async () => {
    const two = `<li><a href="${kpath(YEAR, SLOT, "varc-part-two")}">CAT ${YEAR} Slot ${SLOT} VARC part two</a></li>`;
    routes(kroutes({ [kpath(YEAR, SLOT)]: { status: 403 }, [kpath(YEAR, SLOT, "varc-part-two")]: { status: 403 } }, kindex(two))); clearRequests();
    const r = await runKeys(kopts({ dry: false, papers: [ONE] }), world(), kconfig({}, { forbidden_in_a_row: 2 }), bank());
    expect(r.code).toBe(4);
    expect(r.message).toMatch(/refused 2 requests in a row \(403\)/);
    routes(kroutes({ [KINDEX]: { status: 403 } })); clearRequests();
    const r2 = await runKeys(kopts(), world(), kconfig());
    expect(r2.code).toBe(3);
    expect(kpaths()).toEqual(["/robots.txt", KINDEX]);
  }, 60_000);

  it("(f) a page that asks for a sign-in is not open: skipped, counted, the sign-in page never fetched; a list that asks for one stops the run", async () => {
    const two = `<li><a href="${kpath(YEAR, SLOT, "varc-part-two")}">CAT ${YEAR} Slot ${SLOT} VARC part two</a></li>`;
    // the first page sends to a sign-in address; the second is a sign-in form, sent with no html type
    routes(kroutes({ [kpath(YEAR, SLOT)]: { status: 302, headers: { location: "/login/?next=/x" } }, "/login/?next=/x": { file: "signin.html" },
      [kpath(YEAR, SLOT, "varc-part-two")]: { file: "signin.html", type: "application/octet-stream" } }, kindex(two))); clearRequests();
    const o = kopts({ dry: false, papers: [ONE] });
    expect((await runKeys(o, world(), kconfig(), bank())).code).toBe(0);
    expect(kpaths()).not.toContain("/login/?next=/x");
    expect(json(join(o.out, "inventory.json"))).toMatchObject({ got: 0, rows: [{ page: 1, got: "not got", why: "not open" }, { page: 2, got: "not got", why: "not open" }] });
    routes(kroutes({ [KINDEX]: { file: "signin.html" } })); clearRequests();
    const r = await runKeys(kopts(), world(), kconfig());
    expect(r.code).toBe(3);
    expect(r.message).toMatch(/asks for a sign-in/);
    expect(kpaths()).toEqual(["/robots.txt", KINDEX]);
  }, 60_000);

  it("(g) a redirect to an address off the list is not followed: another paper's page, or another host", async () => {
    const two = `<li><a href="${kpath(YEAR, SLOT, "varc-part-two")}">CAT ${YEAR} Slot ${SLOT} VARC part two</a></li>`;
    routes(kroutes({ [kpath(YEAR, SLOT)]: { status: 302, headers: { location: kpath(2098, 1) } },
      [kpath(YEAR, SLOT, "varc-part-two")]: { status: 301, headers: { location: "https://elsewhere.example/x" } } }, kindex(two))); clearRequests();
    const o = kopts({ dry: false, papers: [ONE] });
    expect((await runKeys(o, world(), kconfig(), bank())).code).toBe(0);
    expect(kpaths()).toEqual(["/robots.txt", KINDEX, kpath(YEAR, SLOT), kpath(YEAR, SLOT, "varc-part-two")]);
    expect(json(join(o.out, "inventory.json")).rows.map((x: any) => x.why)).toEqual(["off the list", "off the list"]);
    // an index set on another host than the base: refused before any request
    clearRequests();
    const r = await runKeys(kopts(), world(), kconfig({ index: "http://127.0.0.1:1/made-up-papers/" }));
    expect(r.code).toBe(2);
    expect(requests()).toEqual([]);
  }, 60_000);

  it("(h) most_requests holds across runs", async () => {
    routes(kroutes()); clearRequests();
    const o = kopts(), cfg = kconfig({ most_requests: 3 });
    expect((await runKeys(o, world(), cfg)).code).toBe(0);   // robots.txt, the list: 2
    expect((await runKeys(o, world(), cfg)).code).toBe(0);   // robots.txt: 3
    const r = await runKeys(o, world(), cfg);
    expect(r.code).toBe(4);
    expect(r.message).toMatch(/the most requests allowed \(3, every run counted\)/);
    expect(kpaths()).toEqual(["/robots.txt", KINDEX, "/robots.txt"]);
  });

  it("(i) the dry run: robots.txt and the list, two requests at most, no paper's page; a second dry run does not fetch the list again", async () => {
    routes(kroutes()); clearRequests();
    const o = kopts(), w = world();
    const r = await runKeys(o, w, kconfig());
    expect(r.code, r.message).toBe(0);
    expect(kpaths()).toEqual(["/robots.txt", KINDEX]);
    const d = json(join(o.out, "dry-run.json"));
    expect(d.papers.map((p: any) => [p.year, p.slot, p.found])).toEqual([[2098, 1, 1], [2098, 2, 1], [2099, 1, 1], [2099, 2, 1]]);
    expect(d).toMatchObject({ to_fetch: 0, named: [], requests_so_far: 2 });
    clearRequests();
    expect((await runKeys(o, world(), kconfig())).code).toBe(0);
    expect(kpaths()).toEqual(["/robots.txt"]);
    // a dry run with a solved paper named counts its page, and still fetches none
    clearRequests();
    expect((await runKeys({ ...o, papers: [ONE] }, world(), kconfig(), bank())).code).toBe(0);
    expect(kpaths()).toEqual(["/robots.txt"]);
    expect(json(join(o.out, "dry-run.json"))).toMatchObject({ to_fetch: 1, named: [ONE] });
  }, 60_000);

  it("(j, rule 5) a paper's section on up to pages_a_paper_most pages: two are fetched; none, or more than the most, stops the run before any page", async () => {
    const extra = (n: number): string => Array.from({ length: n }, (_, i) => `<li><a href="${kpath(YEAR, SLOT, `varc-part-${i + 2}`)}">CAT ${YEAR} Slot ${SLOT} VARC part ${i + 2}</a></li>`).join("");
    const root = bank();
    routes(kroutes({ [kpath(YEAR, SLOT, "varc-part-2")]: { body: KPAGE } }, kindex(extra(1)))); clearRequests();
    const o = kopts({ dry: false, papers: [ONE] });
    const r = await runKeys(o, world(), kconfig(), root);
    expect(r.code, r.message).toBe(0);
    expect(kpaths()).toEqual(["/robots.txt", KINDEX, kpath(YEAR, SLOT), kpath(YEAR, SLOT, "varc-part-2")]);
    expect(json(join(o.out, "inventory.json"))).toMatchObject({ got: 2, rows: [{ year: YEAR, slot: SLOT, page: 1, got: "got" }, { year: YEAR, slot: SLOT, page: 2, got: "got" }] });
    // three links for a paper: stopped after the list; the dry run's file lists what was found
    routes(kroutes({}, kindex(extra(2)))); clearRequests();
    const o3 = kopts({ dry: false, papers: [ONE] });
    const r3 = await runKeys(o3, world(), kconfig(), root);
    expect(r3.code).toBe(3);
    expect(r3.message).toMatch(/not 1 to 2 links of the section a paper \(2099 slot 1: 3\)/);
    expect(kpaths()).toEqual(["/robots.txt", KINDEX]);
    expect(json(join(o3.out, "dry-run.json")).papers.map((p: any) => p.found)).toEqual([1, 1, 3, 1]);
    // no link for a paper: the same
    routes(kroutes({}, kindex("", ["2098-2"]))); clearRequests();
    const o0 = kopts();
    const r0 = await runKeys(o0, world(), kconfig());
    expect(r0.code).toBe(3);
    expect(r0.message).toMatch(/\(2098 slot 2: 0\)/);
    expect(json(join(o0.out, "dry-run.json")).papers.map((p: any) => p.found)).toEqual([1, 0, 1, 1]);
  }, 60_000);

  it("(j, rule 6) a page is fetched only for a named paper whose solve is committed; any other is refused before any request", async () => {
    routes(kroutes()); clearRequests();
    // without --papers, a run that is not dry fetches nothing at all
    expect((await runKeys(kopts({ dry: false }), world(), kconfig(), bank())).code).toBe(2);
    // not built (2098 slot 1), built but not solved, solved but not committed, solved and changed after the commit: refused
    const notSolved = bank({ solve: false }), notCommitted = bank({ commit: false }), changed = bank();
    edit(Q(changed, 2, "solution.json"), (x) => { x.check = "a made-up change left out of git"; });
    const cases: [string, string, RegExp][] = [
      [bank(), "2098-1", /2098 slot 1 is not built/],
      [notSolved, ONE, /is not solved/],
      [notCommitted, ONE, /is not committed/],
      [changed, ONE, /is not committed/],
      [bank(), "2030-1", /not a paper of this source/],
    ];
    for (const [root, paper, why] of cases) {
      for (const dry of [false, true]) {
        const o = kopts({ dry, papers: [paper] });
        const r = await runKeys(o, world(), kconfig(), root);
        expect(r.code, `${paper} ${dry}`).toBe(2);
        expect(r.message).toMatch(why);
        expect(existsSync(o.out)).toBe(false);
      }
    }
    // one good paper named beside a refused one: the whole run refused
    expect((await runKeys(kopts({ dry: false, papers: [ONE, "2098-1"] }), world(), kconfig(), bank())).code).toBe(2);
    expect(requests()).toEqual([]);
    // solved and committed: only its own page fetched, no other paper's
    const o = kopts({ dry: false, papers: [ONE] });
    expect((await runKeys(o, world(), kconfig(), bank())).code).toBe(0);
    expect(kpaths()).toEqual(["/robots.txt", KINDEX, kpath(YEAR, SLOT)]);
    expect(json(join(o.out, "inventory.json")).rows).toHaveLength(1);
  }, 60_000);
});
