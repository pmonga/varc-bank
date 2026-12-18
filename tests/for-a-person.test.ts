/**
 * The proofs of the list for a person (the bank's note 0088): scripts/bank/for-a-person.ts on a small made-up bank of our own. Two
 * made-up papers. 2099 slot 1: q01 differs from the key (settle), q02 was re-solved after the key and now agrees (glance), q03 has no
 * key (no_key), q04 agrees and was never re-solved (not on the list). 2098 slot 1: q01 differs (settle, an older paper). No text of a
 * past paper is in this file.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { LIST_FILE, checkList, forAPerson, listText, writeList } from "../scripts/bank/for-a-person.js";

const REPO = join(import.meta.dirname, "..");
const roots: string[] = [];
afterEach(() => { while (roots.length) rmSync(roots.pop()!, { recursive: true, force: true }); });

const wr = (p: string, v: unknown) => { mkdirSync(join(p, ".."), { recursive: true }); writeFileSync(p, JSON.stringify(v, null, 2) + "\n"); };
const rd = (p: string): any => JSON.parse(readFileSync(p, "utf8"));
const RESOLVED = { by: "agent", note: "0099", what: "re-solved after the key was read", on: "2099-02-03" };
const FIRST = { by: "agent", note: "0098", what: "first blind solve", on: "2099-02-02" };

interface Made { n: number; kind: string; ours: string; sure: string; key: string | null; doubt: string | null; resolved: boolean }
const qdir = (root: string, year: number, n: number) => join(root, "questions", `${year}-slot1`, `q0${n}`);

/** One made-up paper: each question's metadata and solution, and the paper's key-compare.json. */
function paper(root: string, year: number, qs: Made[]): void {
  for (const q of qs) {
    const d = qdir(root, year, q.n);
    wr(join(d, "metadata.json"), { id: `${year}-s1-q0${q.n}`, section: "VARC", area: "RC", kind: q.kind, source: { exam: "CAT", year, slot: 1, number: q.n },
      status: "solved", review: q.resolved ? [FIRST, RESOLVED] : [FIRST] });
    wr(join(d, "solution.json"), { answer: q.ours, ways: [{ name: "a made-up way", steps: ["a step"], skills: [], knowledge: [] }], wrong: [], check: "made up",
      sure: q.sure, doubt: q.doubt });
  }
  wr(join(root, "checks", `${year}-slot1`, "key-compare.json"), { paper: `${year}-1`, key_source: "2iim", key_official: false, settled: false,
    questions: qs.map((q) => ({ id: `${year}-s1-q0${q.n}`, ours: q.ours, sure: q.sure, key: q.key,
      result: q.key === null ? "no key" : q.key === q.ours ? "agree" : "differ" })) });
}

function madeUpBank(): string {
  const root = mkdtempSync(join(tmpdir(), "varc-0088-test-"));
  roots.push(root);
  paper(root, 2099, [
    { n: 1, kind: "main-idea", ours: "2", sure: "not sure", key: "3", doubt: "Made-up: both cases of a cape's lamp.", resolved: true },
    { n: 2, kind: "tone", ours: "4", sure: "sure", key: "4", doubt: null, resolved: true },
    { n: 3, kind: "order-sentences", ours: "2413", sure: "sure", key: null, doubt: null, resolved: false },
    { n: 4, kind: "inference", ours: "1", sure: "sure", key: "1", doubt: null, resolved: false },
  ]);
  paper(root, 2098, [
    { n: 1, kind: "summary", ours: "1", sure: "not sure", key: "4", doubt: "Made-up: both cases of a tide.", resolved: true },
  ]);
  return root;
}

