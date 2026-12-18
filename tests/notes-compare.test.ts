/**
 * The proofs of the compare of a learning note's answers with a blind session's (the bank's note 0093), and of the rule it holds in
 * check-notes.ts: a note may say "validated" only when every item of it agrees with the blind answer and the blind answer was sure.
 * Made-up notes and made-up blind files only (tests/notes_made_up.ts); no text of a past paper is here.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { BLIND_DIR, COMPARE_FILE, checkNotes } from "../scripts/bank/check-notes.js";
import { compareNotes } from "../scripts/bank/notes-blind.js";
import { OUR_PASSAGE, PAST_PASSAGE, SKILL, notesRepo, soundNote, writeNote } from "./notes_made_up.js";

const REPO = join(import.meta.dirname, "..");
/** The note number the tests give the compare (note 0103: the compare names the note that runs it). */
const NOTE = "0103";
const roots: string[] = [];
afterEach(() => { while (roots.length) rmSync(roots.pop()!, { recursive: true, force: true }); });

/** The made-up note's answers: example 1 is "1", example 2 is "2", the try is "4". */
const RIGHT: Record<string, string> = { "example 1": "1", "example 2": "2", try: "4" };
/** A made-up blind file that agrees with the made-up note on every item, sure on each; f changes it. */
function blind(f: (b: any[]) => void = () => {}): any[] {
  const b = Object.entries(RIGHT).map(([item, answer]) => ({ item, answer, why: `made-up reason for ${item}, in our own words`, sure: "sure", doubt: null }));
  f(b);
  return b;
}
const writeBlind = (root: string, b: unknown, skill = SKILL): void => {
  mkdirSync(join(root, BLIND_DIR), { recursive: true });
  writeFileSync(join(root, BLIND_DIR, `${skill}-blind.json`), JSON.stringify(b, null, 2) + "\n");
};
/** A made-up repo with the sound note (status set) and, if given, a blind file. */
function repo(status = "draft", b?: unknown): string {
  const root = notesRepo();
  roots.push(root);
  const n = soundNote();
  n.status = status;
  writeNote(root, n);
  if (b !== undefined) writeBlind(root, b);
  return root;
}
const readCompare = (root: string): any => JSON.parse(readFileSync(join(root, BLIND_DIR, COMPARE_FILE), "utf8"));
const at = (b: any[], item: string): any => b.find((x) => x.item === item);

describe("notes compare: the rows and the totals", () => {
  it("every item agreeing and sure: ends with 0, one row for each item, the totals right", () => {
    const root = repo("draft", blind());
    const r = compareNotes(root, NOTE);
    expect(r.problems).toEqual([]);
    expect(r.code).toBe(0);
    const c = readCompare(root);
    expect(c.items).toEqual(Object.entries(RIGHT).map(([item, a]) => ({ skill: SKILL, item, note_answer: a, blind_answer: a, agree: true, blind_sure: "sure" })));
    expect(c.totals).toEqual({ items: 3, agree: 3, differ: 0, not_sure: 0 });
    expect(c.by_skill[SKILL]).toMatchObject({ items: 3, agree: 3, differ: 0, not_sure: 0, may_be_validated: true });
  });
  it("an item that differs is a row that does not agree, and the compare still ends with 0", () => {
    const root = repo("draft", blind((b) => { at(b, "example 2").answer = "3"; }));
    expect(compareNotes(root, NOTE).code).toBe(0);
    const c = readCompare(root);
    expect(c.items.find((x: any) => x.item === "example 2")).toMatchObject({ note_answer: "2", blind_answer: "3", agree: false });
    expect(c.totals).toEqual({ items: 3, agree: 2, differ: 1, not_sure: 0 });
    expect(c.by_skill[SKILL].may_be_validated).toBe(false);
    expect(c.by_skill[SKILL].list).toEqual(["example 2"]);
  });
  it("an item not sure is counted and listed, even when it agrees", () => {
    const root = repo("draft", blind((b) => { at(b, "try").sure = "not sure"; at(b, "try").doubt = "choice 1 could also be read as right"; }));
    expect(compareNotes(root, NOTE).code).toBe(0);
    const c = readCompare(root);
    expect(c.totals).toEqual({ items: 3, agree: 3, differ: 0, not_sure: 1 });
    expect(c.by_skill[SKILL].may_be_validated).toBe(false);
    expect(c.by_skill[SKILL].list).toEqual(["try"]);
  });
  it("changes no note", () => {
    const root = repo("draft", blind((b) => { at(b, "example 1").answer = "3"; }));
    const path = join(root, "study", "notes", `${SKILL}.json`);
    const before = readFileSync(path, "utf8");
    compareNotes(root, NOTE);
    expect(readFileSync(path, "utf8")).toBe(before);
  });
  it("a note with no blind file is named as not answered, and gives no row", () => {
    const root = repo("draft");
    expect(compareNotes(root, NOTE).code).toBe(0);
    const c = readCompare(root);
    expect(c.items).toEqual([]);
    expect(c.not_answered).toEqual([SKILL]);
  });
});

