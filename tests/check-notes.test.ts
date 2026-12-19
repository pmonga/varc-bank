/**
 * The proofs of the check of the learning notes (the bank's notes 0089 and 0092): scripts/bank/check-notes.ts on a made-up repo of our
 * own (tests/notes_made_up.ts). One sound note passes; each fault the notes name makes the check end with 1. No text of a past paper is here.
 */
import { spawnSync } from "node:child_process";
import { appendFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { BLIND_DIR, checkNotes } from "../scripts/bank/check-notes.js";
import { compareNotes } from "../scripts/bank/notes-blind.js";
import { wordCount } from "../scripts/bank/records.js";
import { HABIT, OUR_PASSAGE, PAST_PASSAGE, PAST_QUESTION, SKILL, example, notesRepo, soundNote, writeNote } from "./notes_made_up.js";

const REPO = join(import.meta.dirname, "..");
const roots: string[] = [];
afterEach(() => { while (roots.length) rmSync(roots.pop()!, { recursive: true, force: true }); });

const repo = (): string => { const r = notesRepo(); roots.push(r); return r; };
/** The check on a made-up repo holding the sound note changed by f. */
function withFault(f: (n: any) => void): { code: number; problems: string[] } {
  const root = repo(), n = soundNote();
  f(n);
  writeNote(root, n);
  return checkNotes(root, SKILL);
}
const piece = (n: any, kind: string): any => n.pieces.find((p: any) => p.kind === kind);
const firstExample = (n: any): any => piece(n, "example");
const fails = (f: (n: any) => void, says: RegExp): void => {
  const r = withFault(f);
  expect(r.code).toBe(1);
  expect(r.problems.join("\n")).toMatch(says);
};

describe("check-notes: the sound note", () => {
  it("the made-up passage is inside the bounds", () => {
    const n = wordCount(OUR_PASSAGE);
    expect(n).toBeGreaterThanOrEqual(120);
    expect(n).toBeLessThanOrEqual(220);
  });
  it("passes, by skill and over all notes", () => {
    const root = repo();
    writeNote(root, soundNote());
    expect(checkNotes(root, SKILL)).toEqual({ code: 0, problems: [], checked: [SKILL] });
    expect(checkNotes(root).code).toBe(0);
  });
  it("three examples pass too", () => {
    const r = withFault((n) => n.pieces.splice(4, 0, example(3)));
    expect(r).toEqual({ code: 0, problems: [], checked: [SKILL] });
  });
});

describe("check-notes: each fault ends with 1", () => {
  it("a piece missing", () => fails((n) => { n.pieces = n.pieces.filter((p: any) => p.kind !== "mistakes"); }, /pieces/));
  it("the idea missing", () => fails((n) => { n.pieces = n.pieces.filter((p: any) => p.kind !== "idea"); }, /pieces/));
  it("pieces out of order", () => fails((n) => { const t = n.pieces.pop(); n.pieces.splice(4, 0, t); }, /pieces/));
  it("an example after the mistakes", () => fails((n) => { const e = n.pieces.splice(2, 1)[0]; n.pieces.splice(4, 0, e); }, /pieces/));
  it("fewer than two examples", () => fails((n) => { n.pieces.splice(3, 1); }, /examples/));
  it("more than three examples", () => fails((n) => { n.pieces.splice(4, 0, example(3), example(4)); }, /examples/));
  it("an example with three choices", () => fails((n) => { const e = firstExample(n); e.choices.pop(); e.wrong.pop(); }, /four choices/));
  it("the try with five choices", () => fails((n) => { piece(n, "try").choices.push({ id: "5", text: "a fifth made-up choice" }); }, /four choices/));
  it("an answer not among the choices", () => fails((n) => { firstExample(n).answer = "7"; }, /answer/));
  it("the try's answer not among its choices", () => fails((n) => { piece(n, "try").kept_apart.answer = "9"; }, /answer/));
  it("the try with no field kept apart", () => fails((n) => { delete piece(n, "try").kept_apart; }, /kept_apart/));
  it("a wrong choice with no line", () => fails((n) => { firstExample(n).wrong.pop(); }, /wrong choice/));
  it("a wrong choice with an empty line", () => fails((n) => { firstExample(n).wrong[0].why = " "; }, /wrong choice/));
  it("a wrong choice of the try with no line", () => fails((n) => { piece(n, "try").kept_apart.wrong.shift(); }, /wrong choice/));
  it("a passage under 120 words", () => fails((n) => { firstExample(n).passage = OUR_PASSAGE.split(" ").slice(0, 119).join(" "); }, /words/));
  it("a passage over 220 words", () => fails((n) => { firstExample(n).passage = `${OUR_PASSAGE} ${OUR_PASSAGE}`; }, /words/));
  it("the try's passage out of bounds", () => fails((n) => { piece(n, "try").passage = "Too short."; }, /words/));
  it("a skill id not on the list", () => fails((n) => { piece(n, "idea").lines.push("It leans on `S-no-such-skill`."); }, /S-no-such-skill/));
  it("a knowledge id not on the list", () => fails((n) => { piece(n, "know").entries.push({ id: "K-no-such-entry", for_this: "made up" }); }, /K-no-such-entry/));
  it("the note's own skill not on the list", () => {
    const root = repo(), n = soundNote();
    n.skill = "S-not-listed";
    writeNote(root, n, "S-not-listed");
    const r = checkNotes(root, "S-not-listed");
    expect(r.code).toBe(1);
    expect(r.problems.join("\n")).toMatch(/S-not-listed/);
  });
  it("a knowledge entry of the skill not in know", () => fails((n) => { piece(n, "know").entries.pop(); }, /K-made-faults/));
  it("eight words in a row of a past passage, in a passage", () => fails((n) => { firstExample(n).passage = `${PAST_PASSAGE} ${OUR_PASSAGE}`; }, /eight words/));
  it("eight words in a row of a past question, in a wrong line", () => fails((n) => { firstExample(n).wrong[0].why = PAST_QUESTION; }, /eight words/));
  it("eight words in a row, broken only by case and marks", () => fails((n) => { piece(n, "idea").lines.push(PAST_QUESTION.toUpperCase().replace(/ /g, " , ")); }, /eight words/));
  it("seven words of a past passage pass", () => {
    const r = withFault((n) => { piece(n, "idea").lines.push(PAST_PASSAGE.split(" ").slice(0, 7).join(" ")); });
    expect(r.code).toBe(0);
  });
  it("a note whose skill is not its file's name", () => fails((n) => { n.skill = "S-other-made"; }, /skill/));
  it("a note without its status", () => fails((n) => { delete n.status; }, /status/));
  // 0089's fixed status, mended to the rule of note 0092: "draft" or "validated", nothing else.
  it("a note with the old status of 0089", () => fails((n) => { n.status = "a proposal, until the planning chat decides it"; }, /status/));
  it("a note with a status neither draft nor validated", () => fails((n) => { n.status = "done"; }, /status/));
  it("a note asked for by --skill that is not there", () => {
    const r = checkNotes(repo(), SKILL);
    expect(r.code).toBe(1);
  });
});

/** The items of a note in order: its examples, then the try; with the answer and wrong lines of each, wherever they are kept. */
const items = (n: any): { choices: any[]; answer: () => string; setAnswer: (a: string) => void; wrong: any[] }[] =>
  n.pieces.filter((p: any) => p.kind === "example" || p.kind === "try").map((p: any) => {
    const k = p.kind === "try" ? p.kept_apart : p;
    return { choices: p.choices, answer: () => k.answer, setAnswer: (a: string) => { k.answer = a; }, wrong: k.wrong };
  });
/** Make the right choice of an item the longest by words. */
const rightLongest = (it: ReturnType<typeof items>[number], tie = false): void => {
  const right = it.choices.find((c: any) => c.id === it.answer());
  const most = Math.max(...it.choices.filter((c: any) => c.id !== it.answer()).map((c: any) => wordCount(c.text)));
  right.text = Array.from({ length: tie ? most : most + 2 }, (_, i) => `word${i}`).join(" ");
};
/** Move an item's answer to another id, its wrong line with it. */
const moveAnswer = (it: ReturnType<typeof items>[number], to: string): void => {
  const from = it.answer();
  if (from === to) return;
  const w = it.wrong.find((x: any) => x.choice === to);
  w.choice = from;
  it.setAnswer(to);
};
const mistake = (n: any, i = 0): any => piece(n, "mistakes").items[i];

describe("check-notes (note 0092): status", () => {
  it("draft passes, and so does validated (from note 0093, once a blind answer agrees and is sure on every item, and is compared)", () => {
    expect(withFault((n) => { n.status = "draft"; }).code).toBe(0);
    const root = repo(), n = soundNote();
    n.status = "validated";
    writeNote(root, n);
    mkdirSync(join(root, BLIND_DIR), { recursive: true });
    writeFileSync(join(root, BLIND_DIR, `${SKILL}-blind.json`), JSON.stringify(Object.entries({ "example 1": "1", "example 2": "2", try: "4" })
      .map(([item, answer]) => ({ item, answer, why: "made-up reason", sure: "sure", doubt: null }))));
    expect(compareNotes(root, "0103").code).toBe(0);
    expect(checkNotes(root, SKILL).problems).toEqual([]);
  });
});

describe("check-notes (note 0092): the right choice is the longest in at most one item", () => {
  it("longest in one item passes", () => expect(withFault((n) => rightLongest(items(n)[0])).code).toBe(0));
  it("longest in two items ends with 1", () => fails((n) => { rightLongest(items(n)[0]); rightLongest(items(n)[2]); }, /longest/));
  it("a tie for longest counts", () => fails((n) => { rightLongest(items(n)[0], true); rightLongest(items(n)[1], true); }, /longest/));
});

describe("check-notes (note 0277, as check-made in note 0138): an item whose choices all have the same number of words is not counted", () => {
  /** Give every choice of an item the same number of words: the labels of a gap question. */
  const gapLabels = (it: ReturnType<typeof items>[number]): void => { it.choices.forEach((c: any) => { c.text = `Gap ${c.id}`; }); };
  it("a note whose items all have four choices of equal word count passes point 9", () => {
    const r = withFault((n) => { for (const it of items(n)) gapLabels(it); });
    expect(r.problems.filter((x) => /longest/.test(x))).toEqual([]);
    expect(r.code).toBe(0);
  });
  it("two items whose right choice is the longest, the others not all equal (a part tie), still end with 1", () => fails((n) => {
    for (const it of items(n).slice(0, 2)) {
      rightLongest(it);
      const right = it.choices.find((c: any) => c.id === it.answer());
      const other = it.choices.find((c: any) => c.id !== it.answer());
      other.text = right.text;
      expect(new Set(it.choices.map((c: any) => wordCount(c.text))).size).toBeGreaterThan(1);
    }
  }, /longest/));
});

describe("check-notes (note 0092): no choice id is the answer more than twice", () => {
  it("one id the answer twice passes", () => expect(withFault((n) => moveAnswer(items(n)[1], "1")).code).toBe(0));
  it("one id the answer three times ends with 1", () => fails((n) => { moveAnswer(items(n)[1], "1"); moveAnswer(items(n)[2], "1"); }, /answer.*more than twice/));
});

describe("check-notes (note 0092): a mistake points only at choices that show its fault", () => {
  it("a choice whose fault is another ends with 1", () => fails((n) => { items(n)[0].wrong.find((w: any) => w.choice === "2").fault = "too strong"; }, /shown_in/));
  it("a choice of the try whose fault is another ends with 1", () => fails((n) => { items(n)[2].wrong.find((w: any) => w.choice === "1").fault = "half right"; }, /shown_in/));
  it("the right choice of an example ends with 1", () => fails((n) => { mistake(n).shown_in = ["example 1, choice 1"]; }, /shown_in/));
  it("an example that is not there ends with 1", () => fails((n) => { mistake(n).shown_in = ["example 7, choice 2"]; }, /shown_in/));
  it("a place that names no choice ends with 1", () => fails((n) => { mistake(n).shown_in = ["the try"]; }, /shown_in/));
  it("a misread question pointing to a choice ends with 1", () => fails((n) => { mistake(n, 1).shown_in = ["example 2, choice 1"]; }, /misread question/));
  it("a misread question pointing to an example passes", () => expect(withFault((n) => { mistake(n, 1).shown_in = ["example 1", "example 2"]; }).code).toBe(0));
  it("a fault name in mistakes that is neither of the seven nor misread question ends with 1", () => fails((n) => { mistake(n).fault = "careless"; }, /careless/));
  it("a mistake with no fault ends with 1", () => fails((n) => { mistake(n).fault = null; }, /fault/));
  it("misread question on a wrong choice ends with 1: it is allowed in mistakes only", () => fails((n) => { items(n)[0].wrong[0].fault = "misread question"; }, /fault/));
});

describe("check-notes (note 0136): too weak, the seventh fault", () => {
  it("a wrong choice of a note with fault too weak passes", () => {
    const r = withFault((n) => { items(n)[0].wrong.find((w: any) => w.choice === "3").fault = "too weak"; });
    expect(r).toEqual({ code: 0, problems: [], checked: [SKILL] });
  });
  it("a mistake with fault too weak passes", () => {
    const r = withFault((n) => {
      items(n)[0].wrong.find((w: any) => w.choice === "3").fault = "too weak";
      piece(n, "mistakes").items.push({ mistake: "taking a firm view for a mild one", fault: "too weak", seen_in: 1, ids: ["2099-s1-q01"], shown_in: ["example 1, choice 3"] });
    });
    expect(r).toEqual({ code: 0, problems: [], checked: [SKILL] });
  });
});

describe("check-notes (note 0092): the habit names each of the six faults", () => {
  const SIX = ["too strong", "outside the text", "part for the whole", "twist or reversal", "half right", "true but not what is asked"];
  /** The sound note as the habit's, its wrong choices naming the six faults in turn (the first five, if five). */
  const habitNote = (faults: string[]): any => {
    const n = soundNote();
    n.skill = HABIT;
    n.pieces[1].entries = [{ id: "K-made-faults", for_this: "how a wrong choice goes wrong" }];
    let i = 0;
    for (const it of items(n)) for (const w of it.wrong) w.fault = faults[i++ % faults.length];
    piece(n, "mistakes").items = [{ mistake: "reading what the stem asks too loosely", fault: "misread question", seen_in: 1, ids: ["2099-s1-q02"], shown_in: ["example 2"] }];
    return n;
  };
  const check = (n: any, skill = HABIT) => { const root = repo(); writeNote(root, n, skill); return checkNotes(root, skill); };
  it("all six named passes", () => expect(check(habitNote(SIX))).toEqual({ code: 0, problems: [], checked: [HABIT] }));
  // note 0136: the seventh fault, too weak, came after the habit's note was validated, so the habit is asked for the first six only.
  it("the habit naming the six and not too weak passes (note 0136)", () => {
    const n = habitNote(SIX);
    expect(items(n).flatMap((it) => it.wrong.map((w: any) => w.fault))).not.toContain("too weak");
    expect(check(n)).toEqual({ code: 0, problems: [], checked: [HABIT] });
  });
  it("one of the six named on no wrong choice ends with 1, and names it", () => {
    const r = check(habitNote(SIX.slice(0, 5)));
    expect(r.code).toBe(1);
    expect(r.problems.join("\n")).toMatch(/true but not what is asked/);
  });
  it("a skill that is not the habit need not name all six", () => {
    const n = habitNote(SIX.slice(0, 5));
    n.skill = SKILL;
    n.pieces[1].entries = soundNote().pieces[1].entries;
    expect(check(n, SKILL).code).toBe(0);
  });
});

describe("check-notes (note 0283): five choices in a note of S-odd-sentence, four in every other", () => {
  const ODD = "S-odd-sentence";
  /** The made-up repo, its skills list holding S-odd-sentence too (on the same made-up knowledge as the sound note's skill). */
  const oddRepo = (): string => {
    const root = repo();
    appendFileSync(join(root, "study", "skills.md"), `- \`${ODD}\` — The odd sentence — find the one that does not belong — rests on: \`K-made-stems\`, \`K-made-faults\`\n`);
    return root;
  };
  /** Give every item of a note a fifth choice, "5", wrong, with its own line and fault. */
  const fifth = (n: any): void => {
    for (const it of items(n)) {
      it.choices.push({ id: "5", text: "a fifth made-up choice" });
      it.wrong.push({ choice: "5", why: "made-up line: choice 5 says what the orchard lines do not", fault: "outside the text" });
    }
  };
  const check = (n: any, skill: string, root = oddRepo()) => { writeNote(root, n, skill); return checkNotes(root, skill); };
  it("(a) a note of S-odd-sentence whose items have five choices, each its own id, passes", () => {
    const n = soundNote();
    n.skill = ODD;
    fifth(n);
    expect(items(n).every((it) => it.choices.length === 5 && new Set(it.choices.map((c: any) => c.id)).size === 5)).toBe(true);
    expect(check(n, ODD)).toEqual({ code: 0, problems: [], checked: [ODD] });
  });
  it("(b) a note of S-odd-sentence with an item of four choices ends with 1", () => {
    const n = soundNote();
    n.skill = ODD;
    fifth(n);
    const e = firstExample(n);
    e.choices.pop();
    e.wrong = e.wrong.filter((w: any) => w.choice !== "5");
    const r = check(n, ODD);
    expect(r.code).toBe(1);
    expect(r.problems.join("\n")).toMatch(/piece 3 \(example\).*five choices/);
  });
  it("(b) a note of S-odd-sentence with four choices in every item ends with 1", () => {
    const n = soundNote();
    n.skill = ODD;
    const r = check(n, ODD);
    expect(r.code).toBe(1);
    expect(r.problems.join("\n")).toMatch(/five choices/);
  });
  it("(c) a note of another skill with an item of five choices still ends with 1", () => {
    const n = soundNote();
    fifth(n);
    const r = check(n, SKILL);
    expect(r.code).toBe(1);
    expect(r.problems.join("\n")).toMatch(/four choices/);
  });
  it("(a) the five-choice note's items, with the same five ids twice, still end with 1", () => {
    const n = soundNote();
    n.skill = ODD;
    fifth(n);
    firstExample(n).choices[4].id = "4";
    const r = check(n, ODD);
    expect(r.code).toBe(1);
    expect(r.problems.join("\n")).toMatch(/five choices/);
  });
});

describe("check-notes: the command", () => {
  const run = (root: string, args: string[]) =>
    spawnSync(join(REPO, "node_modules", ".bin", "tsx"), [join(REPO, "scripts", "bank", "check-notes.ts"), "--root", root, ...args], { encoding: "utf8" });
  it("ends with 0 on a sound note and 1 on a faulty one, with or without --skill", () => {
    const root = repo();
    writeNote(root, soundNote());
    expect(run(root, ["--skill", SKILL]).status).toBe(0);
    expect(run(root, []).status).toBe(0);
    const n = soundNote();
    firstExample(n).answer = "7";
    writeNote(root, n);
    expect(run(root, ["--skill", SKILL]).status).toBe(1);
    expect(run(root, []).status).toBe(1);
  }, 60_000);
});
