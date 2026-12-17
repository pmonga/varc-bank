/**
 * The proofs of the check of the learning notes (the bank's note 0089): scripts/bank/check-notes.ts on a made-up repo of our own
 * (tests/notes_made_up.ts). One sound note passes; each fault the note names makes the check end with 1. No text of a past paper is here.
 */
import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { checkNotes } from "../scripts/bank/check-notes.js";
import { wordCount } from "../scripts/bank/records.js";
import { OUR_PASSAGE, PAST_PASSAGE, PAST_QUESTION, SKILL, example, notesRepo, soundNote, writeNote } from "./notes_made_up.js";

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
  it("a note asked for by --skill that is not there", () => {
    const r = checkNotes(repo(), SKILL);
    expect(r.code).toBe(1);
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
  });
});
