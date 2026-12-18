# 0133 — The made sheet answered blind an eighth time

## Where this stands

Note 0130 had a fresh session answer the whole made sheet blind (blind session 7). Since then, note 0131 made `made-2025-s2-p1-4` again as `made-2025-s2-p1-5`, and note 0132 wrote its fact list. A unit is "validated" only when two blind sessions or more agree with it and are sure (`check-made.ts`, rule 8).

**This note is blind session 8.** It answers the whole sheet blind and compares. There is no side by side in this note: blind 7 was answered on a sheet that still held `made-2025-s2-p1-4`, so its compare no longer matches the sheet, and the readers code (rightly) refuses it. The side by side comes in the next note, with blind 9, on one sheet.

**If 0132 is not on `main` (no 0132 line in `BANK_STATUS.md`), stop and say so.** Read no other line of `BANK_STATUS.md` to check it.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes. `check-made.ts` prints only unit ids; if it prints a choice or an answer, stop reading its output and say so.
2. **Blind to the made records and to every earlier reading.** For your answers you see **only** the output of `npx tsx scripts/bank/made-blind.ts` (the sheet). **You do not open**, by any tool, before your answers are committed: any file of `made/`; anything in `checks/made/` (a listing of names by `git ls-tree` is allowed); any line of `BANK_STATUS.md` but the 0132 line (the stop line above); the made-up bank or tests of `check-made` or of the compare; the diff or log of any commit of notes 0095 to 0132 on `made/` or `checks/made/`; any past passage or question or its records; anything on the `mailbox` branch. You do not run the compare until your answers are committed. If the sheet shows anything beyond passage, question and choices, stop at once and say so. If you open something by mistake, say so in the report, for which items.
3. **Blind to every site.** No web.
4. **The answer.** Into `checks/made/blind-8.json`, in the shape of `blind-1.json`: one entry for each question of the sheet, in its order, `{item, answer, why, sure, doubt}`. Read each passage or paragraph whole before its question. **For an order question, try every order a careful reader could defend.** **For a sentence to be placed, try it in every gap.** For each question, rule out each wrong choice by its fault, in the `why`.
5. **Say a doubt where it is.** If two careful readers could pick differently, `"not sure"`, and name the other answer.
6. **Commit the blind answers alone, first.** Then `npx tsx scripts/bank/made-blind.ts --compare --blind 8 --note 0133`; it writes `checks/made/compare-8.json`.
7. **Nothing changes status.** You change no made file and no earlier file of `checks/made/`. Validation is a note of its own, after the supervisor's read.
8. **After the compare, and only then,** you may open a made question where you differ from the record or were "not sure", and say in a line of your own where the reading parts. Change no answer.
9. **Our words only.** No eight words in a row of a made passage, a brief, or a passage or question of the bank, in `checks/made/`.
10. **Change nothing else.** Only `checks/made/blind-8.json`, `compare-8.json` and `BANK_STATUS.md`. No code, test, made unit, brief, record, list, note, key, config or `past_papers/` change. No test loosened, skipped or taken out; no `.skip`, `.only` or `.todo`. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count. `main` is pushed only after a whole run you saw pass.
12. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.** Blind session 9 reads them.

## The work

Branch `work/0133-made-blind-8`, cut from `main`. The blind answers' commit first and alone; then the compare's run; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); the compare ends with 0; `git diff main -- checks/made/` shows only the two new files; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the files rule 10 allows; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That nothing of rule 2 was opened before the blind answers were committed, and how you kept to it. Anything opened by mistake.
3. Your totals against the made answers: items on the sheet; agree; differ; "not sure". The same counts for the 4 questions of `made-2025-s2-p1-5` alone, and for the 12 of `made-2025-s1-p2-2`, `-p3-2`, `-p4-2`.
4. Each item that differs or is "not sure", by its made id, with a line of your own on where it parts. No answer letter or number, no text of a passage or question.
5. Each check and its result. The tests, before and after. Any failing test run, by name. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
