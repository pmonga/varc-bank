# Report on 0005-the-direction-line-out-of-the-passage.md

- started: 2026-12-17T09:59:02Z
- finished: 2026-12-17T10:08:52Z
- exit code: 0
- main before: d0f527d · main after: b6b117d
- permission mode: auto

## The agent's report

# Report: note 0005, the direction line taken out of the passage

## 1. Merged
Yes. `work/0005-direction-out` is merged into `main` with merge commit `b6b117d`, and both are pushed. It has four commits: the code and tests; the read files; the 2025 slot 1 records; `BANK_STATUS.md`. Note 0004 was on `main` before I started, and all six start checks passed.

## 2. How the reader knows the line
- **By a list.** The page does not mark the line apart the same way in every paper. Some papers put it in bold and some do not.
- The list is `passage_direction` in `config/pastpapers.json`. It holds **5 forms**, and each must match a whole line.
- Only the first lines of a passage block are tested. If several first lines in a row are on the list, they all go into `direction`, one per line.
- `html` is kept whole, as the page has it. Only `text` loses the line.

## 3. Of 102 passages
- **97 have a `direction` and 5 do not.** This is the same as your count. The 5 without one are all in 2019 slot 1.
- **5 of the 97 have two listed lines:** 2022 slot 1 p1 to p4, and 2023 slot 3 p4. In each, a second short heading line, one of the 5 forms, follows the usual line.
- On the first run, `check.ts` failed on these 5, because their text still began with a listed line. So the reader now takes both lines, and the check tests every line of `direction`.
- A script compared every passage file with its old version. Nothing changed except the split itself.

## 4. 2025 slot 1, paragraphs and words, before → after
| Passage | Paragraphs | Words |
|---|---|---|
| p1 | 5 → 4 | 536 → 517 |
| p2 | 3 → 2 | 528 → 509 |
| p3 | 5 → 4 | 505 → 486 |
| p4 | 6 → 5 | 550 → 531 |

## 5. Paragraph numbers
- **Lowered by code (`scripts/bank/renumber.ts`): 48.** That is 33 in `rests_on` and 15 in `run`.
- **Numbers that pointed at the direction line: 4.** These are not question ids: each is `run[0]` of `reading.json` in p1 to p4, a part that described the direction line itself. No `rests_on` pointed at it. I read each passage and took those 4 parts out, because the line is no longer a paragraph.
- **Mentions in our sentences: the code found 32.**
  - 22 were in the old record numbering, and I mended each by hand (for example "third paragraph" became "second paragraph", and "record's fourth" became "record's third").
  - 10 already used the passage's own numbering, so I left them. These are in q07, q12, q13, q14 and q15.
  - "last paragraph" is not a number, so it was not counted.
- **Mentions in `checks/2025-slot1/` left as they were: 5**, all in `second-solve.json`. 3 use the old numbering (q02 twice, q03 once). 2 already use the passage's own numbering (q06). `checks/` was not changed.

## 6. No answer changed
The diff has **0** changed `answer` lines and 0 changed `sure` lines. In `solution.json` the diff shows only ordinal words. `metadata.json` and `study/` did not change.

## 7. Tests: 79 before, 91 after
- **In `tests/pastpapers_kept.test.ts`:**
  - (a) the reader puts a listed line into `direction`; a passage without one keeps its text whole
  - (a) matching is by the list only
  - (a) a kept-only run writes `direction`
  - (b) `check.ts` fails on a listed line in the text, a missing `direction`, or a `direction` not on the list
- **In `tests/bank.test.ts`:**
  - (c) the build writes `direction` and counts only the passage's own paragraphs and words
  - (d) four cases: `passage.json` or `question.json` `direction` is wrong or missing
  - (e) the renumbering lowers the numbers and lists a number that pointed at the direction line
  - (e) `lowerParagraphs`
  - the mention finder
- With the new code put aside, all of the new tests failed or could not load.
- **I changed one existing test.** The made-up passage in `tests/bank.test.ts` used a real CAT direction line, which rule 9 forbids. I replaced it with a made-up line, and moved its paragraph numbers to the new numbering. No check was loosened.

## 8. Checks
- On the branch and again on `main` after the merge: `npm run types` passes and `npm test` passes (91).
- `check.ts` ends with 0, with the same counts: 642 questions, 102 passages, 438 tied, 204 alone, 111 typed, 15 with a key.
- `check-records.ts --paper 2025-1 --solved` ends with 0, and `compare.ts --paper 2025-1` ends with 0. `compare.json` did not change.
- No request was made, and `past_papers/raw/` was not touched. Re-running the reader also rewrote the timestamp in `past_papers/inventory.json`.
- **Not run:** no other paper's records were built or checked, since only 2025 slot 1 has records.

## What I need
Nothing is blocking. Two things for you to rule on:
- Whether a passage's `direction` may hold two lines, as it now does for the 5 passages above.
- `checks/2025-slot1/second-solve.json` still has 3 mentions in the old numbering. That record now differs from `passage.json`.
