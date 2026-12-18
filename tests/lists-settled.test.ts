/**
 * The proofs of the lists as decided by the planning chat on 18 Dec 2026 (the bank's note 0091).
 *
 *   (a) A skill under `## Habits` in study/skills.md is read with its id, is marked a habit (readLists, and counts.json by lists.ts),
 *       and a record naming it is not missing from the lists. On a small made-up bank of our own; no text of a past paper.
 *   (b) Every kind on records.ts's list is held by at least one record of the bank (a kind with no question is not kept on the list).
 */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { readLists } from "../scripts/bank/check-records.js";
import { counts, readRecords } from "../scripts/bank/lists.js";
import { ALL_KINDS } from "../scripts/bank/records.js";

const ROOT = join(import.meta.dirname, "..");
const roots: string[] = [];
afterEach(() => { while (roots.length) rmSync(roots.pop()!, { recursive: true, force: true }); });
const wr = (p: string, v: unknown) => { mkdirSync(join(p, ".."), { recursive: true }); writeFileSync(p, typeof v === "string" ? v : JSON.stringify(v, null, 2) + "\n"); };

/** A made-up bank of one question whose ways name a skill and a habit; skills.md holds the habit under `## Habits`. */
function madeUpBank(): string {
  const root = mkdtempSync(join(tmpdir(), "varc-0091-test-"));
  roots.push(root);
  const d = join(root, "questions", "2098-slot1", "q01");
  const ways = [{ name: "a way", steps: ["a step"], skills: ["S-gist"], knowledge: ["K-turns"] },
    { name: "another way", steps: ["a step"], skills: ["S-strike"], knowledge: ["K-faults"] }];
  wr(join(d, "metadata.json"), { id: "2098-s1-q01", section: "VARC", area: "RC", kind: "main-idea", source: { exam: "CAT", year: 2098, slot: 1, number: 1 } });
  wr(join(d, "solution.json"), { answer: "1", ways, wrong: [], check: "made up", sure: "sure", doubt: null });
  wr(join(d, "css.json"), { asks: "made up", kind: "main-idea", ways: ways.map((w) => w.name) });
  wr(join(root, "study", "skills.md"), [
    "# Skills", "", "A draft.", "", "## The list", "",
    "- `S-gist` — Gist — say what a text is about — rests on: `K-turns`", "",
    "## Habits", "",
    "A habit is done on every choice of every kind.", "",
    "- `S-strike` — Strike — strike out choices — rests on: `K-faults`", ""].join("\n"));
  wr(join(root, "study", "knowledge.md"), [
    "# Knowledge", "", "A draft.", "",
    "- `K-turns` — Turns — words that mark a turn",
    "- `K-faults` — Faults — the faults of a wrong choice", ""].join("\n"));
  return root;
}

describe("a habit in study/skills.md (note 0091)", () => {
  it("is read with its id, marked a habit, and a record naming it is not missing", () => {
    const root = madeUpBank();
    const l = readLists(root);
    expect(l.problems).toEqual([]);
    expect([...l.skills].sort()).toEqual(["S-gist", "S-strike"]);
    expect([...l.habits]).toEqual(["S-strike"]);
    const c = counts(root);
    expect(c.missing).toEqual({ skills: [], knowledge: [] });
    expect(c.skills["S-strike"]).toMatchObject({ any: 1, first: 0 });
    expect(c.habits).toEqual(["S-strike"]);
  });

  it("the bank's S-eliminate is a habit and still a valid id", () => {
    const l = readLists(ROOT);
    expect(l.problems).toEqual([]);
    expect(l.skills.has("S-eliminate")).toBe(true);
    expect([...l.habits]).toEqual(["S-eliminate"]);
  });
});

describe("the kinds on records.ts's list (note 0091)", () => {
  it("every kind on the list is held by at least one record of the bank", () => {
    const { records, problems } = readRecords(ROOT);
    expect(problems).toEqual([]);
    expect(records.length).toBe(642);
    const held = new Set(records.map((r) => r.kind));
    expect(ALL_KINDS.filter((k) => !held.has(k))).toEqual([]);
  });
});
