/**
 * The proofs of the lists' counts and the check of the modules (the bank's note 0086): scripts/bank/lists.ts on a small made-up bank
 * of our own. Two made-up papers, three questions, two kinds, a skill used twice. No text of a past paper is in this file.
 */
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { checkModules, counts, countsText, writeCounts } from "../scripts/bank/lists.js";
import { ALL_KINDS } from "../scripts/bank/records.js";

const roots: string[] = [];
afterEach(() => { while (roots.length) rmSync(roots.pop()!, { recursive: true, force: true }); });

const wr = (p: string, v: unknown) => { mkdirSync(join(p, ".."), { recursive: true }); writeFileSync(p, typeof v === "string" ? v : JSON.stringify(v, null, 2) + "\n"); };
const way = (skills: string[], knowledge: string[]) => ({ name: "a way", steps: ["a step"], skills, knowledge });

/** One made-up question's records: its metadata, solution and css (only what lists.ts reads, and a little more). */
function q(root: string, year: number, n: number, area: string, kind: string, ways: ReturnType<typeof way>[]): void {
  const d = join(root, "questions", `${year}-slot1`, `q0${n}`);
  wr(join(d, "metadata.json"), { id: `${year}-s1-q0${n}`, section: "VARC", area, kind, source: { exam: "CAT", year, slot: 1, number: n } });
  wr(join(d, "solution.json"), { answer: "1", ways, wrong: [], check: "made up", sure: "sure", doubt: null });
  wr(join(d, "css.json"), { asks: "made up", kind, ways: ways.map((w) => w.name) });
}

/** The made-up bank: 2098 slot 1 has a main-idea question and an order question; 2099 slot 1 has one main-idea question.
 *  S-gist is used twice (first way in 2098, second way in 2099); S-ghost is used but not on the list; S-spare and K-spare are on the
 *  lists and used by nothing. */
function madeUpBank(): string {
  const root = mkdtempSync(join(tmpdir(), "varc-0086-test-"));
  roots.push(root);
  q(root, 2098, 1, "RC", "main-idea", [way(["S-gist"], ["K-turns"]), way(["S-strike"], ["K-faults"])]);
  q(root, 2098, 2, "VA", "order-sentences", [way(["S-order"], ["K-turns"])]);
  q(root, 2099, 1, "RC", "main-idea", [way(["S-strike"], ["K-faults"]), way(["S-gist", "S-ghost"], [])]);
  wr(join(root, "study", "skills.md"), [
    "# Skills", "", "A draft.", "",
    "- `S-gist` — Gist — say what a text is about — rests on: `K-turns`",
    "- `S-strike` — Strike — strike out choices — rests on: `K-faults`",
    "- `S-order` — Order — put lines in order — rests on: `K-turns`",
    "- `S-spare` — Spare — a skill nothing uses — rests on: `K-spare`", ""].join("\n"));
  wr(join(root, "study", "knowledge.md"), [
    "# Knowledge", "", "A draft.", "",
    "- `K-turns` — Turns — words that mark a turn",
    "- `K-faults` — Faults — the faults of a wrong choice",
    "- `K-spare` — Spare — known and never used", ""].join("\n"));
  return root;
}

