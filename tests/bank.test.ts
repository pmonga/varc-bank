/**
 * The proofs of the records of a question and a passage (the bank's note 0002): the build, the check of the records, and the key.
 * Every paper here is made up. No text of a past paper is in this file.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { build } from "../scripts/bank/build.js";
import { checkRecords } from "../scripts/bank/check-records.js";
import { committed, fillKey } from "../scripts/bank/key.js";
import { compare } from "../scripts/bank/compare.js";
import { joinNumbers, lowerParagraphs, mentions, renumber } from "../scripts/bank/renumber.js";
import { sentencesOf } from "../scripts/bank/records.js";

import { DIRECTION, ODD_TEXT, ORDER_TEXT, P, PARAS, PASSAGE, Q, Q_DIRECTION, SLOT, YEAR, choices, edit, fresh, madeUp, rd, readQ, run, solve, solved, wr } from "./bank_made_up.js";

describe("the build (a)", () => {
  it("writes every record in the shape, by code, and never copies the key", () => {
    const root = fresh();
    for (let n = 1; n <= 5; n++) for (const f of ["question.json", "solution.json", "css.json", "metadata.json"]) expect(existsSync(Q(root, n, f))).toBe(true);
    for (const f of ["passage.json", "reading.json"]) expect(existsSync(P(root, 1, f))).toBe(true);
    const q1 = rd(Q(root, 1, "question.json"));
    expect(q1).toEqual({ id: "2099-s1-q01", year: 2099, slot: 1, number: 1, answer_form: "choice", direction: null, text: "What do the keepers' logs mostly record?",
      choices: [{ id: "1", text: "their loneliness" }, { id: "2", text: "daily things of the cape" }, { id: "3", text: "the museum's plans" }, { id: "4", text: "the price of oil" }],
      sentences: [], passage: "2099-s1-p1", from: "past_papers/read/cracku/2099/slot1/varc/q001.json" });
    const q3 = rd(Q(root, 3, "question.json"));
    expect(q3.answer_form).toBe("typed");
    expect(q3.choices).toEqual([]);
    expect(q3.passage).toBeNull();
    expect(q3.sentences.map((s: any) => s.number)).toEqual([1, 2, 3, 4]);
    expect(q3.sentences[0].text).toBe("Then the baker shapes the risen dough into round loaves for the oven.");
    const p = rd(P(root, 1, "passage.json"));
    expect(p.id).toBe("2099-s1-p1");
    expect(p.text).toBe(PASSAGE);
    expect(p.paragraphs).toEqual(PARAS);
    expect(p.paragraph_count).toBe(3);
    expect(p.questions).toEqual(["2099-s1-q01", "2099-s1-q02"]);
    expect(p.word_count).toBe(PASSAGE.split(/\s+/).length);
    const m = rd(Q(root, 1, "metadata.json"));
    expect(m).toMatchObject({ id: "2099-s1-q01", section: "VARC", area: "RC", kind: null, key: { value: null, from: null, official: false, agrees_with_ours: null },
      status: "draft", review: [], made: "taken as it is", created: "2099-02-01", updated: "2099-02-01", version: 1,
      source: { exam: "CAT", year: 2099, slot: 1, number: 1, site: "cracku", read_file: "past_papers/read/cracku/2099/slot1/varc/q001.json" } });
    expect(rd(Q(root, 5, "metadata.json")).area).toBe("VA");
    expect(rd(Q(root, 1, "solution.json"))).toEqual({ answer: null, ways: [], wrong: [], check: null, sure: null, doubt: null });
    expect(rd(Q(root, 1, "css.json")).measures).toEqual({ steps: null, reading_needed: null, best_wrong: { choice: null, closeness: null } });
    expect(rd(P(root, 1, "reading.json"))).toEqual({ subject: null, kind_of_writing: null, run: [], tone: null });
    // the key: the read file of q01 marks "2" and q05 marks "3"; no record holds it
    for (const n of [1, 5]) {
      const all = ["question.json", "solution.json", "css.json", "metadata.json"].map((f) => readFileSync(Q(root, n, f), "utf8")).join("\n");
      expect(all).not.toMatch(/"key_official"/);
      expect(rd(Q(root, n, "metadata.json")).key.value).toBeNull();
      expect(rd(Q(root, n, "question.json"))).not.toHaveProperty("key");
    }
    rmSync(root, { recursive: true, force: true });
  });
});

describe("a second build (b)", () => {
  it("leaves a filled solve as it was", () => {
    const root = fresh();
    solve(root);
    const before = [1, 2, 3, 4, 5].flatMap((n) => ["solution.json", "css.json"].map((f) => readFileSync(Q(root, n, f), "utf8"))).concat(readFileSync(P(root, 1, "reading.json"), "utf8"));
    edit(Q(root, 2, "metadata.json"), (m) => { m.review.push({ by: "someone", on: "2099-02-01", said: "read" }); m.status = "validated"; });
    build({ root, year: YEAR, slot: SLOT, today: "2099-03-01" });
    const after = [1, 2, 3, 4, 5].flatMap((n) => ["solution.json", "css.json"].map((f) => readFileSync(Q(root, n, f), "utf8"))).concat(readFileSync(P(root, 1, "reading.json"), "utf8"));
    expect(after).toEqual(before);
    const m2 = rd(Q(root, 2, "metadata.json"));
    expect(m2.status).toBe("validated");
    expect(m2.review).toHaveLength(1);
    expect(m2.created).toBe("2099-02-01");
    expect(m2.kind).toBe("purpose-of-part"); // the kind, by code, from the solve's css
    // a third build changes nothing at all
    const snap = () => [1, 2, 3, 4, 5].map((n) => readFileSync(Q(root, n, "metadata.json"), "utf8")).join("");
    const s1 = snap();
    build({ root, year: YEAR, slot: SLOT, today: "2099-04-01" });
    expect(snap()).toBe(s1);
    rmSync(root, { recursive: true, force: true });
  });
});

describe("the check of the records (c)", () => {
  it("ends with 0 on a sound made-up paper, unfilled", () => { const r = run(fresh()); expect(r.problems).toEqual([]); expect(r.code).toBe(0); });
  it("ends with 0 on a sound made-up paper, solved, with and without --solved", () => {
    const root = solved();
    expect(run(root).problems).toEqual([]);
    const r = run(root, true);
    expect(r.problems).toEqual([]);
    expect(r.code).toBe(0);
    // marked solved, with its review entry: still 0
    for (let n = 1; n <= 5; n++) edit(Q(root, n, "metadata.json"), (m) => { m.status = "solved"; m.review.push({ by: "agent", note: "0003", what: "first blind solve", on: "2099-02-02" }); });
    expect(run(root, true).problems).toEqual([]);
  });

  /** Each broken case: what is broken, how, and the problem the check must name for it. */
  const broken: [string, (root: string) => void, RegExp][] = [
    ["a question's folder is missing", (r) => rmSync(join(r, "questions", `${YEAR}-slot${SLOT}`, "q04"), { recursive: true }), /q04: no folder/],
    ["a question's file is missing", (r) => rmSync(Q(r, 2, "css.json")), /q02\/css\.json: not there/],
    ["a passage's file is missing", (r) => rmSync(P(r, 1, "reading.json")), /p1\/reading\.json: not there/],
    ["a folder is there for no read question", (r) => mkdirSync(Q(r, 9, ""), { recursive: true }), /q09: no read question/],
    ["a field has the wrong type", (r) => edit(Q(r, 1, "question.json"), (q) => { q.number = "1"; }), /q01\/question\.json: its number is not/],
    ["a field of ours has the wrong type", (r) => edit(Q(r, 1, "solution.json"), (s) => { s.ways = "none"; }), /q01\/solution\.json: of the wrong type: ways/],
    ["a field is missing", (r) => edit(Q(r, 1, "metadata.json"), (m) => { delete m.status; }), /q01\/metadata\.json: missing status/],
    ["question.json's text is not the read file's", (r) => edit(Q(r, 2, "question.json"), (q) => { q.text += " Changed."; }), /q02\/question\.json: its text is not/],
    ["question.json's choices are not the read file's", (r) => edit(Q(r, 2, "question.json"), (q) => { q.choices[1].text = "something else"; }), /q02\/question\.json: its choices is not/],
    ["question.json's passage tie is not the read file's", (r) => edit(Q(r, 5, "question.json"), (q) => { q.passage = "2099-s1-p1"; }), /q05\/question\.json: its passage is not/],
    ["passage.json's text is not the read file's", (r) => edit(P(r, 1, "passage.json"), (p) => { p.text = p.text.replace("gulls", "terns"); }), /p1\/passage\.json: its text is not/],
    ["passage.json's direction is not the read file's (note 0005)", (r) => edit(P(r, 1, "passage.json"), (p) => { p.direction = null; }), /p1\/passage\.json: its direction is not/],
    ["passage.json's direction is missing (note 0005)", (r) => edit(P(r, 1, "passage.json"), (p) => { delete p.direction; }), /p1\/passage\.json: missing direction/],
    ["question.json's direction is not the read file's (note 0005)", (r) => edit(Q(r, 3, "question.json"), (q) => { q.direction = "Made-up other direction."; }), /q03\/question\.json: its direction is not/],
    ["question.json's direction is missing (note 0005)", (r) => edit(Q(r, 1, "question.json"), (q) => { delete q.direction; }), /q01\/question\.json: missing direction/],
    ["passage.json's word count is wrong", (r) => edit(P(r, 1, "passage.json"), (p) => { p.word_count += 1; }), /p1\/passage\.json: its word_count is not/],
    ["passage.json's questions are not the ones that point to it", (r) => edit(P(r, 1, "passage.json"), (p) => { p.questions = ["2099-s1-q01"]; }), /p1\/passage\.json: its questions is not/],
    ["a key is in question.json", (r) => edit(Q(r, 1, "question.json"), (q) => { q.key = "2"; }), /q01\/question\.json: fields beyond the shape: key/],
    ["metadata's key is filled and not the read file's", (r) => edit(Q(r, 1, "metadata.json"), (m) => { m.key = { value: "3", from: "the kept page", official: false, agrees_with_ours: null }; }), /q01\/metadata\.json: key\.value is not the key rule 4 makes/],
    ["metadata's key is marked official", (r) => edit(Q(r, 1, "metadata.json"), (m) => { m.key.official = true; }), /q01\/metadata\.json: key not marked not official/],
    ["a level field", (r) => edit(Q(r, 3, "question.json"), (q) => { q.level = "hard"; }), /q03\/question\.json: a field \.level: no level and no time/],
    ["a time field", (r) => edit(Q(r, 3, "metadata.json"), (m) => { m.time = 90; }), /q03\/metadata\.json: a field \.time: no level and no time/],
    ["a status not in the list", (r) => edit(Q(r, 1, "metadata.json"), (m) => { m.status = "done"; }), /q01\/metadata\.json: status not one of/],
    ["an empty record is marked solved", (r) => edit(Q(r, 1, "metadata.json"), (m) => { m.status = "solved"; m.review.push({ by: "agent", note: "0003", what: "first blind solve", on: "2099-02-02" }); }), /q01\/metadata\.json: status solved, but its solution\.json and css\.json are not both filled/],
  ];
  const brokenSolve: [string, (root: string) => void, RegExp][] = [
    ["the answer is not one of the choices", (r) => edit(Q(r, 1, "solution.json"), (s) => { s.answer = "5"; }), /q01\/solution\.json: the answer is not one of the choices/],
    ["a typed order is not a full order", (r) => edit(Q(r, 3, "solution.json"), (s) => { s.answer = "241"; }), /q03\/solution\.json: the answer is not a full order/],
    ["a typed order repeats a sentence", (r) => edit(Q(r, 3, "solution.json"), (s) => { s.answer = "2441"; }), /q03\/solution\.json: the answer is not a full order/],
    ["the sentence that does not belong is not a sentence", (r) => edit(Q(r, 4, "solution.json"), (s) => { s.answer = "7"; }), /q04\/solution\.json: the answer is not one of the sentence numbers/],
    ["a wrong choice has no why_wrong", (r) => edit(Q(r, 1, "solution.json"), (s) => { s.wrong = s.wrong.slice(1); }), /q01\/solution\.json: no why_wrong for choice 1/],
    ["a way has no steps", (r) => edit(Q(r, 2, "solution.json"), (s) => { s.ways[0].steps = []; }), /q02\/solution\.json ways\[0\]: no steps/],
    ["a skill id is not in the list", (r) => edit(Q(r, 2, "solution.json"), (s) => { s.ways[0].skills = ["S-not-in-the-list"]; }), /skills id S-not-in-the-list is not in study\/skills\.md/],
    ["a knowledge id is not in the list", (r) => edit(Q(r, 2, "solution.json"), (s) => { s.ways[0].knowledge = ["K-not-in-the-list"]; }), /knowledge id K-not-in-the-list is not in study\/knowledge\.md/],
    ["a skill rests on knowledge not in the list", (r) => writeFileSync(join(r, "study", "skills.md"), "# Skills\n\n- `S-find-the-thread` — Find the thread — follow the parts — rests on: `K-turn-words`, `K-missing`\n"), /S-find-the-thread rests on K-missing/],
    ["sure is not set", (r) => edit(Q(r, 5, "solution.json"), (s) => { s.sure = null; }), /q05\/solution\.json: sure is not set/],
    ["a wrong choice has no trap", (r) => edit(Q(r, 1, "css.json"), (c) => { c.traps = c.traps.slice(1); }), /q01\/css\.json: no trap for choice 1/],
    ["the measures are not set", (r) => edit(Q(r, 2, "css.json"), (c) => { c.measures.reading_needed = null; }), /q02\/css\.json: measures\.reading_needed not set/],
    ["the steps measured are not the shortest way's", (r) => edit(Q(r, 2, "css.json"), (c) => { c.measures.steps = 5; }), /q02\/css\.json: measures\.steps is not the count/],
    ["the kind is not one of the kinds", (r) => edit(Q(r, 2, "css.json"), (c) => { c.kind = "guesswork"; }), /q02\/css\.json: kind not one of the kinds/],
    ["a level field in a filled css", (r) => edit(Q(r, 3, "css.json"), (c) => { c.measures.level = "hard"; }), /q03\/css\.json: a field \.measures\.level: no level and no time/],
    ["eight words of a past passage in a solution", (r) => edit(Q(r, 1, "solution.json"), (s) => { s.ways[0].steps[1] = "they wrote instead about gulls, lamp oil, broken clocks"; }), /q01\/solution\.json: ways\[0\]\.steps\[1\] holds eight words in a row/],
    ["eight words of a past question in a css", (r) => edit(Q(r, 3, "css.json"), (c) => { c.entry_point = "first the flour and water are mixed with a little salt"; }), /q03\/css\.json: entry_point holds eight words in a row/],
    ["eight words of a past choice in a solution", (r) => edit(Q(r, 5, "solution.json"), (s) => { s.check = "the third said tea is grown on hills and drunk widely"; }), /q05\/solution\.json: check holds eight words in a row/],
    ["eight words of a past passage in a reading", (r) => edit(P(r, 1, "reading.json"), (g) => { g.tone = "written in pencil and often smudged by salt spray"; }), /p1\/reading\.json: tone holds eight words in a row/],
    ["a solved record has no review", (r) => edit(Q(r, 2, "metadata.json"), (m) => { m.status = "solved"; m.review = []; }), /q02\/metadata\.json: status solved, with no entry in review/],
    ["a record marked solved has its css emptied", (r) => { edit(Q(r, 2, "metadata.json"), (m) => { m.status = "solved"; m.review.push({ by: "agent", note: "0003", what: "first blind solve", on: "2099-02-02" }); }); wr(Q(r, 2, "css.json"), rd(Q(fresh(), 2, "css.json"))); }, /q02\/metadata\.json: status solved, but its solution\.json and css\.json are not both filled/],
    ["eight words of a past passage in study/", (r) => writeFileSync(join(r, "study", "notes.md"), "An example: their notes, written in pencil and often smudged by salt.\n"), /study\/notes\.md: holds eight words in a row/],
  ];
  const expectOnly = (problems: string[], want: RegExp): void => {
    expect(problems.some((x) => want.test(x)), `no problem matching ${want}: ${JSON.stringify(problems)}`).toBe(true);
  };
  for (const [what, breakIt, want] of broken) it(`ends with 1 when ${what}`, () => { const root = fresh(); expect(run(root).code).toBe(0); breakIt(root); const r = run(root); expect(r.code).toBe(1); expectOnly(r.problems, want); });
  for (const [what, breakIt, want] of brokenSolve) it(`ends with 1 when ${what}`, () => { const root = solved(); expect(run(root).code).toBe(0); breakIt(root); const r = run(root); expect(r.code).toBe(1); expectOnly(r.problems, want); });
  it("ends with 1 with --solved when a record is still empty, and 0 without", () => {
    const root = fresh();
    expect(run(root).code).toBe(0);
    expect(run(root, true).code).toBe(1);
    const half = solved();
    wr(Q(half, 4, "css.json"), rd(Q(fresh(), 4, "css.json")));
    expect(run(half).code).toBe(0);
    expect(run(half, true).code).toBe(1);
  });
});

