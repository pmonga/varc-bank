/**
 * The proofs of the key's reader and matcher, and of the copy check (the bank's note 0028). Every page and every paper here is made up
 * (tests/keys_made_up.ts, tests/bank_made_up.ts). No word of a real key page is in this file.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { createHash } from "node:crypto";
import { BAR, MARGIN, findKeptPages, matchPaper, readKeyPage, readKeys, type Ours } from "../scripts/pastpapers/read-keys.js";
import type { KeySource } from "../scripts/pastpapers/fetch.js";
import { copyCheck } from "../scripts/pastpapers/check-copy.js";
import { DIRECTION, PARAS, SLOT, YEAR, fresh, solved } from "./bank_made_up.js";
import { APART_DIRECTIONS, APART_Q3, DIGITS_Q3, DIGITS_Q4, EXPLANATION, EXPLANATION_WORDS, HEADING, LETTERED_Q3, LETTERED_Q4, MADE_UP_DIRECTIONS, SOUND_PAGE, pageOutside, THEIR_Q1, THEIR_Q2, THEIR_Q3, THEIR_Q4, THEIR_Q5, page, type MadeUpQuestion } from "./keys_made_up.js";

const made: string[] = [];
afterEach(() => { for (const root of made.splice(0)) rmSync(root, { recursive: true, force: true }); });

const git = (root: string, ...args: string[]): string => execFileSync("git", args, { cwd: root, encoding: "utf8" });
/** A made-up git repo in the test's own temporary folder; its made-up name and email are set in that repo only. */
function repo(root: string): string {
  made.push(root);
  git(root, "init", "-q");
  git(root, "config", "user.name", "made-up tester");
  git(root, "config", "user.email", "made-up");
  git(root, "config", "commit.gpgsign", "false");
  writeFileSync(join(root, ".gitignore"), "past_papers/raw-keys/\n");
  return root;
}
const commitAll = (root: string): void => { git(root, "add", "-A"); git(root, "commit", "-q", "-m", "made-up commit"); };
/** The kept page of the made-up paper, where the fetch program keeps it, with its row in the kept inventory. */
function keep(root: string, html: string): void {
  const d = join(root, "past_papers", "raw-keys");
  mkdirSync(d, { recursive: true });
  writeFileSync(join(d, "made-up-page.body"), html);
  writeFileSync(join(d, "inventory.json"), JSON.stringify({ source: "2iim", rows: [{ year: YEAR, slot: SLOT, page: 1, got: "got", why: null, status: 200, bytes: html.length, file: "made-up-page.body" }] }));
}
/** A solved, committed made-up paper whose kept page is `html`. */
function ready(html: string): string { const root = repo(solved()); keep(root, html); commitAll(root); return root; }
const keyFile = (root: string): any => JSON.parse(readFileSync(join(root, "past_papers", "keys", `${YEAR}-slot${SLOT}.json`), "utf8"));
const id = (n: number) => `${YEAR}-s${SLOT}-q0${n}`;

