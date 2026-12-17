/**
 * The proofs of the second site's key put into each record, and "validated" set by code (the bank's note 0036). Every paper and key
 * here is made up (tests/bank_made_up.ts); no word of a real paper or key page is in this file.
 *
 * The made-up first solve answers 2, 2, 2413, 3, 3, all sure; here q02 is marked not sure. The made-up read files mark the first
 * site's key 2 for q01 and 3 for q05. Every record is marked "solved", with the solve's review entry, as a real solved paper is.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { fillKey } from "../scripts/bank/key.js";
import { SLOT, YEAR, Q, edit, fresh, rd, run, solved, wr } from "./bank_made_up.js";

const made: string[] = [];
afterEach(() => { for (const root of made.splice(0)) rmSync(root, { recursive: true, force: true }); });

const DAY = "2099-07-01";
const RESOLVED = "re-solved after the key was read";
const id = (n: number) => `${YEAR}-s${SLOT}-q${String(n).padStart(2, "0")}`;
const KEYS = (root: string) => join(root, "past_papers", "keys", `${YEAR}-slot${SLOT}.json`);
const meta = (root: string, n: number) => rd(Q(root, n, "metadata.json"));
const fill = (root: string) => fillKey({ root, year: YEAR, slot: SLOT, today: DAY });

/** A made-up key file of the second site, in the shape read-keys.ts writes; a key of null is a question its reader could not key. */
function keyFile(root: string, keys: Record<number, string | null>): void {
  mkdirSync(join(root, "past_papers", "keys"), { recursive: true });
  const questions: Record<string, unknown> = {};
  for (const [n, k] of Object.entries(keys)) questions[id(Number(n))] = { key: k, matched: null, why_none: k === null ? "made up: not found" : null };
  wr(KEYS(root), { source: "2iim", official: false, questions });
}
/** The made-up paper solved and marked solved, q02 not sure, and the key file given (none if null). */
function paper(keys: Record<number, string | null> | null = { 1: "2", 2: "2", 3: "2431", 4: null, 5: "3" }): string {
  const root = solved(); made.push(root);
  edit(Q(root, 2, "solution.json"), (s) => { s.sure = "not sure"; s.doubt = "choice 1 could be read in, if the museum is the point"; });
  for (let n = 1; n <= 5; n++) edit(Q(root, n, "metadata.json"), (m) => { m.status = "solved"; m.review.push({ by: "agent", note: "0003", what: "first blind solve", on: "2099-02-02" }); });
  if (keys) keyFile(root, keys);
  return root;
}
/** Every file under the given folders, by its bytes. */
function snapshot(root: string, dirs = ["questions", "passages", "past_papers", "study", "checks"], only: (f: string) => boolean = () => true): Map<string, string> {
  const out = new Map<string, string>();
  const visit = (d: string): void => { if (!existsSync(d)) return; for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) visit(p); else if (only(f)) out.set(p, readFileSync(p).toString("base64")); } };
  for (const d of dirs) visit(join(root, d));
  return out;
}
const fails = (root: string, want: RegExp) => {
  const r = run(root, true);
  expect(r.code).toBe(1);
  expect(r.problems.some((x) => want.test(x)), `no problem matching ${want}: ${JSON.stringify(r.problems)}`).toBe(true);
};