describe("the list for a person (for-a-person.ts)", () => {
  it("puts each question in one group by the closed rules, and leaves out one that agrees and was never re-solved", () => {
    const r = forAPerson(madeUpBank());
    expect(r.problems).toEqual([]);
    expect(r.code).toBe(0);
    const l = r.list!;
    expect(l.questions.map((q: any) => [q.id, q.group])).toEqual([
      ["2099-s1-q01", "settle"], ["2098-s1-q01", "settle"], ["2099-s1-q02", "glance"], ["2099-s1-q03", "no_key"]]);
    expect(l.counts).toEqual({ all: 4, settle: 2, glance: 1, no_key: 1 });
    expect(l.by_paper).toEqual({ "2099-1": { settle: 1, glance: 1, no_key: 1 }, "2098-1": { settle: 1, glance: 0, no_key: 0 } });
    expect(Object.keys(l.by_paper)).toEqual(["2099-1", "2098-1"]);
  });

  it("holds ids and short fields only, with the paths where the cases are written", () => {
    const l = forAPerson(madeUpBank()).list!;
    const [settle, , glance, noKey] = l.questions;
    expect(settle).toEqual({ id: "2099-s1-q01", year: 2099, slot: 1, number: 1, group: "settle", kind: "main-idea", ours: "2", key: "3", sure: "not sure",
      status: "solved", cases_in: ["solution.json: doubt", "solution.json: ways"] });
    expect(glance).toMatchObject({ group: "glance", ours: "4", key: "4", sure: "sure", cases_in: ["solution.json: ways"] });
    expect(noKey).toMatchObject({ group: "no_key", kind: "order-sentences", ours: "2413", key: null, cases_in: ["solution.json: ways"] });
    expect(JSON.stringify(l)).not.toContain("Made-up");
    expect(JSON.stringify(l)).not.toContain("a step");
  });

  it("places nothing, and fails, where a record and its compare do not match or a compare is missing", () => {
    const root = madeUpBank();
    const p = qdir(root, 2099, 4);
    const s = rd(join(p, "solution.json")); s.answer = "3"; wr(join(p, "solution.json"), s);
    const r = forAPerson(root);
    expect(r.code).toBe(1);
    expect(r.problems).toEqual(["2099-s1-q04: solution.json answer 3 is not key-compare.json ours 1: run key-compare again"]);
    rmSync(join(root, "checks", "2098-slot1"), { recursive: true });
    expect(forAPerson(root).problems).toContain("2098-slot1: checks/2098-slot1/key-compare.json is not there");
  });

  it("fails a differ whose two cases are not written in doubt", () => {
    const root = madeUpBank();
    const p = join(qdir(root, 2098, 1), "solution.json");
    const s = rd(p); s.doubt = null; wr(p, s);
    expect(forAPerson(root).problems).toEqual(["2098-s1-q01: differs from the key, and solution.json doubt holds no cases"]);
  });

  it("--check passes on the file it writes, and fails on a stale one (and on none)", () => {
    const root = madeUpBank();
    expect(checkList(root).code).toBe(1);
    writeList(root);
    expect(readFileSync(join(root, LIST_FILE), "utf8")).toBe(listText(root));
    expect(checkList(root)).toEqual({ code: 0, problems: [] });
    const m = join(qdir(root, 2099, 4), "metadata.json");
    const v = rd(m); v.review.push(RESOLVED); wr(m, v);
    const c = checkList(root);
    expect(c.code).toBe(1);
    expect(c.problems).toEqual([`${LIST_FILE} is not what for-a-person.ts writes now: run it again`]);
  });

  it("the program, run with --check, ends with 1 on a stale file and writes nothing; with 0 on a fresh one", () => {
    const root = madeUpBank();
    const run = (args: string[]) => spawnSync(join(REPO, "node_modules", ".bin", "tsx"), [join(REPO, "scripts", "bank", "for-a-person.ts"), "--root", root, ...args], { encoding: "utf8" });
    expect(run(["--check"]).status).toBe(1);
    expect(existsSync(join(root, LIST_FILE))).toBe(false);
    expect(run([]).status).toBe(0);
    expect(run(["--check"]).status).toBe(0);
    wr(join(root, LIST_FILE), { stale: true });
    const before = readFileSync(join(root, LIST_FILE), "utf8");
    expect(run(["--check"]).status).toBe(1);
    expect(readFileSync(join(root, LIST_FILE), "utf8")).toBe(before);
  }, 60_000);
});
