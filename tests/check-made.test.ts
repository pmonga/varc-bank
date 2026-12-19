/**
 * The proofs of the made units (the bank's note 0095): the place rule of scripts/bank/made.ts, the check scripts/bank/check-made.ts on
 * the made-up bank of tests/made_made_up.ts (one sound bank, then one fault at a time), and the blind sheet of scripts/bank/made-blind.ts.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { LIKENESS_LINE, checkMade, closeness, lcs, likeness, namesOf, sentencesOf } from "../scripts/bank/check-made.js";
import { madeActive } from "../scripts/bank/made-active.js";
import { compareMade, madeSheet, sheetItems } from "../scripts/bank/made-blind.js";
import { oddAnswer, orderAnswer, orderOf, placesOf, rightChoice } from "../scripts/bank/made.js";
import {
  ALONE_ODD, ALONE_ORDER, ALONE_SUMMARY, FRAMES_TEXT, KEY_LINE, MADE_P, NOTE_LINE, PARENT_NAME, PARENT_P, PARENT_TEXT, PAST_PASSAGE, TIED, madeId, madeRepo,
  writeBriefs, writeSound,
} from "./made_made_up.js";

const REPO = join(import.meta.dirname, "..");
const roots: string[] = [];
afterEach(() => { while (roots.length) rmSync(roots.pop()!, { recursive: true, force: true }); });

function sound(): string { const r = madeRepo(); roots.push(r); writeSound(r); writeBriefs(r); return r; }
const bFile = (root: string, id: string): string => join(root, "made", "briefs", `${id}.json`);
/** A passage's text set, with its counts made again by code. */
const setText = (root: string, text: string): void => edit(pFile(root), (p) => { p.text = text; p.paragraphs = text.split("\n"); p.word_count = text.split(/\s+/).length; p.paragraph_count = p.paragraphs.length; });
const qFile = (root: string, id: string, f: string): string => join(root, "made", "questions", id, f);
const pFile = (root: string): string => join(root, "made", "passages", MADE_P, "passage.json");
const get = (p: string): any => JSON.parse(readFileSync(p, "utf8"));
const put = (p: string, v: unknown): void => writeFileSync(p, JSON.stringify(v, null, 2) + "\n");
const edit = (p: string, f: (v: any) => void): void => { const v = get(p); f(v); put(p, v); };
const parentFile = (root: string, id: string, f: string): string => join(root, "questions", "2099-slot1", `q${id.slice(-2)}`, f);
const Q1 = madeId(TIED[0]);
/** A parent_close in general words (note 0165): no word of the made-up parent. */
const CLOSE = "two choices a careful reader could part on: the right one keeps the closing point, the near one keeps more of the middle";

/** The check ends with 1 and names a problem that matches. */
function fails(root: string, match: RegExp): void {
  const r = checkMade(root);
  expect(r.code).toBe(1);
  expect(r.problems.some((p) => match.test(p)), r.problems.join("\n")).toBe(true);
}

describe("made.ts: the place rule", () => {
  it("gives each id one fixed order, a true order of the n items, the same every time", () => {
    for (const id of ["made-2025-s1-q02-1", "made-2099-s1-q01-1", "x"]) for (const n of [4, 5]) {
      const o = orderOf(id, n);
      expect([...o].sort()).toEqual([...Array(n).keys()]);
      expect(orderOf(id, n)).toEqual(o);
      const p = placesOf(id, n);
      o.forEach((item, k) => expect(p[item]).toBe(k + 1));
    }
  });
  it("spreads the right choice over the four places across ids", () => {
    const seen = new Set(Array.from({ length: 40 }, (_, i) => rightChoice(`made-2099-s1-q${i}-1`)));
    expect(seen).toEqual(new Set(["1", "2", "3", "4"]));
  });
  it("reads a typed order and an odd sentence from the same places", () => {
    const id = "made-2099-s1-q06-1";
    expect(orderAnswer(id, 4)).toBe(placesOf(id, 4).join(""));
    expect(oddAnswer(id, 5)).toBe(String(placesOf(id, 5)[4]));
  });
});

describe("check-made: the sound bank", () => {
  it("ends with 0 on one sound set and three sound standing-alone questions", () => {
    const r = checkMade(sound());
    expect(r.problems).toEqual([]);
    expect(r.code).toBe(0);
    expect(r.checked).toEqual([MADE_P, madeId(ALONE_SUMMARY), madeId(ALONE_ORDER), madeId(ALONE_ODD)]);
    expect(r.briefs).toEqual([PARENT_P, ALONE_SUMMARY, ALONE_ORDER].sort());
  });
  it("ends with 0 on an empty made bank, and on a bank with no made folder", () => {
    const r = madeRepo(); roots.push(r);
    const a = checkMade(r);
    expect(a.problems).toEqual([]);
    expect(a.code).toBe(0);
    expect(a.checked).toEqual([]);
    writeBriefs(r);
    const b = checkMade(r);
    expect(b.problems).toEqual([]);
    expect(b.code).toBe(0);
    expect(b.briefs.length).toBe(3);
  });
  it("runs from the command line, ending with 0 then 1", () => {
    const root = sound();
    const run = () => spawnSync(join(REPO, "node_modules", ".bin", "tsx"), [join(REPO, "scripts", "bank", "check-made.ts"), "--root", root], { encoding: "utf8" });
    expect(run().status).toBe(0);
    edit(qFile(root, Q1, "metadata.json"), (m) => { m.status = "validated"; });
    expect(run().status).toBe(1);
  }, 60_000);
});