describe("the key (d)", () => {
  it("fills the key from the read file and sets agrees_with_ours true and false rightly", () => {
    const root = solved();
    edit(Q(root, 5, "solution.json"), (s) => { s.answer = "4"; s.wrong = [1, 2, 3].map((c) => ({ choice: String(c), why_wrong: "it misses the hills" })); });
    edit(Q(root, 5, "css.json"), (c) => { c.traps = [1, 2, 3].map((x) => ({ choice: String(x), why_tempting: "it sounds close" })); });
    expect(run(root).code).toBe(0);
    const r = fillKey({ root, year: YEAR, slot: SLOT, today: "2099-05-01" });
    expect(r.code).toBe(0);
    expect(rd(Q(root, 1, "metadata.json")).key).toEqual({ value: "2", from: "the kept page", official: false, agrees_with_ours: true });
    expect(rd(Q(root, 5, "metadata.json")).key).toEqual({ value: "3", from: "the kept page", official: false, agrees_with_ours: false });
    expect(rd(Q(root, 2, "metadata.json")).key).toEqual({ value: null, from: null, official: false, agrees_with_ours: null });
    expect(rd(Q(root, 1, "metadata.json")).updated).toBe("2099-05-01");
    expect(r.counts).toEqual({ questions: 5, with_key: 2, from_2iim: 0, agrees: 1, differs: 1, validated: 0, validated_now: 0, not_sure_agrees: 0, re_solved: 0 });
    // a key from the read file (no key file) validates nothing (note 0036)
    for (let n = 1; n <= 5; n++) expect(rd(Q(root, n, "metadata.json")).status).not.toBe("validated");
    expect(run(root, true).code).toBe(0);
    // a build after it keeps the key
    build({ root, year: YEAR, slot: SLOT, today: "2099-06-01" });
    expect(rd(Q(root, 1, "metadata.json")).key.value).toBe("2");
  });
  it("will not run before the solve", () => {
    const root = fresh();
    const r = fillKey({ root, year: YEAR, slot: SLOT, today: "2099-05-01" });
    expect(r.code).toBe(1);
    expect(rd(Q(root, 1, "metadata.json")).key.value).toBeNull();
  });
});

