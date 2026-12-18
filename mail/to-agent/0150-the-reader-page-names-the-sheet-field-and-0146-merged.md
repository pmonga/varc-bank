# 0150 — The reader's page names a compare's `sheet` field, and 0146's branch merged

## Where this stands

Note 0142 gave `made-blind.ts --compare` a field `sheet` (`"draft"` or `"all"`) in `checks/made/compare-<n>.json`. `docs/For_the_reader.md` does not name it. So when note 0146 wrote the first compare with that field (`compare-10.json`), `tests/for-the-reader.test.ts` failed, and 0146 rightly did not merge. Its branch `work/0146-draft-blind-10` is pushed (head `66b491e`) and its work is sound: the supervisor has read it. 0147 stopped because 0146 was not on `main`; it is sent again after this note.

This note names the field on the page, and merges 0146's branch as it is.

**If `git ls-tree main checks/made/` already lists `blind-10.json` or `compare-10.json`, stop and say so.** **If `origin/work/0146-draft-blind-10` is not at `66b491e`, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass on `main` before you change anything. A failing run is named, by test.
2. **0146's work is merged as it is.** Merge `origin/work/0146-draft-blind-10` into your branch with a merge commit. Its `blind-10.json` and `compare-10.json` are not changed by one byte. If `BANK_STATUS.md` conflicts, keep every line of every note, in note order; 0146's own line stays word for word as 0146 wrote it.
3. **The proof first.** After that merge and before any other change, `npm test` fails, in `tests/for-the-reader.test.ts` only, on the path `sheet` of the kind `made-compare`. Say the count.
4. **The mend is on the page, not in the test.** In the section `` ### `checks/made/compare-<n>.json` `` of `docs/For_the_reader.md`, one line for `sheet`: a string, closed, `draft` or `all`; `draft` when the compare was of the draft sheet (`--draft`, note 0142), `all` when of the sheet of every made unit; a compare written before 0142 has no `sheet` and is read as `all`. You may add `--draft` to that section's heading where it gives the command. Say what the code says; read `scripts/bank/made-blind.ts` for it. Nothing else on the page changes, but a version or date line if the page keeps one.
5. **No test is changed.** `tests/for-the-reader.test.ts` is right; it found a gap of the page. No `.skip`, `.only` or `.todo`.
6. **Look for the same gap elsewhere, by code.** Does `made-blind.ts` (or any other program of `scripts/bank/`) write a field into a file of `checks/` that the page does not name, though no file holds it yet? Read the writers (`writeFileSync` calls) against the page. If one is found, name it in the report; do not mend it in this note.
7. **Change nothing else.** Only `docs/For_the_reader.md` and `BANK_STATUS.md`, beside 0146's three files as merged. No code, test, made unit, brief, record, list, note, key, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`.
8. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count.
9. **No answer of a made question** in `BANK_STATUS.md`, a commit message or the report.

## The work

Branch `work/0150-reader-sheet-field`, cut from `main`. The merge of 0146's branch first (its own merge commit); the failing `npm test` (rule 3); then the page's line in its own commit; then `BANK_STATUS.md`: one line for 0150, saying that 0146's branch is merged by this note and that `npm test` now passes with `compare-10.json` in place.

**The gate.** `npm run types`; `npm test` passes (say the count: 495 expected); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only `BANK_STATUS.md`, `docs/For_the_reader.md`, `checks/made/blind-10.json`, `checks/made/compare-10.json`; `git diff 66b491e -- checks/made/` is empty; merge to `main` with a merge commit; push `main`. You may then delete the branch `work/0146-draft-blind-10` on `origin`, as it is merged; say whether you did.

## In your report

1. Merged or not; the commits.
2. `npm test` after the merge of 0146 and before the page's line (count, and the one failing test); and after.
3. The line added to the page, in your own words (it is our page; you may quote it).
4. Rule 6: each field written by code and not named on the page, or "none".
5. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