describe("the 2iim key into each record, and validated by code (note 0036)", () => {
  it("(a) a 2iim key that agrees with a sure solve: validated, with the one review entry by code; nothing else changes", () => {
    const root = paper();
    const before = meta(root, 1);
    const r = fill(root);
    expect(r.problems).toEqual([]);
    expect(r.code).toBe(0);
    const m = meta(root, 1);
    expect(m.key).toEqual({ value: "2", from: "2iim", official: false, agrees_with_ours: true });
    expect(m.status).toBe("validated");
    expect(m.review).toEqual([...before.review, { by: "code", note: "0036", what: "the 2iim key agrees with a sure solve", on: DAY }]);
    expect(m.updated).toBe(DAY);
    expect(m.version).toBe(before.version + 1);
    const rest = (x: any) => { const { key: _k, status: _s, review: _r, updated: _u, version: _v, ...o } = x; return o; };
    expect(rest(m)).toEqual(rest(before));
    expect(meta(root, 5).status).toBe("validated");
    expect(run(root, true).problems).toEqual([]);
  });

  it("(b) a 2iim key that agrees with a not sure solve: validated, with the one review entry by code; its doubt kept; nothing else changes (note 0053)", () => {
    const root = paper();
    const before = meta(root, 2);
    const sol = readFileSync(Q(root, 2, "solution.json"));
    expect(fillKey({ root, year: YEAR, slot: SLOT, today: DAY, note: "0053" }).code).toBe(0);
    const m = meta(root, 2);
    expect(m.key).toEqual({ value: "2", from: "2iim", official: false, agrees_with_ours: true });
    expect(m.status).toBe("validated");
    expect(m.review).toEqual([...before.review, { by: "code", note: "0053", what: "the 2iim key agrees with a not-sure solve; its doubt is kept", on: DAY }]);
    expect(m.updated).toBe(DAY);
    expect(m.version).toBe(before.version + 1);
    const rest = (x: any) => { const { key: _k, status: _s, review: _r, updated: _u, version: _v, ...o } = x; return o; };
    expect(rest(m)).toEqual(rest(before));
    expect(readFileSync(Q(root, 2, "solution.json")).equals(sol)).toBe(true);
    expect(rd(Q(root, 2, "solution.json")).sure).toBe("not sure");
    expect(run(root, true).problems).toEqual([]);
  });

  it("(c) a 2iim key that differs: the key goes in with agrees_with_ours false, the record stays solved, nothing else changes", () => {
    const root = paper();
    const before = meta(root, 3);
    expect(fill(root).code).toBe(0);
    const m = meta(root, 3);
    expect(m.key).toEqual({ value: "2431", from: "2iim", official: false, agrees_with_ours: false });
    expect({ ...m, key: before.key }).toEqual(before);
    // no key anywhere: empty, untouched
    expect(meta(root, 4).key).toEqual({ value: null, from: null, official: false, agrees_with_ours: null });
    expect(meta(root, 4).status).toBe("solved");
  });

  it("(d) no key file: the read file's key, from the kept page, as today; nothing validated", () => {
    const root = paper(null);
    expect(fill(root).code).toBe(0);
    expect(meta(root, 1).key).toEqual({ value: "2", from: "the kept page", official: false, agrees_with_ours: true });
    expect(meta(root, 5).key).toEqual({ value: "3", from: "the kept page", official: false, agrees_with_ours: true });
    for (let n = 1; n <= 5; n++) expect(meta(root, n).status).toBe("solved");
    // a key file that does not key a question: that question takes the read file's key
    const half = paper({ 1: null, 2: "2", 3: "2431", 4: null, 5: "3" });
    expect(fill(half).code).toBe(0);
    expect(meta(half, 1).key).toEqual({ value: "2", from: "the kept page", official: false, agrees_with_ours: true });
    expect(meta(half, 1).status).toBe("solved");
    expect(run(half, true).problems).toEqual([]);
  });

  it("(e) the first site and 2iim differ: the paper is refused, the question listed, nothing written", () => {
    const root = paper({ 1: "4", 2: "2", 3: "2431", 4: null, 5: "3" });
    const before = snapshot(root);
    const r = fill(root);
    expect(r.code).toBe(1);
    expect(r.clashes).toEqual([id(1)]);
    expect(snapshot(root)).toEqual(before);
  });

  it("(f) a sure solve that agrees but was re-solved after the key was read: stays solved; marked validated, the check fails it unless a person settled it", () => {
    const root = paper();
    edit(Q(root, 5, "metadata.json"), (m) => { m.review.push({ by: "agent", note: "0099", what: RESOLVED, on: "2099-06-01" }); });
    expect(fill(root).code).toBe(0);
    expect(meta(root, 5).key.agrees_with_ours).toBe(true);
    expect(meta(root, 5).status).toBe("solved");
    expect(meta(root, 1).status).toBe("validated");
    edit(Q(root, 5, "metadata.json"), (m) => { m.status = "validated"; });
    fails(root, /q05\/metadata\.json: status validated, but/);
    edit(Q(root, 5, "metadata.json"), (m) => { m.review.push({ by: "person", note: "a made-up settling", what: "read and settled", on: "2099-08-01" }); });
    expect(run(root, true).problems).toEqual([]);
  });

  it("(g) the check fails a record whose metadata.key is not what the key file and the read file make", () => {
    const at = (root: string, n: number, f: (k: any) => void) => edit(Q(root, n, "metadata.json"), (m) => f(m.key));
    let root = paper(); expect(fill(root).code).toBe(0);
    at(root, 1, (k) => { k.from = "the kept page"; }); fails(root, /q01\/metadata\.json: key/);
    root = paper(); expect(fill(root).code).toBe(0);
    at(root, 3, (k) => { k.agrees_with_ours = true; }); fails(root, /q03\/metadata\.json: key\.agrees_with_ours/);
    root = paper(); expect(fill(root).code).toBe(0);
    at(root, 3, (k) => { k.value = "2413"; }); fails(root, /q03\/metadata\.json: key\.value/);
    root = paper(); expect(fill(root).code).toBe(0);
    at(root, 2, (k) => { k.from = "somewhere else"; }); fails(root, /q02\/metadata\.json: key\.from/);
    // the key as it was before this note (the first site's, from the kept page) while a key file keys the question: fails
    root = paper(null); expect(fill(root).code).toBe(0);
    keyFile(root, { 1: "2", 2: "2", 3: "2431", 4: null, 5: "3" });
    fails(root, /q01\/metadata\.json: key/);
    // and the program takes that paper all the same, and puts the 2iim key in
    expect(fill(root).code).toBe(0);
    expect(meta(root, 1).key.from).toBe("2iim");
    expect(run(root, true).problems).toEqual([]);
  });

  it("(h) the check fails a record marked validated without rule 9: a differ, a not sure that differs, a not sure with no key (note 0053)", () => {
    const root = paper(); expect(fill(root).code).toBe(0);
    edit(Q(root, 3, "metadata.json"), (m) => { m.status = "validated"; });
    fails(root, /q03\/metadata\.json: status validated, but/);
    const b = paper(); expect(fill(b).code).toBe(0);
    edit(Q(b, 3, "solution.json"), (s) => { s.sure = "not sure"; s.doubt = "2431 could be read, if the rising comes last"; });
    edit(Q(b, 3, "metadata.json"), (m) => { m.status = "validated"; });
    fails(b, /q03\/metadata\.json: status validated, but/);
    const c = paper(); expect(fill(c).code).toBe(0);
    edit(Q(c, 4, "solution.json"), (s) => { s.sure = "not sure"; s.doubt = "choice 1 could be read in, if the turn is soft"; });
    edit(Q(c, 4, "metadata.json"), (m) => { m.status = "validated"; });
    fails(c, /q04\/metadata\.json: status validated, but/);
  });

  it("(i) a second run writes the same bytes", () => {
    const root = paper();
    expect(fill(root).code).toBe(0);
    expect(meta(root, 2).status).toBe("validated"); // the not sure that agrees (note 0053): not touched again
    const first = snapshot(root);
    const r = fillKey({ root, year: YEAR, slot: SLOT, today: "2099-09-09", note: "0099" });
    expect(r.code).toBe(0);
    expect(snapshot(root)).toEqual(first);
  });

  it("(j) no solution, css, question or passage file changes", () => {
    const root = paper();
    const notMeta = (f: string) => f !== "metadata.json";
    const before = snapshot(root, ["questions", "passages"], notMeta);
    expect(fill(root).code).toBe(0);
    expect(snapshot(root, ["questions", "passages"], notMeta)).toEqual(before);
  });

  it("(k) refuses a paper that fails check-records --solved, and writes nothing", () => {
    const root = fresh(); made.push(root);
    keyFile(root, { 1: "2", 2: "2", 3: "2431", 4: null, 5: "3" });
    const before = snapshot(root);
    const r = fill(root);
    expect(r.code).toBe(1);
    expect(r.problems.some((x) => /check-records --solved/.test(x)), JSON.stringify(r.problems)).toBe(true);
    expect(snapshot(root)).toEqual(before);
  });
});