describe("the compare of two solves (note 0004)", () => {
  const CHECKS = (root: string) => join(root, "checks", `${YEAR}-slot${SLOT}`);
  const entry = (n: number, answer: string, sure = "sure") => ({ id: `${YEAR}-s${SLOT}-q${String(n).padStart(2, "0")}`, answer, why: "our own short reason", wrong: [], sure, doubt: sure === "sure" ? null : "another choice could be read in" });
  /** The made-up first solve answers 2, 2, 2413, 3, 3; this second solve differs on q02 (a choice) and q03 (one swap of two digits). */
  const second = (root: string, xs = [entry(1, "2"), entry(2, "1", "not sure"), entry(3, "2431"), entry(4, "3"), entry(5, "3")]) => {
    mkdirSync(CHECKS(root), { recursive: true });
    wr(join(CHECKS(root), "second-solve.json"), xs);
  };
  const cmp = (root: string) => compare({ root, year: YEAR, slot: SLOT });
  /** Every file under the paper's records and read files, by its bytes. */
  const snapshot = (root: string): Map<string, string> => {
    const out = new Map<string, string>();
    const visit = (d: string): void => { if (!existsSync(d)) return; for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) visit(p); else out.set(p, readFileSync(p).toString("base64")); } };
    for (const d of ["questions", "passages", "past_papers", "study"]) visit(join(root, d));
    return out;
  };

  it("(a) marks agree and disagree rightly, for a choice and for a typed order", () => {
    const root = solved();
    second(root);
    const r = cmp(root);
    expect(r.problems).toEqual([]);
    expect(r.code).toBe(0);
    const out = rd(join(CHECKS(root), "compare.json"));
    const by = Object.fromEntries(out.questions.map((q: any) => [q.id, q]));
    expect(by["2099-s1-q01"]).toEqual({ id: "2099-s1-q01", first: "2", second: "2", agree: true, first_sure: "sure", second_sure: "sure" });
    expect(by["2099-s1-q02"]).toEqual({ id: "2099-s1-q02", first: "2", second: "1", agree: false, first_sure: "sure", second_sure: "not sure" });
    expect(by["2099-s1-q03"].agree).toBe(false);
    expect(by["2099-s1-q04"].agree).toBe(true);
    expect(by["2099-s1-q05"].agree).toBe(true);
    expect(out.totals).toEqual({ questions: 5, agree: 3, disagree: 2, disagree_rc: 1, disagree_va: 1, first_not_sure: 0, second_not_sure: 1, either_not_sure: 1 });
    // the same digits in the same order agree
    second(root, [entry(1, "2"), entry(2, "2"), entry(3, "2413"), entry(4, "3"), entry(5, "3")]);
    expect(cmp(root).code).toBe(0);
    expect(rd(join(CHECKS(root), "compare.json")).totals.agree).toBe(5);
  });

  it("(b) changes no record: every file's bytes are the same after a run", () => {
    const root = solved();
    second(root);
    const before = snapshot(root);
    expect(cmp(root).code).toBe(0);
    expect(snapshot(root)).toEqual(before);
  });

  it("(c) ends with 1 when the second solve holds eight words in a row of the passage", () => {
    const root = solved();
    const xs = [entry(1, "2"), entry(2, "1"), entry(3, "2431"), entry(4, "3"), entry(5, "3")];
    xs[0].why = "they wrote instead about gulls, lamp oil, broken clocks";
    second(root, xs);
    const r = cmp(root);
    expect(r.code).toBe(1);
    expect(r.problems.some((x) => /second-solve\.json.*eight words in a row/.test(x)), JSON.stringify(r.problems)).toBe(true);
  });

  it("(c) ends with 1 when a question of the paper is missing from the second solve", () => {
    const root = solved();
    second(root, [entry(1, "2"), entry(2, "1"), entry(3, "2431"), entry(4, "3")]);
    const r = cmp(root);
    expect(r.code).toBe(1);
    expect(r.problems.some((x) => /2099-s1-q05 is not in the second solve/.test(x)), JSON.stringify(r.problems)).toBe(true);
  });
});

