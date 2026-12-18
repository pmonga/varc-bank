/**
 * A made-up bank for the proofs of the made units (the bank's note 0095): two made-up lists; one made-up past paper (year 2099) with a
 * passage of four questions and three questions that stand alone (a summary with four choices, an order that is typed, and (note 0100)
 * an odd sentence that is typed), each validated;
 * a made-up past passage and question in past_papers/read, a made-up learning note and a made-up kept key page, for the eight-words
 * test; and one sound made set and three sound made standing-alone questions, in made-up words of our own, their places set by made.ts.
 * For the closeness check (note 0099): a made-up text of the parent passage, with a name in it; and a sound brief of each parent.
 * No text of a past paper is here.
 */
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { oddAnswer, orderAnswer, placesOf } from "../scripts/bank/made.js";

export const PAST_PASSAGE = "The ferry to the outer island leaves twice a week when the harbour is calm and the captain keeps biscuits for the children.";
export const PAST_QUESTION = "What does the captain keep in a tin for the children on the slow ferry crossing to the island?";
export const NOTE_LINE = "The orchard owner picks the early pears while they are still hard and lets them ripen indoors on trays.";
export const KEY_LINE = "Our made-up kept key page says the answer rests on the line about the lantern that swings above the quay at night.";

const SKILLS = ["S-made-read", "S-made-strike"], KNOW = ["K-made-stems", "K-made-faults"];
const json = (p: string, v: unknown): void => { mkdirSync(join(p, ".."), { recursive: true }); writeFileSync(p, JSON.stringify(v, null, 2) + "\n"); };

/** The made-up parents: four tied to passage p1, then q05 (summary), q06 (an order, typed) and q07 (the odd sentence, typed) standing alone. */
export const PARENT_P = "2099-s1-p1";
export const TIED = ["2099-s1-q01", "2099-s1-q02", "2099-s1-q03", "2099-s1-q04"];
export const ALONE_SUMMARY = "2099-s1-q05", ALONE_ORDER = "2099-s1-q06", ALONE_ODD = "2099-s1-q07";
const TIED_KINDS = ["inference", "fact-stated", "main-idea", "tone"];
export const PARENT_WORDS = 60;
/** The made-up parent passage's text: its frames are what a made unit must not follow; it holds a name. */
export const PARENT_NAME = "Brandt";
export const PARENT_TEXT = [
  `Though the river might seem calm in summer, the boatmen of the delta, unlike the farmers upstream, are often taught to fear its moods. Old Tomas ${PARENT_NAME} keeps a rope by his door for that reason.`,
  "Many of them can tell a coming flood from the colour of the water alone, and once the rains have come they pull the boats high onto the bank.",
].join("\n");
/** The same frames with the nouns changed: too close, though it is on another subject. */
export const FRAMES_TEXT = [
  "Though the market might seem quiet in winter, the weavers of the town, unlike the potters uphill, are often taught to dread its slumps. Young Pia keeps a ledger by her loom for that reason.",
  "Many weavers can tell a coming slump from the shade of the cloth alone, and once the fairs have come they carry the looms high into the loft.",
].join("\n");
/** The words of a standing-alone parent's text, its direction line aside. */
const PARENT_SUMMARY_TEXT = ["Made-up direction for a summary.", Array(40).fill("word").join(" ")].join("\n");
const PARENT_ORDER_TEXT = ["Made-up direction for an order.", "1. " + Array(9).fill("aa").join(" "), "2. " + Array(9).fill("bb").join(" "), "3. " + Array(9).fill("cc").join(" "), "4. " + Array(9).fill("dd").join(" ")].join("\n");
const PARENT_ODD_TEXT = ["Made-up direction for an odd sentence.", ...[1, 2, 3, 4, 5].map((x) => `${x}. ` + Array(7).fill(`o${x}`).join(" "))].join("\n");

