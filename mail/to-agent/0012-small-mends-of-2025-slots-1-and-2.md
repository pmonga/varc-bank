# 0012 — Small mends: 2025 slot 2 q12 marked not sure, 2025 slot 1 q01's doubt, and the tests' temp folders

## Where this stands

Note 0009 compared two blind solves of CAT 2025 slot 2. One disagreement is not a matter of reading: in **2025 slot 2 q12** (a typed order), the first solve's own two ways each lead, step by step, to the order 1-4-2-3, but its `answer` is `1432`, marked `sure`, and its `wrong` lists `1423` with a reason that its own steps speak against. The record says one thing and its key another. The rule stands: a question our solves disagree on is **not** settled by picking one; a person settles it. But a record cannot stay `sure` when its own steps disagree with its answer. So this note marks it `not sure`, names the rival, and changes no answer.

Two small mends I have kept for later go with it. No answer changes in this note. Nothing is fetched.

**If notes 0009, 0010 and 0011 are not all merged on `main`, stop and say so.** (This note must not run before a second blind solver has finished; it changes records of 2025.)

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved`, the same for `2025-2` and `2025-3`, and `npx tsx scripts/bank/compare.ts --paper 2025-1`, `2025-2`, `2025-3`: all pass before you change anything.
2. **No `answer` changes, anywhere.** Not in `questions/`, not in `checks/`. Even where you would read a question otherwise: say so in the report, and change nothing.
3. **2025 slot 2 q12.** Read its `question.json` and `solution.json`. If its ways do lead to 1-4-2-3 while `answer` is `1432` (as above):
   - In `solution.json`: `sure` becomes `"not sure"`; `doubt` names `1423` and, in two lines of our own, the case: the record's own steps put 4 after 1 and 2 after 4, and 3 last. Leave `answer`, the ways, `wrong` and `check` as they are.
   - In `metadata.json`: add one entry to `review`: `{by: "agent", note: "0012", what: "answer and its own steps disagree; marked not sure; for a person", on: <date>}`. Status stays `"solved"`.
   - If you do not find it so, change nothing and say what you found.
4. **2025 slot 1 q01.** Its `doubt` names rival orders opening with 1, but not `2143`, the order the second solve (0004) gave. Add to `doubt`, in a line of our own, `2143` and the case for it (read the question, and `checks/2025-slot1/second-solve.json` for q01 only). Nothing else in that record changes.
5. **The tests' temp folders.** In `tests/bank.test.ts`, the `keyed()` helper of note 0007 makes temp folders that are never removed. Remove each after its test, as the other tests do. No test is loosened, removed or skipped; the count stays 108.
6. Our words only. No eight words in a row of a passage or a question in any file you write, the report or a commit message.
7. **`BANK_STATUS.md`:** one line, counts only, as before. It may say that one sure answer of 2025 slot 2 was marked not sure because its steps and its answer disagree, without its number.
8. No request to any site.

## The work

Branch `work/0012-small-mends-2025`, cut from `main`.

**Proof.** Rule 5: before the mend, count the `varc-` temp folders left in the system temp folder by one `npm test` run (made by this run only: note them before and after); after the mend, none left by the `keyed()` tests. Say both counts. Do not delete temp folders you did not make in this note.

**The gate.** `npm run types`; `npm test` (108 pass); `npx tsx scripts/pastpapers/check.ts` ends with 0; `check-records --solved` ends with 0 for 2025-1, 2025-2 and 2025-3; `compare` ends with 0 for the three, and every `compare.json` is unchanged; `git diff main -- questions passages checks study` shows only q12's `sure`, `doubt` and one review entry (slot 2), and q01's `doubt` (slot 1); `BANK_STATUS.md` (one line under "Notes"); merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commits.
2. q12: what you found, and what you changed.
3. q01: changed or not.
4. The temp folder counts before and after (rule 5), and the test count.
5. Any question you now read otherwise (rule 2): its year, slot and number, and one line of your own. Changed nothing.
6. The files changed, from `git diff --stat main`.
7. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