describe("the direction line out of the passage (note 0005)", () => {
  it("(c) the build writes direction in passage.json and question.json, and counts only the passage's own paragraphs and words", () => {
    const root = fresh();
    const p = rd(P(root, 1, "passage.json"));
    expect(p.direction).toBe(DIRECTION);
    expect(p.paragraphs).toEqual(PARAS);
    expect(p.paragraph_count).toBe(PARAS.length);
    expect(p.word_count).toBe(PARAS.join(" ").split(/\s+/).length);
    expect(p.text).not.toContain(DIRECTION);
    expect(rd(Q(root, 3, "question.json")).direction).toBe(Q_DIRECTION);
    expect(rd(Q(root, 1, "question.json")).direction).toBeNull();
    expect(run(root).problems).toEqual([]);
    rmSync(root, { recursive: true, force: true });
  });

  it("(e) the renumbering lowers rests_on and run paragraph numbers by one, and lists a number that pointed at the direction line", () => {
    const root = solved();
    // the records as they were before the reader split the line: the passage counts it as its paragraph 1, and our numbers follow it
    edit(P(root, 1, "passage.json"), (x) => { delete x.direction; x.paragraphs = [DIRECTION, ...PARAS]; });
    edit(Q(root, 1, "css.json"), (c) => { c.rests_on.paragraphs = [4]; });
    edit(Q(root, 2, "css.json"), (c) => { c.rests_on.paragraphs = [3, 4]; });
    edit(P(root, 1, "reading.json"), (g) => { g.run = [{ paragraphs: [1], what_it_does: "made-up words on the direction" }, { paragraphs: [2, 3], what_it_does: "sets up" }, { paragraphs: [4], what_it_does: "turns" }]; });
    const typedBefore = readFileSync(Q(root, 3, "css.json"), "utf8");
    const dry = renumber({ root, year: YEAR, slot: SLOT });
    expect(dry.lowered).toBe(6);
    expect(rd(Q(root, 1, "css.json")).rests_on.paragraphs).toEqual([4]); // nothing written without --write
    const r = renumber({ root, year: YEAR, slot: SLOT, write: true });
    expect(r.shifted).toEqual([`cracku-${YEAR}-s${SLOT}-p1`]);
    expect(r.lowered).toBe(6);
    expect(r.atDirection).toEqual([{ file: `passages/${YEAR}-slot${SLOT}/p1/reading.json`, path: "run[0].paragraphs", number: 1 }]);
    expect(rd(Q(root, 1, "css.json")).rests_on.paragraphs).toEqual([3]);
    expect(rd(Q(root, 2, "css.json")).rests_on.paragraphs).toEqual([2, 3]);
    expect(rd(P(root, 1, "reading.json")).run.map((x: any) => x.paragraphs)).toEqual([[], [1, 2], [3]]);
    expect(readFileSync(Q(root, 3, "css.json"), "utf8")).toBe(typedBefore); // a question with no passage is not touched
    // once the build has written the direction, a second run lowers nothing
    build({ root, year: YEAR, slot: SLOT, today: "2099-02-03" });
    expect(renumber({ root, year: YEAR, slot: SLOT, write: true })).toMatchObject({ shifted: [], lowered: 0, atDirection: [] });
    rmSync(root, { recursive: true, force: true });
  });

  it("(e) lowerParagraphs: each number down by one; a number at the direction line is named, not dropped silently", () => {
    expect(lowerParagraphs([2, 5, 3], 1)).toEqual({ numbers: [1, 4, 2], atDirection: [] });
    expect(lowerParagraphs([1, 2], 1)).toEqual({ numbers: [1], atDirection: [1] });
    expect(lowerParagraphs([1, 2], 0)).toEqual({ numbers: [1, 2], atDirection: [] });
  });

  it("finds, by code, a paragraph named by number in our sentences", () => {
    expect(mentions("See paragraph 3, then para 2 and P4; the third paragraph and the record's fourth; paragraphs 2 and 3.")).toEqual(
      ["paragraph 3", "para 2", "P4", "third paragraph", "record's fourth", "paragraphs 2 and 3"]);
    expect(mentions("The last paragraph says so; p1 is an id, and so is 2099-s1-p1.")).toEqual([]);
  });
});