function parent(root: string, id: string, kind: string, passage: string | null, typed = false): void {
  const n = id.slice(-2), dir = join(root, "questions", "2099-slot1", `q${n}`);
  const odd = kind === "odd-one-out";
  const q = typed
    ? { id, answer_form: "typed", text: odd ? PARENT_ODD_TEXT : PARENT_ORDER_TEXT, choices: [], sentences: (odd ? [1, 2, 3, 4, 5] : [1, 2, 3, 4]).map((x) => ({ number: x, text: "made-up sentence" })), passage }
    : { id, answer_form: "choice", text: passage ? "Made-up parent question?" : PARENT_SUMMARY_TEXT, choices: ["1", "2", "3", "4"].map((x) => ({ id: x, text: `made-up choice ${x}` })), sentences: [], passage };
  const wrong = odd ? ["1", "2", "3", "4"].map((x) => ({ choice: x, why_wrong: "made-up" }))
    : typed ? [{ choice: "2134", why_wrong: "made-up" }, { choice: "1243", why_wrong: "made-up" }] : ["2", "3", "4"].map((x) => ({ choice: x, why_wrong: "made-up" }));
  json(join(dir, "question.json"), q);
  json(join(dir, "solution.json"), { answer: odd ? "5" : typed ? "1234" : "1", ways: [{ name: "made-up way", steps: ["one", "two", "three"], skills: SKILLS, knowledge: KNOW }], wrong, check: "made-up", sure: "sure", doubt: null });
  json(join(dir, "css.json"), { kind, measures: { steps: 3 }, traps: wrong.map((w) => ({ choice: w.choice, why_tempting: "made-up" })) });
  json(join(dir, "metadata.json"), { id, kind, status: "validated", review: [{ by: "agent", note: "0001", what: "first blind solve", on: "2099-01-01" }] });
}

/** A made-up repo with the parents, the lists, the read files, a learning note, a kept key page and an empty list for a person. */
export function madeRepo(): string {
  const root = mkdtempSync(join(tmpdir(), "varc-0095-test-"));
  mkdirSync(join(root, "study", "notes"), { recursive: true });
  writeFileSync(join(root, "study", "skills.md"), "# Skills\n\n" + SKILLS.map((s) => `- \`${s}\` — A made skill — made-up — rests on: \`K-made-stems\``).join("\n") + "\n");
  writeFileSync(join(root, "study", "knowledge.md"), "# Knowledge\n\n" + KNOW.map((k) => `- \`${k}\` — A made entry — made-up`).join("\n") + "\n");
  json(join(root, "study", "notes", "S-made-read.json"), { status: "draft", pieces: [{ kind: "example", passage: NOTE_LINE }] });
  const rd = join(root, "past_papers", "read", "cracku", "2099", "slot1");
  json(join(rd, "passages", "p1.json"), { id: "cracku-2099-s1-p1", text: PAST_PASSAGE });
  json(join(rd, "varc", "q001.json"), { number: 1, text: PAST_QUESTION, choices: [] });
  mkdirSync(join(root, "past_papers", "raw-keys"), { recursive: true });
  writeFileSync(join(root, "past_papers", "raw-keys", "made-up.body"), `<html><body><p>${KEY_LINE}</p></body></html>`);
  json(join(root, "checks", "for-a-person.json"), { questions: [] });
  json(join(root, "passages", "2099-slot1", "p1", "passage.json"), { id: PARENT_P, text: PARENT_TEXT, word_count: PARENT_WORDS, paragraph_count: 2, questions: TIED });
  TIED.forEach((id, i) => parent(root, id, TIED_KINDS[i], PARENT_P));
  parent(root, ALONE_SUMMARY, "summary", null);
  parent(root, ALONE_ORDER, "order-sentences", null, true);
  parent(root, ALONE_ODD, "odd-one-out", null, true);
  return root;
}

export const madeId = (parentId: string): string => `made-${parentId}-1`;
export const MADE_P = madeId(PARENT_P);
/** A made-up passage of our own, 60 words, two paragraphs. */
export const MADE_PASSAGE = [
  "Every spring the hill farmers drive their sheep up to the high meadows, where the grass is thick and the streams run cold and clear all day.",
  "In autumn they bring the flocks down again before the first snow, counting each animal at the gate, and the village holds a small fair to mark their safe return.",
].join("\n");

/** Four choice texts, the right one first; the right one is never the longest by words, so a test may make it so. */
const TEXTS = ["the flocks come down in autumn", "the farmers sell their sheep at the spring fair in town", "the streams run warm in the high meadows all year", "the snow falls first in the village"];

