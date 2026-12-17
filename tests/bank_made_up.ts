/**
 * A made-up bank for the tests (moved here from tests/bank.test.ts in note 0023, unchanged, so that the key program's tests can use it
 * too): the read files of one made-up paper, its build, and a sound solve in made-up words of our own. No text of a past paper is here.
 */
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build } from "../scripts/bank/build.js";
import { checkRecords } from "../scripts/bank/check-records.js";

export const YEAR = 2099, SLOT = 1;
/** A made-up direction line, kept apart from the passage's text by the reader (note 0005). */
export const DIRECTION = "Made-up direction line: a short history of a cape follows, with two questions on it.";
/** A made-up direction of a question that stands alone, as the reader keeps it on the question. */
export const Q_DIRECTION = "Made-up direction: key in the order of the four sentences.";
export const PARAS = [
  "Lighthouse keepers on the windy northern cape kept careful logs of every passing ship and every change in the colour of the sea at dusk.",
  "Their notes, written in pencil and often smudged by salt spray, were later gathered by a small museum that wished to show how lonely the work had been.",
  "Yet the museum found that the keepers rarely wrote about loneliness at all; they wrote instead about gulls, lamp oil, broken clocks and the slow arrival of supply boats.",
];
export const PASSAGE = PARAS.join("\n");
export const ORDER_TEXT = [
  "The four sentences (labelled 1, 2, 3, and 4) below, when put in order, make a paragraph. Key in the order of the four numbers.",
  "1. Then the baker shapes the risen dough into round loaves for the oven.",
  "2. First the flour and water are mixed with a little salt and yeast.",
  "3. Finally the loaves cool on wooden racks near the open window.",
  "4. The mixture is left under a cloth until it has doubled in size.",
].join("\n");
export const ODD_TEXT = [
  "Five sentences (labelled 1, 2, 3, 4, and 5) are given below. Four make a paragraph; key in the number of the one that does not belong.",
  "1. Mangrove roots trap mud that the tide carries in from the bay.",
  "2. Over years the trapped mud builds new land along the shore.",
  "3. Fishermen in the town prefer blue boats painted every spring.",
  "4. Crabs and small fish shelter among the tangled roots at high water.",
  "5. So the forest both makes the coast and feeds the life within it.",
].join("\n");

export const choices = (xs: string[]) => xs.map((t, i) => ({ id: String(i + 1), text: t, html: `<p>${t}</p>` }));
export function readQ(n: number, kind: "choices" | "typed", text: string, cs: { id: string; text: string; html: string }[], passage: string | null, key: string | null, direction: string | null = null) {
  return { use: "show as it is", source: "cracku", address: "https://example.invalid/paper", fetched_at: "2099-01-01T00:00:00.000Z", year: YEAR, slot: SLOT, section: "varc", number: n, kind, text, html: `<p>${text}</p>`, choices: cs, key, key_official: false, passage, direction, pictures: [] };
}

/** A made-up repo: its read files for one paper, and the two lists, empty. */
export function madeUp(): string {
  const root = mkdtempSync(join(tmpdir(), "varc-0002-test-"));
  const dir = join(root, "past_papers", "read", "cracku", String(YEAR), `slot${SLOT}`);
  mkdirSync(join(dir, "varc"), { recursive: true });
  mkdirSync(join(dir, "passages"), { recursive: true });
  const pid = `cracku-${YEAR}-s${SLOT}-p1`;
  writeFileSync(join(dir, "passages", "p1.json"), JSON.stringify({ use: "show as it is", id: pid, source: "cracku", address: "https://example.invalid/paper", fetched_at: "2099-01-01T00:00:00.000Z", year: YEAR, slot: SLOT, section: "varc", questions: [1, 2], direction: DIRECTION, text: PASSAGE, html: "", pictures: [] }));
  const qs = [
    readQ(1, "choices", "What do the keepers' logs mostly record?", choices(["their loneliness", "daily things of the cape", "the museum's plans", "the price of oil"]), pid, "2"),
    readQ(2, "choices", "Why does the writer mention the museum?", choices(["to praise it", "to set up a surprise", "to mock the keepers", "to date the logs"]), pid, null),
    readQ(3, "typed", ORDER_TEXT, [], null, null, Q_DIRECTION),
    readQ(4, "typed", ODD_TEXT, [], null, null),
    readQ(5, "choices", "Which summary best fits a short note on tea?", choices(["tea is old", "tea cools slowly", "tea is grown on hills and drunk widely", "tea is green"]), null, "3"),
  ];
  for (const q of qs) writeFileSync(join(dir, "varc", `q${String(q.number).padStart(3, "0")}.json`), JSON.stringify(q));
  mkdirSync(join(root, "study"), { recursive: true });
  writeFileSync(join(root, "study", "skills.md"), "# Skills\n\nA draft.\n\n");
  writeFileSync(join(root, "study", "knowledge.md"), "# Knowledge\n\nA draft.\n\n");
  return root;
}

