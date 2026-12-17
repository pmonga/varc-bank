# 0016 — A check by code: each typed order against the pairs its own steps fix

## Where this stands

CAT 2025 slots 1, 2 and 3 are solved. In 2025 slot 2 q12 (a typed order) the first solve's own steps led to one order and its `answer` held another, marked sure: a slip of keying, not a reading. Note 0012 marks that record not sure (its branch is merged by note 0015).

**This is note 0013 sent again, under a new number.** 0013 stopped at its start because it waited on 0012, which was not merged. That wait was not needed: this check does not depend on 0012. So this note does not wait for 0012 or 0015. From the next paper on, every typed order is to be checked against its own steps **by code**, before the solve is committed. This note writes that check. It changes no answer and solves nothing new.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, and `npx tsx scripts/bank/check-records.ts --paper <p> --solved` for `2025-1`, `2025-2`, `2025-3`: all pass before you change anything.
2. **The file.** A paper may have `checks/<year>-slot<slot>/order-pairs.json`: for each typed order question of the paper (kind `order-sentences`), by its id (`q06`), an object with:
   - `pairs`: a list of pairs `["a", "b"]`, each meaning "sentence a comes right before sentence b", as the record's **first way** fixes it by a link (a word that points back, a "this", an "also", a time word);
   - `first` (optional): the sentence the first way puts first;
   - `way`: the name of the way the pairs were taken from.
   Numbers only, and the way's name. No text of a sentence.
3. **The check.** In `check-records.ts`, under `--solved`, when that file exists for the paper:
   - every question listed in it exists, is of kind `order-sentences`, and is solved;
   - every `order-sentences` question of the paper is listed, with at least one pair;
   - each pair is next to each other, in that order, in the question's `answer`; and `first`, when given, is the first digit of `answer`;
   - a problem names the question and the pair, not any text.
   When the file does not exist, nothing changes (the 2025 papers stay as they are).
4. **Proof first.** Tests in `tests/bank.test.ts`, in made-up papers in temp folders, each removed after its test: (a) pairs that fit the answer pass; (b) a pair turned round fails, naming it; (c) a pair not next to each other fails; (d) `first` that is not the answer's first fails; (e) a typed order question left out of the file fails; (f) a listed question that is not an order fails; (g) no file: no new problem. Each fails before the change. No test is loosened, removed or skipped. Say the count before and after.
5. **Real data, 2025 slot 3 only.** Write `checks/2025-slot3/order-pairs.json` for its typed orders, from each record's first way, as the steps say, not as the answer says. If a pair does not fit the record's answer, **do not change the answer or the pairs**: leave the file out of the commit, say which question and which pair in the report, and stop there for that paper. Do not write the file for 2025 slots 1 or 2.
6. No answer, `sure`, `doubt` or status changes anywhere. Our words only. No request to any site.

## The work

Branch `work/0016-order-pairs-check`, cut from `main`.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for `2025-1`, `2025-2`, `2025-3`; `compare.ts --paper` for each of the three still ends with 0, and running it changes no file (`git status` clean after); `BANK_STATUS.md` (one line, counts only); merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commits.
2. The tests: count before and after; each new test by letter, and that it failed before the change.
3. 2025 slot 3: how many typed orders, how many pairs each, whether all fit. If any did not, the question and the pair.
4. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
