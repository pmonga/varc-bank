# Report on 0153-the-learning-note-of-s-test-argument.md

- started: 2026-12-18T09:07:27Z
- finished: 2026-12-18T09:19:48Z
- exit code: 0
- main before: 213edd2 · main after: 7e0ab76
- permission mode: auto

## The agent's report

# Report: note 0153, the learning note of `S-test-argument`

## 1. Merged, and the commits
- The note is merged to `main` with a merge commit, and pushed. The branch `work/0153-note-test-argument` is pushed too.
- The commits:
  - `7d461d9` adds the note.
  - `86b05f9` adds one line to `BANK_STATUS.md`, counts only.
  - `7e0ab76` is the merge.
- No answer of any item is in either file or in any commit message.
- The note's start conditions held: `S-word-in-context.json` is `"validated"` on `main`, and `S-test-argument.json` did not exist.

## 2. The note's pieces
The note is `"draft"`, with note `"0153"` and a `shape` line written as 0112's is. It has 7 pieces: idea (6 lines), know (`K-argument-support` and `K-question-stems`), 3 examples, mistakes, and the try. All four items follow the same five steps of the routine. Each item has a different answer id. The right choice is the longest in 0 of the 4 items.

| Item | Subject | Words / paragraphs | Stem asks | The gap | Right choice longest? | How sure |
|---|---|---|---|---|---|---|
| Example 1 | A fare cut on a harbour ferry | 163 / 2 | What adds | More riders after the cut is not the same as more riders because of it | No | Sure |
| Example 2 | Free compost for allotment plots | 156 / 2 | What takes | "Nothing else was new" looks only at the plots, not at what changed beyond them | No | Sure |
| Example 3 (CAT's grade) | Kitchens open to diners' view | 203 / 3 | What is taken for granted. Its stem has a double turn ("could not … unless"); the steps restate it, then deny each choice | Being seen can deter a cook only if the cook has it in mind | No | Sure |
| The try (CAT's kind of prose) | Why buses arrive in pairs | 182 / 2 | What adds | The reason shows passengers *could* cause bunching, not that they do rather than drivers | No | Fairly sure |

- **The close wrong choice of example 3 is choice 1.** It is about being seen, but it asks for steady watching. The writer's lines rest only on "that chance of being seen", by anyone who looks up. Denied, the claim still stands, so it fails as **too strong**.
- **The kinds of wrong choice the note asked for are all there:**
  - A choice on the passage's topic that leaves the link untouched: examples 1 and 2, and the try.
  - A choice that acts in the wrong direction: all four items.
  - A choice that goes too far for what is taken for granted: example 3.

## 3. Facts of the world, by item
- **Example 1:** none. It is a made-up case with no place name.
- **Example 2:** none. It is a made-up society with no names.
- **Example 3:**
  - Some restaurants have open kitchens in view of the tables, and they are often praised for the show.
  - Kitchen hygiene rules (wash hands, keep raw meat apart from cooked, wipe boards) do not ask less of a kitchen because it is hidden.
- **The try:**
  - Buses on busy routes tend to arrive in pairs.
  - The cause: a late bus finds more people waiting and falls further behind, while the bus after it catches up.
  - Timetables that make buses wait at certain stops are used against this.
- Each subject was searched by code over `past_papers/read/`, `study/notes/` and `made/`. Only passing words were found, none on these subjects.

## 4. The usual mistakes
- **Read:** 43 questions, the same count as the supervisor's. They were found by code from each `solution.json`'s first way, and for each I read only the `css.json` traps and the `solution.json` wrong-choice lines.
  - The ids, by paper: 2017-s2-q26; 2018-s1-q18, q25; 2018-s2-q11, q15, q19, q34; 2019-s1-q05, q08, q11, q24, q26; 2019-s2-q04, q06, q25; 2020-s1-q04, q23; 2020-s2-q14; 2020-s3-q12, q13; 2021-s1-q01, q04, q21; 2021-s2-q16, q21; 2022-s2-q18, q24; 2022-s3-q05; 2023-s1-q03, q21; 2023-s2-q02, q08, q16; 2023-s3-q10, q22; 2024-s1-q12; 2024-s3-q03; 2025-s1-q22, q23; 2025-s2-q03; 2025-s3-q05, q12, q18.
- **The eight mistakes:**

| Mistake | Questions | Fault |
|---|---|---|
| A choice on the passage's topic that leaves the link untouched | 20 | true but not what is asked |
| Under a "not weaken / least / leaves it standing" stem, passing over a choice that looks far off or neutral but does act on the link | 15 | twist or reversal; shown in no item |
| The direction read wrongly | 14 | twist or reversal |
| A choice the passage already says or grants | 7 | true but not what is asked |
| A choice that strikes one part while the claim stands | 6 | part for the whole |
| The turn of the stem lost | 4 | misread question; points to example 3 |
| Asks more than the claim needs | 2 | too strong |
| A dent taken for a fall | 1 | too weak; shown in no item |

## 5. Checks
- **At the start, before any change:** `npm ci`, types, `npm test` (495 passed), `check.ts`, `check-copy.ts`, `lists.ts --check`, `check-notes.ts` (9 notes) and `check-made.ts` all passed.
- **The gate:**
  - `npm run types` passed.
  - `npm test` passed, 495 of 495. No test run failed at any point.
  - `check-notes.ts` ended with 0 over all 10 notes, and again on `main` after the merge.
  - `notes-blind.ts --skill S-test-argument` runs, and its sheet holds no answer.
  - `check-made.ts`, `check.ts`, `check-copy.ts` and `lists.ts --check` all ended with 0.
  - `git diff main --stat` showed only the note and `BANK_STATUS.md`.
- **The first version failed `check-notes` once.** It shared one run of eight words with a past question's stem, a stock "which of the following, if true…" phrase. The three stems were reworded, and it passed.
- **Eight-word runs, checked by my own scratch script:**
  - With past papers, `made/` and the kept key pages: 0.
  - With the other notes: only the `shape` and read-rule wording, which the note asked to be written as 0112's is. None in any passage, question, choice, step or wrong-choice line.
- **Not run:** `check-records --solved` over the 24 papers, which this note did not name.

## 6. What is not done, and what I need
- The blind answer of this note is for a later note.
- I need no decision from the owner.
- One point for the supervisor: the seven faults have no name for a choice that acts in the wrong direction. I called it "twist or reversal", and the `shape` line says so.
