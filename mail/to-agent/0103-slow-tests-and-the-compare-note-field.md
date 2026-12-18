# 0103 — The tests that start a process get time to finish; the compare names its note

## Where this stands

Two small faults, both in code, none in the bank's content.

- **A test timed out on a busy box.** In 0099, after the merge, `npm test` failed in 3 of 6 runs: `tests/check-notes.test.ts`, "check-notes: the command > ends with 0 on a sound note and 1 on a faulty one". It starts `tsx` four times, and vitest's default limit is 5 seconds. Run alone it passed. The box's load was near 11 on 4 cores. The test asks for exit codes, not for speed: the 5 seconds is the runner's limit, not the check. Nine test files start a process (`spawnSync` or `execFileSync`).
- **`checks/notes/compare.json` says `"note": "0093"` at its top** whatever note runs the compare. `scripts/bank/notes-blind.ts` writes that number fixed.

**If `checks/notes/S-main-point-blind.json` and `checks/notes/S-map-argument-blind.json` are not both on `main` (note 0102), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/check-made.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The time limit.** Each test (an `it`) that starts a process gets a limit of its own of 60 seconds, given in that test (vitest's third argument to `it`, or the `describe`'s options). Nothing else in those tests changes: not an `expect`, not an input, not the number of runs of the command. No other test's limit changes; the default stays as it is in `vitest.config.ts`. Say, by code, which tests you gave the limit to, and that each one starts a process.
3. **The compare's note.** `notes-blind.ts --compare` takes `--note <NNNN>` (four digits) and writes that number as `"note"` at the top of `compare.json`. Without `--note`, or with a value that is not four digits, it writes nothing and ends with 1. The `items`, `totals`, `by_skill` and `not_answered` it writes do not change. Mend its tests to match; add one that fails before the change (the field is not the one given) and one for a missing `--note`.
4. **Run the compare once** with `--note 0102` (the last note whose blind answers it compares). By code, show that only the `"note"` field of `compare.json` changed: every item, total and count the same as on `main`.
5. **If the reader page** (`docs/For_the_reader.md`) or any page names how to run the compare, add `--note` to it; nothing else on it changes.
6. **Change nothing else.** No note, record, list, brief, made unit, key, config or `past_papers/` change. No test loosened, skipped or taken out; no `.skip`, `.only` or `.todo`. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`.
7. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count. `main` is pushed only after a whole run you saw pass.

## The work

Branch `work/0103-slow-tests-and-compare-note`, cut from `main`. The tests first (failing before the change, for rule 3), then the code, then the compare's one run, then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` three times in a row, each whole and each passing (say the count and each run's time); `npx tsx scripts/bank/notes-blind.ts --compare --note 0102` ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `git diff main --stat` shows only test files, `notes-blind.ts`, `compare.json`, the reader page if rule 5 asks, and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The tests given the 60-second limit, by file and name; that each starts a process; that no `expect` changed in them.
3. The tests added for `--note`, and that the first failed before the change.
4. That only the `"note"` field of `compare.json` changed, by code.
5. Each check and its result; the three test runs, counts and times. Any run that failed, by test name. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
