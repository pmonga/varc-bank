# 0110 — The made units answered blind a fourth time, and the readings side by side

## Where this stands

Note 0108 made `q19` and `q11` again as `-3`. Note 0109 had a fresh session answer the whole made sheet (12 questions) blind: `checks/made/blind-3.json`, `checks/made/compare-3.json`. **You are the second of the two sessions after the remake (blind session 4).** Then the readings of 3 and 4 are set side by side by code, as 0105 did for 1 and 2.

**If 0109 is not on `main` (`checks/made/blind-3.json` and `checks/made/compare-3.json`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/pastpapers/check.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Blind, as 0109, rule 2.** For your answers you see **only** the output of `npx tsx scripts/bank/made-blind.ts`. **You do not open**, by any tool, before your answers are committed: any file of `made/`; anything in `checks/made/`; `BANK_STATUS.md`; the made-up bank or tests of `check-made` or of the compare; the diff or log of the 0095, 0099, 0100, 0104, 0105, 0108 or 0109 commits; any past passage or question or its records; anything on the `mailbox` branch. You do not run `check-made.ts` or the compare until your answers are committed. If the sheet shows anything beyond passage, question and choices, stop at once and say so. Anything opened by mistake is said in the report, for which items.
3. **Blind to every site.** No web.
4. **The answer.** Into `checks/made/blind-4.json`, in the shape of `blind-1.json`. Read each passage or paragraph whole before its question. **For an order question, try every order a careful reader could defend. For a sentence to be placed, try it in every gap.**
5. **Say a doubt where it is:** `"not sure"`, and name the other answer.
6. **Commit the blind answers alone, first.** Then `npx tsx scripts/bank/made-blind.ts --compare --blind 4 --note 0110`; it writes `checks/made/compare-4.json`.
7. **The side by side of 3 and 4, without losing that of 1 and 2.** `checks/made/readers.json` is the record of the readings of the `-2` units and is **not changed**. The side by side of blinds 3 and 4 is written to `checks/made/readers-3-4.json` (the name from the blinds given, joined by `-`), same shape. Mend `readersMade` so: **`--blinds 1,2` still writes `readers.json`** (so the old file stays what it is); any other set writes `readers-<n>-<m>.json`. A test first, failing before the code: blinds 3,4 on the made-up bank write `readers-3-4.json` and leave `readers.json` as it was. Run `--readers --blinds 3,4 --note 0110`.
8. **Nothing becomes "validated".** Every made unit stays `"draft"`. You change no made file and no earlier file of `checks/made/`.
9. **After the side by side, and only then,** you may open a made question where the readings part or a reader was "not sure", and say in a line of your own where they part. Change no answer.
10. **Our words only.** No eight words in a row of a made passage, a brief, or a passage or question of the bank, in `checks/made/`.
11. **The reader page.** Add one line to `docs/For_the_reader.md` for `readers-<n>-<m>.json`, and to its test's list if the test needs it. Nothing else on the page changes.
12. **Change nothing else.** Only `checks/made/blind-4.json`, `compare-4.json`, `readers-3-4.json`, `made-blind.ts` and its test by rule 7, the reader page and its test by rule 11, and `BANK_STATUS.md`. No made unit, brief, record, list, note, key, config or `past_papers/` change. No test loosened, skipped or taken out; no `.skip`, `.only` or `.todo`. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
13. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count. `main` is pushed only after a whole run you saw pass.
14. **No answer of a made question in `BANK_STATUS.md` or a commit message.**

## The work

Branch `work/0110-made-blind-4`, cut from `main`. The blind answers' commit first and alone; then the compare's run; then the test and the code of rule 7; then its run; then the reader page; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count rises); the compare ends with 0; the side by side ends with 0; `git diff main -- checks/made/readers.json` is empty; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the files rule 12 allows; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That nothing of rule 2 was opened before the blind answers were committed, and how you kept to it. Anything opened by mistake.
3. Your totals against the made answers: items; agree; differ; "not sure".
4. The readings of 3 and 4: how many questions all three agree on with both blind sure; each that parts or is "not sure", by its made id, with the three answers and a line of your own on where they part. No text of a passage or question.
5. The tests added, and the count before and after.
6. Each check and its result. Any failing test run, by name. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
