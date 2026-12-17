# 0015 — Merge the branch of note 0012 as it is

## Where this stands

Note 0012 did its work right, on `work/0012-small-mends-2025`, and did not merge, because its gate asked that every `compare.json` stay unchanged. That check was wrong in the note: marking 2025 slot 2 q12 "not sure" (rule 3 of 0012) must change that paper's `compare.json`, since `compare.ts` reads the sure field. Holding the merge was right. **The new `compare.json` of 2025 slot 2 is accepted** (the supervisor's decision): it is what `compare.ts` writes from the records as they now are. This note merges that branch. Nothing else.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `check-records.ts --paper <p> --solved` for `2025-1`, `2025-2`, `2025-3`: all pass on `main` before you change anything.
2. **Look first.** `git diff --stat main origin/work/0012-small-mends-2025` shows exactly these six files: `BANK_STATUS.md`, `checks/2025-slot2/compare.json`, `questions/2025-slot1/q01/solution.json`, `questions/2025-slot2/q12/metadata.json`, `questions/2025-slot2/q12/solution.json`, `tests/bank.test.ts`. If it shows any other, or the branch is not three commits ahead of `main` (`7c34728`, `316dd74`, `7a2c3a1`), stop and say so.
3. **Merge.** Cut `work/0015-merge-0012` from `main`. Merge `origin/work/0012-small-mends-2025` into it with a merge commit. No rebase, no squash, no force. If the merge has a conflict, stop: abort it, change nothing, say so.
4. **No other change** to any record, check file, code or test. No answer changes.
5. **`BANK_STATUS.md`:** add one line under "Notes" for 0015: the 0012 branch merged, its compare file of 2025 slot 2 accepted as `compare.ts` writes it. Leave 0012's own line as it is.
6. No request to any site.

## The gate

`npm run types`; `npm test` (108 pass); `npx tsx scripts/pastpapers/check.ts` ends with 0; `check-records --solved` ends with 0 for 2025-1, 2025-2, 2025-3; `compare.ts --paper` ends with 0 for the three, and **running it changes no file** (`git status` clean after); `git diff --stat main` shows only the six files of rule 2 and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commits.
2. What rule 2 showed.
3. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