describe("paragraphs cut by the page, joined: our numbers follow (note 0055)", () => {
  // the records as they were before the reader joined the cuts: the passage's first and third paragraphs each cut in two
  const CUT = [
    "Lighthouse keepers on the windy northern cape kept careful logs of every passing ship and",
    "every change in the colour of the sea at dusk.",
    PARAS[1],
    "Yet the museum found that the keepers rarely wrote about loneliness at all;",
    "they wrote instead about gulls, lamp oil, broken clocks and the slow arrival of supply boats.",
  ];
  it("(d) where k and k+1 became one, k+1 becomes k, every number above is lowered, and a list that holds both halves holds k once", () => {
    expect(CUT.slice(0, 2).join(" ")).toBe(PARAS[0]);
    expect(CUT.slice(3).join(" ")).toBe(PARAS[2]);
    const root = solved();
    edit(P(root, 1, "passage.json"), (x) => { x.paragraphs = CUT; x.paragraph_count = CUT.length; });
    edit(Q(root, 1, "css.json"), (c) => { c.rests_on.paragraphs = [1, 2]; });
    edit(Q(root, 2, "css.json"), (c) => { c.rests_on.paragraphs = [5, 2, 3]; });
    edit(P(root, 1, "reading.json"), (g) => { g.run = [{ paragraphs: [1, 2], what_it_does: "sets up" }, { paragraphs: [3], what_it_does: "turns" }, { paragraphs: [4, 5], what_it_does: "ends" }]; });
    const typedBefore = readFileSync(Q(root, 3, "css.json"), "utf8");
    const dry = renumber({ root, year: YEAR, slot: SLOT });
    expect(dry).toMatchObject({ joined: [`cracku-${YEAR}-s${SLOT}-p1`], moved: 8, merged: 3, unjoined: [], lowered: 0, shifted: [] });
    expect(rd(Q(root, 1, "css.json")).rests_on.paragraphs).toEqual([1, 2]); // nothing written without --write
    const r = renumber({ root, year: YEAR, slot: SLOT, write: true });
    expect(r).toMatchObject({ joined: [`cracku-${YEAR}-s${SLOT}-p1`], moved: 8, merged: 3 });
    expect(rd(Q(root, 1, "css.json")).rests_on.paragraphs).toEqual([1]);
    expect(rd(Q(root, 2, "css.json")).rests_on.paragraphs).toEqual([3, 1, 2]);
    expect(rd(P(root, 1, "reading.json")).run.map((x: any) => x.paragraphs)).toEqual([[1], [2], [3]]);
    expect(rd(P(root, 1, "reading.json")).run.map((x: any) => x.what_it_does)).toEqual(["sets up", "turns", "ends"]);
    expect(readFileSync(Q(root, 3, "css.json"), "utf8")).toBe(typedBefore); // a question with no passage is not touched
    // the build then writes the joined paragraphs; a second run moves nothing, and the records pass
    build({ root, year: YEAR, slot: SLOT, today: "2099-02-03" });
    expect(rd(P(root, 1, "passage.json")).paragraphs).toEqual(PARAS);
    expect(renumber({ root, year: YEAR, slot: SLOT, write: true })).toMatchObject({ joined: [], moved: 0, merged: 0, unjoined: [] });
    expect(run(root, true).problems).toEqual([]);
    rmSync(root, { recursive: true, force: true });
  });

  it("(d) a passage with fewer paragraphs that the join does not explain is named, and nothing of it is moved", () => {
    const root = solved();
    edit(P(root, 1, "passage.json"), (x) => { x.paragraphs = [...PARAS, "Made-up paragraph the read file does not have."]; });
    const before = readFileSync(Q(root, 1, "css.json"), "utf8");
    const r = renumber({ root, year: YEAR, slot: SLOT, write: true });
    expect(r).toMatchObject({ joined: [], moved: 0, unjoined: [`cracku-${YEAR}-s${SLOT}-p1`] });
    expect(readFileSync(Q(root, 1, "css.json"), "utf8")).toBe(before);
    rmSync(root, { recursive: true, force: true });
  });

  it("(d) joinNumbers: each number to its joined paragraph, a list keeps the first of a repeat, in its order", () => {
    // old 1+2 -> 1, 3 -> 2, 4+5+6 -> 3, 7 -> 4
    const map = [1, 1, 2, 3, 3, 3, 4];
    expect(joinNumbers([2], map)).toEqual({ numbers: [1], moved: 1, merged: 0 });
    expect(joinNumbers([1, 2], map)).toEqual({ numbers: [1], moved: 1, merged: 1 });
    expect(joinNumbers([7, 5, 4, 1], map)).toEqual({ numbers: [4, 3, 1], moved: 3, merged: 1 });
    expect(joinNumbers([1], [1, 2, 3])).toEqual({ numbers: [1], moved: 0, merged: 0 });
  });
});

describe("the eight-words test over checks/ (note 0006)", () => {
  it("(a) check-records ends with 1 when a file under checks/ holds eight words in a row of the made-up passage, and names that file", () => {
    const root = fresh();
    expect(run(root).code).toBe(0);
    const dir = join(root, "checks", "some-other-folder");
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "note.md"), "A made-up check note: they wrote instead about gulls, lamp oil, broken clocks.\n");
    const r = run(root);
    expect(r.code).toBe(1);
    expect(r.problems.some((x) => /^checks\/some-other-folder\/note\.md: holds eight words in a row/.test(x)), JSON.stringify(r.problems)).toBe(true);
  });
  it("(a) a file under checks/ in our own words passes", () => {
    const root = fresh();
    mkdirSync(join(root, "checks", `${YEAR}-slot${SLOT}`), { recursive: true });
    writeFileSync(join(root, "checks", `${YEAR}-slot${SLOT}`, "note.md"), "A made-up note in our own words about a cape.\n");
    const r = run(root);
    expect(r.problems).toEqual([]);
    expect(r.code).toBe(0);
  });
});

