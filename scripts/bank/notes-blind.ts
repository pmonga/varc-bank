/**
 * The blind sheet of a learning note (the bank's note 0092), for the blind session of note 0093:
 *
 *   npx tsx scripts/bank/notes-blind.ts --skill <id>
 *
 * It prints, for each example and the try of study/notes/<id>.json, in the order the note holds them, only: its order (example 1,
 * example 2, ..., the try), its passage, its question and its choices (id and text). Nothing else of the note: no answer, step, wrong
 * line, fault, kept_apart, shown_in, subject, mistake, idea or know. It ends with 1 if the note is not there or cannot be read.
 */
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { NOTES_DIR } from "./check-notes.js";

const str = (v: unknown): string => (typeof v === "string" ? v : "");

/** The sheet of a note: only the order, passage, question and choices of each example and of the try. */
export function blindSheet(note: any): string {
  const out: string[] = [];
  let nEx = 0;
  for (const p of Array.isArray(note?.pieces) ? note.pieces : []) {
    if (p?.kind !== "example" && p?.kind !== "try") continue;
    const order = p.kind === "example" ? `example ${++nEx}` : "the try";
    out.push(`=== ${order} ===`, "", str(p.passage), "", `Question: ${str(p.question)}`, "");
    for (const c of Array.isArray(p.choices) ? p.choices : []) out.push(`(${str(c?.id)}) ${str(c?.text)}`);
    out.push("");
  }
  return out.join("\n");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { root: { type: "string", default: "." }, skill: { type: "string" } } });
  if (!values.skill) { console.log("give --skill <id>"); process.exit(1); }
  const path = join(resolve(values.root!), NOTES_DIR, `${values.skill}.json`);
  if (!existsSync(path)) { console.log(`${NOTES_DIR}/${values.skill}.json is not there`); process.exit(1); }
  let note: unknown;
  try { note = JSON.parse(readFileSync(path, "utf8")); } catch { console.log(`${NOTES_DIR}/${values.skill}.json is not JSON`); process.exit(1); }
  process.stdout.write(blindSheet(note));
}