describe("notes compare: a blind file at fault ends with 1 and writes nothing", () => {
  const faulty = (f: (b: any[]) => void, says: RegExp): void => {
    const root = repo("draft", blind(f));
    const r = compareNotes(root, NOTE);
    expect(r.code).toBe(1);
    expect(r.problems.join("\n")).toMatch(says);
    expect(existsSync(join(root, BLIND_DIR, COMPARE_FILE))).toBe(false);
  };
  it("an item missing", () => faulty((b) => { b.pop(); }, /try/));
  it("an item twice", () => faulty((b) => { b.push({ ...b[0] }); }, /twice|more than once/));
  it("an item the note has not", () => faulty((b) => { b.push({ ...b[0], item: "example 3" }); }, /example 3/));
  it("an answer that is not a choice", () => faulty((b) => { b[0].answer = "7"; }, /choice/));
  it("sure neither sure nor not sure", () => faulty((b) => { b[0].sure = "maybe"; }, /sure/));
  it("no why", () => faulty((b) => { b[1].why = " "; }, /why/));
  it("a doubt neither null nor a line", () => faulty((b) => { b[1].doubt = 3; }, /doubt/));
  it("not sure with no doubt", () => faulty((b) => { b[1].sure = "not sure"; }, /doubt/));
  it("eight words in a row of a past passage, in a why", () => faulty((b) => { b[0].why = PAST_PASSAGE; }, /eight words/));
  it("eight words in a row of the note's own passage, in a doubt", () => faulty((b) => { b[2].doubt = OUR_PASSAGE.split(" ").slice(10, 20).join(" "); }, /eight words/));
  it("the file is not JSON", () => {
    const root = repo("draft", []);
    writeFileSync(join(root, BLIND_DIR, `${SKILL}-blind.json`), "not json");
    expect(compareNotes(root, NOTE).code).toBe(1);
  });
  it("seven words of the note's passage pass", () => {
    const root = repo("draft", blind((b) => { b[2].doubt = OUR_PASSAGE.split(" ").slice(10, 17).join(" "); }));
    expect(compareNotes(root, NOTE).code).toBe(0);
  });
});

