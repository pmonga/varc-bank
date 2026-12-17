/**
 * The proofs of the compare of our answers with the key of the second site (the bank's note 0032). Every paper and key here is made
 * up (tests/bank_made_up.ts); no word of a real paper or key page is in this file.
 *
 * The made-up first solve answers 2, 2, 2413, 3, 3; the made-up read files mark the first site's key 2 for q01 and 3 for q05.
 * From note 0036 the first site's mark is read from the read file, not from metadata.key (which now holds the 2iim key).
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { fillKey } from "../scripts/bank/key.js";
import { keyCompare } from "../scripts/bank/key-compare.js";
import { SLOT, YEAR, Q, edit, fresh, rd, run, solved, wr } from "./bank_made_up.js";

const made: string[] = [];
afterEach(() => { for (const root of made.splice(0)) rmSync(root, { recursive: true, force: true }); });

const id = (n: number) => `${YEAR}-s${SLOT}-q${String(n).padStart(2, "0")}`;
const CHECKS = (root: string) => join(root, "checks", `${YEAR}-slot${SLOT}`);
const OUT = (root: string) => join(CHECKS(root), "key-compare.json");
const KEYS = (root: string) => join(root, "past_papers", "keys", `${YEAR}-slot${SLOT}.json`);
/** A made-up key file, in the shape read-keys.ts writes; a key of null is a question the reader could not key. */
function keyFile(root: string, keys: Record<number, string | null>): void {
  mkdirSync(join(root, "past_papers", "keys"), { recursive: true });
  const questions: Record<string, unknown> = {};
  for (const [n, k] of Object.entries(keys)) questions[id(Number(n))] = { key: k, matched: null, why_none: k === null ? "made up: not found" : null };
  wr(KEYS(root), { source: "2iim", official: false, questions });
}
/** The made-up paper solved, q02 marked not sure, the key file written and the key filled by key.ts (note 0036: the 2iim key where
 * it keys a question, else the first site's); the 2iim key: q01 agree, q02 differ (a choice), q03 differ (a typed order, the same digits
 * in another order), q04 no key, q05 agree. Where the first site and 2iim differ (clash), key.ts refuses and the keys stay empty. */
function paper(keys: Record<number, string | null> = { 1: "2", 2: "1", 3: "2431", 4: null, 5: "3" }, clash = false): string {
  const root = solved(); made.push(root);
  edit(Q(root, 2, "solution.json"), (s) => { s.sure = "not sure"; s.doubt = "choice 1 could be read in, if the museum is the point"; });
  keyFile(root, keys);
  const k = fillKey({ root, year: YEAR, slot: SLOT, today: "2099-05-01" });
  expect(k.code).toBe(clash ? 1 : 0);
  expect(k.clashes.length > 0).toBe(clash);
  expect(run(root, true).code).toBe(0);
  return root;
}
const cmp = (root: string) => keyCompare({ root, year: YEAR, slot: SLOT });
const rows = (root: string) => Object.fromEntries(rd(OUT(root)).questions.map((q: any) => [q.id, q]));
/** Every file under the paper's records, read files, keys and study, by its bytes. */
function snapshot(root: string): Map<string, string> {
  const out = new Map<string, string>();
  const visit = (d: string): void => { if (!existsSync(d)) return; for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) visit(p); else out.set(p, readFileSync(p).toString("base64")); } };
  for (const d of ["questions", "passages", "past_papers", "study"]) visit(join(root, d));
  return out;
}