describe("the key's reader and matcher (note 0028)", () => {
  it("reads only the question, its choices, its passage and the mark; never the other tooltip", () => {
    const p = readKeyPage(SOUND_PAGE);
    expect(p.passages.length).toBe(1);
    expect(p.questions.length).toBe(5);
    expect(p.questions.map((q) => q.group)).toEqual([1, 1, 1, 1, 1]);
    expect(p.questions[0].mark).toEqual({ letter: "B", typed: null, words: "to set up a surprise" });
    expect(p.questions[4].mark).toEqual({ letter: null, typed: "4321", words: "4321" });
    expect(p.questions[4].sentences.map((s) => s.number)).toEqual([1, 2, 3, 4]);
    expect(JSON.stringify(p).toLowerCase()).not.toMatch(new RegExp(EXPLANATION_WORDS.join("|")));
  });

  it("matches a passage and its questions when their order differs from ours, and each choice by its words when their choice order differs", () => {
    const root = ready(SOUND_PAGE);
    const r = readKeys({ root, year: YEAR, slot: SLOT });
    expect(r.code).toBe(0);
    const k = keyFile(root);
    expect(k.source).toBe("2iim");
    expect(k.official).toBe(false);
    expect(Object.keys(k.questions)).toEqual([1, 2, 3, 4, 5].map(id));
    // their B (4th of theirs, "D") is our q1's choice 2; their q2's "B" is our choice 2; their q5's "B" is our choice 3
    expect(k.questions[id(1)].key).toBe("2");
    expect(k.questions[id(2)].key).toBe("2");
    expect(k.questions[id(5)].key).toBe("3");
    expect(k.questions[id(1)].matched.how).toBe("passage then question");
    expect(k.questions[id(5)].matched.how).toBe("alone");
    for (const n of [1, 2]) expect(k.questions[id(n)].matched.passage.score).toBeGreaterThanOrEqual(BAR);
    for (const n of [1, 2, 3, 4, 5]) {
      const q = k.questions[id(n)];
      expect(q.why_none).toBeNull();
      expect(q.matched.question.score).toBeGreaterThanOrEqual(BAR);
      expect(q.matched.question.margin).toBeGreaterThanOrEqual(MARGIN);
    }
  }, 60_000);

  it("rewrites a typed order, and the number of one sentence, into our numbering when their sentences are in another order", () => {
    const root = ready(SOUND_PAGE);
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    const k = keyFile(root);
    expect(k.questions[id(3)].key).toBe("2413");
    expect(k.questions[id(4)].key).toBe("3");
    expect(k.questions[id(3)].matched.sentences.lowest_score).toBeGreaterThanOrEqual(BAR);
  }, 60_000);

  it("a typed order with a sentence that matches none of ours surely gets no key", () => {
    const q3 = { ...THEIR_Q3, stem: THEIR_Q3.stem.map((l, i) => (i === 2 ? "2. Walruses hum quietly near frozen harbour lamps at noon." : l)) };
    const root = ready(page([{ passage: PARAS, questions: [THEIR_Q2, THEIR_Q1, THEIR_Q5, THEIR_Q4, q3] }]));
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    const q = keyFile(root).questions[id(3)];
    expect(q.key).toBeNull();
    expect(q.why_none).toMatch(/sentence/);
  }, 60_000);

  it("a question with a weak match gets no key, and its reason", () => {
    const weak = { ...THEIR_Q5, choices: ["kettles hum", "cups chip", "spoons bend", "saucers crack"], mark: "A" };
    const root = ready(page([{ passage: PARAS, questions: [THEIR_Q2, THEIR_Q1, weak, THEIR_Q4, THEIR_Q3] }]));
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    const q = keyFile(root).questions[id(5)];
    expect(q.key).toBeNull();
    expect(q.matched).toBeNull();
    expect(q.why_none).toMatch(/weak/);
    expect(keyFile(root).questions[id(1)].key).toBe("2");
  }, 60_000);

  it("a question with a tied match gets no key, and its reason", () => {
    const ours: Ours = { passages: [], questions: [
      { id: "x-q01", passage: null, form: "choice", words: "Which of these birds sings at dawn near the river bank", choices: [{ id: "1", text: "the wren" }, { id: "2", text: "the owl" }], sentences: [] },
      { id: "x-q02", passage: null, form: "choice", words: "Which of these birds sings at dusk near the river bank", choices: [{ id: "1", text: "the wren" }, { id: "2", text: "the owl" }], sentences: [] },
    ] };
    const theirs = readKeyPage(page([{ passage: null, questions: [{ stem: ["Which of these birds sings at noon near the river bank"], choices: ["the owl", "the wren"], mark: "A" }] }]));
    const m = matchPaper(theirs, ours);
    for (const q of ["x-q01", "x-q02"]) { expect(m[q].key).toBeNull(); expect(m[q].why_none).toMatch(/tied/); }
  });

  it("two of their questions matched to one of ours: no key for any of them, listed", () => {
    const root = ready(page([{ passage: PARAS, questions: [THEIR_Q2, THEIR_Q1, THEIR_Q5, THEIR_Q4, THEIR_Q3, THEIR_Q5] }]));
    const r = readKeys({ root, year: YEAR, slot: SLOT });
    expect(r.code).toBe(0);
    const q = keyFile(root).questions[id(5)];
    expect(q.key).toBeNull();
    expect(q.why_none).toMatch(/two/);
    expect(r.lines.join("\n")).toMatch(/q05: no key/);
  }, 60_000);

  it("two of their passages matched to one of ours: no key for their questions", () => {
    const root = ready(page([{ passage: PARAS, questions: [THEIR_Q2] }, { passage: PARAS, questions: [THEIR_Q1] }]));
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    for (const n of [1, 2]) { const q = keyFile(root).questions[id(n)]; expect(q.key).toBeNull(); expect(q.why_none).toMatch(/passage/); }
  }, 60_000);

  it("matches their passages to ours by words when the passages are in another order", () => {
    const A = ["Owls nest in the hollow trunks of very old oaks across the northern woods every spring season"];
    const B = ["Barges carry coal and grain slowly down the wide canal toward the southern port each autumn"];
    const ours: Ours = {
      passages: [{ id: "x-p1", text: A.join("\n") }, { id: "x-p2", text: B.join("\n") }],
      questions: [
        { id: "x-q01", passage: "x-p1", form: "choice", words: "Where do the owls nest", choices: [{ id: "1", text: "in old oaks" }, { id: "2", text: "in barns" }], sentences: [] },
        { id: "x-q02", passage: "x-p2", form: "choice", words: "Where do the owls nest", choices: [{ id: "1", text: "at the port" }, { id: "2", text: "in old oaks" }], sentences: [] },
      ],
    };
    const theirs = readKeyPage(page([
      { passage: B, questions: [{ stem: ["Where do the owls nest"], choices: ["in old oaks", "at the port"], mark: "A" }] },
      { passage: A, questions: [{ stem: ["Where do the owls nest"], choices: ["in barns", "in old oaks"], mark: "B" }] },
    ]));
    const m = matchPaper(theirs, ours);
    expect(m["x-q01"].key).toBe("1");
    expect(m["x-q02"].key).toBe("2");
    expect(m["x-q01"].matched!.how).toBe("passage then question");
  });

  it("the made-up explanation's words are nowhere in the key file or the program's output, and no address or text of theirs is", () => {
    const root = ready(SOUND_PAGE);
    const r = readKeys({ root, year: YEAR, slot: SLOT });
    const file = readFileSync(join(root, "past_papers", "keys", `${YEAR}-slot${SLOT}.json`), "utf8");
    for (const text of [file.toLowerCase(), r.lines.join("\n").toLowerCase()]) {
      for (const w of EXPLANATION_WORDS) expect(text).not.toContain(w);
      expect(text).not.toContain("example.invalid");
      expect(text).not.toContain("surprise");
      expect(text).not.toContain("saffron");
    }
    expect(EXPLANATION.toLowerCase()).toContain(EXPLANATION_WORDS[0]);
  }, 60_000);

  it("writes the same bytes on a second run", () => {
    const root = ready(SOUND_PAGE);
    readKeys({ root, year: YEAR, slot: SLOT });
    const a = readFileSync(join(root, "past_papers", "keys", `${YEAR}-slot${SLOT}.json`), "utf8");
    readKeys({ root, year: YEAR, slot: SLOT });
    expect(readFileSync(join(root, "past_papers", "keys", `${YEAR}-slot${SLOT}.json`), "utf8")).toBe(a);
  }, 60_000);

  it("refuses an unsolved paper, and an uncommitted one, and writes nothing", () => {
    const unsolved = repo(fresh()); keep(unsolved, SOUND_PAGE); commitAll(unsolved);
    const a = readKeys({ root: unsolved, year: YEAR, slot: SLOT });
    expect(a.code).toBe(1);
    expect(a.lines.join("\n")).toMatch(/not solved/);
    const uncommitted = repo(solved()); keep(uncommitted, SOUND_PAGE);
    const b = readKeys({ root: uncommitted, year: YEAR, slot: SLOT });
    expect(b.code).toBe(1);
    expect(b.lines.join("\n")).toMatch(/not committed/);
    for (const root of [unsolved, uncommitted]) expect(existsSync(join(root, "past_papers", "keys"))).toBe(false);
  }, 60_000);

  it("refuses a paper with no kept page", () => {
    const root = repo(solved()); commitAll(root);
    const r = readKeys({ root, year: YEAR, slot: SLOT });
    expect(r.code).toBe(1);
    expect(r.lines.join("\n")).toMatch(/no kept page/);
  }, 60_000);
});

