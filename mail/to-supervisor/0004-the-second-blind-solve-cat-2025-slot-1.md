# Report on 0004-the-second-blind-solve-cat-2025-slot-1.md

- started: 2026-12-17T09:53:12Z
- finished: 2026-12-17T09:58:59Z
- exit code: 0
- main before: 914c747 · main after: d0f527d
- permission mode: auto

## The agent's report

# Report: note 0004, a second blind solve of CAT 2025 slot 1, and the compare by code

## 1. Merged
The work is merged to `main` with a merge commit (`d0f527d`). The branch and `main` are both pushed.
- **The second solve, committed alone and first:** `e1fe15d`
- **The compare** (`compare.ts`, its tests, `compare.json`): `3f59085`
- **The status line:** `1076378`

## 2. Blind to the first solve
- **What I opened for the solve:** only the `question.json` and `passage.json` of 2025 slot 1. I printed them with small `node -e` commands that read only those two files.
- **What I did not open before the solve was committed:** any `solution.json`, `css.json`, `reading.json` or `metadata.json` of the paper, `study/`, `past_papers/read/`, the kept page, the 0003 report, or any diff or log of the 0003 commits. I did not run `check-records.ts --solved` again until after that commit.
- **Code I read:** `records.ts`, `check-records.ts`, `key.ts` and `tests/bank.test.ts`. I needed them for the shape of an answer and the eight-words code. They hold no answers.
- **One thing seen before the solve:** `BANK_STATUS.md`, which CLAUDE.md says to read first, names the five questions the first solve marked not sure (q01, q02, q06, q10, q17). It gives no answers, but I did know those five flags while solving.
- **After the compare:** I opened the first solve's `solution.json` for q01 only, the one disagreement.
- Nothing was opened by mistake.

## 3. Totals
- 24 questions: 23 agree, 1 disagrees.
- The disagreement is VA (0 RC, 1 VA).

## 4. The disagreement
**2025 slot 1, q01** (a four-sentence order):
- First solve: 3142, not sure.
- Second solve: 2143, not sure.
- Where the readings part: both put sentence 1 straight before 4. The first solve opens on 3 because only 3 names its subject, and ends on 2 as a closing remark. The second solve opens on 2 as the lead-in and ends on 3 as the most abstract restatement. So the two disagree on which sentence opens the paragraph and which closes it.
- Neither answer was changed. It is listed in `compare.json` for a person.

## 5. Sure and not sure
- **Second solve:** 20 sure, 4 not sure (q01, q02, q10, q17).
- **First solve:** 5 not sure.
- **Either solve:** 5 questions not sure (q01, q02, q06, q10, q17). Every question the second solve doubted, the first doubted too.

## 6. Tests
Four tests were added, in `tests/bank.test.ts`, under "the compare of two solves (note 0004)":
- "(a) marks agree and disagree rightly, for a choice and for a typed order" (two digits swapped disagrees; the same digits agree)
- "(b) changes no record: every file's bytes are the same after a run"
- "(c) ends with 1 when the second solve holds eight words in a row of the passage"
- "(c) ends with 1 when a question of the paper is missing from the second solve"

The count went from 75 to 79. I ran the tests before `compare.ts` existed, and the file failed to load. That proves they fail without the code, but not that each test, one by one, fails for its own reason.

The eight-words test was not copied. It is now exported from `check-records.ts` (`copiedRuns`, `copiedInFolder`), which still uses it for `study/`. `compare.ts` runs it over all of `checks/`.

## 7. Checks
All passed at the start, on the branch, and again on `main` after the merge:
- `npm ci`
- `npm run types`
- `npm test`: 79 pass
- `npx tsx scripts/pastpapers/check.ts`: 0
- `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved`: 0
- `npx tsx scripts/bank/compare.ts --paper 2025-1`: 0. Running it again gives the same bytes.

Before committing the solve, I ran a scratch script of my own that tests the solve file for eight words in a row: 0 found. I have since deleted it.

Not run: anything over the web. No request was made.

## Not done, and what I need
- **Nothing in the note is left undone.**
- **The q01 order needs a person's decision.**
- **One small reading of my own:** the note says to run "the same eight-words test `check-records.ts` uses over `checks/`". `check-records.ts` itself did not scan `checks/` before, and still does not. Only `compare.ts` scans it. If `check-records.ts` should scan `checks/` too, that needs a note.