describe("the key's guard: the solve must be committed (note 0006)", () => {
  /** A made-up git repo in the test's own temporary folder; its made-up name and email are set in that repo only. */
  const git = (root: string, ...args: string[]): string => execFileSync("git", args, { cwd: root, encoding: "utf8" });
  const repo = (root: string): string => {
    git(root, "init", "-q");
    git(root, "config", "user.name", "made-up tester");
    git(root, "config", "user.email", "made-up");
    git(root, "config", "commit.gpgsign", "false");
    return root;
  };
  const commitAll = (root: string): void => { git(root, "add", "-A"); git(root, "commit", "-q", "-m", "made-up commit"); };
  const paper = (root: string) => ({ root, year: YEAR, slot: SLOT });
  const metas = (root: string): string => [1, 2, 3, 4, 5].map((n) => readFileSync(Q(root, n, "metadata.json"), "utf8")).join("");
  const keyCli = (root: string): number => {
    try { execFileSync(join(process.cwd(), "node_modules", ".bin", "tsx"), [join(process.cwd(), "scripts", "bank", "key.ts"), "--paper", `${YEAR}-${SLOT}`, "--root", root], { cwd: root, encoding: "utf8", stdio: "pipe" }); return 0; }
    catch (e: any) { return e.status ?? -1; }
  };

  it("(b) not committed: refused, and no metadata.json changes", () => {
    const root = repo(solved());
    commitAll(root);
    edit(Q(root, 2, "solution.json"), (s) => { s.check = "a made-up change left out of git"; });
    const c = committed(paper(root));
    expect(c.ok).toBe(false);
    expect(c.why).toMatch(/not committed/);
    const before = metas(root);
    expect(keyCli(root)).toBe(1);
    expect(metas(root)).toBe(before);
    expect(rd(Q(root, 1, "metadata.json")).key.value).toBeNull();
  }, 60_000);
  it("(b) a record not yet in git at all: refused", () => {
    const root = repo(solved());
    const c = committed(paper(root));
    expect(c.ok).toBe(false);
    expect(c.why).toMatch(/not committed/);
  }, 60_000);
  it("(b) committed: allowed", () => {
    const root = repo(solved());
    commitAll(root);
    expect(committed(paper(root))).toEqual({ ok: true, why: null });
  }, 60_000);
  it("(b) not built: refused", () => {
    const root = repo(madeUp());
    commitAll(root);
    const c = committed(paper(root));
    expect(c.ok).toBe(false);
    expect(c.why).toMatch(/not built/);
  }, 60_000);
});

describe("the assumption kind and the rule for validated (note 0007)", () => {
  it("(a) takes \"assumption\" as a kind of RC", () => {
    const root = solved();
    edit(Q(root, 1, "css.json"), (c) => { c.kind = "assumption"; });
    build({ root, year: YEAR, slot: SLOT, today: "2099-02-03" });
    expect(rd(Q(root, 1, "metadata.json")).kind).toBe("assumption");
    const r = run(root, true);
    expect(r.problems).toEqual([]);
    expect(r.code).toBe(0);
    rmSync(root, { recursive: true, force: true });
  });

  /** The made-up papers keyed() makes in a test; each is removed after that test, passed or failed. */
  const made: string[] = [];
  afterEach(() => { for (const root of made.splice(0)) rmSync(root, { recursive: true, force: true }); });

  /** A solved made-up paper with its key filled: q01's key agrees with ours, q05's does not, q02 has none. Every record marked solved. */
  const keyed = (): string => {
    const root = solved();
    made.push(root);
    edit(Q(root, 5, "solution.json"), (s) => { s.answer = "4"; s.wrong = [1, 2, 3].map((c) => ({ choice: String(c), why_wrong: "it misses the hills" })); });
    edit(Q(root, 5, "css.json"), (c) => { c.traps = [1, 2, 3].map((x) => ({ choice: String(x), why_tempting: "it sounds close" })); });
    expect(fillKey({ root, year: YEAR, slot: SLOT, today: "2099-05-01" }).code).toBe(0);
    for (let n = 1; n <= 5; n++) edit(Q(root, n, "metadata.json"), (m) => { m.status = "solved"; m.review.push({ by: "agent", note: "0003", what: "first blind solve", on: "2099-02-02" }); });
    expect(run(root, true).problems).toEqual([]);
    return root;
  };
  const mark = (root: string, n: number, status: string, entry?: Record<string, string>) =>
    edit(Q(root, n, "metadata.json"), (m) => { m.status = status; if (entry) m.review.push(entry); });
  const notSure = (root: string, n: number) => edit(Q(root, n, "solution.json"), (s) => { s.sure = "not sure"; s.doubt = "choice 1 could also be held, since the turn is soft"; });
  const PERSON = { by: "person", note: "a made-up settling", what: "read and settled", on: "2099-06-01" };

  /** (note 0143) A past record is never "active": past units are held. The message the check gives for question n. */
  const held = (n: number) => expect.stringMatching(new RegExp(`q0${n}/metadata\\.json: status active, but a past record is never "active"`));
  for (const status of ["validated", "active"]) {
    /** Rule 9 fails question n; an "active" record (note 0143) also fails as held, after rule 9's message. */
    const fails = (root: string, n: number) => {
      const r = run(root, true);
      expect(r.code).toBe(1);
      expect(r.problems).toEqual([expect.stringMatching(new RegExp(`q0${n}/metadata\\.json: status ${status}, but`)), ...(status === "active" ? [held(n)] : [])]);
    };
    /** Rule 9 holds for the records marked; "validated" passes, "active" (note 0143) fails only as held, once for each record marked. */
    const passesRule9 = (root: string, ns: number[]) => {
      const r = run(root, true);
      expect(r.problems).toEqual(status === "active" ? ns.map(held) : []);
      expect(r.code).toBe(status === "active" ? 1 : 0);
    };
    it(`(b${status === "active" ? ", g" : ""}) ${status}: sure, with a key that agrees, ${status === "active" ? "meets rule 9 but fails as held (note 0143)" : "passes"}`, () => {
      const root = keyed();
      mark(root, 1, status);
      passesRule9(root, [1]);
    });
    it(`(c${status === "active" ? ", g" : ""}) ${status}: sure with no key fails, and sure with a key that disagrees fails`, () => {
      const a = keyed(); mark(a, 2, status); fails(a, 2);
      const b = keyed(); mark(b, 5, status); fails(b, 5);
    });
    it(`(d${status === "active" ? ", g" : ""}) ${status}: not sure, with a key that agrees, ${status === "active" ? "meets rule 9" : "passes"}, its doubt kept; not sure with no key, or a key that disagrees, fails (note 0053)`, () => {
      const root = keyed(); notSure(root, 1); mark(root, 1, status);
      passesRule9(root, [1]);
      const a = keyed(); notSure(a, 2); mark(a, 2, status); fails(a, 2);
      const b = keyed(); notSure(b, 5); mark(b, 5, status); fails(b, 5);
    });
    it(`(e${status === "active" ? ", g" : ""}) ${status}: not sure, settled by a person, ${status === "active" ? "meets rule 9" : "passes"} (with or without a key)`, () => {
      const root = keyed();
      for (const n of [1, 2]) { notSure(root, n); mark(root, n, status, PERSON); }
      passesRule9(root, [1, 2]);
    });
    it(`(f${status === "active" ? ", g" : ""}) ${status}: not sure, with the entry by the agent, fails; a person's entry missing what or on fails`, () => {
      const a = keyed(); notSure(a, 2); mark(a, 2, status, { ...PERSON, by: "agent" }); fails(a, 2);
      const { what: _w, ...noWhat } = PERSON;
      const b = keyed(); notSure(b, 2); mark(b, 2, status, noWhat); fails(b, 2);
      const { on: _o, ...noOn } = PERSON;
      const c = keyed(); notSure(c, 2); mark(c, 2, status, noOn); fails(c, 2);
    });
  }
  it("(i) a past record \"active\" fails, by its id, sure with a key that agrees or settled by a person (note 0143)", () => {
    const a = keyed(); mark(a, 1, "active");
    const r = run(a, true);
    expect(r.code).toBe(1);
    expect(r.problems).toEqual([held(1)]);
    const b = keyed(); notSure(b, 2); mark(b, 2, "active", PERSON);
    const s = run(b, true);
    expect(s.code).toBe(1);
    expect(s.problems).toEqual([held(2)]);
  });
  it("(j) a past record \"validated\" still passes on its terms beside one \"active\", which alone is named (note 0143)", () => {
    const root = keyed();
    mark(root, 1, "validated");
    expect(run(root, true).problems).toEqual([]);
    notSure(root, 2); mark(root, 2, "validated", PERSON);
    expect(run(root, true).problems).toEqual([]);
    mark(root, 5, "active", PERSON);
    const r = run(root, true);
    expect(r.code).toBe(1);
    expect(r.problems).toEqual([held(5)]);
  });
});