describe("check-notes (note 0093): validated only on a blind answer that agrees and is sure", () => {
  const checked = (root: string) => checkNotes(root, SKILL);
  it("validated, every item agreeing and sure, compared: passes", () => {
    const root = repo("validated", blind());
    expect(compareNotes(root, NOTE).code).toBe(0);
    expect(checked(root).problems).toEqual([]);
  });
  it("validated with no blind file ends with 1", () => {
    const r = checked(repo("validated"));
    expect(r.code).toBe(1);
    expect(r.problems.join("\n")).toMatch(/blind/);
  });
  it("validated with a blind file but no compare ends with 1", () => {
    const r = checked(repo("validated", blind()));
    expect(r.code).toBe(1);
    expect(r.problems.join("\n")).toMatch(/compare/);
  });
  it("validated, an item that differs, ends with 1", () => {
    const root = repo("validated", blind((b) => { at(b, "example 1").answer = "3"; }));
    compareNotes(root, NOTE);
    const r = checked(root);
    expect(r.code).toBe(1);
    expect(r.problems.join("\n")).toMatch(/example 1/);
  });
  it("validated, an item not sure, ends with 1", () => {
    const root = repo("validated", blind((b) => { at(b, "try").sure = "not sure"; at(b, "try").doubt = "choice 2 is close"; }));
    compareNotes(root, NOTE);
    const r = checked(root);
    expect(r.code).toBe(1);
    expect(r.problems.join("\n")).toMatch(/try/);
  });
  it("validated, a compare that is stale (the note's answer moved after it) ends with 1", () => {
    const root = repo("validated", blind());
    compareNotes(root, NOTE);
    const n = soundNote();
    n.status = "validated";
    const e1 = n.pieces.find((p: any) => p.kind === "example");
    e1.wrong.find((w: any) => w.choice === "3").choice = "1";
    e1.answer = "3";
    writeNote(root, n);
    writeBlind(root, blind((b) => { at(b, "example 1").answer = "3"; }));
    const r = checked(root);
    expect(r.code).toBe(1);
    expect(r.problems.join("\n")).toMatch(/compare/);
  });
  it("validated, compare.json with a row edited to agree, ends with 1 (the blind file is read again)", () => {
    const root = repo("validated", blind((b) => { at(b, "example 2").answer = "1"; }));
    compareNotes(root, NOTE);
    const c = readCompare(root);
    for (const x of c.items) { x.agree = true; x.blind_answer = x.note_answer; }
    writeFileSync(join(root, BLIND_DIR, COMPARE_FILE), JSON.stringify(c));
    expect(checked(root).code).toBe(1);
  });
  it("draft, with items that differ, passes", () => {
    const root = repo("draft", blind((b) => { at(b, "example 1").answer = "3"; at(b, "try").sure = "not sure"; at(b, "try").doubt = "a line"; }));
    compareNotes(root, NOTE);
    expect(checked(root).code).toBe(0);
  });
});

describe("notes-blind --compare: the command", () => {
  it("writes compare.json and ends with 0; ends with 1 on a blind file at fault", () => {
    const run = (root: string) => spawnSync(join(REPO, "node_modules", ".bin", "tsx"), [join(REPO, "scripts", "bank", "notes-blind.ts"), "--root", root, "--compare", "--note", NOTE], { encoding: "utf8" });
    const good = repo("draft", blind());
    expect(run(good).status).toBe(0);
    expect(readCompare(good).totals.items).toBe(3);
    const bad = repo("draft", blind((b) => { b.pop(); }));
    expect(run(bad).status).toBe(1);
  }, 60_000);
});

describe("notes-blind --compare: the note it names (note 0103)", () => {
  it("writes the note it is given as the field note, not a number of its own", () => {
    const a = repo("draft", blind());
    expect(compareNotes(a, "0102").code).toBe(0);
    expect(readCompare(a).note).toBe("0102");
    const b = repo("draft", blind());
    expect(compareNotes(b, "0207").code).toBe(0);
    expect(readCompare(b).note).toBe("0207");
  });
  it("without --note, or with a --note that is not four digits, writes nothing and ends with 1", () => {
    const run = (root: string, ...note: string[]) => spawnSync(join(REPO, "node_modules", ".bin", "tsx"), [join(REPO, "scripts", "bank", "notes-blind.ts"), "--root", root, "--compare", ...note], { encoding: "utf8" });
    const fresh = repo("draft", blind());
    expect(run(fresh).status).toBe(1);
    expect(existsSync(join(fresh, BLIND_DIR, COMPARE_FILE))).toBe(false);
    for (const bad of ["102", "01022", "abcd", "01a2", ""]) {
      expect(run(fresh, "--note", bad).status).toBe(1);
      expect(existsSync(join(fresh, BLIND_DIR, COMPARE_FILE))).toBe(false);
      expect(compareNotes(fresh, bad).code).toBe(1);
      expect(existsSync(join(fresh, BLIND_DIR, COMPARE_FILE))).toBe(false);
    }
    const kept = repo("draft", blind());
    expect(run(kept, "--note", "0102").status).toBe(0);
    const before = readFileSync(join(kept, BLIND_DIR, COMPARE_FILE), "utf8");
    expect(run(kept).status).toBe(1);
    expect(run(kept, "--note", "12345").status).toBe(1);
    expect(readFileSync(join(kept, BLIND_DIR, COMPARE_FILE), "utf8")).toBe(before);
  }, 60_000);
});
