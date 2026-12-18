/**
 * A made-up repo for the proofs of the check of the learning notes (the bank's notes 0089 and 0092): two made-up lists, one made-up past passage
 * with one question in past_papers/read, and one sound learning note in made-up words of our own. The made-up skills list holds one
 * habit, under ## Habits, by the bank's habit id. No text of a past paper is here.
 */
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const SKILL = "S-find-the-spot";
/** The habit the made-up lists hold, by the id of the bank's own habit: the six faults are checked for it (note 0092). */
export const HABIT = "S-eliminate";

/** The made-up past passage of the made-up bank; a note must not hold eight words in a row of it. */
export const PAST_PASSAGE =
  "The ferry to the outer island leaves twice a week when the harbour is calm, and the captain keeps a tin of biscuits for the children.";
export const PAST_QUESTION = "What does the captain keep for the children on the slow ferry crossing?";

/** A made-up short passage of our own, 130 words. */
const WORDS = [
  "A small orchard on a sunny slope grows three kinds of pear.",
  "The owner picks the early kind in late summer, while the fruit is still hard, and lets it ripen indoors on wooden trays.",
  "The middle kind stays on the tree until the first cool nights, because its taste only deepens once the air turns cold.",
  "The late kind is never eaten fresh; it is stewed with spices and kept in jars through the winter.",
  "Neighbours sometimes ask why she does not grow one kind only.",
  "She answers that three kinds spread the work across the year, so no single week is too busy for one pair of hands, and that a frost which spoils one crop rarely spoils all three.",
  "Her ledger shows a crop of some kind in every year since she began.",
];
export const OUR_PASSAGE = WORDS.join(" ");

const choices = (xs: string[]) => xs.map((text, i) => ({ id: String(i + 1), text }));
/** Each wrong choice of the made-up note names "outside the text", unless a test gives it another fault. */
const wrong = (ids: string[], fault = "outside the text") => ids.map((choice) => ({ choice, why: `made-up line: choice ${choice} says what the orchard lines do not`, fault }));
/** Four made-up choice texts, the right one first; the right one is never the longest by words (note 0092). */
const EXAMPLE_TEXTS = ["so they ripen indoors on trays", "so neighbours can buy them early in the season", "so frost cannot reach them", "so they can be stewed"];

/** The made-up example of an order: its right choice stands at place ((order - 1) mod 4) + 1, so the answers' places are spread. */
export function example(order: number): any {
  const at = (order - 1) % 4;
  const texts = [...EXAMPLE_TEXTS.slice(1)];
  texts.splice(at, 0, EXAMPLE_TEXTS[0]);
  const answer = String(at + 1);
  return {
    kind: "example", order, subject: "a made-up orchard", passage: OUR_PASSAGE,
    question: "Why does the owner pick the early pears while they are still hard?",
    choices: choices(texts),
    answer,
    steps: ["name what is asked", "go to the lines on the early kind", "say the answer in our words", "match and strike"],
    wrong: wrong(["1", "2", "3", "4"].filter((x) => x !== answer)),
  };
}

/** A sound made-up note: every piece, in order, two examples; status "draft" (note 0092). */
export function soundNote(): any {
  return {
    status: "draft", skill: SKILL, note: "0092", shape: "made-up shape line",
    pieces: [
      { kind: "idea", lines: ["Find the spot the question points to.", "Read it and a line on each side."] },
      { kind: "know", entries: [{ id: "K-made-stems", for_this: "what the stem asks" }, { id: "K-made-faults", for_this: "how a wrong choice goes wrong" }] },
      example(1),
      example(2),
      { kind: "mistakes", read: { rule: "every twentieth", ids: ["2099-s1-q01", "2099-s1-q02"] }, items: [
        { mistake: "taking a choice that says what the lines never say", fault: "outside the text", seen_in: 1, ids: ["2099-s1-q01"], shown_in: ["example 1, choice 2", "the try, choice 1"] },
        { mistake: "reading what the stem asks too loosely", fault: "misread question", seen_in: 1, ids: ["2099-s1-q02"], shown_in: ["example 2"] },
      ] },
      { kind: "try", subject: "a made-up orchard", passage: OUR_PASSAGE, question: "Why does the owner grow three kinds?", choices: choices(["to win a prize at the county show each autumn", "because pears are cheap", "because her ledger says so", "to spread the work and the risk"]),
        kept_apart: { answer: "4", steps: ["go to her answer to the neighbours"], wrong: wrong(["1", "2", "3"]) } },
    ],
  };
}

/** A made-up repo: the two lists, one made-up past passage and question, and the folder of notes, empty. */
export function notesRepo(): string {
  const root = mkdtempSync(join(tmpdir(), "varc-0089-test-"));
  mkdirSync(join(root, "study", "notes"), { recursive: true });
  writeFileSync(join(root, "study", "skills.md"), "# Skills\n\nA draft.\n\n" +
    `- \`${SKILL}\` — Find the spot — go to the lines a question points to — rests on: \`K-made-stems\`, \`K-made-faults\`\n` +
    "- `S-other-made` — Another made skill — something else — rests on: `K-made-stems`\n\n## Habits\n\n" +
    `- \`${HABIT}\` — Strike out — strike choices by their faults — rests on: \`K-made-faults\`\n`);
  writeFileSync(join(root, "study", "knowledge.md"), "# Knowledge\n\nA draft.\n\n" +
    "- `K-made-stems` — Made stems — what a made question asks\n- `K-made-faults` — Made faults — how a made choice goes wrong\n");
  const dir = join(root, "past_papers", "read", "cracku", "2099", "slot1");
  mkdirSync(join(dir, "varc"), { recursive: true });
  mkdirSync(join(dir, "passages"), { recursive: true });
  writeFileSync(join(dir, "passages", "p1.json"), JSON.stringify({ id: "cracku-2099-s1-p1", text: PAST_PASSAGE }));
  writeFileSync(join(dir, "varc", "q001.json"), JSON.stringify({ number: 1, text: PAST_QUESTION, choices: [{ id: "1", text: "a tin of biscuits" }] }));
  return root;
}

export const writeNote = (root: string, note: unknown, skill = SKILL): void =>
  writeFileSync(join(root, "study", "notes", `${skill}.json`), JSON.stringify(note, null, 2) + "\n");