describe("each typed order against the pairs its own first way fixes (note 0016)", () => {
  /** The made-up papers made in a test; each is removed after that test, passed or failed. */
  const made: string[] = [];
  afterEach(() => { for (const root of made.splice(0)) rmSync(root, { recursive: true, force: true }); });
  const FILE = (root: string) => join(root, "checks", `${YEAR}-slot${SLOT}`, "order-pairs.json");
  /** A solved made-up paper; q03 is the only typed order, with the answer 2413 and the first way "read then test". */
  const paper = (pairs?: Record<string, unknown>): string => {
    const root = solved();
    made.push(root);
    expect(run(root, true).problems).toEqual([]);
    if (pairs) { mkdirSync(join(root, "checks", `${YEAR}-slot${SLOT}`), { recursive: true }); wr(FILE(root), pairs); }
    return root;
  };
  const GOOD = { q03: { pairs: [["2", "4"], ["4", "1"], ["1", "3"]], first: "2", way: "read then test" } };
  const fails = (pairs: Record<string, unknown>, want: RegExp) => {
    const r = run(paper(pairs), true);
    expect(r.code).toBe(1);
    expect(r.problems).toEqual([expect.stringMatching(want)]);
  };

  it("(a) pairs that fit the answer pass, with and without first", () => {
    for (const f of [GOOD, { q03: { pairs: [["4", "1"]], way: "read then test" } }]) {
      const r = run(paper(f), true);
      expect(r.problems).toEqual([]);
      expect(r.code).toBe(0);
    }
  });
  it("(b) a pair turned round fails, naming the question and the pair", () => {
    fails({ q03: { ...GOOD.q03, pairs: [["2", "4"], ["1", "4"]] } }, /order-pairs\.json q03: pair 1-4 is turned round in the answer/);
  });
  it("(c) a pair not next to each other fails, naming the question and the pair", () => {
    fails({ q03: { ...GOOD.q03, pairs: [["2", "1"]] } }, /order-pairs\.json q03: pair 2-1 is not next to each other in the answer/);
  });
  it("(d) first that is not the answer's first fails", () => {
    fails({ q03: { ...GOOD.q03, first: "4" } }, /order-pairs\.json q03: first 4 is not the answer's first/);
  });
  it("(e) a typed order question left out of the file fails", () => {
    fails({}, /order-pairs\.json: q03, a typed order, is not listed/);
  });
  it("(f) a listed question that is not an order fails (the odd one out, and a question with choices)", () => {
    fails({ ...GOOD, q04: { pairs: [["1", "2"]], way: "read then test" } }, /order-pairs\.json q04: not of kind order-sentences \(odd-one-out\)/);
    fails({ ...GOOD, q05: { pairs: [["1", "2"]], way: "read then test" } }, /order-pairs\.json q05: not of kind order-sentences \(summary\)/);
  });
  it("(g) no file: no new problem, even with the answer turned against the steps", () => {
    const root = paper();
    edit(Q(root, 3, "solution.json"), (s) => { s.answer = "3142"; s.wrong = [{ choice: "2413", why_wrong: "made-up" }]; });
    edit(Q(root, 3, "css.json"), (c) => { c.traps = [{ choice: "2413", why_tempting: "made-up" }]; c.measures.best_wrong.choice = "2413"; });
    expect(existsSync(FILE(root))).toBe(false);
    const r = run(root, true);
    expect(r.problems).toEqual([]);
    expect(r.code).toBe(0);
  });
  it("(h) a listed question not in the paper, an order not solved, no pair, or a way that is not the first way's name, fails", () => {
    fails({ ...GOOD, q09: { pairs: [["1", "2"]], way: "read then test" } }, /order-pairs\.json q09: no such question in the paper/);
    fails({ q03: { ...GOOD.q03, pairs: [] } }, /order-pairs\.json q03: no pair/);
    fails({ q03: { ...GOOD.q03, way: "another way" } }, /order-pairs\.json q03: way is not the name of its solution's first way/);
    const root = paper(GOOD), empty = fresh();
    made.push(empty);
    wr(Q(root, 3, "solution.json"), rd(Q(empty, 3, "solution.json")));
    const r = run(root, true);
    expect(r.code).toBe(1);
    expect(r.problems).toContainEqual(expect.stringMatching(/order-pairs\.json q03: not solved/));
  });
});

describe("the numbered sentences of a typed question (note 0020)", () => {
  /** The made-up papers of a test; each is removed after that test, passed or failed. */
  const made: string[] = [];
  afterEach(() => { for (const root of made.splice(0)) rmSync(root, { recursive: true, force: true }); });
  const readFile = (root: string, n: number) => join(root, "past_papers", "read", "cracku", String(YEAR), `slot${SLOT}`, "varc", `q${String(n).padStart(3, "0")}.json`);
  const setText = (root: string, from: string, to: string) => { const f = readFile(root, 3); const v = rd(f); v.text = v.text.replace(from, to); writeFileSync(f, JSON.stringify(v)); };
  it("(a) reads a sentence written with a space before its full stop, as N . text", () => {
    const root = madeUp(); made.push(root);
    setText(root, "2. First", "2 . First");
    build({ root, year: YEAR, slot: SLOT, today: "2099-02-01" });
    const q3 = rd(Q(root, 3, "question.json"));
    expect(q3.sentences.map((s: any) => s.number)).toEqual([1, 2, 3, 4]);
    expect(q3.sentences[1].text).toBe("First the flour and water are mixed with a little salt and yeast.");
    const r = run(root);
    expect(r.problems).toEqual([]);
    expect(r.code).toBe(0);
  });
  it("(b) a typed question whose sentences, as read, leave a gap fails the check, even unsolved, and names the question", () => {
    const root = madeUp(); made.push(root);
    setText(root, "2. First", "2- First"); // note 0060: "2)" is now a label, so the gap is made with a dash, which is none
    build({ root, year: YEAR, slot: SLOT, today: "2099-02-01" });
    expect(rd(Q(root, 3, "question.json")).sentences.map((s: any) => s.number)).toEqual([1, 3, 4]);
    const r = run(root);
    expect(r.code).toBe(1);
    expect(r.problems).toContainEqual(expect.stringMatching(/q03\/question\.json: its numbered sentences read are not 1 to 3 in a row/));
  });
});

describe("the labels of a numbered sentence, read whole (note 0060)", () => {
  /** Made-up sentences of a typed question, each line with the label given. */
  const lines = (labels: string[]) => [
    "Made-up words before the sentences: key in the order.",
    ...labels.map((l, i) => `${l}${["The kettle sings on the stove.", "Steam fogs the kitchen window.", "Someone pours the water on the leaves.", "The cups are set out on a tray."][i]}`),
  ].join("\n");
  const nums = (t: string) => sentencesOf(t).map((x) => x.number);
  for (const [name, mark] of [["a number and a closing bracket, a space after", ") "], ["a number and a closing bracket, no space", ")"], ["a number and a full stop, no space", "."],
    ["a number and a colon, a space after", ": "], ["a number and a colon, no space", ":"]] as const)
    it(`(a) reads ${name}`, () => {
      const r = sentencesOf(lines(["1", "2", "3", "4"].map((n) => n + mark)));
      expect(r.map((x) => x.number)).toEqual([1, 2, 3, 4]);
      expect(r[0].text).toBe("The kettle sings on the stove.");
      expect(r[3].text).toBe("The cups are set out on a tray.");
    });
  for (const mark of [". ", ": ", ") "])
    it(`(b) reads a lower-case l with "${mark.trim()}" as sentence 1, where no line is labelled 1 and a line is labelled 2`, () => {
      const r = sentencesOf(lines(["l" + mark, "2" + mark, "3" + mark, "4" + mark]));
      expect(r.map((x) => x.number)).toEqual([1, 2, 3, 4]);
      expect(r[0].text).toBe("The kettle sings on the stove.");
    });
  it("(c) does not read the l where a line is labelled 1", () => {
    const t = ["1: The kettle sings on the stove.", "l. A made-up line that is not a sentence.", "2: Steam fogs the kitchen window.", "3: Someone pours the water.", "4: The cups are set out."].join("\n");
    const r = sentencesOf(t);
    expect(r.map((x) => x.number)).toEqual([1, 2, 3, 4]);
    expect(r[0].text).toBe("The kettle sings on the stove.");
  });
  it("(d) does not read the l where no line is labelled 2", () => {
    expect(nums(["l) The kettle sings on the stove.", "3) Steam fogs the kitchen window.", "4) Someone pours the water."].join("\n"))).toEqual([3, 4]);
  });
  it("(e) reads no other letter, no number of three digits, and no label with nothing after it", () => {
    const t = ["1)", "a) The kettle sings on the stove.", "I. Steam fogs the window.", "123. A made-up count.", "2) Someone pours the water.", "3) The cups are set out.", "4)   "].join("\n");
    expect(nums(t)).toEqual([2, 3]);
  });
});

describe("a typed question's numbered sentences, at the check (note 0060)", () => {
  const made: string[] = [];
  afterEach(() => { for (const root of made.splice(0)) rmSync(root, { recursive: true, force: true }); });
  const readFile = (root: string, n: number) => join(root, "past_papers", "read", "cracku", String(YEAR), `slot${SLOT}`, "varc", `q${String(n).padStart(3, "0")}.json`);
  const setText = (root: string, f: (t: string) => string) => { const p = readFile(root, 3); const v = rd(p); v.text = f(v.text); writeFileSync(p, JSON.stringify(v)); };
  const built = (f: (t: string) => string) => { const root = madeUp(); made.push(root); setText(root, f); build({ root, year: YEAR, slot: SLOT, today: "2099-02-01" }); return root; };
  it("(a) every sentence labelled with a closing bracket is read, and the check passes", () => {
    const root = built((t) => t.replace(/^(\d)\. /gm, "$1) "));
    expect(rd(Q(root, 3, "question.json")).sentences.map((s: any) => s.number)).toEqual([1, 2, 3, 4]);
    const r = run(root);
    expect(r.problems).toEqual([]);
    expect(r.code).toBe(0);
  });
  it("(b) a typed question with 3 sentences, 1 to 3 in a row, fails the check, even unsolved, and names the question", () => {
    const root = built((t) => t.split("\n").filter((l) => !l.startsWith("4. ")).join("\n"));
    expect(rd(Q(root, 3, "question.json")).sentences.map((s: any) => s.number)).toEqual([1, 2, 3]);
    const r = run(root);
    expect(r.code).toBe(1);
    expect(r.problems).toContainEqual(expect.stringMatching(/q03\/question\.json: it has 3 numbered sentences read, fewer than 4/));
  });
  it("(c) a typed question with no sentence read fails the check", () => {
    const root = built((t) => t.replace(/^(\d)\. /gm, "($1) "));
    expect(rd(Q(root, 3, "question.json")).sentences).toEqual([]);
    const r = run(root);
    expect(r.code).toBe(1);
    expect(r.problems).toContainEqual(expect.stringMatching(/q03\/question\.json: it has 0 numbered sentences read, fewer than 4/));
  });
  it("(d) a gap among sentences labelled with a closing bracket still fails the check", () => {
    const root = built((t) => t.replace(/^(\d)\. /gm, "$1) ").replace("2) First", "2- First"));
    expect(rd(Q(root, 3, "question.json")).sentences.map((s: any) => s.number)).toEqual([1, 3, 4]);
    const r = run(root);
    expect(r.code).toBe(1);
    expect(r.problems).toContainEqual(expect.stringMatching(/q03\/question\.json: its numbered sentences read are not 1 to 3 in a row/));
  });
});
