/**
 * A made-up key page for the tests of the key's reader (the bank's note 0028), in the shape the second site's VARC page was found in:
 * tags and classes only. Every word here is made up; no word of a real page is in this file. It holds the questions of the made-up bank
 * (tests/bank_made_up.ts), in another order, with their choices and their sentences in another order, and a made-up explanation that
 * must never come out.
 */
import { PARAS, Q_DIRECTION } from "./bank_made_up.js";

/** The made-up explanation: words that are nowhere else, so that a test can prove none of them ever comes out. */
export const EXPLANATION = "Zephyrine quokkas juggle obsidian marmalade beneath velvet lighthouses whenever pelicans recite algebra";
export const EXPLANATION_WORDS = ["zephyrine", "quokkas", "obsidian", "marmalade", "pelicans"];
/** A made-up heading, only on the page (in no read file): eight words and more in a row of the page that the paper does not hold. */
export const HEADING = "Saffron tortoise almanac question listing for the imaginary examination hall";

/** `tip`, when given, is the inner HTML of the mark as it stands (note 0041: a typed mark in letters, in a `b`, with or without words). */
export interface MadeUpQuestion { stem: string[]; choices: string[]; mark: string; tip?: string }

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** One question block, as found: heading, stem, choices, the "Correct Answer" tooltip, two links, and a second tooltip. */
function block(q: MadeUpQuestion, i: number): string {
  const letter = /^[A-Z]$/.test(q.mark) ? q.mark : null;
  const markInner = q.tip !== undefined ? q.tip : letter ? `<b>Choice ${letter}</b><br>${esc(q.choices[letter.charCodeAt(0) - 65] ?? "")}` : esc(q.mark);
  return `<li><h4>${esc(HEADING.split(" ").slice(0, 5).join(" "))} ${i}</h4><p>${q.stem.map(esc).join("<br>")}</p>
<div class="group section"><div class="col span_3_of_4"><ol class="choice choice1">${q.choices.map((c) => `<li>${esc(c)}</li>`).join("")}</ol></div>
<div class="col span_1_of_4"><div class="btn-group">
<div class="tooltip"><button class="button" style="width:100%">Correct Answer</button><span class="tooltiptext">${markInner}</span></div>
<a href="https://example.invalid/explained"><button class="button">Made-up solution</button></a>
<a href="https://example.invalid/video"><button class="button">Video</button></a>
<div class="tooltip"><button class="button" style="width:100%">Made-up more</button><span class="tooltiptext"><b>${EXPLANATION}</b><br><b>Kettle</b><br><b>Spoon</b></span></div>
</div></div></div><hr></li>`;
}

/** A whole made-up page: groups of a passage (or none) and its question blocks, inside `ol.ques`. */
export function page(groups: { passage: string[] | null; questions: MadeUpQuestion[] }[]): string {
  let i = 0;
  const body = groups.map((g) => (g.passage ? `<p align="justify">${g.passage.map(esc).join("<br><br>")}</p>\n` : "") + g.questions.map((q) => block(q, ++i)).join("\n")).join("\n");
  return `<!DOCTYPE html><html dir="ltr" lang="en"><head><meta charset="utf-8"><title>${esc(HEADING)}</title>
<script type="application/ld+json">{"name":"${EXPLANATION}"}</script></head><body>
<div class="wrapper"></div>
<header class="container bg-light-orange"><div class="group section"><div class="col span_3_of_4"><h1 class="black nomargin">${esc(HEADING)}</h1></div></div></header>
<section class="container"><div class="group section"><div class="col span_4_of_5"><ol class="ques ques1">
${body}
</ol></div></div></section></body></html>`;
}

/** The made-up bank's q1, q2 and q5 as their page has them: other choice order, marked by letter. */
export const THEIR_Q1: MadeUpQuestion = { stem: ["What do the keepers' logs mostly record?"], choices: ["the price of oil", "their loneliness", "the museum's plans", "daily things of the cape"], mark: "D" };
export const THEIR_Q2: MadeUpQuestion = { stem: ["Why does the writer mention the museum?"], choices: ["to mock the keepers", "to set up a surprise", "to date the logs", "to praise it"], mark: "B" };
export const THEIR_Q5: MadeUpQuestion = { stem: ["Which summary best fits a short note on tea?"], choices: ["tea is green", "tea is grown on hills and drunk widely", "tea cools slowly", "tea is old"], mark: "B" };
/** The made-up bank's q3 (an order), their sentences in another order: their 1, 2, 3, 4 are our 3, 1, 4, 2. Our 2413 is their 4321. */
export const THEIR_Q3: MadeUpQuestion = {
  stem: [
    "The four sentences (labelled 1, 2, 3, and 4) below, when put in order, make a paragraph. Key in the order of the four numbers.",
    "1. Finally the loaves cool on wooden racks near the open window.",
    "2. Then the baker shapes the risen dough into round loaves for the oven.",
    "3. The mixture is left under a cloth until it has doubled in size.",
    "4. First the flour and water are mixed with a little salt and yeast.",
  ], choices: [], mark: "4321",
};
/** The made-up bank's q4 (the one that does not belong), their sentences in another order: their 1 is our 3. */
export const THEIR_Q4: MadeUpQuestion = {
  stem: [
    "Five sentences (labelled 1, 2, 3, 4, and 5) are given below. Four make a paragraph; key in the number of the one that does not belong.",
    "1. Fishermen in the town prefer blue boats painted every spring.",
    "2. Mangrove roots trap mud that the tide carries in from the bay.",
    "3. Over years the trapped mud builds new land along the shore.",
    "4. So the forest both makes the coast and feeds the life within it.",
    "5. Crabs and small fish shelter among the tangled roots at high water.",
  ], choices: [], mark: "1",
};