function writeQuestion(root: string, parentId: string, kind: string, passage: string | null, text: string): void {
  const id = madeId(parentId), dir = join(root, "made", "questions", id);
  const places = placesOf(id, 4);
  const choices = TEXTS.map((t, i) => ({ id: String(places[i]), text: t })).sort((a, b) => Number(a.id) - Number(b.id));
  const answer = String(places[0]);
  const wrongIds = [1, 2, 3].map((i) => String(places[i]));
  json(join(dir, "question.json"), { id, answer_form: "choice", text, choices, sentences: [], passage });
  json(join(dir, "solution.json"), {
    answer, ways: [{ name: "made-up way", steps: ["first", "second", "third"], skills: SKILLS, knowledge: KNOW }],
    wrong: wrongIds.map((c) => ({ choice: c, why_wrong: `made-up line for choice ${c}` })), check: "made-up check", sure: "sure", doubt: null,
  });
  json(join(dir, "css.json"), {
    asks: "made-up asks", kind, rests_on: { paragraphs: [1], in_our_words: "made-up" }, entry_point: "made-up", ways: ["made-up way"],
    traps: wrongIds.map((c, i) => ({ choice: c, why_tempting: "made-up", parent_choice: String(i + 2), fault: "outside the text" })),
    measures: { steps: 3, reading_needed: "one paragraph", best_wrong: { choice: wrongIds[0], closeness: "near" } },
  });
  json(join(dir, "metadata.json"), {
    id, section: "VARC", area: passage ? "RC" : "VA", kind, family: parentId, made: "written by AI", note: "0095", status: "draft",
    review: [{ by: "agent", note: "0095", what: "made", on: "2099-01-02" }], version: 1, created: "2099-01-02", updated: "2099-01-02",
  });
}

/** The made order: four sentences in their right order, labelled by made.ts. */
function writeOrder(root: string): void {
  const id = madeId(ALONE_ORDER), dir = join(root, "made", "questions", id);
  const places = placesOf(id, 4);
  const right = ["First the kettle is filled.", "Then it is set on the stove.", "When it whistles the tea is made.", "Last the cups are carried out."];
  const sentences = right.map((t, i) => ({ number: places[i], text: t })).sort((a, b) => a.number - b.number);
  const text = ["Our test direction: key in the order.", ...sentences.map((s) => `${s.number}. ${s.text} ${Array(3).fill("ee").join(" ")}`)].join("\n");
  const answer = orderAnswer(id, 4);
  const w1 = answer.split("").reverse().join(""), w2 = answer.slice(1) + answer[0];
  json(join(dir, "question.json"), { id, answer_form: "typed", text, choices: [], sentences: sentences.map((s) => ({ number: s.number, text: s.text })), passage: null });
  json(join(dir, "solution.json"), {
    answer, right_order: places, ways: [{ name: "made-up way", steps: ["first", "second", "third"], skills: SKILLS, knowledge: KNOW }],
    wrong: [{ choice: w1, why_wrong: "made-up" }, { choice: w2, why_wrong: "made-up" }], check: "made-up", sure: "sure", doubt: null,
  });
  json(join(dir, "css.json"), {
    asks: "made-up", kind: "order-sentences", rests_on: { paragraphs: [1], in_our_words: "made-up" }, entry_point: "made-up", ways: ["made-up way"],
    traps: [{ choice: w1, why_tempting: "made-up", parent_choice: "2134", fault: "breaks a pair" }, { choice: w2, why_tempting: "made-up", parent_choice: "1243", fault: "a false opener" }],
    measures: { steps: 3, reading_needed: "whole paragraph", best_wrong: { choice: w1, closeness: "near" } },
  });
  json(join(dir, "metadata.json"), {
    id, section: "VARC", area: "VA", kind: "order-sentences", family: ALONE_ORDER, made: "written by AI", note: "0095", status: "draft",
    review: [{ by: "agent", note: "0095", what: "made", on: "2099-01-02" }], version: 1, created: "2099-01-02", updated: "2099-01-02",
  });
}