describe("two more shapes of their typed questions (note 0031)", () => {
  /** Their q3 with each sentence run over two lines, one number alone on its line, one with no space after its full stop, and the
   *  direction run over lines, one of them opening with a number that is not a sentence's. */
  const WRAPPED_Q3: MadeUpQuestion = {
    stem: [
      "Once laid in order, the four sentences underneath (tagged 1, 2, 3 and",
      "4) form a piece; key in the four digits of the order.",
      "1. Finally the loaves cool",
      "on wooden racks near the open window.",
      "2.",
      "Then the baker shapes the risen dough into round loaves for the oven.",
      "3.The mixture is left under a cloth",
      "until it has doubled in size.",
      "4. First the flour and water are mixed",
      "with a little salt",
      "and yeast.",
    ], choices: [], mark: "4321",
  };
  /** Their q4 run over lines the same way. */
  const WRAPPED_Q4: MadeUpQuestion = {
    stem: [
      THEIR_Q4.stem[0],
      "1. Fishermen in the town prefer",
      "blue boats painted every spring.",
      "2. Mangrove roots trap mud that the tide carries in from the bay.",
      "3. Over years the trapped mud builds",
      "new land along the shore.",
      "4.",
      "So the forest both makes the coast and feeds the life within it.",
      "5. Crabs and small fish shelter among",
      "the tangled roots at high water.",
    ], choices: [], mark: "1",
  };
  /** Their q4 set as a question with choices: the five sentences, unnumbered and in another order, the one that does not belong marked. */
  const CHOICE_Q4: MadeUpQuestion = {
    stem: [THEIR_Q4.stem[0]],
    choices: [
      "Over years the trapped mud builds new land along the shore.",
      "Crabs and small fish shelter among the tangled roots at high water.",
      "Fishermen in the town prefer blue boats painted every spring.",
      "Mangrove roots trap mud that the tide carries in from the bay.",
      "So the forest both makes the coast and feeds the life within it.",
    ], mark: "C",
  };

  it("reads a numbered sentence that runs over several lines, whose number stands alone or has no space after it; the lines before the first sentence are not a sentence", () => {
    const p = readKeyPage(page([{ passage: null, questions: [WRAPPED_Q3] }]));
    const s = p.questions[0].sentences;
    expect(s.map((x) => x.number)).toEqual([1, 2, 3, 4]);
    expect(s[0].text).toBe("Finally the loaves cool on wooden racks near the open window.");
    expect(s[1].text).toBe("Then the baker shapes the risen dough into round loaves for the oven.");
    expect(s[2].text).toBe("The mixture is left under a cloth until it has doubled in size.");
    expect(s[3].text).toBe("First the flour and water are mixed with a little salt and yeast.");
  });

  it("keys a typed order and a sentence that does not belong whose sentences run over lines, into our numbering", () => {
    const root = ready(page([{ passage: PARAS, questions: [THEIR_Q2, THEIR_Q1, THEIR_Q5, WRAPPED_Q4, WRAPPED_Q3] }]));
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    const k = keyFile(root);
    expect(k.questions[id(3)].key).toBe("2413");
    expect(k.questions[id(4)].key).toBe("3");
    expect(k.questions[id(3)].matched.sentences.lowest_score).toBeGreaterThanOrEqual(BAR);
  }, 60_000);

  it("keys our typed question when their page sets it with choices that are our sentences, one to one: the marked choice's sentence, in our numbering", () => {
    const root = ready(page([{ passage: PARAS, questions: [THEIR_Q2, THEIR_Q1, THEIR_Q5, CHOICE_Q4, THEIR_Q3] }]));
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    const q = keyFile(root).questions[id(4)];
    expect(q.key).toBe("3");
    expect(q.matched.sentences.count).toBe(5);
    expect(q.matched.sentences.lowest_score).toBeGreaterThanOrEqual(BAR);
    expect(q.matched.choice.score).toBeGreaterThanOrEqual(BAR);
  }, 60_000);

  it("gives no key when their choices are not our sentences one to one", () => {
    const off = { ...CHOICE_Q4, choices: CHOICE_Q4.choices.map((c, i) => (i === 1 ? "Walruses hum quietly near frozen harbour lamps at noon." : c)) };
    const root = ready(page([{ passage: PARAS, questions: [THEIR_Q2, THEIR_Q1, THEIR_Q5, off, THEIR_Q3] }]));
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    const q = keyFile(root).questions[id(4)];
    expect(q.key).toBeNull();
    expect(q.why_none).toMatch(/choice/);
  }, 60_000);
});