/**
 * The proofs of note 0043: after a re-solve, key.ts sets agrees_with_ours itself; the guard lets by only a stale agrees_with_ours.
 * q03 is the order question: the made-up solve answers 2413. A re-solve here writes a new answer, adds the review entry
 * "re-solved after the key was read", and raises version, as a person or an agent re-solving does; agrees_with_ours is left as it was.
 */
describe("the key follows a re-solved answer (note 0043)", () => {
  const reSolve = (root: string, n: number, answer: string) => {
    edit(Q(root, n, "solution.json"), (s) => { s.answer = answer; });
    edit(Q(root, n, "metadata.json"), (m) => { m.review.push({ by: "agent", note: "0099", what: RESOLVED, on: "2099-06-01" }); m.updated = "2099-06-01"; m.version += 1; });
  };
  const rest = (x: any) => { const { key: _k, updated: _u, version: _v, ...o } = x; return o; };

  it("(a) re-solved to the key's answer while agrees_with_ours is still false: the program sets it true, status stays solved, no review entry added", () => {
    const root = paper();
    expect(fill(root).code).toBe(0);
    expect(meta(root, 3).key.agrees_with_ours).toBe(false);
    reSolve(root, 3, "2431");
    const before = meta(root, 3);
    const r = fill(root);
    expect(r.problems).toEqual([]);
    expect(r.code).toBe(0);
    const m = meta(root, 3);
    expect(m.key).toEqual({ value: "2431", from: "2iim", official: false, agrees_with_ours: true });
    expect(m.status).toBe("solved");
    expect(m.review).toEqual(before.review);
    expect(m.updated).toBe(DAY);
    expect(m.version).toBe(before.version + 1);
    expect(rest(m)).toEqual(rest(before));
    expect(r.counts.re_solved).toBe(1);
    expect(run(root, true).problems).toEqual([]);
  });

  it("(b) re-solved away from the key while agrees_with_ours is still true: the program sets it false, status stays solved, no review entry added", () => {
    const root = paper({ 1: "2", 2: "2", 3: "2413", 4: null, 5: "3" });
    edit(Q(root, 3, "solution.json"), (s) => { s.sure = "not sure"; s.doubt = "2431 could be read, if the rising comes last"; });
    expect(fill(root).code).toBe(0);
    expect(meta(root, 3).key.agrees_with_ours).toBe(true);
    expect(meta(root, 3).status).toBe("validated"); // note 0053: a not sure solve the key agrees with is validated
    reSolve(root, 3, "2431");
    edit(Q(root, 3, "metadata.json"), (m) => { m.status = "solved"; }); // a re-solve after validation takes the record back to solved
    const before = meta(root, 3);
    const r = fill(root);
    expect(r.problems).toEqual([]);
    expect(r.code).toBe(0);
    const m = meta(root, 3);
    expect(m.key).toEqual({ value: "2413", from: "2iim", official: false, agrees_with_ours: false });
    expect(m.status).toBe("solved");
    expect(m.review).toEqual(before.review);
    expect(m.updated).toBe(DAY);
    expect(m.version).toBe(before.version + 1);
    expect(rest(m)).toEqual(rest(before));
    expect(run(root, true).problems).toEqual([]);
  });

  it("(c) the command line check still fails a stale agrees_with_ours after a re-solve", () => {
    const root = paper();
    expect(fill(root).code).toBe(0);
    reSolve(root, 3, "2431");
    fails(root, /q03\/metadata\.json: key\.agrees_with_ours is not what code finds/);
  });

  it("(d) a key whose value is not what rule 4 makes still stops the program; the guard lets by only a stale agrees_with_ours", () => {
    const root = paper();
    expect(fill(root).code).toBe(0);
    reSolve(root, 3, "2431");
    edit(Q(root, 3, "metadata.json"), (m) => { m.key.value = "2143"; });
    const before = snapshot(root);
    const r = fill(root);
    expect(r.code).toBe(1);
    expect(r.problems.some((x) => /q03\/metadata\.json: key\.value/.test(x)), JSON.stringify(r.problems)).toBe(true);
    expect(snapshot(root)).toEqual(before);
    // and a from that is not rule 4's
    const b = paper();
    expect(fill(b).code).toBe(0);
    reSolve(b, 3, "2431");
    edit(Q(b, 3, "metadata.json"), (m) => { m.key.from = "somewhere else"; });
    const bBefore = snapshot(b);
    const rb = fill(b);
    expect(rb.code).toBe(1);
    expect(rb.problems.some((x) => /q03\/metadata\.json: key\.from/.test(x)), JSON.stringify(rb.problems)).toBe(true);
    expect(snapshot(b)).toEqual(bBefore);
  });

  it("(e) after a re-solve, a second run writes the same bytes", () => {
    const root = paper();
    expect(fill(root).code).toBe(0);
    reSolve(root, 3, "2431");
    expect(fill(root).code).toBe(0);
    const first = snapshot(root);
    const r = fillKey({ root, year: YEAR, slot: SLOT, today: "2099-09-09" });
    expect(r.code).toBe(0);
    expect(snapshot(root)).toEqual(first);
  });
});