/** The made odd sentence (note 0100): four sentences that make a paragraph, in their right order, then the odd one, labelled by made.ts. */
function writeOdd(root: string): void {
  const id = madeId(ALONE_ODD), dir = join(root, "made", "questions", id);
  const places = placesOf(id, 5);
  const items = ["The baker lights the oven before dawn.", "It takes an hour to warm.", "So the dough is shaped while it heats.", "By six the first loaves are out.", "Kites fly well on the hill in March."];
  const sentences = items.map((t, i) => ({ number: places[i], text: t })).sort((a, b) => a.number - b.number);
  const text = ["Our test direction: key in the odd one.", ...sentences.map((s) => `${s.number}. ${s.text}`)].join("\n");
  const answer = oddAnswer(id, 5), kept = places.slice(0, 4).map(String);
  json(join(dir, "question.json"), { id, answer_form: "typed", text, choices: [], sentences, passage: null });
  json(join(dir, "solution.json"), {
    answer, right_order: places.slice(0, 4), ways: [{ name: "made-up way", steps: ["first", "second", "third"], skills: SKILLS, knowledge: KNOW }],
    wrong: kept.map((c) => ({ choice: c, why_wrong: "made-up" })), check: "made-up", sure: "sure", doubt: null,
  });
  json(join(dir, "css.json"), {
    asks: "made-up", kind: "odd-one-out", rests_on: { paragraphs: [1], in_our_words: "made-up" }, entry_point: "made-up", ways: ["made-up way"],
    traps: kept.map((c, i) => ({ choice: c, why_tempting: "made-up", parent_choice: String(i + 1), fault: "a link taken for a stray" })),
    measures: { steps: 3, reading_needed: "whole paragraph", best_wrong: { choice: kept[0], closeness: "near" } },
  });
  json(join(dir, "metadata.json"), {
    id, section: "VARC", area: "VA", kind: "odd-one-out", family: ALONE_ODD, made: "written by AI", note: "0100", status: "draft",
    review: [{ by: "agent", note: "0100", what: "made", on: "2099-01-02" }], version: 1, created: "2099-01-02", updated: "2099-01-02",
  });
}

/** The sound made units: one set (the passage and its four questions) and three standing-alone questions. */
export function writeSound(root: string): void {
  const paragraphs = MADE_PASSAGE.split("\n");
  json(join(root, "made", "passages", MADE_P, "passage.json"), {
    id: MADE_P, family: PARENT_P, source: "our own writing", text: MADE_PASSAGE, paragraphs, word_count: MADE_PASSAGE.split(/\s+/).length, paragraph_count: paragraphs.length,
    subject: "made-up: hill sheep", kind_of_writing: "made-up", run: [{ paragraphs: [1], what_it_does: "made-up" }, { paragraphs: [2], what_it_does: "made-up" }],
    tone: "made-up", questions: TIED.map(madeId), made: "written by AI", note: "0095", status: "draft", version: 1, created: "2099-01-02", updated: "2099-01-02",
  });
  TIED.forEach((p, i) => writeQuestion(root, p, TIED_KINDS[i], MADE_P, `Made-up question ${i + 1} on the sheep?`));
  writeQuestion(root, ALONE_SUMMARY, "summary", null, ["Our test direction for a summary.", Array(42).fill("ours").join(" ")].join("\n"));
  writeOrder(root);
  writeOdd(root);
}

/** A sound brief's part for one parent question, in made-up general words. */
function briefQ(parentId: string, kind: string, typed = false): Record<string, unknown> {
  const wrong = typed ? ["2134", "1243"] : ["2", "3", "4"];
  return {
    parent: parentId, kind, skills: SKILLS, knowledge: KNOW, steps: ["one", "two", "three"], form: typed ? "typed, four sentences" : "four choices",
    asks: "our general words on what is asked", right_answer: "our general words on how the right answer stands to the text",
    traps: wrong.map((c) => ({ parent_choice: c, trap: "our general words on the trap", fault: "outside the text" })),
  };
}

/** A sound brief of each made-up parent: the passage, and the two that stand alone. */
export function writeBriefs(root: string): void {
  const dir = join(root, "made", "briefs");
  json(join(dir, `${PARENT_P}.json`), {
    id: PARENT_P, of: "passage", note: "0099", status: "draft", kind_of_writing: "a short report of a working life", words: PARENT_WORDS, paragraphs: 2,
    reading_weight: "plain, few hard words", tone: "calm and fond",
    features: ["a contrast of two groups that a question tests", "a reason given for a habit"],
    questions: TIED.map((id, i) => briefQ(id, TIED_KINDS[i])),
  });
  json(join(dir, `${ALONE_SUMMARY}.json`), {
    id: ALONE_SUMMARY, of: "question", note: "0099", status: "draft", sentences: 1, words: 40, joins: ["one sentence carries the whole claim"],
    ...briefQ(ALONE_SUMMARY, "summary"), parent: undefined,
  });
  json(join(dir, `${ALONE_ORDER}.json`), {
    id: ALONE_ORDER, of: "question", note: "0099", status: "draft", sentences: 4, words: 40, joins: ["a pointer back to a group the opener names"],
    ...briefQ(ALONE_ORDER, "order-sentences", true), parent: undefined,
  });
}