describe("the copy check (note 0028)", () => {
  const eight = (s: string) => s.split(" ").slice(0, 8).join(" ");

  it("fails on a tracked file that holds eight words in a row of the page, and names the file, never the words", () => {
    const root = ready(SOUND_PAGE);
    mkdirSync(join(root, "study"), { recursive: true });
    writeFileSync(join(root, "study", "notes.md"), `A note of ours. ${eight(HEADING)} and more.\n`);
    commitAll(root);
    const r = copyCheck(root);
    expect(r.code).toBe(1);
    expect(r.problems).toEqual([expect.stringContaining("study/notes.md")]);
    expect(r.problems.join("\n").toLowerCase()).not.toContain("tortoise");
  }, 60_000);

  it("passes when the same eight words are also in the paper's read file", () => {
    const root = ready(SOUND_PAGE);
    writeFileSync(join(root, "study", "notes.md"), `A note of ours. ${eight(PARAS[0])} and more.\n`);
    commitAll(root);
    expect(copyCheck(root)).toMatchObject({ code: 0, problems: [] });
  }, 60_000);

  it("passes when the eight words are in the read file's direction line (the paper's own words, kept apart from the passage's text)", () => {
    const root = ready(page([{ passage: [DIRECTION, ...PARAS], questions: [THEIR_Q2, THEIR_Q1, THEIR_Q5, THEIR_Q4, THEIR_Q3] }]));
    writeFileSync(join(root, "study", "notes.md"), `A note of ours. ${eight(DIRECTION)} and more.\n`);
    commitAll(root);
    expect(copyCheck(root)).toMatchObject({ code: 0, problems: [] });
  }, 60_000);

  it("does not look at a file that is not tracked, nor at past_papers/read", () => {
    const root = ready(SOUND_PAGE);
    writeFileSync(join(root, "loose.md"), `${HEADING}\n`);
    expect(copyCheck(root).code).toBe(0);
  }, 60_000);

  it("says so and ends with 0 where the kept key pages are missing", () => {
    const root = repo(solved()); commitAll(root);
    const r = copyCheck(root);
    expect(r.code).toBe(0);
    expect(r.message).toMatch(/no kept key pages/);
  }, 60_000);

});

