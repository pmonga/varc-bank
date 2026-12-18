/**
 * The proofs of the check of the uses of S-apply-idea read against its line (the bank's note 0094): lists.ts --check ends with 1 when a
 * question that names S-apply-idea is not in checks/apply-idea-read.json, or a question marked "no" there still names it. A small
 * made-up bank of our own: one made-up paper, three questions. No text of a past paper is in this file.
 */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { APPLY_IDEA_FILE, checkApplyIdeaRead, checkModules, writeCounts } from "../scripts/bank/lists.js";
import { ALL_KINDS } from "../scripts/bank/records.js";

const roots: string[] = [];
afterEach(() => { while (roots.length) rmSync(roots.pop()!, { recursive: true, force: true }); });

const wr = (p: string, v: unknown) => { mkdirSync(join(p, ".."), { recursive: true }); writeFileSync(p, typeof v === "string" ? v : JSON.stringify(v, null, 2) + "\n"); };
const way = (skills: string[]) => ({ name: "a way", steps: ["a step"], skills, knowledge: ["K-faults"] });

function q(root: string, n: number, ways: ReturnType<typeof way>[]): void {
  const d = join(root, "questions", "2097-slot1", `q0${n}`);
  wr(join(d, "metadata.json"), { id: `2097-s1-q0${n}`, section: "VARC", area: "RC", kind: "inference", source: { exam: "CAT", year: 2097, slot: 1, number: n } });
  wr(join(d, "solution.json"), { answer: "1", ways, wrong: [], check: "made up", sure: "sure", doubt: null });
  wr(join(d, "css.json"), { asks: "made up", kind: "inference", ways: ways.map((w) => w.name) });
}

