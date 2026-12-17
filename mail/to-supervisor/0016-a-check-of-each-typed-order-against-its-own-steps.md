# Report on 0016-a-check-of-each-typed-order-against-its-own-steps.md

- started: 2026-12-17T12:23:06Z
- finished: 2026-12-17T12:26:30Z
- exit code: 0
- main before: 8f461de · main after: 85c0433
- permission mode: auto

## The agent's report

# Report: note 0016, a check by code of each typed order against its own steps

## What happened
1. **Merged to `main`** with a merge commit (`85c0433`), and pushed. The branch is `work/0016-order-pairs-check`. Its commits:
   - `3ea9355`: the check and its tests.
   - `62cb677`: the pairs file for 2025 slot 3.
   - `08b17b7`: `BANK_STATUS.md` line.
2. **The check.** I added it as rule 10 of `scripts/bank/check-records.ts`. It runs only under `--solved`, and only when `checks/<year>-slot<slot>/order-pairs.json` exists. A problem names the question and the pair, never any text.
   - **Two things the note did not name.** I added them to make the check sound:
     - `way` must be the name of the solution's first way.
     - A pair must be two different sentence numbers of that question.
   - **What "solved" means here:** the solution is filled and has an answer. The metadata status is not looked at.
3. **The tests.** There were 108 before and 116 after. None was loosened, removed or skipped. Each new test removes its temp folders after it runs.
   - The note asked for (a) to (g). I added (h): a listed question not in the paper, an order not solved, an empty pairs list, and a wrong way name.
   - **Failed before the change:** (b), (c), (d), (e), (f) and (h).
   - **Passed before the change too:** (a) and (g). These check that nothing goes wrong, so the old code passes them by nature. Rule 4 asks that each test fail first; these two cannot.
4. **2025 slot 3.** It has 2 typed orders.
   - q01 has 3 pairs and `first`.
   - q06 has 2 pairs and no `first`, because its first way names no opener.
   - All pairs fit the answers. As a test on the real data, I turned one pair round in a copy: the check failed on it, naming q06 and the pair. I then put the file back.
   - One step in q06 places a sentence by its role in the paragraph, with no linking word. I left that pair out.
   - No file was written for slots 1 or 2.
5. No answer, `sure`, `doubt` or status was changed. No request was made to any site.

## Checks
- **At the start:** `npm ci`, `npm run types`, `npm test` (108), `check.ts`, and `check-records --solved` for 2025-1, 2025-2 and 2025-3 all passed.
- **At the end:**
  - `npm run types` passes, and `npm test` passes 116.
  - `check.ts` ends with 0.
  - `check-records --solved` ends with 0 for all three papers, on the branch and again after the merge.
  - `compare.ts --paper` ends with 0 for all three, and `git status` was clean afterwards.
- **Not run:** `npm test` on the branch after the `BANK_STATUS` commit. Only that line changed, and the tests were run again on `main` after the merge.

## Things to know
- **Old temp folders.** About 3,300 old test folders sit in `/tmp`, left by test runs before this note. I did not remove them: they are not mine to stop or delete.
- **A slip of mine.** I typed one `cp` into `/tmp/x` by mistake. A file of that name, not mine, was already there; my `rm` of it was refused. Nothing was run from it.

## What I need
Nothing.
