/**
 * The proofs of the blind sheet of a learning note (the bank's note 0092): scripts/bank/notes-blind.ts on the made-up note of
 * tests/notes_made_up.ts. The sheet holds each item's order, passage, question and choices, and nothing else of the note.
 */
import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { blindSheet } from "../scripts/bank/notes-blind.js";
import { SKILL, example, notesRepo, soundNote, writeNote } from "./notes_made_up.js";

const REPO = join(import.meta.dirname, "..");
const roots: string[] = [];
afterEach(() => { while (roots.length) rmSync(roots.pop()!, { recursive: true, force: true }); });

/** Every string under a value, keys aside. */
function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) for (const x of v) strings(x, out);
  else if (v && typeof v === "object") for (const x of Object.values(v)) strings(x, out);
  return out;
}

/** The made-up note, with every hidden string made unique, so the sheet can be searched for it. */
function markedNote(): any {
  const n = soundNote();
  n.pieces.splice(4, 0, example(3));
  for (const p of n.pieces) {
    if (p.kind === "example") {
      p.steps = p.steps.map((s: string, i: number) => `hidden step ${p.order}.${i}: ${s}`);
      for (const w of p.wrong) w.why = `hidden why ${p.order}.${w.choice}`;
    }
    if (p.kind === "try") {
      p.kept_apart.steps = ["hidden try step one", "hidden try step two"];
      for (const w of p.kept_apart.wrong) w.why = `hidden try why ${w.choice}`;
      p.kept_apart.extra = "hidden try note kept apart";
    }
  }
  n.pieces[0].lines = ["hidden idea line"];
  n.pieces[1].entries[0].for_this = "hidden know line";
  piece(n, "mistakes").items[0].mistake = "hidden mistake line";
  return n;
}
const piece = (n: any, kind: string): any => n.pieces.find((p: any) => p.kind === kind);
const items = (n: any): any[] => n.pieces.filter((p: any) => p.kind === "example" || p.kind === "try");

describe("notes-blind: the sheet", () => {
  it("holds each item's passage, question and choices, in the note's order", () => {
    const n = markedNote(), sheet = blindSheet(n);
    let at = -1;
    for (const p of items(n)) {
      const q = sheet.indexOf(p.question, at + 1);
      expect(q).toBeGreaterThan(at);
      expect(sheet).toContain(p.passage);
      for (const c of p.choices) expect(sheet).toContain(c.text);
      at = q;
    }
    expect(sheet).toMatch(/example 1[\s\S]*example 2[\s\S]*example 3[\s\S]*the try/);
  });
  it("holds no answer field, no why, no step, no string kept apart, and nothing of idea, know or mistakes", () => {
    const n = markedNote(), sheet = blindSheet(n);
    expect(sheet).not.toMatch(/\banswer\s*[:=]|"answer"|kept apart/i);
    expect(sheet).not.toMatch(/hidden/);
    for (const p of items(n)) {
      for (const s of p.kind === "try" ? strings(p.kept_apart) : [...p.steps, ...p.wrong.map((w: any) => w.why)])
        if (s.length > 1) expect(sheet).not.toContain(s);
      expect(sheet).not.toContain(p.subject);
    }
    expect(sheet).not.toMatch(/fault|outside the text|shown_in|kept_apart|subject/);
  });
});

describe("notes-blind: the command", () => {
  it("prints the sheet of a note by --skill, and ends with 1 on a note that is not there", () => {
    const root = notesRepo();
    roots.push(root);
    writeNote(root, markedNote());
    const run = (skill: string) => spawnSync(join(REPO, "node_modules", ".bin", "tsx"), [join(REPO, "scripts", "bank", "notes-blind.ts"), "--root", root, "--skill", skill], { encoding: "utf8" });
    const r = run(SKILL);
    expect(r.status).toBe(0);
    expect(r.stdout).toContain(soundNote().pieces[2].question);
    expect(r.stdout).not.toMatch(/hidden|\banswer\s*[:=]/i);
    expect(run("S-not-there").status).toBe(1);
  }, 60_000);
});