/**
 * The proofs of note 0053 (the design copy v1.02, section 1; from-owner.md entry 3): a not sure solve the 2iim key agrees with is
 * validated by code, its doubt kept; a record re-solved after the key was read is never validated by code, only by a person.
 * The made-up q02 is the not sure solve (answer 2, the key 2).
 */
describe("a not sure solve the 2iim key agrees with is validated, its doubt kept (note 0053)", () => {
  const fill53 = (root: string) => fillKey({ root, year: YEAR, slot: SLOT, today: DAY, note: "0053" });
  const ENTRY = { by: "code", note: "0053", what: "the 2iim key agrees with a not-sure solve; its doubt is kept", on: DAY };

  it("(a) a not sure solve that the key agrees with: validated, the one entry; its solution file unchanged, byte for byte", () => {
    const root = paper();
    const notMeta = (f: string) => f !== "metadata.json";
    const files = snapshot(root, ["questions", "passages"], notMeta);
    const r = fill53(root);
    expect(r.problems).toEqual([]);
    expect(meta(root, 2).status).toBe("validated");
    expect(meta(root, 2).review.at(-1)).toEqual(ENTRY);
    expect(meta(root, 2).review.filter((e: any) => e.by === "code")).toEqual([ENTRY]);
    // the sure ones keep their own words
    expect(meta(root, 1).review.at(-1).what).toBe("the 2iim key agrees with a sure solve");
    expect(snapshot(root, ["questions", "passages"], notMeta)).toEqual(files);
    expect(r.counts.validated_now).toBe(3);
  });

  it("(b) a not sure solve that the key differs from: stays solved", () => {
    const root = paper();
    edit(Q(root, 3, "solution.json"), (s) => { s.sure = "not sure"; s.doubt = "2431 could be read, if the rising comes last"; });
    const before = meta(root, 3);
    expect(fill53(root).code).toBe(0);
    const m = meta(root, 3);
    expect(m.key.agrees_with_ours).toBe(false);
    expect({ ...m, key: before.key }).toEqual(before);
  });

  it("(c) a not sure solve that agrees but was re-solved after the key was read: stays solved; marked validated, the check fails it unless a person settled it", () => {
    const root = paper();
    edit(Q(root, 2, "metadata.json"), (m) => { m.review.push({ by: "agent", note: "0099", what: RESOLVED, on: "2099-06-01" }); });
    const before = meta(root, 2);
    expect(fill53(root).code).toBe(0);
    const m = meta(root, 2);
    expect(m.key.agrees_with_ours).toBe(true);
    expect(m.status).toBe("solved");
    expect(m.review).toEqual(before.review);
    edit(Q(root, 2, "metadata.json"), (x) => { x.status = "validated"; });
    fails(root, /q02\/metadata\.json: status validated, but/);
    edit(Q(root, 2, "metadata.json"), (x) => { x.review.push({ by: "agent", note: "a made-up entry", what: "read and settled", on: "2099-08-01" }); });
    fails(root, /q02\/metadata\.json: status validated, but/);
    edit(Q(root, 2, "metadata.json"), (x) => { x.review.push({ by: "person", note: "a made-up settling", what: "read and settled", on: "2099-08-01" }); });
    expect(run(root, true).problems).toEqual([]);
  });

  it("(d) the check passes a validated not sure record whose key agrees; fails one whose key differs or is empty", () => {
    const root = paper(); expect(fill53(root).code).toBe(0);
    expect(run(root, true).problems).toEqual([]);
    const b = paper({ 1: "2", 2: "1", 3: "2431", 4: null, 5: "3" }); expect(fill53(b).code).toBe(0);
    expect(meta(b, 2).key.agrees_with_ours).toBe(false);
    edit(Q(b, 2, "metadata.json"), (m) => { m.status = "validated"; });
    fails(b, /q02\/metadata\.json: status validated, but/);
    const c = paper({ 1: "2", 2: null, 3: "2431", 4: null, 5: "3" }); expect(fill53(c).code).toBe(0);
    expect(meta(c, 2).key.value).toBe(null);
    edit(Q(c, 2, "metadata.json"), (m) => { m.status = "validated"; });
    fails(c, /q02\/metadata\.json: status validated, but/);
  });

  it("(e) a validated not sure record keeps its doubt: with no doubt said, the check fails it", () => {
    const root = paper(); expect(fill53(root).code).toBe(0);
    expect(meta(root, 2).status).toBe("validated");
    edit(Q(root, 2, "solution.json"), (s) => { s.doubt = null; });
    fails(root, /q02\/solution\.json: not sure, with no doubt said/);
  });

  it("(f) a second run writes the same bytes", () => {
    const root = paper(); expect(fill53(root).code).toBe(0);
    const first = snapshot(root);
    expect(fillKey({ root, year: YEAR, slot: SLOT, today: "2099-09-09", note: "0099" }).code).toBe(0);
    expect(snapshot(root)).toEqual(first);
  });
});