describe("check-made: each fault", () => {
  it("a record missing", () => { const r = sound(); rmSync(qFile(r, Q1, "css.json")); fails(r, /css\.json is missing/); });
  it("a field empty", () => { const r = sound(); edit(qFile(r, Q1, "solution.json"), (s) => { s.check = ""; }); fails(r, /field check is empty/); });
  it("a field empty deep in a record", () => { const r = sound(); edit(qFile(r, Q1, "css.json"), (c) => { c.traps[0].why_tempting = ""; }); fails(r, /why_tempting/); });
  it("a passage field empty", () => { const r = sound(); edit(pFile(r), (p) => { p.tone = " "; }); fails(r, /passage\.json field tone is empty/); });
  it("a key field", () => { const r = sound(); edit(qFile(r, Q1, "metadata.json"), (m) => { m.key = { value: "1" }; }); fails(r, /field named key/); });
  it("a level field", () => { const r = sound(); edit(qFile(r, Q1, "css.json"), (c) => { c.measures.level = "easy"; }); fails(r, /field named level/); });
  it("an id not made-<family>-<n>", () => { const r = sound(); edit(qFile(r, Q1, "metadata.json"), (m) => { m.family = TIED[1]; }); fails(r, /not made-<family>-<n>/); });
  it("the parent not there", () => { const r = sound(); rmSync(join(r, "questions", "2099-slot1", "q05"), { recursive: true }); fails(r, /parent 2099-s1-q05 is not there/); });
  it("the parent passage not there", () => { const r = sound(); rmSync(join(r, "passages"), { recursive: true }); fails(r, /parent 2099-s1-p1 is not there/); });
  it("the parent not validated", () => { const r = sound(); edit(parentFile(r, ALONE_SUMMARY, "metadata.json"), (m) => { m.status = "solved"; }); fails(r, /not validated/); });
  it("the parent on the list for a person", () => { const r = sound(); put(join(r, "checks", "for-a-person.json"), { questions: [{ id: TIED[2] }] }); fails(r, /on checks\/for-a-person\.json/); });
  it("the parent re-solved after its key", () => {
    const r = sound();
    edit(parentFile(r, TIED[3], "metadata.json"), (m) => { m.review.push({ by: "agent", note: "0037", what: "re-solved after the key was read", on: "2099-01-01" }); });
    fails(r, /re-solved after its key/);
  });
  it("a standing-alone parent not sure (note 0165: it may be a parent now; its brief says what made it close)", () => {
    const r = sound();
    edit(parentFile(r, ALONE_SUMMARY, "solution.json"), (s) => { s.sure = "not sure"; });
    edit(bFile(r, ALONE_SUMMARY), (b) => { b.parent_close = CLOSE; });
    const out = checkMade(r);
    expect(out.problems.filter((p) => p.includes(madeId(ALONE_SUMMARY)))).toEqual([]);
    expect(out.problems.some((p) => /not solved "sure"/.test(p))).toBe(false);
  });
  it("a parent passage without four questions", () => { const r = sound(); edit(join(r, "passages", "2099-slot1", "p1", "passage.json"), (p) => { p.questions = TIED.slice(0, 3); }); fails(r, /3 questions, not four/); });
  it("the kind not the parent's", () => { const r = sound(); edit(qFile(r, Q1, "metadata.json"), (m) => { m.kind = "tone"; }); fails(r, /kind is not its parent's/); });
  it("the first way's skills not the parent's", () => { const r = sound(); edit(qFile(r, Q1, "solution.json"), (s) => { s.ways[0].skills = ["S-made-read"]; }); fails(r, /first way's skills/); });
  it("the first way's knowledge not the parent's", () => { const r = sound(); edit(qFile(r, Q1, "solution.json"), (s) => { s.ways[0].knowledge = ["K-made-stems"]; }); fails(r, /first way's knowledge/); });
  it("the form not the parent's", () => { const r = sound(); edit(qFile(r, Q1, "question.json"), (q) => { q.answer_form = "typed"; }); fails(r, /form is not its parent's/); });
  it("the steps not the parent's", () => {
    const r = sound();
    edit(qFile(r, Q1, "css.json"), (c) => { c.measures.steps = 4; });
    edit(qFile(r, Q1, "solution.json"), (s) => { s.ways[0].steps.push("fourth"); });
    fails(r, /steps \(4\) are not its parent's/);
  });
  it("a wrong choice naming no parent choice", () => { const r = sound(); edit(qFile(r, Q1, "css.json"), (c) => { delete c.traps[0].parent_choice; }); fails(r, /names no parent choice/); });
  it("a wrong choice naming a parent choice that is not a wrong one", () => { const r = sound(); edit(qFile(r, Q1, "css.json"), (c) => { c.traps[0].parent_choice = "1"; }); fails(r, /not a wrong choice of its parent/); });
  it("a wrong choice naming no fault", () => { const r = sound(); edit(qFile(r, Q1, "css.json"), (c) => { c.traps[1].fault = ""; }); fails(r, /fault/); });
  it("a reading question's fault not of the seven", () => { const r = sound(); edit(qFile(r, Q1, "css.json"), (c) => { c.traps[1].fault = "too dull"; }); fails(r, /not one of the seven/); });
  it("a reading question's trap with fault too weak passes (note 0136)", () => {
    const r = sound();
    edit(qFile(r, Q1, "css.json"), (c) => { c.traps[1].fault = "too weak"; });
    const out = checkMade(r);
    expect(out.problems).toEqual([]);
    expect(out.code).toBe(0);
  });
  it("a wrong choice with no why_wrong", () => { const r = sound(); edit(qFile(r, Q1, "solution.json"), (s) => { delete s.wrong[0].why_wrong; }); fails(r, /no why_wrong/); });
  it("a passage outside 15% of its parent's words", () => {
    const r = sound();
    edit(pFile(r), (p) => { p.text = p.text + " " + Array(20).fill("more").join(" "); p.paragraphs = p.text.split("\n"); p.word_count = p.text.split(/\s+/).length; });
    fails(r, /more than 15% from its parent's 60/);
  });
  it("a word count not what code counts", () => { const r = sound(); edit(pFile(r), (p) => { p.word_count += 1; }); fails(r, /word_count is not what code counts/); });
  it("a standing-alone question outside 15% of its parent's length", () => {
    const r = sound();
    edit(qFile(r, madeId(ALONE_SUMMARY), "question.json"), (q) => { q.text += " " + Array(10).fill("extra").join(" "); });
    fails(r, /more than 15% from its parent's 40/);
  });
  it("the right choice the longest in two questions of a set", () => {
    const r = sound();
    for (const id of [madeId(TIED[0]), madeId(TIED[1])]) edit(qFile(r, id, "question.json"), (q) => {
      const a = get(qFile(r, id, "solution.json")).answer;
      q.choices.find((c: any) => c.id === a).text = Array(20).fill("long").join(" ");
    });
    fails(r, /longest .* in 2 of its questions/);
  });
  it("the right choice the longest in two standing-alone questions with choices", () => {
    const r = sound();
    edit(qFile(r, madeId(ALONE_SUMMARY), "question.json"), (q) => {
      const a = get(qFile(r, madeId(ALONE_SUMMARY), "solution.json")).answer;
      q.choices.find((c: any) => c.id === a).text = Array(20).fill("long").join(" ");
    });
    expect(checkMade(r).code).toBe(0);
    // a second standing-alone question with choices, made from a copy of the first under another parent
    const id2 = madeId(TIED[0]);
    edit(qFile(r, id2, "question.json"), (q) => {
      q.passage = null;
      const a = get(qFile(r, id2, "solution.json")).answer;
      q.choices.find((c: any) => c.id === a).text = Array(20).fill("long").join(" ");
    });
    fails(r, /standing-alone questions, more than 1/);
  });
  describe("a question whose choices all tie is not counted (note 0138)", () => {
    /** Every choice of a question given the same number of words, as the labels of a gap question are. */
    const allTie = (r: string, id: string): void => edit(qFile(r, id, "question.json"), (q) => { q.choices.forEach((c: any, i: number) => { c.text = `sentence ${i + 1}`; }); });
    /** The right choice made the longest alone. */
    const rightAlone = (r: string, id: string): void => edit(qFile(r, id, "question.json"), (q) => {
      const a = get(qFile(r, id, "solution.json")).answer;
      q.choices.find((c: any) => c.id === a).text = Array(20).fill("long").join(" ");
    });
    /** The right choice tied for longest with one other choice; the other two shorter. */
    const partTie = (r: string, id: string): void => edit(qFile(r, id, "question.json"), (q) => {
      const a = get(qFile(r, id, "solution.json")).answer;
      const other = q.choices.find((c: any) => c.id !== a);
      for (const c of q.choices) c.text = c.id === a || c === other ? Array(20).fill("long").join(" ") : "short one";
    });
    /** A second standing-alone question with choices: the set's first question, taken out of its passage. */
    const second = (r: string): string => {
      const id = madeId(TIED[0]);
      edit(qFile(r, id, "question.json"), (q) => { q.passage = null; });
      return id;
    };
    const ALONE_RULE = /standing-alone questions, more than 1/;

    it("two standing-alone questions whose choices all tie pass rule 6", () => {
      const base = sound(); second(base);
      const r = sound(); const id2 = second(r);
      allTie(r, madeId(ALONE_SUMMARY)); allTie(r, id2);
      const out = checkMade(r);
      expect(out.problems.filter((p) => ALONE_RULE.test(p))).toEqual([]);
      expect(out.problems).toEqual(checkMade(base).problems);
    });
    it("two questions of a set whose choices all tie pass", () => {
      const r = sound();
      allTie(r, madeId(TIED[0])); allTie(r, madeId(TIED[1]));
      const out = checkMade(r);
      expect(out.problems).toEqual([]);
      expect(out.code).toBe(0);
    });
    it("one standing-alone question whose choices all tie and one whose right choice is the longest alone pass", () => {
      const base = sound(); second(base);
      const r = sound(); const id2 = second(r);
      allTie(r, madeId(ALONE_SUMMARY)); rightAlone(r, id2);
      const out = checkMade(r);
      expect(out.problems.filter((p) => ALONE_RULE.test(p))).toEqual([]);
      expect(out.problems).toEqual(checkMade(base).problems);
    });
    it("two standing-alone questions whose right choice ties with one other for longest still fail", () => {
      const r = sound(); const id2 = second(r);
      partTie(r, madeId(ALONE_SUMMARY)); partTie(r, id2);
      fails(r, /longest \(by words, ties counted\) in 2 of the standing-alone questions, more than 1/);
    });
  });
  it("the right choice not in the place made.ts gives", () => {
    const r = sound();
    const s = get(qFile(r, Q1, "solution.json")), c = get(qFile(r, Q1, "css.json"));
    const other = c.traps[0].choice;
    edit(qFile(r, Q1, "solution.json"), (x) => { x.answer = other; x.wrong[0].choice = s.answer; });
    edit(qFile(r, Q1, "css.json"), (x) => { x.traps[0].choice = s.answer; });
    fails(r, /right choice is not in the place made\.ts gives/);
  });
  it("a typed order not labelled as made.ts gives", () => {
    const r = sound(), id = madeId(ALONE_ORDER);
    edit(qFile(r, id, "solution.json"), (s) => { s.answer = s.answer.split("").reverse().join(""); });
    fails(r, /order's labels are not the ones made\.ts gives/);
  });
  it("a typed question with no right_order (note 0100)", () => {
    const r = sound();
    for (const id of [madeId(ALONE_ORDER), madeId(ALONE_ODD)]) edit(qFile(r, id, "solution.json"), (s) => { delete s.right_order; });
    const res = checkMade(r);
    expect(res.code).toBe(1);
    expect(res.problems.filter((p) => /has no right_order/.test(p)).length).toBe(2);
  });
  it("every label of a typed order's right_order is tested, one place at a time (note 0100)", () => {
    for (let i = 0; i < 4; i++) {
      const r = sound(), id = madeId(ALONE_ORDER);
      edit(qFile(r, id, "solution.json"), (s) => { s.right_order[i] = 9; });
      fails(r, new RegExp(`label ${i + 1} of its right_order is not the one made\\.ts gives`));
      fails(r, /right_order is not its answer read out/);
      roots.splice(roots.indexOf(r), 1); rmSync(r, { recursive: true, force: true });
    }
  });
  it("every label of an odd sentence's right_order is tested, and it may not hold the odd one (note 0100)", () => {
    for (let i = 0; i < 4; i++) {
      const r = sound(), id = madeId(ALONE_ODD);
      edit(qFile(r, id, "solution.json"), (s) => { s.right_order[i] = Number(s.answer); });
      fails(r, new RegExp(`label ${i + 1} of its right_order is not the one made\\.ts gives`));
      fails(r, /right_order holds the odd sentence/);
      roots.splice(roots.indexOf(r), 1); rmSync(r, { recursive: true, force: true });
    }
  });
  it("a right_order of the wrong length, or with a label twice (note 0100)", () => {
    const r = sound();
    edit(qFile(r, madeId(ALONE_ODD), "solution.json"), (s) => { s.right_order.push(s.right_order[0]); });
    fails(r, /holds 5 label\(s\), not 4/);
    fails(r, /right_order holds a label twice/);
  });
  it("the odd sentence's label not the one made.ts gives", () => {
    const r = sound(), id = madeId(ALONE_ODD);
    edit(qFile(r, id, "solution.json"), (s) => { s.answer = String(s.right_order[0]); });
    fails(r, /odd sentence's label is not the one made\.ts gives/);
  });
  it("a status not of the list (note 0143: \"active\" is of it now, so a word outside it is used)", () => { const r = sound(); edit(pFile(r), (p) => { p.status = "held"; }); fails(r, /status is not "draft"/); });
  it("made not written by AI", () => { const r = sound(); edit(qFile(r, Q1, "metadata.json"), (m) => { m.made = "taken as it is"; }); fails(r, /made is not "written by AI"/); });
  it("a skill not on the list", () => { const r = sound(); edit(qFile(r, Q1, "solution.json"), (s) => { s.ways.push({ name: "two", steps: ["x"], skills: ["S-nowhere"], knowledge: ["K-made-stems"] }); }); fails(r, /S-nowhere, which is not on study\/skills\.md/); });
  it("eight words in a row of a past passage", () => { const r = sound(); edit(pFile(r), (p) => { p.tone = PAST_PASSAGE.split(" ").slice(2, 11).join(" "); }); fails(r, /eight words in a row/); });
  it("eight words in a row of a learning note", () => { const r = sound(); edit(qFile(r, Q1, "solution.json"), (s) => { s.check = NOTE_LINE; }); fails(r, /eight words in a row/); });
  it("eight words in a row of a kept key page", () => { const r = sound(); edit(qFile(r, Q1, "css.json"), (c) => { c.entry_point = KEY_LINE.toUpperCase(); }); fails(r, /eight words in a row/); });
  it("a set question not made from its parent passage's questions", () => {
    const r = sound();
    edit(pFile(r), (p) => { p.questions = [madeId(TIED[0]), madeId(TIED[1]), madeId(TIED[2]), madeId(ALONE_SUMMARY)]; });
    fails(r, /not made one each from its parent's four/);
  });
  it("names no kept key page folder as a fault, but says it was not checked", () => {
    const r = sound();
    rmSync(join(r, "past_papers", "raw-keys"), { recursive: true });
    const res = checkMade(r);
    expect(res.code).toBe(0);
    expect(res.notes.join("\n")).toMatch(/raw-keys\/ is not here/);
  });
});

describe("check-made: the kind of a made passage (note 0137)", () => {
  it("passes a passage whose source is \"our own writing\" (kind 1)", () => {
    const r = sound();
    expect(get(pFile(r)).source).toBe("our own writing");
    const res = checkMade(r);
    expect(res.code, res.problems.join("\n")).toBe(0);
  });
  it("fails a passage with no source", () => { const r = sound(); edit(pFile(r), (p) => { delete p.source; }); fails(r, /source is not "our own writing".*kind 2 waits.*kind 3 is held/); });
  it("fails a passage whose source is another string", () => { const r = sound(); edit(pFile(r), (p) => { p.source = "a cut from a published essay"; }); fails(r, /source is not "our own writing".*kind 2 waits.*kind 3 is held/); });
  it("fails a passage whose source is an object, as a cut would carry", () => {
    const r = sound();
    edit(pFile(r), (p) => { p.source = { kind: 2, site: "made-up", author: "made-up", work: "made-up", year: 1900, licence: "made-up", cut: "made-up" }; });
    fails(r, /source is not "our own writing".*kind 2 waits.*kind 3 is held/);
  });
  it("names no word of the source in its message", () => {
    const r = sound();
    edit(pFile(r), (p) => { p.source = "hidden made-up source"; });
    const res = checkMade(r);
    expect(res.problems.join("\n")).not.toMatch(/hidden/);
  });
});

describe("check-made: the closeness to the parent (note 0099)", () => {
  it("measures likeness as 2 x LCS / the words of both, and the unit as the mean of each long sentence's best", () => {
    expect(lcs(["a", "b", "c", "d"], ["a", "c", "d", "x"])).toBe(3);
    expect(likeness(["a", "b", "c"], ["a", "c"])).toBeCloseTo(0.8);
    expect(sentencesOf("1. One two three. Four five!\n____(2)____. Six")).toEqual([["one", "two", "three"], ["four", "five"], ["six"]]);
    expect(closeness(PARENT_TEXT, PARENT_TEXT).likeness).toBe(1);
  });
  it("a unit of its own frames on another subject passes, and its likeness is reported", () => {
    const r = checkMade(sound());
    expect(r.code).toBe(0);
    expect(r.closeness[MADE_P].likeness).toBeLessThan(LIKENESS_LINE);
    expect(r.closeness[MADE_P].runs).toBe(0);
    expect(r.notes.some((n) => n.startsWith(`${MADE_P}: likeness to its parent 0.`))).toBe(true);
  });
  it("a unit on its parent's sentence frames with the nouns changed fails", () => {
    const r = sound();
    setText(r, FRAMES_TEXT);
    expect(closeness(FRAMES_TEXT, PARENT_TEXT).likeness).toBeGreaterThanOrEqual(LIKENESS_LINE);
    fails(r, new RegExp(`${MADE_P}: its likeness to its parent ${PARENT_P} is 0\\.\\d{3}, at or above 0\\.23`));
  });
  it("five words in a row of the parent fail, though the likeness is low", () => {
    const r = sound();
    const text = get(pFile(r)).text.replace("counting each animal at the gate", "who pull the boats high onto");
    setText(r, text);
    expect(closeness(text, PARENT_TEXT).likeness).toBeLessThan(LIKENESS_LINE);
    fails(r, /shares 1 run\(s\) of five words in a row with its parent 2099-s1-p1/);
  });
  it("a standing-alone question on its parent's sentences fails", () => {
    const r = sound(), id = madeId(ALONE_ORDER);
    const parentText = get(parentFile(r, ALONE_ORDER, "question.json")).text;
    edit(qFile(r, id, "question.json"), (q) => { q.text = ["Our test direction: key in the order.", ...parentText.split("\n").slice(1)].join("\n"); });
    fails(r, new RegExp(`${id}: its likeness to its parent ${ALONE_ORDER} is 1\\.000`));
    fails(r, /shares \d+ run\(s\) of five words in a row with its parent 2099-s1-q06/);
  });
  it("finds the parent's names: a word with a capital letter inside a sentence, never in lower case", () => {
    expect([...namesOf([PARENT_TEXT])].sort()).toEqual(["brandt", "tomas"]);
  });
  it("a brief with a name of its parent fails", () => {
    const r = sound();
    edit(bFile(r, PARENT_P), (b) => { b.tone = `calm, as of ${PARENT_NAME.toLowerCase()}`; });
    fails(r, /briefs\/2099-s1-p1\.json: holds 1 word\(s\) its parent writes as a name/);
  });
  describe("the name test passes over the brief's own field names (note 0286)", () => {
    // the parent writes "Writing" only as a name, where its other name stood; "writing" is a part of the field name kind_of_writing
    const nameInField = (): string => {
      const r = sound();
      edit(join(r, "passages", "2099-slot1", "p1", "passage.json"), (p) => { p.text = p.text.replace(PARENT_NAME, "Writing"); });
      expect([...namesOf([get(join(r, "passages", "2099-slot1", "p1", "passage.json")).text])]).toContain("writing");
      return r;
    };
    it("(a) a set brief whose parent writes a word only as a name, where that word is part of a known field name, passes the name test", () => {
      const r = nameInField();
      expect(get(bFile(r, PARENT_P))).toHaveProperty("kind_of_writing");
      const out = checkMade(r);
      expect(out.problems).toEqual([]);
      expect(out.code).toBe(0);
      expect(out.briefs).toContain(PARENT_P);
    });
    it("(b) the same word in a value of the brief still fails it", () => {
      const r = nameInField();
      edit(bFile(r, PARENT_P), (b) => { b.tone = "calm, as of writing"; });
      fails(r, /briefs\/2099-s1-p1\.json: holds 1 word\(s\) its parent writes as a name/);
    });
    it("(c) the same word as a key that is not a known field name still fails it", () => {
      const r = nameInField();
      edit(bFile(r, PARENT_P), (b) => { b.style_of_writing = "plain"; });
      fails(r, /briefs\/2099-s1-p1\.json: holds 1 word\(s\) its parent writes as a name/);
    });
  });
  it("a brief with five words in a row of its parent fails", () => {
    const r = sound();
    edit(bFile(r, PARENT_P), (b) => { b.features.push("from the colour of the water"); });
    fails(r, /briefs\/2099-s1-p1\.json: holds 2 run\(s\) of five words in a row of its parent's text/);
  });
  it("a brief with five words in a row of its parent's question fails", () => {
    const r = sound();
    edit(bFile(r, ALONE_SUMMARY), (b) => { b.asks = "made-up direction for a summary"; });
    fails(r, /briefs\/2099-s1-q05\.json: holds 2 run\(s\) of five words in a row/);
  });
  it("a brief whose traps miss a wrong choice of its parent fails", () => {
    const r = sound();
    edit(bFile(r, ALONE_ORDER), (b) => { b.traps.pop(); });
    fails(r, /briefs\/2099-s1-q06\.json: its traps do not carry each wrong choice/);
  });
  describe("a parent solved not sure (note 0165)", () => {
    const notSure = (r: string): void => edit(parentFile(r, ALONE_SUMMARY, "solution.json"), (s) => { s.sure = "not sure"; });
    it("(a) a validated standing-alone parent solved not sure, with a brief that has parent_close: the unit and the brief pass", () => {
      const r = sound();
      notSure(r);
      edit(bFile(r, ALONE_SUMMARY), (b) => { b.parent_close = CLOSE; });
      const out = checkMade(r);
      expect(out.problems).toEqual([]);
      expect(out.code).toBe(0);
      expect(out.checked).toContain(madeId(ALONE_SUMMARY));
      expect(out.briefs).toContain(ALONE_SUMMARY);
    });
    it("(b) the same brief without parent_close, or with it empty: the brief fails", () => {
      for (const v of [undefined, "", "   "]) {
        const r = sound();
        notSure(r);
        if (v !== undefined) edit(bFile(r, ALONE_SUMMARY), (b) => { b.parent_close = v; });
        fails(r, /briefs\/2099-s1-q05\.json: its parent was solved "not sure" and it has no parent_close, or it is empty/);
      }
    });
    it("(c) a not-sure parent on the person list still fails, for the list alone", () => {
      const r = sound();
      notSure(r);
      edit(bFile(r, ALONE_SUMMARY), (b) => { b.parent_close = CLOSE; });
      put(join(r, "checks", "for-a-person.json"), { questions: [{ id: ALONE_SUMMARY }] });
      const out = checkMade(r);
      expect(out.code).toBe(1);
      expect(out.problems.length).toBeGreaterThan(0);
      expect(out.problems.every((p) => /2099-s1-q05 is on checks\/for-a-person\.json/.test(p)), out.problems.join("\n")).toBe(true);
      expect(out.problems.some((p) => p.includes(madeId(ALONE_SUMMARY)))).toBe(true);
      expect(out.problems.some((p) => p.includes("briefs/2099-s1-q05.json"))).toBe(true);
    });
    it("(d) a sure parent's brief without parent_close passes", () => {
      const r = sound();
      edit(bFile(r, ALONE_SUMMARY), (b) => { delete b.parent_close; });
      const out = checkMade(r);
      expect(out.problems).toEqual([]);
      expect(out.code).toBe(0);
      expect(get(bFile(r, ALONE_SUMMARY))).not.toHaveProperty("parent_close");
    });
    it("a parent_close is held to the brief's rules: five words in a row of its parent fail", () => {
      const r = sound();
      notSure(r);
      edit(bFile(r, ALONE_SUMMARY), (b) => { b.parent_close = "made-up direction for a summary"; });
      fails(r, /briefs\/2099-s1-q05\.json: holds \d+ run\(s\) of five words in a row/);
    });
  });
  it("a brief of the wrong kind, or missing a question of its passage, fails", () => {
    const r = sound();
    edit(bFile(r, PARENT_P), (b) => { b.questions.pop(); b.questions[0].kind = "tone"; });
    fails(r, /its questions are not its parent's 4, one each/);
    fails(r, /question 1: its kind is not its parent's \(inference\)/);
  });
  it("names ids and numbers only, never a word of a text, in every message", () => {
    const r = sound();
    const secret = "the quiet heron waits";
    edit(qFile(r, Q1, "metadata.json"), (m) => { m.family = secret; });
    edit(qFile(r, madeId(TIED[1]), "solution.json"), (s) => { s.ways[0].skills = [secret]; s.wrong[0].choice = secret; });
    edit(qFile(r, madeId(TIED[2]), "css.json"), (c) => { c.traps[0].parent_choice = secret; c.traps[1].choice = secret; c.measures[secret] = ""; });
    edit(pFile(r), (p) => { p.questions[3] = secret; p.run[0].paragraphs = [secret]; p.family = "heron"; });
    edit(bFile(r, ALONE_SUMMARY), (b) => { b.skills = [secret]; b.traps[0].parent_choice = secret; });
    setText(r, FRAMES_TEXT);
    const res = checkMade(r);
    expect(res.code).toBe(1);
    const all = [...res.problems, ...res.notes].join("\n");
    expect(all).not.toMatch(/heron|quiet|waits|weaver|market|boat/i);
    // nor a word of the made or parent text
    for (const w of ["though", "summer", "winter", "colour", "ledger"]) expect(all.toLowerCase()).not.toContain(w);
    expect(all).toMatch(/\(not an id\)/);
  });
});

describe("check-made: the fact lists (note 0111)", () => {
  const ALONE = [madeId(ALONE_SUMMARY), madeId(ALONE_ORDER), madeId(ALONE_ODD)];
  const claim = (mark: string, done: string): Record<string, string> => ({ claim: "the hill farmers move sheep up in spring", mark, why: "made-up reason", done });
  const facts = (claims: unknown[] = [claim("true", "kept")]): Record<string, unknown> => ({ checked_by: "fresh session", note: "0111", on: "2099-01-03", made_up: false, claims });
  /** The sound bank with a sound fact list on every unit. */
  function listed(): string {
    const r = sound();
    edit(pFile(r), (p) => { p.facts = facts(); });
    for (const id of ALONE) edit(qFile(r, id, "metadata.json"), (m) => { m.facts = facts(); });
    return r;
  }
  const without = (root: string): string | undefined => checkMade(root).notes.find((n) => /without a facts list/.test(n));

  it("a draft unit without a list passes, and the check names the units with no list yet, as a count with ids", () => {
    const res = checkMade(sound());
    expect(res.code).toBe(0);
    expect(res.notes).toContain(`4 made unit(s) without a facts list yet: ${[MADE_P, ...ALONE].join(", ")}`);
  });
  it("a bank where every unit has a sound list passes, and names no unit without one", () => {
    const r = listed();
    const res = checkMade(r);
    expect(res.problems).toEqual([]);
    expect(res.code).toBe(0);
    expect(without(r)).toBeUndefined();
  });
  it("a claim cut or said less, with its new wording kept after it, passes", () => {
    const r = listed();
    edit(pFile(r), (p) => { p.facts.claims = [claim("not sure", "said less"), claim("true", "kept"), claim("false", "cut")]; });
    expect(checkMade(r).problems).toEqual([]);
  });
  it("a made-up text with no claims passes; a text with no claim at all passes with a line of why", () => {
    const r = listed();
    edit(pFile(r), (p) => { p.facts = { ...facts([]), made_up: true }; });
    edit(qFile(r, madeId(ALONE_ORDER), "metadata.json"), (m) => { m.facts = { ...facts([]), none: "made-up: it names nothing of the world" }; });
    expect(checkMade(r).problems).toEqual([]);
  });
  it("a claim marked not sure and kept fails, in a passage and in a standing-alone question", () => {
    const r = listed();
    edit(pFile(r), (p) => { p.facts.claims.push(claim("not sure", "kept")); });
    edit(qFile(r, madeId(ALONE_SUMMARY), "metadata.json"), (m) => { m.facts.claims.push(claim("not sure", "kept")); });
    fails(r, new RegExp(`passages/${MADE_P}: facts claim 2 is marked "not sure" and kept`));
    fails(r, new RegExp(`questions/${madeId(ALONE_SUMMARY)}: facts claim 2 is marked "not sure" and kept`));
  });
  it("a claim marked false and kept fails", () => {
    const r = listed();
    edit(qFile(r, madeId(ALONE_ODD), "metadata.json"), (m) => { m.facts.claims.unshift(claim("false", "kept")); });
    fails(r, new RegExp(`questions/${madeId(ALONE_ODD)}: facts claim 1 is marked "false" and kept`));
  });
  it("a list not of the shape fails: each field of the list", () => {
    const cases: [(f: any) => void, RegExp][] = [
      [(f) => { delete f.checked_by; }, /facts has no checked_by "fresh session"/],
      [(f) => { f.checked_by = "the maker"; }, /facts has no checked_by "fresh session"/],
      [(f) => { f.note = "111"; }, /facts note is not four digits/],
      [(f) => { delete f.on; }, /facts on is not a date/],
      [(f) => { f.made_up = "no"; }, /facts made_up is not true or false/],
      [(f) => { f.claims = "none"; }, /facts claims is not a list/],
      [(f) => { f.claims = []; }, /facts has no claims, is not made up, and has no line "none"/],
      [(f) => { f.claims[0].claim = " "; }, /facts claim 1 has no claim/],
      [(f) => { delete f.claims[0].why; }, /facts claim 1 has no why/],
      [(f) => { f.claims[0].mark = "likely"; }, /facts claim 1's mark is not "true", "not sure" or "false"/],
      [(f) => { f.claims[0].done = "changed"; }, /facts claim 1's done is not "kept", "cut", "said less" or "make again"/],
      [(f) => { f.claims[0] = "a bare string"; }, /facts claim 1 is not an object/],
    ];
    for (const [change, match] of cases) {
      const r = listed();
      edit(pFile(r), (p) => { change(p.facts); });
      fails(r, match);
      roots.splice(roots.indexOf(r), 1); rmSync(r, { recursive: true, force: true });
    }
  });
  it("a facts field that is not an object fails", () => {
    const r = listed();
    edit(qFile(r, madeId(ALONE_ORDER), "metadata.json"), (m) => { m.facts = ["a list"]; });
    fails(r, new RegExp(`questions/${madeId(ALONE_ORDER)}: facts is not an object`));
  });
  it("a validated or active unit without a list fails; with one, it does not fail for the list", () => {
    for (const status of ["validated", "active"]) {
      const r = sound();
      edit(pFile(r), (p) => { p.status = status; });
      edit(qFile(r, madeId(ALONE_SUMMARY), "metadata.json"), (m) => { m.status = status; });
      fails(r, new RegExp(`passages/${MADE_P}: status is "${status}" without a facts list`));
      fails(r, new RegExp(`questions/${madeId(ALONE_SUMMARY)}: status is "${status}" without a facts list`));
      edit(pFile(r), (p) => { p.facts = facts(); });
      expect(checkMade(r).problems.some((p) => p.includes(`passages/${MADE_P}: status is "${status}" without a facts list`))).toBe(false);
      roots.splice(roots.indexOf(r), 1); rmSync(r, { recursive: true, force: true });
    }
  });
  it("names ids and numbers only in its messages, never a word of a claim or a why", () => {
    const r = listed();
    const secret = "the quiet heron waits";
    edit(pFile(r), (p) => { p.facts.claims.push({ claim: secret, mark: secret, why: secret, done: secret }, { claim: secret, mark: "false", why: secret, done: "kept" }); p.facts.note = secret; p.facts.checked_by = secret; });
    edit(qFile(r, madeId(ALONE_SUMMARY), "metadata.json"), (m) => { m.facts.made_up = secret; m.facts.claims[0].mark = "not sure"; m.facts.claims[0].claim = secret; });
    const res = checkMade(r);
    expect(res.code).toBe(1);
    expect(res.problems.filter((p) => /facts/.test(p)).length).toBeGreaterThanOrEqual(6);
    expect([...res.problems, ...res.notes].join("\n")).not.toMatch(/heron|quiet|waits|farmers|sheep/i);
  });
  it("prints the units without a list from the command line, and nothing of them where every unit has one", () => {
    const run = (root: string) => spawnSync(join(REPO, "node_modules", ".bin", "tsx"), [join(REPO, "scripts", "bank", "check-made.ts"), "--root", root], { encoding: "utf8" });
    const a = run(sound());
    expect(a.status).toBe(0);
    expect(a.stdout).toMatch(/4 made unit\(s\) without a facts list yet: /);
    const b = run(listed());
    expect(b.status).toBe(0);
    expect(b.stdout).not.toMatch(/without a facts list/);
  }, 60_000);
});

describe("check-made: a claim to be made again (note 0115)", () => {
  const ALONE = [madeId(ALONE_SUMMARY), madeId(ALONE_ORDER), madeId(ALONE_ODD)];
  const claim = (mark: string, done: string): Record<string, string> => ({ claim: "the hill farmers move sheep up in spring", mark, why: "made-up reason", done });
  const facts = (claims: unknown[] = [claim("true", "kept")]): Record<string, unknown> => ({ checked_by: "fresh session", note: "0115", on: "2099-01-04", made_up: false, claims });
  function listed(): string {
    const r = sound();
    edit(pFile(r), (p) => { p.facts = facts(); });
    for (const id of ALONE) edit(qFile(r, id, "metadata.json"), (m) => { m.facts = facts(); });
    return r;
  }
  const again = (root: string): string | undefined => checkMade(root).notes.find((n) => /to be made again/.test(n));
  const drop = (r: string): void => { roots.splice(roots.indexOf(r), 1); rmSync(r, { recursive: true, force: true }); };

  it("done may be \"make again\": a claim marked not sure or false and to be made again passes on a draft unit", () => {
    const r = listed();
    edit(pFile(r), (p) => { p.facts.claims.push(claim("not sure", "make again")); });
    edit(qFile(r, madeId(ALONE_ODD), "metadata.json"), (m) => { m.facts.claims.push(claim("false", "make again")); });
    const res = checkMade(r);
    expect(res.problems).toEqual([]);
    expect(res.code).toBe(0);
  });
  it("a claim marked true and to be made again fails: a true claim needs no remake", () => {
    const r = listed();
    edit(pFile(r), (p) => { p.facts.claims.push(claim("true", "make again")); });
    edit(qFile(r, madeId(ALONE_ORDER), "metadata.json"), (m) => { m.facts.claims.unshift(claim("true", "make again")); });
    fails(r, new RegExp(`passages/${MADE_P}: facts claim 2 is marked "true" and to be made again`));
    fails(r, new RegExp(`questions/${madeId(ALONE_ORDER)}: facts claim 1 is marked "true" and to be made again`));
  });
  it("a claim marked not sure or false and to be made again fails on a validated or active unit", () => {
    for (const status of ["validated", "active"]) for (const mark of ["not sure", "false"]) {
      const r = listed();
      edit(pFile(r), (p) => { p.status = status; p.facts.claims.push(claim(mark, "make again")); });
      edit(qFile(r, madeId(ALONE_SUMMARY), "metadata.json"), (m) => { m.status = status; m.facts.claims.push(claim(mark, "make again")); });
      fails(r, new RegExp(`passages/${MADE_P}: facts claim 2 is marked "${mark}" and to be made again on a "${status}" unit`));
      fails(r, new RegExp(`questions/${madeId(ALONE_SUMMARY)}: facts claim 2 is marked "${mark}" and to be made again on a "${status}" unit`));
      drop(r);
    }
  });
  it("a claim marked not sure or false and kept still fails, on a draft, validated or active unit", () => {
    for (const status of ["draft", "validated", "active"]) for (const mark of ["not sure", "false"]) {
      const r = listed();
      edit(qFile(r, madeId(ALONE_ODD), "metadata.json"), (m) => { m.status = status; m.facts.claims.push(claim(mark, "kept")); });
      fails(r, new RegExp(`questions/${madeId(ALONE_ODD)}: facts claim 2 is marked "${mark}" and kept`));
      drop(r);
    }
  });
  it("names the units holding a claim to be made again, as a count with ids, and none where there is none", () => {
    const r = listed();
    expect(again(r)).toBeUndefined();
    edit(pFile(r), (p) => { p.facts.claims.push(claim("not sure", "make again"), claim("false", "make again")); });
    edit(qFile(r, madeId(ALONE_SUMMARY), "metadata.json"), (m) => { m.facts.claims.push(claim("not sure", "make again")); });
    const res = checkMade(r);
    expect(res.code).toBe(0);
    expect(res.notes).toContain(`2 made unit(s) holding a claim to be made again: ${[madeId(ALONE_SUMMARY), MADE_P].sort().join(", ")}`);
    expect(res.makeAgain.sort()).toEqual([madeId(ALONE_SUMMARY), MADE_P].sort());
  });
  it("names ids and numbers only in its messages, never a word of a claim or a why", () => {
    const r = listed();
    const secret = "the quiet heron waits";
    edit(pFile(r), (p) => { p.status = "validated"; p.facts.claims.push({ claim: secret, mark: "not sure", why: secret, done: "make again" }, { claim: secret, mark: "true", why: secret, done: "make again" }); });
    edit(qFile(r, madeId(ALONE_ODD), "metadata.json"), (m) => { m.facts.claims.push({ claim: secret, mark: "false", why: secret, done: "make again" }); });
    const res = checkMade(r);
    expect(res.code).toBe(1);
    expect(res.problems.filter((p) => /to be made again/.test(p)).length).toBe(2);
    expect([...res.problems, ...res.notes].join("\n")).not.toMatch(/heron|quiet|waits|farmers|sheep/i);
  });
  it("prints the units to be made again from the command line", () => {
    const run = (root: string) => spawnSync(join(REPO, "node_modules", ".bin", "tsx"), [join(REPO, "scripts", "bank", "check-made.ts"), "--root", root], { encoding: "utf8" });
    const r = listed();
    edit(qFile(r, madeId(ALONE_ORDER), "metadata.json"), (m) => { m.facts.claims.push(claim("not sure", "make again")); });
    const a = run(r);
    expect(a.status).toBe(0);
    expect(a.stdout).toContain(`1 made unit(s) holding a claim to be made again: ${madeId(ALONE_ORDER)}`);
    const b = run(listed());
    expect(b.status).toBe(0);
    expect(b.stdout).not.toMatch(/to be made again/);
  }, 60_000);
});

describe("check-made: a made unit \"validated\" by the rule (note 0125)", () => {
  const ALONE = [madeId(ALONE_SUMMARY), madeId(ALONE_ORDER), madeId(ALONE_ODD)];
  const SET = TIED.map(madeId);
  const V_ALONE = madeId(ALONE_SUMMARY);
  const claim = (mark: string, done: string): Record<string, string> => ({ claim: "the hill farmers move sheep up in spring", mark, why: "made-up reason", done });
  const facts = (claims: unknown[] = [claim("true", "kept")]): Record<string, unknown> => ({ checked_by: "fresh session", note: "0125", on: "2099-01-05", made_up: false, claims });
  const blindPath = (r: string, n: number): string => join(r, "checks", "made", `blind-${n}.json`);
  const comparePath = (r: string, n: number): string => join(r, "checks", "made", `compare-${n}.json`);
  const answerOf = (r: string, id: string): string => get(qFile(r, id, "solution.json")).answer;
  const drop = (r: string): void => { roots.splice(roots.indexOf(r), 1); rmSync(r, { recursive: true, force: true }); };
  /** A blind file in our own made-up words, every label of the sheet answered as the record does, and sure. */
  function putBlind(r: string, n: number, change: (e: any, id: string) => void = () => {}): void {
    mkdirSync(join(r, "checks", "made"), { recursive: true });
    const list = sheetItems(r).map((x) => { const e = { item: x.label, answer: answerOf(r, x.id), why: "our made-up reason, short and plain", sure: "sure", doubt: null }; change(e, x.id); return e; });
    put(blindPath(r, n), list);
  }
  /** Blind n written and compared by made-blind.ts, as a note would. */
  function blind(r: string, n: number, change?: (e: any, id: string) => void): void { putBlind(r, n, change); expect(compareMade(r, String(n), "0125").code).toBe(0); }
  const setStatus = (r: string, ids: string[], status: string, passage = true): void => {
    if (passage) edit(pFile(r), (p) => { p.status = status; });
    for (const id of ids) edit(qFile(r, id, "metadata.json"), (m) => { m.status = status; });
  };
  /** The sound bank with a fact list on every unit, two blinds agreeing and sure, the set and one standing-alone question "validated". */
  function validated(): string {
    const r = sound();
    edit(pFile(r), (p) => { p.facts = facts(); });
    for (const id of ALONE) edit(qFile(r, id, "metadata.json"), (m) => { m.facts = facts(); });
    blind(r, 1); blind(r, 2);
    setStatus(r, [...SET, V_ALONE], "validated");
    return r;
  }
  /** The bank as validated() makes it passes the check: so each test below first fails where "validated" is not allowed at all. */
  function passes(r: string): void { const res = checkMade(r); expect(res.problems).toEqual([]); expect(res.code).toBe(0); }

  it("a set and a standing-alone question that meet the rule pass; the draft units beside them pass too", () => {
    const r = validated();
    passes(r);
    blind(r, 3);
    passes(r);
  });
  it("(a) fails a validated unit with no fact list", () => {
    const r = validated(); passes(r);
    edit(pFile(r), (p) => { delete p.facts; });
    edit(qFile(r, V_ALONE, "metadata.json"), (m) => { delete m.facts; });
    fails(r, new RegExp(`passages/${MADE_P}: status is "validated" without a facts list`));
    fails(r, new RegExp(`questions/${V_ALONE}: status is "validated" without a facts list`));
  });
  it("(b) fails a validated unit with a claim not sure or false that is kept or to be made again; one cut or said less passes", () => {
    for (const mark of ["not sure", "false"]) for (const done of ["kept", "make again"]) {
      const r = validated(); passes(r);
      edit(pFile(r), (p) => { p.facts.claims.push(claim(mark, done)); });
      fails(r, new RegExp(`passages/${MADE_P}: facts claim 2 is marked "${mark}" and (kept|to be made again on a "validated" unit)`));
      drop(r);
    }
    const r = validated();
    edit(pFile(r), (p) => { p.facts.claims.push(claim("not sure", "said less"), claim("true", "kept"), claim("false", "cut")); });
    passes(r);
  });
  it("(c) fails a validated unit whose questions only one blind session answered", () => {
    const r = validated(); passes(r);
    rmSync(blindPath(r, 2)); rmSync(comparePath(r, 2));
    fails(r, new RegExp(`questions/${Q1}: status is "validated", but 1 blind session\\(s\\) answered it, fewer than 2`));
    fails(r, new RegExp(`questions/${V_ALONE}: status is "validated", but 1 blind session\\(s\\) answered it, fewer than 2`));
  });
  it("(d) fails a validated unit where one blind gave another answer", () => {
    const r = validated(); passes(r);
    blind(r, 3, (e, id) => { if (id === SET[2]) e.answer = ["1", "2", "3", "4"].find((c) => c !== e.answer); });
    fails(r, new RegExp(`questions/${SET[2]}: status is "validated", but blind 3 gave another answer`));
  });
  it("(e) fails a validated unit where one blind was not sure", () => {
    const r = validated(); passes(r);
    blind(r, 2, (e, id) => { if (id === V_ALONE) { e.sure = "not sure"; e.doubt = "a made-up doubt of our own"; } });
    fails(r, new RegExp(`questions/${V_ALONE}: status is "validated", but blind 2 was not sure`));
  });
  it("(f) fails a compare edited so it no longer matches its blind file, or its record", () => {
    const cases: [(r: string) => void, RegExp][] = [
      // the blind file says not sure; the compare, not run again, still says sure
      [(r) => { const b = get(blindPath(r, 2)); b[0].sure = "not sure"; b[0].doubt = "a made-up doubt"; put(blindPath(r, 2), b); },
        new RegExp(`questions/${Q1}: status is "validated", but checks/made/compare-2\\.json does not match checks/made/blind-2\\.json`)],
      // the compare's sure edited by hand
      [(r) => { const c = get(comparePath(r, 1)); c.items.find((x: any) => x.id === V_ALONE).blind_sure = "not sure"; put(comparePath(r, 1), c); },
        new RegExp(`questions/${V_ALONE}: status is "validated", but checks/made/compare-1\\.json does not match checks/made/blind-1\\.json`)],
      // the compare's ids of two questions swapped
      [(r) => { const c = get(comparePath(r, 1)); const a = c.items.find((x: any) => x.id === SET[0]), b = c.items.find((x: any) => x.id === SET[1]); a.id = SET[1]; b.id = SET[0]; put(comparePath(r, 1), c); },
        new RegExp(`questions/${SET[0]}: status is "validated", but checks/made/compare-1\\.json ties it to a label not of its place`)],
      // the compare's made answer not the record's
      [(r) => { const c = get(comparePath(r, 2)); const x = c.items.find((y: any) => y.id === SET[3]); x.made_answer = x.made_answer + "x"; put(comparePath(r, 2), c); },
        new RegExp(`questions/${SET[3]}: status is "validated", but checks/made/compare-2\\.json is stale`)],
      // the compare names another blind session than its file
      [(r) => { const c = get(comparePath(r, 2)); c.blind = 1; put(comparePath(r, 2), c); },
        new RegExp(`questions/${Q1}: status is "validated", but checks/made/compare-2\\.json is stale`)],
      // a compare with no blind file
      [(r) => { rmSync(blindPath(r, 2)); },
        new RegExp(`questions/${Q1}: status is "validated", but checks/made/blind-2\\.json is not there or not a list`)],
    ];
    for (const [change, match] of cases) {
      const r = validated(); passes(r);
      change(r);
      fails(r, match);
      drop(r);
    }
  });
  it("(g) fails a set validated in part: its passage validated and a question draft, or the reverse", () => {
    const a = validated(); passes(a);
    setStatus(a, [SET[1]], "draft", false);
    fails(a, new RegExp(`passages/${MADE_P}: a set is "validated" whole or not at all: its passage and its four questions`));
    const b = validated(); passes(b);
    edit(pFile(b), (p) => { p.status = "draft"; });
    fails(b, new RegExp(`passages/${MADE_P}: a set is "validated" whole or not at all: its passage and its four questions`));
  });
  it("(h) fails a validated unit that fails another rule of the check", () => {
    const r = validated(); passes(r);
    edit(pFile(r), (p) => { p.word_count += 1; });
    fails(r, new RegExp(`passages/${MADE_P}: status is "validated", but it fails 1 other rule\\(s\\) of the check`));
  });
  it("\"active\" fails on a unit that meets the rule of \"validated\" but has no supervisor's read on record (note 0143); and made must still be \"written by AI\"", () => {
    const r = validated(); passes(r);
    setStatus(r, [...SET, V_ALONE], "active");
    fails(r, new RegExp(`questions/${Q1}: status is "active", but its review holds no entry by "supervisor" whose what begins "validated"`));
    fails(r, new RegExp(`questions/${V_ALONE}: status is "active", but its review holds no entry by "supervisor" whose what begins "validated"`));
    const s = validated(); passes(s);
    edit(qFile(s, V_ALONE, "metadata.json"), (m) => { m.made = "taken as it is"; });
    fails(s, /made is not "written by AI"/);
  });
  it("names ids and numbers only in its messages, never an answer or a word of a text", () => {
    const r = validated(); passes(r);
    blind(r, 2, (e, id) => { if (id === Q1) e.answer = ["1", "2", "3", "4"].find((c) => c !== e.answer); if (id === V_ALONE) e.sure = "not sure"; });
    const res = checkMade(r);
    expect(res.code).toBe(1);
    const mine = res.problems.filter((p) => /"validated", but/.test(p));
    expect(mine.length).toBeGreaterThanOrEqual(2);
    for (const p of mine) expect(p.replace(/made-[\w-]+|checks\/made\/(blind|compare)-\d+\.json/g, "")).not.toMatch(/answer[^\s]*\s*[:=]|"\d"|\(\d\)|our made-up reason/);
  });

  /** The supervisor's read on record (note 0143), as notes 0125 and 0135 wrote it, on each question named. */
  const SUPERVISOR = { by: "supervisor", note: "0125", what: "validated: a made-up read of ours", on: "2099-01-06" };
  const supervise = (r: string, ids: string[]): void => { for (const id of ids) edit(qFile(r, id, "metadata.json"), (m) => { m.review.push({ ...SUPERVISOR }); }); };
  /** validated(), with the supervisor's read on every validated question. */
  function readBySupervisor(): string { const r = validated(); supervise(r, [...SET, V_ALONE]); passes(r); return r; }
  /** readBySupervisor(), then the set and the one standing-alone question "active". */
  function active(): string { const r = readBySupervisor(); setStatus(r, [...SET, V_ALONE], "active"); return r; }
  const ACTIVE_BUT = (id: string): string => `${id}: status is "active", but`;

  describe("check-made: a made unit \"active\" by the rule (note 0143)", () => {
    it("(a) a set and a standing-alone question that meet the rule pass as active; the draft units beside them pass too", () => {
      passes(active());
    });
    it("(b) fails an active unit whose questions only one blind session answered", () => {
      const r = active(); passes(r);
      rmSync(blindPath(r, 2)); rmSync(comparePath(r, 2));
      fails(r, new RegExp(`questions/${ACTIVE_BUT(Q1)} 1 blind session\\(s\\) answered it, fewer than 2`));
      fails(r, new RegExp(`questions/${ACTIVE_BUT(V_ALONE)} 1 blind session\\(s\\) answered it, fewer than 2`));
    });
    it("(c) fails an active unit where one blind was not sure", () => {
      const r = active(); passes(r);
      blind(r, 2, (e, id) => { if (id === V_ALONE) { e.sure = "not sure"; e.doubt = "a made-up doubt of our own"; } });
      fails(r, new RegExp(`questions/${ACTIVE_BUT(V_ALONE)} blind 2 was not sure`));
    });
    it("(d) fails an active unit with no fact list, or one with a doubted claim to be made again", () => {
      const r = active(); passes(r);
      edit(pFile(r), (p) => { delete p.facts; });
      edit(qFile(r, V_ALONE, "metadata.json"), (m) => { delete m.facts; });
      fails(r, new RegExp(`passages/${MADE_P}: status is "active" without a facts list`));
      fails(r, new RegExp(`questions/${V_ALONE}: status is "active" without a facts list`));
      const s = active(); passes(s);
      edit(pFile(s), (p) => { p.facts.claims.push(claim("not sure", "make again")); });
      fails(s, new RegExp(`passages/${MADE_P}: facts claim 2 is marked "not sure" and to be made again on a "active" unit`));
    });
    it("(e) fails an active unit when one question's review holds no supervisor's entry, or one whose what does not begin \"validated\"", () => {
      const r = active(); passes(r);
      edit(qFile(r, SET[2], "metadata.json"), (m) => { m.review = m.review.filter((x: any) => x.by !== "supervisor"); });
      fails(r, new RegExp(`questions/${ACTIVE_BUT(SET[2])} its review holds no entry by "supervisor" whose what begins "validated"`));
      const s = active(); passes(s);
      edit(qFile(s, V_ALONE, "metadata.json"), (m) => { m.review.find((x: any) => x.by === "supervisor").what = "read, not yet settled"; });
      fails(s, new RegExp(`questions/${ACTIVE_BUT(V_ALONE)} its review holds no entry by "supervisor" whose what begins "validated"`));
      const t = active(); passes(t);
      edit(qFile(t, Q1, "metadata.json"), (m) => { m.review.find((x: any) => x.by === "supervisor").by = "agent"; });
      fails(t, new RegExp(`questions/${ACTIVE_BUT(Q1)} its review holds no entry by "supervisor"`));
    });
    it("(f) fails a set whose questions are active while its passage is validated", () => {
      const r = readBySupervisor();
      setStatus(r, SET, "active", false);
      fails(r, new RegExp(`passages/${MADE_P}: a set is "active" whole or not at all: its passage and its four questions \\(4 of 5 are\\)`));
    });
    it("(g) fails a set whose passage is active while one question is draft, and one whose passage is active and its questions validated", () => {
      const r = active(); passes(r);
      setStatus(r, [SET[3]], "draft", false);
      fails(r, new RegExp(`passages/${MADE_P}: a set is "active" whole or not at all: its passage and its four questions \\(4 of 5 are\\)`));
      const s = readBySupervisor();
      edit(pFile(s), (p) => { p.status = "active"; });
      fails(s, new RegExp(`passages/${MADE_P}: a set is "active" whole or not at all: its passage and its four questions \\(1 of 5 are\\)`));
    });
    it("(h) fails an active set whose passage's source is not \"our own writing\", as before", () => {
      const r = active(); passes(r);
      edit(pFile(r), (p) => { p.source = "a cut from a published essay"; });
      fails(r, /source is not "our own writing"/);
      fails(r, new RegExp(`passages/${ACTIVE_BUT(MADE_P)} it fails 1 other rule\\(s\\) of the check`));
    });
    it("names ids and numbers only in its messages, never an answer or a word of a text", () => {
      const r = active(); passes(r);
      edit(qFile(r, Q1, "metadata.json"), (m) => { m.review = m.review.filter((x: any) => x.by !== "supervisor"); });
      blind(r, 2, (e, id) => { if (id === V_ALONE) e.sure = "not sure"; });
      const res = checkMade(r);
      const mine = res.problems.filter((p) => /"active", but/.test(p));
      expect(mine.length).toBeGreaterThanOrEqual(2);
      for (const p of mine) expect(p.replace(/made-[\w-]+|checks\/made\/(blind|compare)-\d+\.json/g, "")).not.toMatch(/answer[^\s]*\s*[:=]|"\d"|\(\d\)|our made-up reason|made-up read/);
    });
  });

  describe("made-active: validated units made active (note 0143)", () => {
    const TODAY = "2099-03-01";
    const OWNER = { by: "owner", note: "0143", what: "active: the owner's word, 18 Dec 2026, 1:22 pm: only our sets are shown", on: TODAY };
    const DRAFT = [madeId(ALONE_ORDER), madeId(ALONE_ODD)];
    /** Every file under a folder, by its path, as its bytes read. */
    function snapshot(r: string, dir: string): Record<string, string> {
      const out: Record<string, string> = {};
      const go = (d: string): void => { for (const f of readdirSync(d, { withFileTypes: true })) { const p = join(d, f.name); if (f.isDirectory()) go(p); else out[p.slice(r.length)] = readFileSync(p, "utf8"); } };
      go(join(r, dir));
      return out;
    }
    it("(k) makes a validated unit that meets the rule active: status, version +1, updated, and the one owner's entry on each question", () => {
      const r = readBySupervisor();
      const before = { p: get(pFile(r)), q: Object.fromEntries([...SET, V_ALONE].map((id) => [id, get(qFile(r, id, "metadata.json"))])) };
      const checks = snapshot(r, "checks");
      const others = Object.fromEntries([...SET, V_ALONE].flatMap((id) => ["question.json", "solution.json", "css.json"].map((f) => [`${id}/${f}`, readFileSync(qFile(r, id, f), "utf8")])));
      const res = madeActive(r, { today: TODAY });
      expect(res.code).toBe(0);
      expect(res.made.sort()).toEqual([MADE_P, V_ALONE].sort());
      const p = get(pFile(r));
      expect(p).toEqual({ ...before.p, status: "active", version: before.p.version + 1, updated: TODAY });
      for (const id of [...SET, V_ALONE]) {
        const m = get(qFile(r, id, "metadata.json")), b = before.q[id];
        expect(m).toEqual({ ...b, status: "active", version: b.version + 1, updated: TODAY, review: [...b.review, OWNER] });
      }
      expect(snapshot(r, "checks")).toEqual(checks);
      for (const [k, v] of Object.entries(others)) expect(readFileSync(qFile(r, k.split("/")[0], k.split("/")[1]), "utf8")).toBe(v);
      passes(r);
    });
    it("(l) never touches a draft unit", () => {
      const r = readBySupervisor();
      const drafts = Object.fromEntries(DRAFT.flatMap((id) => ["question.json", "solution.json", "css.json", "metadata.json"].map((f) => [`${id}/${f}`, readFileSync(qFile(r, id, f), "utf8")])));
      expect(madeActive(r, { today: TODAY }).code).toBe(0);
      for (const [k, v] of Object.entries(drafts)) expect(readFileSync(qFile(r, k.split("/")[0], k.split("/")[1]), "utf8")).toBe(v);
      for (const id of DRAFT) expect(get(qFile(r, id, "metadata.json")).status).toBe("draft");
    });
    it("(m) leaves a validated set whole when one question lacks the supervisor's entry, names it, and ends with 1; the other unit is made active", () => {
      const r = validated(); supervise(r, [SET[0], SET[2], SET[3], V_ALONE]); passes(r);
      const set = snapshot(r, "made/passages"), qs = Object.fromEntries(SET.map((id) => [id, readFileSync(qFile(r, id, "metadata.json"), "utf8")]));
      const res = madeActive(r, { today: TODAY });
      expect(res.code).toBe(1);
      expect(res.made).toEqual([V_ALONE]);
      expect(snapshot(r, "made/passages")).toEqual(set);
      for (const id of SET) expect(readFileSync(qFile(r, id, "metadata.json"), "utf8")).toBe(qs[id]);
      expect(res.lines.some((x) => x.includes(MADE_P) && x.includes(SET[1]) && /no entry by "supervisor"/.test(x)), res.lines.join("\n")).toBe(true);
      expect(get(qFile(r, V_ALONE, "metadata.json")).status).toBe("active");
    });
    it("(n) --dry prints what it would change and writes nothing", () => {
      const r = readBySupervisor();
      const made = snapshot(r, "made");
      const res = madeActive(r, { today: TODAY, dry: true });
      expect(res.code).toBe(0);
      expect(res.made.sort()).toEqual([MADE_P, V_ALONE].sort());
      expect(res.lines.some((x) => x.includes(MADE_P))).toBe(true);
      expect(snapshot(r, "made")).toEqual(made);
    });
    it("(o) a second run changes nothing", () => {
      const r = readBySupervisor();
      expect(madeActive(r, { today: TODAY }).code).toBe(0);
      const made = snapshot(r, "made");
      const again = madeActive(r, { today: "2099-03-02" });
      expect(again.code).toBe(0);
      expect(again.made).toEqual([]);
      expect(snapshot(r, "made")).toEqual(made);
    });
    it("runs from the command line: --dry, then for real, then nothing to do", () => {
      const r = readBySupervisor();
      const cmd = (...a: string[]) => spawnSync(join(REPO, "node_modules", ".bin", "tsx"), [join(REPO, "scripts", "bank", "made-active.ts"), "--root", r, ...a], { encoding: "utf8" });
      const made = snapshot(r, "made");
      const dry = cmd("--dry");
      expect(dry.status).toBe(0);
      expect(dry.stdout).toContain(MADE_P);
      expect(snapshot(r, "made")).toEqual(made);
      expect(cmd().status).toBe(0);
      expect(get(pFile(r)).status).toBe("active");
      const again = cmd("--dry");
      expect(again.status).toBe(0);
      expect(again.stdout).toMatch(/0 unit\(s\) to make active/);
    }, 60_000);
  });
});

describe("made-blind: the sheet", () => {
  /** The sound bank with every hidden string made unique, so the sheet can be searched for it. */
  function marked(): string {
    const r = sound();
    for (const id of [...TIED.map(madeId), madeId(ALONE_SUMMARY), madeId(ALONE_ORDER), madeId(ALONE_ODD)]) {
      edit(qFile(r, id, "solution.json"), (s) => {
        s.ways = s.ways.map((w: any) => ({ ...w, name: `hidden way ${id}`, steps: w.steps.map((x: string) => `hidden step ${x}`) }));
        s.wrong.forEach((w: any) => { w.why_wrong = `hidden why ${w.choice}`; });
        s.check = "hidden check";
      });
      edit(qFile(r, id, "css.json"), (c) => { c.traps.forEach((t: any) => { t.why_tempting = "hidden trap"; t.fault = "hidden fault"; }); c.asks = "hidden asks"; });
    }
    edit(pFile(r), (p) => { p.subject = "hidden subject"; p.tone = "hidden tone"; p.run[0].what_it_does = "hidden run"; });
    return r;
  }
  it("holds the passage, each question and its choices, or that it is typed", () => {
    const r = marked(), sheet = madeSheet(r);
    expect(sheet).toContain(get(pFile(r)).text);
    for (const id of [...TIED.map(madeId), madeId(ALONE_SUMMARY), madeId(ALONE_ORDER), madeId(ALONE_ODD)]) {
      const q = get(qFile(r, id, "question.json"));
      expect(sheet).toContain(q.text);
      for (const c of q.choices) expect(sheet).toContain(`(${c.id}) ${c.text}`);
    }
    expect(sheet).toMatch(/set 1[\s\S]*set 1, question 4[\s\S]*alone 1[\s\S]*alone 2[\s\S]*alone 3/);
    expect(sheet).toContain("(typed answer)");
  });
  it("holds no answer, way, wrong line, trap, family, parent id, made id, kind or subject", () => {
    const r = marked(), sheet = madeSheet(r);
    expect(sheet).not.toMatch(/hidden|answer\s*[:=]|"answer"/i);
    expect(sheet).not.toMatch(/made-|2099-s1|family|parent|draft|written by AI|inference|fact-stated|main-idea|order-sentences|odd-one-out|right_order/);
    expect(sheet).not.toContain(PARENT_P);
  });
  it("runs from the command line, and ends with 1 where made/ is not there", () => {
    const r = marked();
    const run = (root: string) => spawnSync(join(REPO, "node_modules", ".bin", "tsx"), [join(REPO, "scripts", "bank", "made-blind.ts"), "--root", root], { encoding: "utf8" });
    const ok = run(r);
    expect(ok.status).toBe(0);
    expect(ok.stdout).toContain(get(pFile(r)).text);
    expect(ok.stdout).not.toMatch(/hidden/);
    rmSync(join(r, "made"), { recursive: true });
    expect(run(r).status).toBe(1);
  }, 60_000);
});