describe("our answers and the key compared (note 0032)", () => {
  it("(a) an agree, a differ and a no key, for a choice", () => {
    const root = paper();
    const r = cmp(root);
    expect(r.problems).toEqual([]);
    expect(r.code).toBe(0);
    const by = rows(root);
    expect(by[id(1)]).toMatchObject({ id: id(1), ours: "2", sure: "sure", key: "2", result: "agree" });
    expect(by[id(2)]).toMatchObject({ id: id(2), ours: "2", sure: "not sure", key: "1", result: "differ" });
    expect(by[id(4)]).toMatchObject({ id: id(4), ours: "3", sure: "sure", key: null, result: "no key" });
  });

  it("(b) a typed answer agrees only with the same digits in the same order", () => {
    const root = paper();
    expect(cmp(root).code).toBe(0);
    expect(rows(root)[id(3)]).toMatchObject({ ours: "2413", key: "2431", result: "differ" });
    const again = paper({ 1: "2", 2: "1", 3: "2413", 4: null, 5: "3" });
    expect(cmp(again).code).toBe(0);
    expect(rows(again)[id(3)]).toMatchObject({ ours: "2413", key: "2413", result: "agree" });
  });

  it("(c) a question missing from the key file is a no key", () => {
    const root = paper({ 1: "2", 2: "1", 3: "2431", 5: "3" });
    expect(cmp(root).code).toBe(0);
    expect(rows(root)[id(4)]).toMatchObject({ key: null, result: "no key" });
  });

  it("(d) the totals, split by sure and not sure", () => {
    const root = paper();
    expect(cmp(root).code).toBe(0);
    const t = rd(OUT(root)).totals;
    expect(t).toMatchObject({
      questions: 5, agree: 2, differ: 2, no_key: 1,
      sure: { questions: 4, agree: 2, differ: 1, no_key: 1 },
      not_sure: { questions: 1, agree: 0, differ: 1, no_key: 0 },
    });
  });

  it("(e) the spread of choice positions, ours and the key's, over the questions with four choices", () => {
    const root = paper();
    expect(cmp(root).code).toBe(0);
    // q01, q02, q05 have four choices: ours 2, 2, 3; the key's 2, 1, 3. The typed q03 and q04 are not counted.
    expect(rd(OUT(root)).spread).toEqual({ questions: 3, ours: { "1": 0, "2": 2, "3": 1, "4": 0 }, key: { "1": 1, "2": 1, "3": 1, "4": 0 } });
  });

  it("(f) the first site's mark, and whether it agrees with the 2iim key; the second solve where there is one", () => {
    const root = paper({ 1: "4", 2: "1", 3: "2431", 4: null, 5: "3" }, true);
    mkdirSync(CHECKS(root), { recursive: true });
    wr(join(CHECKS(root), "second-solve.json"), [1, 2, 3, 4, 5].map((n) => ({ id: id(n), answer: n === 2 ? "1" : ["2", "2", "2413", "3", "3"][n - 1], why: "our own short reason", wrong: [], sure: "sure", doubt: null })));
    expect(cmp(root).code).toBe(0);
    const by = rows(root);
    expect(by[id(1)].first_site).toEqual({ key: "2", agrees_with_2iim: false });
    expect(by[id(5)].first_site).toEqual({ key: "3", agrees_with_2iim: true });
    expect(by[id(2)]).not.toHaveProperty("first_site");
    expect(by[id(2)].second).toBe("1");
    expect(by[id(1)].second).toBe("2");
    expect(rd(OUT(root)).totals.first_site).toEqual({ marks: 2, agree_with_2iim: 1, differ_from_2iim: 1, no_2iim_key: 0 });
    // with no second solve there is no second field
    const plain = paper();
    expect(cmp(plain).code).toBe(0);
    expect(rows(plain)[id(1)]).not.toHaveProperty("second");
  });

  it("(g) refuses a paper not solved, and writes nothing", () => {
    const root = fresh(); made.push(root);
    keyFile(root, { 1: "2", 2: "1", 3: "2431", 4: null, 5: "3" });
    const r = cmp(root);
    expect(r.code).toBe(1);
    expect(r.problems.some((x) => /check-records --solved/.test(x)), JSON.stringify(r.problems)).toBe(true);
    expect(existsSync(OUT(root))).toBe(false);
  });

  it("(h) refuses a paper with no key file, or a key file with a question not of the paper, and writes nothing", () => {
    const root = solved(); made.push(root);
    expect(cmp(root).code).toBe(1);
    expect(existsSync(OUT(root))).toBe(false);
    keyFile(root, { 1: "2", 9: "1" });
    const r = cmp(root);
    expect(r.code).toBe(1);
    expect(r.problems.some((x) => /q09 is not a question of the paper/.test(x)), JSON.stringify(r.problems)).toBe(true);
    expect(existsSync(OUT(root))).toBe(false);
  });

  it("(i) changes no record, and a second run writes the same bytes", () => {
    const root = paper();
    const before = snapshot(root);
    expect(cmp(root).code).toBe(0);
    const first = readFileSync(OUT(root), "utf8");
    expect(snapshot(root)).toEqual(before);
    expect(cmp(root).code).toBe(0);
    expect(readFileSync(OUT(root), "utf8")).toBe(first);
    expect(snapshot(root)).toEqual(before);
  });
});