/** The made-up page as found: the passage, its questions in another order, then the questions that stand alone in another order. */
export const SOUND_PAGE = page([{ passage: PARAS, questions: [THEIR_Q2, THEIR_Q1, THEIR_Q5, THEIR_Q4, THEIR_Q3] }]);

/** Note 0041: the made-up bank's q3 and q4 with their sentences lettered (A., B., ...), the mark in letters in a `b`, as the second site
 *  set a paper of 2020. Their A, B, C, D of q3 are our 3, 1, 4, 2 (our 2413 is their DCBA); their A of q4 is our 3. */
export const LETTERED_Q3: MadeUpQuestion = {
  stem: [THEIR_Q3.stem[0], "", ...THEIR_Q3.stem.slice(1).map((l, i) => l.replace(/^\d\./, `${"ABCD"[i]}.`))],
  choices: [], mark: "DCBA", tip: "<b>DCBA</b>",
};
export const LETTERED_Q4: MadeUpQuestion = {
  stem: [THEIR_Q4.stem[0], "", ...THEIR_Q4.stem.slice(1).map((l, i) => l.replace(/^\d\./, `${"ABCDE"[i]}.`))],
  choices: [], mark: "A", tip: "<b>A</b><br>Fishermen in the town prefer blue boats painted every spring.",
};

/** Note 0052: a made-up page in the shape the second site's page of CAT 2019 was found in: each group in its own `ol.ques`, and the
 *  group's passage (or its made-up direction lines) the `p` just before that list, outside it; a passage after an anchor and a heading,
 *  a direction `p` with or without `br` between it and its list. Every word is made up. */
export function pageOutside(groups: { before: string[] | null; heading?: boolean; brs?: number; questions: MadeUpQuestion[] }[]): string {
  let i = 0;
  const body = groups.map((g) => (g.heading ? `<a name="made-up"></a><h3>${esc(HEADING.split(" ").slice(0, 2).join(" "))}</h3>\n` : "")
    + (g.before ? `<p align="justify">${g.before.map(esc).join("<br><br>")}</p>\n` : "") + "<br>".repeat(g.brs ?? 0)
    + `<ol class="ques ques1">\n${g.questions.map((q) => block(q, ++i)).join("\n")}\n</ol>`).join("\n");
  return `<!DOCTYPE html><html dir="ltr" lang="en"><head><meta charset="utf-8"><title>${esc(HEADING)}</title></head><body>
<header class="container bg-light-orange"><div class="group section"><div class="col span_3_of_4"><h1 class="black nomargin">${esc(HEADING)}</h1></div></div></header>
<section class="container"><div class="group section"><div class="col span_4_of_5"><p><span>${esc(HEADING)}</span><b>Kettle</b><b>Spoon</b></p><h2>${esc(HEADING)}</h2>
${body}
</div></div></section></body></html>`;
}
/** Made-up direction lines set before a list of questions that stand alone (in no read file). */
export const MADE_UP_DIRECTIONS = ["Gooseberry lanterns hum quietly over marzipan rooftops.", "Turquoise walruses alphabetise pebbles at dusk."];
/** Note 0052: the made-up bank's q3 and q4 with the typed mark as digits in one `b` (an order alone; one sentence's number with that
 *  sentence's words after it), as the second site set a paper of 2019. */
export const DIGITS_Q3: MadeUpQuestion = { ...THEIR_Q3, tip: "<b>4321</b>" };
export const DIGITS_Q4: MadeUpQuestion = { ...THEIR_Q4, tip: "<b>1</b><br>Fishermen in the town prefer blue boats painted every spring." };
/** Note 0064: the made-up bank's q3 as their page may set it: its direction lines taken out of the question and set apart, as a
 *  passage of their own (`APART_DIRECTIONS`), the question holding only its numbered sentences. Every word is made up. */
export const APART_DIRECTIONS = [Q_DIRECTION, THEIR_Q3.stem[0]];
export const APART_Q3: MadeUpQuestion = { ...THEIR_Q3, stem: THEIR_Q3.stem.slice(1), tip: "<b>4321</b>" };