/** The made-up bank: q01 names S-apply-idea in its first way, q02 in its second, q03 not at all. One module teaches every kind. */
function madeUpBank(): string {
  const root = mkdtempSync(join(tmpdir(), "varc-0094-test-"));
  roots.push(root);
  q(root, 1, [way(["S-apply-idea", "S-read"])]);
  q(root, 2, [way(["S-read"]), way(["S-check", "S-apply-idea"])]);
  q(root, 3, [way(["S-check"])]);
  wr(join(root, "study", "skills.md"), [
    "# Skills", "",
    "- `S-apply-idea` — Apply — carry an idea to a case it does not name — rests on: `K-faults`",
    "- `S-read` — Read — match a choice to the lines — rests on: `K-faults`",
    "- `S-check` — Check — tell supported from not — rests on: `K-faults`", ""].join("\n"));
  wr(join(root, "study", "knowledge.md"), ["# Knowledge", "", "- `K-faults` — Faults — the faults of a wrong choice", ""].join("\n"));
  wr(join(root, "study", "modules.md"), ["# Modules", "", "## Reading", "", "### `M-all` — every kind", "",
    `- Kinds: ${ALL_KINDS.map((k) => `\`${k}\``).join(", ")}`, "- Skills: `S-apply-idea`, `S-read`, `S-check`", "- Knowledge: `K-faults`",
    "- Needs first: none", "- Share: 100.0% (3 of 3)", ""].join("\n"));
  writeCounts(root);
  return root;
}

type Read = { id: string; fits: string; to: string | null; why: string };
const totalsOf = (read: Read[]) => {
  const to: Record<string, number> = {};
  for (const r of read) if (r.to) to[r.to] = (to[r.to] ?? 0) + 1;
  return { read: read.length, yes: read.filter((r) => r.fits === "yes").length, no: read.filter((r) => r.fits === "no").length,
    not_sure: read.filter((r) => r.fits === "not sure").length, to };
};
const list = (root: string, read: Read[], totals = totalsOf(read)) => wr(join(root, APPLY_IDEA_FILE), { skill: "S-apply-idea", read, totals });
const yes = (id: string): Read => ({ id, fits: "yes", to: null, why: "the case is one the passage does not name" });

describe("the uses of S-apply-idea read against its line (lists.ts --check)", () => {
  it("ends with 0 when every question that names it is in the list, and none marked no still names it", () => {
    const root = madeUpBank();
    list(root, [yes("2097-s1-q01"), yes("2097-s1-q02")]);
    expect(checkApplyIdeaRead(root)).toEqual([]);
    expect(checkModules(root)).toEqual({ code: 0, problems: [] });
  });

  it("asks for no list when no question names it", () => {
    const root = madeUpBank();
    q(root, 1, [way(["S-read"])]);
    q(root, 2, [way(["S-read"])]);
    writeCounts(root);
    expect(checkApplyIdeaRead(root)).toEqual([]);
    expect(checkModules(root).code).toBe(0);
  });

  it("ends with 1 when the list is not there and a question names it", () => {
    const r = checkModules(madeUpBank());
    expect(r.code).toBe(1);
    expect(r.problems).toContain(`${APPLY_IDEA_FILE} is not there, and 2 questions name S-apply-idea`);
  });

  it("ends with 1 when a question that names it is missing from the list (in any way, not only the first)", () => {
    const root = madeUpBank();
    list(root, [yes("2097-s1-q01")]);
    const r = checkModules(root);
    expect(r.code).toBe(1);
    expect(r.problems).toContain(`2097-s1-q02: names S-apply-idea and is not in ${APPLY_IDEA_FILE}`);
  });

  it("ends with 1 when a question marked no still names it", () => {
    const root = madeUpBank();
    list(root, [{ id: "2097-s1-q01", fits: "no", to: "S-read", why: "the case is named in the passage" }, yes("2097-s1-q02")]);
    const r = checkModules(root);
    expect(r.code).toBe(1);
    expect(r.problems).toContain(`2097-s1-q01: marked "no" in ${APPLY_IDEA_FILE} and still names S-apply-idea`);
  });

  it("ends with 0 once a question marked no is moved; a moved question is no longer required, but stays listed", () => {
    const root = madeUpBank();
    q(root, 1, [way(["S-read"])]);
    writeCounts(root);
    list(root, [{ id: "2097-s1-q01", fits: "no", to: "S-read", why: "the case is named in the passage" }, yes("2097-s1-q02")]);
    expect(checkModules(root)).toEqual({ code: 0, problems: [] });
  });

  it("ends with 1 on an entry not in shape: a fit not of the three, a move to no skill or one off the list, a long why, an id twice, a question not in the bank, totals not the entries'", () => {
    const root = madeUpBank();
    const long = Array.from({ length: 26 }, () => "word").join(" ");
    const read: Read[] = [
      { id: "2097-s1-q01", fits: "maybe", to: null, why: "a why" },
      { id: "2097-s1-q02", fits: "yes", to: "S-read", why: long },
      { id: "2097-s1-q02", fits: "no", to: null, why: "a why" },
      { id: "2097-s1-q03", fits: "no", to: "S-nowhere", why: "a why" },
      { id: "2097-s1-q09", fits: "yes", to: null, why: "" },
    ];
    list(root, read, { read: 1, yes: 0, no: 0, not_sure: 0, to: {} });
    const r = checkModules(root);
    expect(r.code).toBe(1);
    expect(r.problems).toEqual(expect.arrayContaining([
      `2097-s1-q01: fits is not "yes", "no" or "not sure"`,
      `2097-s1-q02: to is set, but fits is not "no"`,
      `2097-s1-q02: why is more than 25 words`,
      `2097-s1-q02: listed twice`,
      `2097-s1-q02: marked "no" with no skill to move to`,
      `2097-s1-q03: to S-nowhere is not in study/skills.md`,
      `2097-s1-q09: not a question of the bank`,
      `2097-s1-q09: why is empty`,
      `${APPLY_IDEA_FILE}: totals are not the count of the entries`,
    ]));
  });
});
