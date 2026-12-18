# 0134 — The made sheet answered blind a ninth time, and readings 8 and 9 side by side

## Where this stands

Note 0133 had a fresh session answer the whole made sheet blind (`checks/made/blind-8.json`, `compare-8.json`). **You are blind session 9.** Then readings 8 and 9 are set side by side by code, as 0123 did for 5 and 6 (`readers-5-6.json`). Both readings are on the same sheet, so the side by side can tie them; a side by side of 7 and 8 cannot, and is not asked.

**If 0133 is not on `main` (`checks/made/blind-8.json` and `checks/made/compare-8.json` exist, by `git ls-tree main checks/made/` only, and `BANK_STATUS.md` has a 0133 line), stop and say so.** Do not open those files to check. **If the sheet's units have changed since 0133** (a `made/` commit after 0133's merge, by `git log --oneline <0133 merge>..main -- made/`, names only), stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes. `check-made.ts` prints only unit ids; if it prints a choice or an answer, stop reading its output and say so.
2. **Blind to the made records and to every earlier reading.** For your answers you see **only** the output of `npx tsx scripts/bank/made-blind.ts` (the sheet). **You do not open**, by any tool, before your answers are committed: any file of `made/`; anything in `checks/made/` (a listing of names by `git ls-tree` is allowed); any line of `BANK_STATUS.md` but the 0133 line (the stop line above); the made-up bank or tests of `check-made` or of the compare; the diff or log of any commit of notes 0095 to 0133 on `made/` or `checks/made/`; any past passage or question or its records; anything on the `mailbox` branch. You do not run the compare until your answers are committed. If the sheet shows anything beyond passage, question and choices, stop at once and say so. If you open something by mistake, say so in the report, for which items.
3. **Blind to every site.** No web.
4. **The answer.** Into `checks/made/blind-9.json`, in the shape of `blind-1.json`: one entry for each question of the sheet, in its order, `{item, answer, why, sure, doubt}`. Read each passage or paragraph whole before its question. **For an order question, try every order a careful reader could defend.** **For a sentence to be placed, try it in every gap.** For each question, rule out each wrong choice by its fault, in the `why`.
5. **Say a doubt where it is.** If two careful readers could pick differently, `"not sure"`, and name the other answer.
6. **Commit the blind answers alone, first.** Then `npx tsx scripts/bank/made-blind.ts --compare --blind 9 --note 0134`; it writes `checks/made/compare-9.json`.
7. **The side by side of 8 and 9.** `npx tsx scripts/bank/made-blind.ts --readers --blinds 8,9 --note 0134`; it should write `checks/made/readers-8-9.json` and leave every earlier `readers*.json` as it is. If the code cannot do that as it is, mend it with a test that fails first, and say why. The code already writes `readers-<n>-<m>.json` (note 0110); no reader page change is needed.
8. **Nothing becomes "validated".** Every made unit stays `"draft"`. You change no made file and no earlier file of `checks/made/`. Validation is a note of its own, after the supervisor's read.
9. **After the side by side, and only then,** you may open a made question where the readings part or a reader was "not sure", and say in a line of your own where they part. Change no answer.
10. **Our words only.** No eight words in a row of a made passage, a brief, or a passage or question of the bank, in `checks/made/`.
11. **Change nothing else.** Only `checks/made/blind-9.json`, `compare-9.json`, `readers-8-9.json`, `BANK_STATUS.md`, and code, test and reader page only by rule 7. No made unit, brief, record, list, note, key, config or `past_papers/` change. No test loosened, skipped or taken out; no `.skip`, `.only` or `.todo`. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
12. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count. `main` is pushed only after a whole run you saw pass.
13. **No answer of a made question in `BANK_STATUS.md` or a commit message.**

## The work

Branch `work/0134-made-blind-9`, cut from `main`. The blind answers' commit first and alone; then the compare's run; then the side by side; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); the compare ends with 0; the side by side ends with 0; `git diff main -- checks/made/` shows only the three new files; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the files rule 11 allows; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That nothing of rule 2 was opened before the blind answers were committed, and how you kept to it. Anything opened by mistake.
3. Your totals against the made answers: items on the sheet; agree; differ; "not sure". The same counts for the 4 questions of `made-2025-s2-p1-5` alone.
4. The readings of 8 and 9: how many questions all three (record, 8, 9) agree on with both blinds sure, for the whole sheet and for `made-2025-s2-p1-5` alone; each that parts or is "not sure", by its made id, with the three answers and a line of your own on where they part. No text of a passage or question.
5. Any test added, and the count before and after.
6. Each check and its result. Any failing test run, by name. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