export const Q = (root: string, n: number, f: string) => join(root, "questions", `${YEAR}-slot${SLOT}`, `q${String(n).padStart(2, "0")}`, f);
export const P = (root: string, n: number, f: string) => join(root, "passages", `${YEAR}-slot${SLOT}`, `p${n}`, f);
export const rd = (p: string): any => JSON.parse(readFileSync(p, "utf8"));
export const wr = (p: string, v: unknown) => writeFileSync(p, JSON.stringify(v, null, 2) + "\n");
export const edit = (p: string, f: (v: any) => void) => { const v = rd(p); f(v); wr(p, v); };
export const run = (root: string, solved = false) => checkRecords({ root, year: YEAR, slot: SLOT, solved });

/** A sound solve, in made-up words of our own, and the two lists with its ids. */
export function solve(root: string): void {
  writeFileSync(join(root, "study", "skills.md"), "# Skills\n\nA draft.\n\n- `S-find-the-thread` — Find the thread — follow what each part adds to the whole — rests on: `K-turn-words`\n");
  writeFileSync(join(root, "study", "knowledge.md"), "# Knowledge\n\nA draft.\n\n- `K-turn-words` — Turn words — words like yet and but mark a change of direction\n");
  const way = (steps: string[]) => ({ name: "read then test", steps, skills: ["S-find-the-thread"], knowledge: ["K-turn-words"] });
  const sol = (answer: string, wrong: { choice: string; why_wrong: string }[]) => ({ answer, ways: [way(["see the turn", "match the choice"])], wrong, check: "each choice tried against the turn", sure: "sure", doubt: null });
  const css = (kind: string, traps: { choice: string; why_tempting: string }[], best: string, paras: number[], need: string) => ({
    asks: "what the logs hold", kind, rests_on: { paragraphs: paras, in_our_words: "the turn after the museum" }, entry_point: "the turn word",
    ways: ["read then test"], traps, measures: { steps: 2, reading_needed: need, best_wrong: { choice: best, closeness: "near" } } });
  const w = (ids: string[]) => ids.map((c) => ({ choice: c, why_wrong: `choice ${c} misses the point` }));
  const t = (ids: string[]) => ids.map((c) => ({ choice: c, why_tempting: `choice ${c} sounds close` }));
  wr(Q(root, 1, "solution.json"), sol("2", w(["1", "3", "4"])));
  wr(Q(root, 1, "css.json"), css("fact-stated", t(["1", "3", "4"]), "1", [3], "one paragraph"));
  wr(Q(root, 2, "solution.json"), sol("2", w(["1", "3", "4"])));
  wr(Q(root, 2, "css.json"), css("purpose-of-part", t(["1", "3", "4"]), "1", [2, 3], "some paragraphs"));
  wr(Q(root, 3, "solution.json"), sol("2413", [{ choice: "2143", why_wrong: "shaping comes after rising" }]));
  wr(Q(root, 3, "css.json"), css("order-sentences", [{ choice: "2143", why_tempting: "then seems to follow first" }], "2143", [1, 2, 3, 4], "whole paragraph"));
  wr(Q(root, 4, "solution.json"), sol("3", w(["1", "2", "4", "5"]).map((x) => ({ ...x, why_wrong: `sentence ${x.choice} is about the roots` }))));
  wr(Q(root, 4, "css.json"), css("odd-one-out", [{ choice: "4", why_tempting: "it names the town's sea life" }], "4", [1, 2, 3, 4, 5], "whole paragraph"));
  wr(Q(root, 5, "solution.json"), sol("3", w(["1", "2", "4"])));
  wr(Q(root, 5, "css.json"), css("summary", t(["1", "2", "4"]), "1", [1], "whole paragraph"));
  wr(P(root, 1, "reading.json"), { subject: "old logs of a remote post", kind_of_writing: "a short history", run: [{ paragraphs: [1, 2], what_it_does: "sets up what was expected" }, { paragraphs: [3], what_it_does: "turns it round" }], tone: "quietly ironic" });
}

export const fresh = (): string => { const r = madeUp(); build({ root: r, year: YEAR, slot: SLOT, today: "2099-02-01" }); return r; };
export const solved = (): string => { const r = fresh(); solve(r); build({ root: r, year: YEAR, slot: SLOT, today: "2099-02-02" }); return r; };
