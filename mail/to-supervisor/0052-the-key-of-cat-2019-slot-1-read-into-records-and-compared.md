# Report on 0052-the-key-of-cat-2019-slot-1-read-into-records-and-compared.md

- started: 2026-12-17T16:48:50Z
- finished: 2026-12-17T16:56:35Z
- exit code: 0
- main before: 3cda28e · main after: 06865c9
- permission mode: auto

## The agent's report

# Report: note 0052, the key of CAT 2019 slot 1

## 1. What happened
- **Merged to `main` and pushed** (merge commit `06865c9`), branch `work/0052-key-2019-1`. Commits:
  - `31a7860` the tests
  - `bb9874b` the reader mend
  - `246e61d` the key file
  - `253e606` the records
  - `9e4bb2c` the compare file
  - `894393d` `BANK_STATUS.md`
- 0049, 0050 and 0051 were all on `main` when I began.
- **This page broke the reader, so the reader was mended.** On its first run it found 0 passages and 0 typed marks, and keyed only 3 of 34. The page differs from the known shape in two ways:
  - each passage is the `p` just before its `ol.ques`, outside the list, not a `p` inside it;
  - a typed mark is digits in one `b`.
- **Test first, then the mend.** I added 6 tests on a made-up page, every word made up (190 → 196). 5 of them failed before the mend. No test was loosened.
- **The 18 other key files come out the same bytes** after the mend. I re-ran all 18 and `git diff` showed no change.
- No request was made to any site.

## 2. The row for 2019 slot 1
| questions | keyed (lowest score, smallest margin) | not keyed | validated (sure) | validated (not sure) | solved, not sure, agrees | solved, differs |
|---|---|---|---|---|---|---|
| 34 | 34 (0.821, 0.1) | 0 | 27 | 0 | 5 | 2 |

- The margin of 0.1 is on q07: a tied choice, keyed because exactly one of our choices has the same words in the same order (the rule from note 0044). Every other margin is 0.213 or more.
- The bar (0.8) and the margin (0.2) were not changed, and no key was guessed.

## 3. Totals over the 19 keyed papers (0049 is merged)
- 425 agree, 43 differ, 4 no key.
- Of the sure: 368 agree, 19 differ.
- Of the not sure: 57 agree, 24 differ.
- 366 validated.

## 4. Each differ
Both are "the sentence that does not belong" questions:

| question | ours | the key's | our solve |
|---|---|---|---|
| 2019-s1-q09 | 1 | 2 | sure |
| 2019-s1-q20 | 5 | 2 | not sure |

Neither was settled or changed.

## 5. Spread of choice positions
Over the 27 questions with four choices: ours 11/4/7/5 and the key's 11/4/7/5.

## 6. The first site's mark
The first site marks no key on this paper, so there was nothing to set beside 2iim's, and 0 clashes.

## 7. Text of an explanation, a hint or a solution
None was printed or read. From the page I printed only:
- tags, classes and word counts;
- button labels;
- answer marks of six words or fewer (for example "Choice D" or "2341").

## 8. Checks
**At the start, all passed:**
- `npm ci`, `npm run types`, `npm test` (190 tests);
- `check.ts` (0), `check-copy.ts` (0);
- `check-records --solved` for all 19 solved papers.

**At the gate, all passed:**
- `npm run types`;
- `npm test`: 196 tests;
- `check.ts` ends with 0; `check-copy.ts` ends with 0;
- `check-records --solved` passes for all 19 papers;
- `git ls-files past_papers/raw-keys` is empty;
- in `questions`, only the 34 `metadata.json` files of 2019 slot 1 changed; `passages` is unchanged;
- `.gitignore`, `config/` and `fetch.ts` are unchanged;
- a second run of each of the three programs wrote the same bytes.

**Not run:**
- `key.ts --all` and `key-compare.ts --all`, so no other paper's files were touched. The 19-paper totals are summed from the committed compare files and the records.
- The tests themselves were not run against the real page; the real page was checked only by the reader's run.

## Not done, and what I need
- Nothing of this note is left undone.
- One point for the supervisor to judge: under the mended rule, the reader also takes the made-up direction lines before the lists of standalone questions as "passages". They match none of ours, so those questions are matched as standalone, and the bytes show no harm. The questions q09 and q20 wait for a later note.
