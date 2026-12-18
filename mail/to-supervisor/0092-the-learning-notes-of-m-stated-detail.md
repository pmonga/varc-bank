# Report on 0092-the-learning-notes-of-m-stated-detail.md

- started: 2026-12-18T01:51:23Z
- finished: 2026-12-18T02:09:10Z
- exit code: 0
- main before: 7aaa561 · main after: 989267a
- permission mode: auto

## The agent's report

# Report on note 0092: the three learning notes of `M-stated-detail`

**Merged to `main` with a merge commit (989267a) and pushed.** 0091 was already on `main`, with `S-eliminate` under `## Habits`. Commits:
- 2f5afd8: the tests
- 481ab9b: `check-notes.ts` made stricter, and the new `notes-blind.ts`
- aaed328: `S-locate-and-read`
- f1f8f50: `S-untangle-stem`
- 14d6605: `S-eliminate`
- 74f7f1a: `BANK_STATUS.md`

## 1. The notes
All three are `"draft"`, with note "0092" and a `shape` line. Each has the same 7 pieces: idea, know, 3 examples, mistakes, try. In all 12 items the right choice is **not** the longest. Within each note every answer id is used once.

**`S-locate-and-read`** (the same five steps as 0089)
| Item | Subject | Words | Answer | Longest? | How sure |
|---|---|---|---|---|---|
| Ex 1 | bicycle couriers in a hill town | 181 | 2 | no | sure |
| Ex 2 | salt made in sea pans | 190 | 3 | no | sure |
| Ex 3 | video review of referees' calls | 199 | 4 | no | sure; the close one is choice 1 (the change run backwards) |
| Try | the index at the back of a book | 188 | 1 | no | sure |

**`S-untangle-stem`** (four steps: find the turn; say the plain search; test and mark each choice; take it and check it is not the reverse)
| Item | Subject | Words | Stem | Answer | Longest? | How sure |
|---|---|---|---|---|---|---|
| Ex 1 | moving beehives to orchards | 170 | EXCEPT | 3 | no | sure |
| Ex 2 | lighthouses losing their keepers | 175 | NOT | 2 | no | sure |
| Ex 3 | the fashion for owning less | 183 | double turn ("least likely to disagree") | 1 | no | sure; the close one is choice 3 (half right) |
| Try | sleep in two parts | 185 | least | 4 | no | sure |

**`S-eliminate`** (six steps: read the stem; keep or strike each choice by naming its fault; check the one left). All six faults are named on wrong choices.
| Item | Subject | Words | Answer | Longest? | How sure |
|---|---|---|---|---|---|
| Ex 1 | a village's shared bread oven | 172 | 3 | no | sure |
| Ex 2 | a bridge of woven grass | 176 | 2 | no | fairly sure (choice 3's second half is not stated; it does not fit the passage) |
| Ex 3 | open contests for public buildings | 203 | 1 | no | sure; the close one is choice 3 (half right) |
| Try | the suburban lawn | 202 | 4 | no | sure |

- **Passages:** all 12 are new writing, each on its own subject, and none is on the subject of a past passage.
- **No copied runs:** no run of eight words is shared with the bank (`check-notes`), nor with the 48 kept key pages or the 26 first-site pages (my own script, which printed counts only).

## 2. `S-locate-and-read`: kept and new
- **Kept from 0089:** the passages and questions of examples 1 and 2, with new choices. The idea and know pieces are also kept.
- **New:** example 3 and the try. The library-fines and lichens items were dropped.
- **0089's slip is mended:** the "borrows a word" mistake now points only to example 3, choice 3, which is marked twist or reversal.

## 3. The usual mistakes
**`S-locate-and-read`** read the same 13 ids as 0089.
- Outside the text: 7
- Borrows a word: twist, 5
- True but not what is asked: 5
- Pieces turned round: twist, 5
- Too strong: 2
- Stem read loosely: misread question, 4 (2017 slot 1 q02, 2017 slot 2 q13, 2022 slot 1 q04, 2023 slot 3 q02). This replaces 0089's mistake with no fault and adds the narrowing word.

**`S-untangle-stem`** read 8 of 144 questions: 2017 s1 q10, 2019 s1 q08, 2020 s1 q16, 2021 s2 q02, 2022 s2 q17, 2023 s2 q09, 2024 s2 q19, 2025 s3 q13.
- A choice the passage does give, taken as not given because it is in other or bolder words: true but not what is asked, 6
- "Not given" read as "not the author's own view": misread question, 3
- "Least" read as "least related": misread question, 2

**`S-eliminate`** read 15 of 570 questions: 2017 s1 q01, 2017 s2 q13, 2018 s1 q22, 2018 s2 q32, 2019 s2 q05, 2020 s1 q15, 2020 s3 q09, 2021 s1 q23, 2022 s1 q03, 2022 s3 q01, 2023 s1 q17, 2023 s3 q18, 2024 s2 q11, 2025 s1 q07, 2025 s3 q10.
- Shared words or a label that run against the lines: twist, 5
- The choice that looks most complete: half right, 5
- Adds what is never said: outside the text, 5
- The vivid example taken for the point: part for the whole, 4
- Stem read loosely: misread question, 2
- Too strong: 1
- True but not what is asked: 1
- Two of the 15 (2018 slot 1 q22, 2022 slot 3 q01) showed no mistake that fits; the note says so.

## 4. Tests
- **The count:** 282 before, 306 after.
- **New tests in `tests/check-notes.test.ts`:** the status; the longest choice (including a tie); the answers' places; seven checks on `shown_in` and fault names; three on the habit's six faults.
- **New tests in `tests/notes-blind.test.ts`:** 3 tests.
- **They failed first:** before the code, 23 in the check's file failed, and the blind test failed because its script was not there.
- **0089's status test** was kept and mended to the new rule: the old status now fails, and "draft" and "validated" pass.
- **Nothing loosened or removed.** The made-up note in `tests/notes_made_up.ts` was changed so it meets the new rules.

## 5. Checks
**At the start, all passed.** One test (the `check-notes` command test) went over its 5-second limit once while the box was busy (load about 7). It passed on the rerun, 282 of 282. Its limit was not changed.

**At the end:**
- `npm run types`: passes
- `npm test`: 306 pass
- `check-notes`: 0 over all three notes
- `notes-blind --skill`: runs for each of the three, with 4 items each and no answer, step or wrong line in the sheet
- `check.ts`: 0
- `check-copy.ts`: 0
- `lists.ts --check`: 0
- `check-records --solved`: 0 on all 24 papers
- `git diff main --stat`: only the allowed files

**Not run:** the blind answering of the items, which is note 0093's work.

## 6. What I chose, and what I need
- **Where the note was silent, I chose:**
  - `shown_in` must read "example N, choice C" or "the try, choice C". A misread question may point only to "example N".
  - Every mistake must carry a fault.
  - The habit's rule applies to the id `S-eliminate`.
- **Under turned stems, most wrong lines in `S-untangle-stem` name "true but not what is asked".** That is the honest fault there, but it repeats; the note's `shape` line says so.
- **Nothing in the note went against `CLAUDE.md` or the design page.** Nothing is needed from the owner.
