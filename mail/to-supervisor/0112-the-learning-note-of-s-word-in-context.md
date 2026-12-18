# Report on 0112-the-learning-note-of-s-word-in-context.md

- started: 2026-12-18T04:55:27Z
- finished: 2026-12-18T05:07:01Z
- exit code: 0
- main before: 721d1e3 · main after: a3ffec6
- permission mode: auto

## The agent's report

# Report: note 0112, the learning note of `S-word-in-context`

## 1. Merged
Yes. Merged to `main` with a merge commit and pushed (`a3ffec6`); `main` and `origin/main` match.
- `6de8f7c`: the note, `study/notes/S-word-in-context.json`, with status `"draft"`, its skill, note `"0112"`, and a shape line written the way 0106's is.
- `cd6cba3`: one line in `BANK_STATUS.md`, counts only, with no answer in it.

Before starting I checked that `S-read-tone` is on `main` with status `"validated"`. It is.

## 2. The note's pieces
The note has 7 pieces: the idea (5 lines), know (3 entries), 3 examples, the mistakes, and the try. The three know entries are `K-context-clues`, `K-academic-vocabulary` and `K-figurative-language`. Every example and the try use the same five steps of the routine, in the same order.

| Item | Subject | Words | Paragraphs | Stem | Word or phrase | Use | Clue | Right choice longest? | How sure |
|---|---|---|---|---|---|---|---|---|---|
| Example 1 | hedges as windbreaks on farms | 186 | 3 | "most nearly means", naming the sentence | "check" | literal | restatement with a contrast | no | sure |
| Example 2 | a litter sign in a made-up town | 174 | 3 | "when the passage says … it means" | "a scarecrow" | figurative | example (the next two sentences) | no | sure |
| Example 3 | the city likened to a body | 216 | 2 | "as used in the passage, … most nearly means" | "conceit" | literal (the word names a kind of comparison) | contrast, restatement, example | no | sure |
| Try | translating jokes | 195 | 3 | "as used in the passage" | "take liberties" | figurative (a set phrase) | contrast, then an example | no | sure |

- **What the note asked the items to hold:**
  - The everyday sense is the trap while the lines want a less common or older sense in example 3, and in the try for its set phrase.
  - A figurative phrase is asked about in example 2 and the try.
  - A wrong choice fits the sentence alone but not the paragraph in example 1 and the try.
  - A sense the word has elsewhere in the passage is a wrong choice in example 1.
  - A figure read literally is a wrong choice in example 2.
- **The close wrong choice of example 3** is the one that calls the comparison false. The pull towards it comes from the "less a discovery" contrast and from the costs listed in paragraph 2. It fails because the passage says the comparison is "not false so much as partial", and calls the conceit "a productive one".
- **Answers and lengths:** no answer id is used more than once. The right choice is the longest in 0 of the 4 items.
- **Passages:** 0 runs of eight words shared with the bank's past papers, with the other 8 notes' items, with `made/`, or with the 99 kept key-page files. No subject overlaps a past passage, another note or `made/`; I searched key words in the past subjects by code.

## 3. Facts about the real world, by item
- **Example 1:**
  - A hedge slows wind and does not stop it.
  - The sheltered strip is several times as wide as the hedge is tall.
  - Sheltered young plants lose less water and are flattened less often.
  - A solid wall makes the wind rise over it and swirl on the far side, so its shelter is short.
  - A hedge that lets some air through shelters better than a solid barrier.
  - Wind speeds up through wide gaps in a hedge.
- **Example 2:** none. The town is made up, named as such in the passage, and borrows no real name.
- **Example 3:**
  - Planners commonly compare a city to a body: main roads are called "arteries" and parks "lungs".
- **Try:**
  - Puns rest on one sound having two meanings.
  - Puns rarely survive translation.
  - Some translators explain a pun in a footnote; others replace it with a new joke.

## 4. The usual mistakes
I read all 43 questions whose first way uses `S-word-in-context`. That is the same count as the supervisor's. I read only their `css.json` traps and `solution.json` wrong-choice lines.

| Mistake | Fault | Seen in |
|---|---|---|
| Taking something else the lines name for what the word means | true but not what is asked | 16 |
| Turning the line round | twist or reversal | 16 |
| Adding what no line says | outside the text | 17 |
| Taking the everyday sense, or another real sense, where the lines want a less common one | true but not what is asked | 7 |
| A sense taken from the word's look, root or echo (no item shows it) | outside the text | 7 |
| Reading a figure as fact, or a plain word as a figure | outside the text | 4 |
| One half fits and the other does not | half right | 4 |
| A part taken for the whole (no item shows it) | part for the whole | 4 |
| A sense pushed past what the lines allow | too strong | 2 |
| Answering another question than the stem's (points to example 3) | misread question | 2 |

## 5. Checks
**At the start**, before any change, all passed: `npm ci`, types, tests (427 of 427), check, check-copy, lists --check, check-notes, check-made, and check-records --solved for all 24 papers.

**At the end**, all passed:
- `npm run types`: 0.
- `npm test`: 427 of 427 pass, exit 0.
- `check-notes.ts`: 0 over 9 notes.
- `notes-blind.ts --skill S-word-in-context`: runs, exit 0.
- `check-made.ts`, `check.ts`, `check-copy.ts`, `lists.ts --check`: all 0.
- `check-records --solved`: 0 for 24 of 24 papers.
- `git diff main --stat`: only the note and `BANK_STATUS.md`.

No test run failed at any point.

**Not done:** the blind answers and the compare. They belong to a later note, so the note stays `"draft"`.

**Nothing needed** from the owner. Nothing in note 0112 conflicted with the code, `CLAUDE.md` or `docs/What_the_design_says.md`. No request was made to any site.
