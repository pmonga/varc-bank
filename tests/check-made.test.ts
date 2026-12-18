/**
 * The proofs of the made units (the bank's note 0095): the place rule of scripts/bank/made.ts, the check scripts/bank/check-made.ts on
 * the made-up bank of tests/made_made_up.ts (one sound bank, then one fault at a time), and the blind sheet of scripts/bank/made-blind.ts.
 */
import { spawnSync } from "node:child_process";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { LIKENESS_LINE, checkMade, closeness, lcs, likeness, namesOf, sentencesOf } from "../scripts/bank/check-made.js";
import { madeSheet } from "../scripts/bank/made-blind.js";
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
  it("a standing-alone parent not sure", () => { const r = sound(); edit(parentFile(r, ALONE_SUMMARY, "solution.json"), (s) => { s.sure = "not sure"; }); fails(r, /not solved "sure"/); });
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
  it("a reading question's fault not of the six", () => { const r = sound(); edit(qFile(r, Q1, "css.json"), (c) => { c.traps[1].fault = "too dull"; }); fails(r, /not one of the six/); });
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
  it("a status not draft", () => { const r = sound(); edit(pFile(r), (p) => { p.status = "active"; }); fails(r, /status is not "draft"/); });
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