/** A modules page in the form lists.ts --check reads. */
interface MadeModule { id: string; section: string; kinds: string[]; skills: string[]; knowledge?: string[]; needs?: string[]; share: string }
function modulesPage(mods: MadeModule[]): string {
  const out = ["# Modules", "", "A proposal, until the planning chat decides it.", ""];
  let section = "";
  for (const m of mods) {
    if (m.section !== section) { out.push(`## ${m.section}`, ""); section = m.section; }
    out.push(`### \`${m.id}\` — a module`, "",
      `- Kinds: ${m.kinds.map((x) => `\`${x}\``).join(", ")}`,
      `- Skills: ${m.skills.map((x) => `\`${x}\``).join(", ")}`,
      `- Knowledge: ${(m.knowledge ?? []).map((x) => `\`${x}\``).join(", ") || "none"}`,
      `- Needs first: ${(m.needs ?? []).map((x) => `\`${x}\``).join(", ") || "none"}`,
      `- Share: ${m.share}`, "");
  }
  return out.join("\n");
}
const OTHER_KINDS = ALL_KINDS.filter((k) => k !== "main-idea" && k !== "order-sentences");
const soundModules = (): MadeModule[] => [
  { id: "M-gist", section: "Reading", kinds: ["main-idea"], skills: ["S-gist", "S-strike"], knowledge: ["K-turns"], share: "66.7% (2 of 3)" },
  { id: "M-order", section: "Sentences", kinds: ["order-sentences"], skills: ["S-order"], needs: ["M-gist"], share: "33.3% (1 of 3)" },
  { id: "M-rest", section: "Sentences", kinds: OTHER_KINDS, skills: ["S-spare"], share: "0.0% (0 of 3)" },
];

describe("the counts (lists.ts)", () => {
  it("counts each kind by paper, by year and in all, with its share of each year's questions and of all", () => {
    const c = counts(madeUpBank());
    expect(c.total).toBe(3);
    expect(c.years).toEqual({ "2098": { questions: 2, papers: ["2098-slot1"] }, "2099": { questions: 1, papers: ["2099-slot1"] } });
    expect(c.kinds["main-idea"]).toMatchObject({ area: "RC", all: 2, share: 66.7, share_last_three: 66.7,
      by_paper: { "2098-slot1": 1, "2099-slot1": 1 }, by_year: { "2098": { count: 1, share: 50 }, "2099": { count: 1, share: 100 } } });
    expect(c.kinds["order-sentences"]).toMatchObject({ area: "VA", all: 1, share: 33.3,
      by_paper: { "2098-slot1": 1, "2099-slot1": 0 }, by_year: { "2098": { count: 1, share: 50 }, "2099": { count: 0, share: 0 } } });
    // every kind of the list is there, a kind with no question at 0
    expect(Object.keys(c.kinds).sort()).toEqual([...ALL_KINDS].sort());
    expect(c.kinds["tone"]).toMatchObject({ area: "RC", all: 0, share: 0 });
  });

  it("counts each skill and knowledge entry in any way and in the first way, by kind and by year; and the skills of each kind", () => {
    const c = counts(madeUpBank());
    expect(c.skills["S-gist"]).toEqual({ any: 2, first: 1, by_kind: { "main-idea": 2 }, by_year: { "2098": 1, "2099": 1 } });
    expect(c.skills["S-strike"]).toEqual({ any: 2, first: 1, by_kind: { "main-idea": 2 }, by_year: { "2098": 1, "2099": 1 } });
    expect(c.skills["S-order"]).toEqual({ any: 1, first: 1, by_kind: { "order-sentences": 1 }, by_year: { "2098": 1 } });
    expect(c.skills["S-spare"]).toEqual({ any: 0, first: 0, by_kind: {}, by_year: {} });
    expect(c.knowledge["K-turns"]).toEqual({ any: 2, first: 2, by_kind: { "main-idea": 1, "order-sentences": 1 }, by_year: { "2098": 2 } });
    expect(c.knowledge["K-faults"]).toEqual({ any: 2, first: 1, by_kind: { "main-idea": 2 }, by_year: { "2098": 1, "2099": 1 } });
    expect(c.kinds["main-idea"].skills).toEqual({ "S-gist": 2, "S-strike": 2, "S-ghost": 1 });
    expect(c.kinds["order-sentences"].skills).toEqual({ "S-order": 1 });
  });

  it("names the ids used but missing from the lists, and the entries no record uses", () => {
    const c = counts(madeUpBank());
    expect(c.missing).toEqual({ skills: ["S-ghost"], knowledge: [] });
    expect(c.unused).toEqual({ skills: ["S-spare"], knowledge: ["K-spare"] });
  });

  it("writes numbers and ids only, and the same bytes twice", () => {
    const root = madeUpBank();
    writeCounts(root);
    const a = readFileSync(join(root, "study", "counts.json"), "utf8");
    writeCounts(root);
    expect(readFileSync(join(root, "study", "counts.json"), "utf8")).toBe(a);
    expect(a).not.toMatch(/made up|a step|a way/);
  });
});

describe("the check of the modules (lists.ts --check)", () => {
  const ready = (mods = soundModules()): string => { const root = madeUpBank(); wr(join(root, "study", "modules.md"), modulesPage(mods)); writeCounts(root); return root; };

  it("ends with 0 on a sound page, and counts each module's share", () => {
    const root = ready();
    expect(checkModules(root)).toEqual({ code: 0, problems: [] });
    expect(counts(root).modules).toEqual({
      "M-gist": { section: "Reading", kinds: ["main-idea"], questions: 2, share: 66.7 },
      "M-order": { section: "Sentences", kinds: ["order-sentences"], questions: 1, share: 33.3 },
      "M-rest": { section: "Sentences", kinds: OTHER_KINDS, questions: 0, share: 0 } });
  });

  it("ends with 1 when a kind is taught by no module", () => {
    const r = checkModules(ready(soundModules().filter((m) => m.id !== "M-order").map((m) => ({ ...m, needs: [] }))));
    expect(r.code).toBe(1);
    expect(r.problems).toContain("kind order-sentences is taught by no module");
  });

  it("ends with 1 when a skill on the list is in no module", () => {
    const r = checkModules(ready(soundModules().map((m) => (m.id === "M-rest" ? { ...m, skills: [] } : m))));
    expect(r.code).toBe(1);
    expect(r.problems).toContain("skill S-spare is in no module");
  });

  it("ends with 1 when a module names no kind, or names a kind, a module, a skill or a knowledge entry that does not exist", () => {
    const mods = soundModules();
    mods[0] = { ...mods[0], skills: [...mods[0].skills, "S-nowhere"], knowledge: ["K-nowhere"] };
    mods[1] = { ...mods[1], needs: ["M-nowhere"] };
    mods.push({ id: "M-empty", section: "Reading", kinds: [], skills: [], share: "0.0% (0 of 3)" });
    mods.push({ id: "M-odd", section: "Reading", kinds: ["no-such-kind"], skills: [], share: "0.0% (0 of 3)" });
    const r = checkModules(ready(mods));
    expect(r.code).toBe(1);
    expect(r.problems).toEqual(expect.arrayContaining([
      "M-gist: skill S-nowhere is not in study/skills.md",
      "M-gist: knowledge K-nowhere is not in study/knowledge.md",
      "M-order: needs M-nowhere, which is not a module",
      "M-empty: names no kind",
      "M-odd: kind no-such-kind is not a kind",
    ]));
  });

  it("ends with 1 when a share on the page is not the share by code, or the counts file is stale", () => {
    const mods = soundModules();
    mods[0] = { ...mods[0], share: "70.0% (2 of 3)" };
    const r = checkModules(ready(mods));
    expect(r.problems).toContain("M-gist: the page says 70.0% (2 of 3); by code it is 66.7% (2 of 3)");
    const root = ready();
    q(root, 2099, 2, "VA", "order-sentences", [way(["S-order"], [])]);
    const s = checkModules(root);
    expect(s.code).toBe(1);
    expect(s.problems).toContain("study/counts.json is not what lists.ts writes now: run it again");
  });

  it("ends with 1 when the page is not there", () => {
    const root = madeUpBank();
    writeCounts(root);
    expect(checkModules(root)).toEqual({ code: 1, problems: ["study/modules.md is not there"] });
  });

  it("the counts text is the file's bytes", () => {
    const root = ready();
    expect(readFileSync(join(root, "study", "counts.json"), "utf8")).toBe(countsText(root));
  });
});