describe("lettered typed questions on the key page (note 0041)", () => {
  it("reads lettered sentences (A., B., ...) and a typed mark in letters in a b, as numbers in their order (note 0041)", () => {
    const p = readKeyPage(page([{ passage: null, questions: [LETTERED_Q3, LETTERED_Q4] }]));
    expect(p.questions[0].sentences.map((x) => x.number)).toEqual([1, 2, 3, 4]);
    expect(p.questions[0].sentences[0].text).toBe("Finally the loaves cool on wooden racks near the open window.");
    expect(p.questions[0].mark).toEqual({ letter: null, typed: "4321", words: "" });
    expect(p.questions[1].sentences.map((x) => x.number)).toEqual([1, 2, 3, 4, 5]);
    expect(p.questions[1].mark).toEqual({ letter: null, typed: "1", words: "Fishermen in the town prefer blue boats painted every spring." });
  });

  it("keys a lettered order and a lettered sentence that does not belong, into our numbering (note 0041)", () => {
    const root = ready(page([{ passage: PARAS, questions: [THEIR_Q2, THEIR_Q1, THEIR_Q5, LETTERED_Q4, LETTERED_Q3] }]));
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    const k = keyFile(root);
    expect(k.questions[id(3)].key).toBe("2413");
    expect(k.questions[id(4)].key).toBe("3");
    expect(k.questions[id(4)].why_none).toBeNull();
  }, 60_000);

  it("gives no key when the words beside a lettered mark are not the sentence its letter names, or stand beside an order (note 0041)", () => {
    const q4 = { ...LETTERED_Q4, tip: "<b>B</b><br>Fishermen in the town prefer blue boats painted every spring." };
    const q3 = { ...LETTERED_Q3, tip: "<b>DCBA</b><br>Finally the loaves cool on wooden racks near the open window." };
    const root = ready(page([{ passage: PARAS, questions: [THEIR_Q2, THEIR_Q1, THEIR_Q5, q4, q3] }]));
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    const k = keyFile(root);
    expect(k.questions[id(4)].key).toBeNull();
    expect(k.questions[id(4)].why_none).toMatch(/words/);
    expect(k.questions[id(3)].key).toBeNull();
    expect(k.questions[id(3)].why_none).toMatch(/words/);
  }, 60_000);

  it("a bare letter in a b is no mark on a question with choices (note 0041)", () => {
    const p = readKeyPage(page([{ passage: null, questions: [{ ...THEIR_Q1, tip: "<b>D</b>" }] }]));
    expect(p.questions[0].mark).toBeNull();
  });
});

describe("a tied choice keyed only where one of ours has the very same words in the same order (note 0044)", () => {
  /** One question of ours that stands alone, with these choices; their page sets it with `theirs` and marks their choice A. */
  const one = (ourChoices: string[], theirs: string[], stem = "In the made-up tale of the quiet harbour town, where the fishing boats rest each night beside the long grey wall and the keepers walk the pier with their dogs, which lantern does the tale say glows over the harbour wall when the fog rolls in from the cold northern sea"): { m: ReturnType<typeof matchPaper>; q: string } => {
    const ours: Ours = { passages: [], questions: [
      { id: "x-q01", passage: null, form: "choice", words: stem, choices: ourChoices.map((t, i) => ({ id: String(i + 1), text: t })), sentences: [] },
    ] };
    return { m: matchPaper(readKeyPage(page([{ passage: null, questions: [{ stem: [stem], choices: theirs, mark: "A" }] }])), ours), q: "x-q01" };
  };

  it("(a) a tied choice where one of ours is the very same words in the same order: keyed, and its how says so; its score and margin as found", () => {
    // ours 2 holds their words and one more: scores 0.947 against ours 1's 1.0, a margin under 0.2
    const { m, q } = one(["the copper lantern by the old stone steps", "the copper lantern by the old stone steps glows", "a paper kite"],
      ["The copper lantern, by the old stone steps!", "a paper kite", "the copper lantern by the old stone steps glows"]);
    expect(m[q].key).toBe("1");
    expect(m[q].why_none).toBeNull();
    expect(m[q].matched!.how).toBe("alone then choice by the same words in order");
    expect(m[q].matched!.choice).toEqual({ score: 1, margin: 0.059 });
  });

  it("(b) a tied choice where one of ours only contains their words, or has them in another order: no key, as before", () => {
    const contains = one(["the copper lantern by the old stone steps glows", "the copper lantern by the old stone steps shines"], ["the copper lantern by the old stone steps", "a paper kite"]);
    expect(contains.m[contains.q].key).toBeNull();
    expect(contains.m[contains.q].why_none).toMatch(/tied/);
    const order = one(["the old stone steps by the copper lantern", "the copper lantern by the old stone steps glows"], ["the copper lantern by the old stone steps", "a paper kite"]);
    expect(order.m[order.q].key).toBeNull();
    expect(order.m[order.q].why_none).toMatch(/tied/);
    expect(order.m[order.q].matched!.how).toBe("alone");
  });

  it("(c) two of ours the very same words as theirs: no key", () => {
    const { m, q } = one(["the copper lantern by the old stone steps", "The copper lantern by the old stone steps."], ["the copper lantern by the old stone steps", "a paper kite"]);
    expect(m[q].key).toBeNull();
    expect(m[q].why_none).toMatch(/tied/);
  });

  it("(d) a weak choice (under the bar) stays without a key, and a tied question is never helped by its choice's words", () => {
    // a choice whose words are the same as one of ours scores 1, so it is never weak; a weak choice is one whose words are not ours
    const weak = one(["a paper kite", "a brass bell"], ["the copper lantern by the old stone steps", "a paper kite"]);
    expect(weak.m[weak.q].key).toBeNull();
    expect(weak.m[weak.q].why_none).toMatch(/weak/);
    // a question tied between two of ours, its marked choice the very same words as one of each: no key
    const ours: Ours = { passages: [], questions: ["dawn", "dusk"].map((w, i) => ({ id: `x-q0${i + 1}`, passage: null, form: "choice" as const,
      words: `Which of these birds sings at ${w} near the river bank`, choices: [{ id: "1", text: "the wren" }, { id: "2", text: "the owl" }], sentences: [] })) };
    const m = matchPaper(readKeyPage(page([{ passage: null, questions: [{ stem: ["Which of these birds sings at noon near the river bank"], choices: ["the owl", "the wren"], mark: "A" }] }])), ours);
    for (const q of ["x-q01", "x-q02"]) { expect(m[q].key).toBeNull(); expect(m[q].why_none).toMatch(/tied/); }
  });

  it("(e) a choice that was sure before: the same bytes as the reader wrote before note 0044", () => {
    const root = ready(SOUND_PAGE);
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    // the sha256 of this key file as the reader wrote it on main before note 0044
    expect(createHash("sha256").update(readFileSync(join(root, "past_papers", "keys", `${YEAR}-slot${SLOT}.json`))).digest("hex"))
      .toBe("eb781767e7ae7e641d61382f8ac9aa7cbc06c8d15b66b26228179133fe7d1bd2");
  }, 60_000);
});

describe("the kept pages of a paper fetched in an earlier run (note 0044)", () => {
  /** A made-up key source: every word and address made up. */
  const BASE = "https://made-up.invalid", LIST = "/made-up-list/";
  const SRC: KeySource = { base: BASE, index: LIST, years: [2098, 2099], slots: { default: 3 },
    choose: { year: "\\b(20\\d\\d)\\b", slot: "\\bslot\\s*([1-3])\\b", section: "\\bverbal\\b", not: "\\bsums\\b" },
    folder: "past_papers/raw-keys", key_official: false, most_requests: 9, pages_a_paper_most: 2, not_open: { status: [], paths: [], marks: [] } };
  const link = (y: number, s: number) => `${BASE}/papers/made-up-${y}-slot-${s}-verbal/`;
  const LIST_HTML = `<html><body><ul>${[[2098, 1], [2099, 1], [2099, 2], [2099, 3]].map(([y, s]) =>
    `<li><a href="${link(y, s)}">Made-up ${y} slot ${s} verbal</a></li><li><a href="/papers/made-up-${y}-slot-${s}-sums/">Made-up ${y} slot ${s} sums</a></li>`).join("")}</ul></body></html>`;
  /** A made-up raw-keys folder, as the fetch program keeps it: its index.jsonl of every answer, the bodies, and the latest run's inventory. */
  function rawKeys(root: string, opts: { inventory: boolean }): string {
    const d = join(root, "past_papers", "raw-keys");
    mkdirSync(d, { recursive: true });
    const rows: object[] = [];
    const answer = (address: string, status: number, file: string | null, body = "", error: string | null = null) => {
      if (file) writeFileSync(join(d, file), body);
      rows.push({ address, at: "2099-01-01T00:00:00.000Z", status, location: null, type: "text/html", file, bytes: body.length, sha256: null, error });
    };
    answer(`${BASE}/robots.txt`, 200, "made-up-robots.body", "");
    answer(BASE + LIST, 200, "made-up-list.body", LIST_HTML);
    answer(link(2099, 2), 200, "made-up-2099-2.body", SOUND_PAGE);
    answer(link(2099, 2), 429, null);                      // a later refusal is not final: the 200 above stands
    answer(link(2098, 1), 404, "made-up-2098-1.body", "made-up missing");
    answer(link(2099, 1), 200, "made-up-2099-1-old.body", "made-up old");
    writeFileSync(join(d, "index.jsonl"), rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
    if (opts.inventory) {
      writeFileSync(join(d, "made-up-2099-1.body"), "made-up new");
      writeFileSync(join(d, "inventory.json"), JSON.stringify({ source: "made-up", rows: [{ year: 2099, slot: 1, page: 1, got: "got", why: null, status: 200, bytes: 11, file: "made-up-2099-1.body" }] }));
    }
    return d;
  }
  const temp = (): string => { const r = mkdtempSync(join(tmpdir(), "varc-0044-test-")); made.push(r); return r; };

  it("a paper in the latest run's inventory: its row is used, as before", () => {
    const root = temp(); const d = rawKeys(root, { inventory: true });
    const f = findKeptPages(root, 2099, 1, SRC);
    expect(f.files).toEqual([join(d, "made-up-2099-1.body")]);
    expect(f.from).toBe("inventory");
  });

  it("a paper only in an earlier run's kept answers: its page found from the kept list, by the fetch program's rule, as a final 200", () => {
    const root = temp(); const d = rawKeys(root, { inventory: true });
    const f = findKeptPages(root, 2099, 2, SRC);
    expect(f.files).toEqual([join(d, "made-up-2099-2.body")]);
    expect(f.from).toBe("an earlier run");
    expect(f.why).toBeNull();
  });

  it("a paper kept nowhere is refused; a paper whose page was kept but not as a final 200 is refused, and said", () => {
    const root = temp(); rawKeys(root, { inventory: true });
    const none = findKeptPages(root, 2099, 3, SRC);
    expect(none.files).toEqual([]);
    expect(none.why).toMatch(/no kept page/);
    const bad = findKeptPages(root, 2098, 1, SRC);
    expect(bad.files).toEqual([]);
    expect(bad.why).toMatch(/not as a final 200 \(404\)/);
    const nothing = findKeptPages(temp(), 2099, 1, SRC);
    expect(nothing.files).toEqual([]);
    expect(nothing.why).toMatch(/no kept page/);
  });

  it("the reader keys a paper found in an earlier run's kept answers, the same bytes as through the inventory", () => {
    const root = repo(solved());
    const d = rawKeys(root, { inventory: false });
    // the made-up paper is 2099 slot 1: its page kept by an earlier run, under the made-up list's link
    writeFileSync(join(d, "made-up-2099-1-old.body"), SOUND_PAGE);
    commitAll(root);
    const r = readKeys({ root, year: YEAR, slot: SLOT, source: SRC });
    expect(r.code).toBe(0);
    expect(createHash("sha256").update(readFileSync(join(root, "past_papers", "keys", `${YEAR}-slot${SLOT}.json`))).digest("hex"))
      .toBe("eb781767e7ae7e641d61382f8ac9aa7cbc06c8d15b66b26228179133fe7d1bd2");
  }, 60_000);
});

describe("the passage set before its list, and a typed mark in digits in a b (note 0052)", () => {
  const OUTSIDE = pageOutside([
    { before: PARAS, heading: true, questions: [THEIR_Q2, THEIR_Q1] },
    { before: MADE_UP_DIRECTIONS, brs: 2, questions: [THEIR_Q5] },
    { before: MADE_UP_DIRECTIONS, questions: [DIGITS_Q4, DIGITS_Q3] },
  ]);

  it("takes the p just before a list that holds no p of its own as that list's passage; nothing else outside the lists is read", () => {
    const p = readKeyPage(OUTSIDE);
    expect(p.questions.length).toBe(5);
    expect(p.passages.length).toBe(3);
    expect(p.passages[0].text.split("\n")).toEqual(PARAS);
    expect(p.questions.map((q) => q.group)).toEqual([1, 1, 2, 3, 3]);
    const all = JSON.stringify(p);
    expect(all).not.toMatch(/Kettle|Spoon|Saffron/);
    expect(all.toLowerCase()).not.toMatch(new RegExp(EXPLANATION_WORDS.join("|")));
  });

  it("reads a typed mark in digits in one b: an order alone, or one sentence's number with that sentence's words", () => {
    const p = readKeyPage(OUTSIDE);
    expect(p.questions[3].mark).toEqual({ letter: null, typed: "1", words: "Fishermen in the town prefer blue boats painted every spring." });
    expect(p.questions[4].mark).toEqual({ letter: null, typed: "4321", words: "" });
  });

  it("keys the whole made-up paper of that shape: the passage's questions by their passage, the others alone, typed values in our numbering", () => {
    const root = ready(OUTSIDE);
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    const k = keyFile(root);
    expect([1, 2, 3, 4, 5].map((n) => k.questions[id(n)].key)).toEqual(["2", "2", "2413", "3", "3"]);
    expect(k.questions[id(1)].matched.how).toBe("passage then question");
    expect(k.questions[id(2)].matched.how).toBe("passage then question");
    for (const n of [3, 4, 5]) expect(k.questions[id(n)].matched.how).toBe("alone");
  }, 60_000);

  it("the same page with the passage inside the list gives the same keys as that page set outside it", () => {
    const inside = ready(page([{ passage: PARAS, questions: [THEIR_Q2, THEIR_Q1, THEIR_Q5, DIGITS_Q4, DIGITS_Q3] }]));
    expect(readKeys({ root: inside, year: YEAR, slot: SLOT }).code).toBe(0);
    const outside = ready(OUTSIDE);
    expect(readKeys({ root: outside, year: YEAR, slot: SLOT }).code).toBe(0);
    const keys = (r: string) => Object.fromEntries(Object.entries(keyFile(r).questions).map(([q, e]: [string, any]) => [q, e.key]));
    expect(keys(outside)).toEqual(keys(inside));
  }, 60_000);

  it("gives no key when the words after a digit mark are not the sentence it names, or stand beside an order", () => {
    const q4 = { ...DIGITS_Q4, tip: "<b>2</b><br>Fishermen in the town prefer blue boats painted every spring." };
    const q3 = { ...DIGITS_Q3, tip: "<b>4321</b><br>Finally the loaves cool on wooden racks near the open window." };
    const root = ready(pageOutside([{ before: PARAS, questions: [THEIR_Q2, THEIR_Q1] }, { before: null, questions: [THEIR_Q5, q4, q3] }]));
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    const k = keyFile(root);
    expect(k.questions[id(4)].key).toBeNull();
    expect(k.questions[id(4)].why_none).toMatch(/words/);
    expect(k.questions[id(3)].key).toBeNull();
    expect(k.questions[id(3)].why_none).toMatch(/words/);
  }, 60_000);

  it("digits in a b are no mark on a question with choices", () => {
    const p = readKeyPage(page([{ passage: null, questions: [{ ...THEIR_Q1, tip: "<b>4</b>" }] }]));
    expect(p.questions[0].mark).toBeNull();
  });
});

describe("a direction line their page sets apart, as a passage of its own (note 0064)", () => {
  const APART = pageOutside([
    { before: PARAS, questions: [THEIR_Q2, THEIR_Q1] },
    { before: APART_DIRECTIONS, questions: [APART_Q3] },
    { before: MADE_UP_DIRECTIONS, questions: [THEIR_Q5, DIGITS_Q4] },
  ]);

  it("keys a typed question whose direction line their page sets apart: the block that matches none of our passages is joined before it", () => {
    const root = ready(APART);
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    const k = keyFile(root);
    expect(k.questions[id(3)].key).toBe("2413");
    expect(k.questions[id(3)].matched.how).toBe("alone, their block before it joined as its direction line");
    expect(k.questions[id(3)].matched.question.score).toBeGreaterThanOrEqual(BAR);
    // the others as before: a question already sure alone is matched without the block
    expect([1, 2, 4, 5].map((n) => k.questions[id(n)].key)).toEqual(["2", "2", "3", "3"]);
    for (const n of [4, 5]) expect(k.questions[id(n)].matched.how).toBe("alone");
  }, 60_000);

  it("joins nothing to a question with no block before it: it stays without a key, for the same reason as before", () => {
    const root = ready(pageOutside([{ before: PARAS, questions: [THEIR_Q2, THEIR_Q1] }, { before: null, questions: [APART_Q3, THEIR_Q5, DIGITS_Q4] }]));
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    const k = keyFile(root);
    expect(k.questions[id(3)].key).toBeNull();
    expect(k.questions[id(3)].why_none).toMatch(/weak/);
  }, 60_000);

  it("joins nothing from a block that matches a passage of ours surely", () => {
    const root = ready(pageOutside([{ before: PARAS, questions: [THEIR_Q2, THEIR_Q1, APART_Q3] }, { before: MADE_UP_DIRECTIONS, questions: [THEIR_Q5, DIGITS_Q4] }]));
    expect(readKeys({ root, year: YEAR, slot: SLOT }).code).toBe(0);
    expect(keyFile(root).questions[id(3)].key).toBeNull();
  }, 60_000);
});
