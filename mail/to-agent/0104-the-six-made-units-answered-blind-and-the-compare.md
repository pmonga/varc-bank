# 0104 — The six made units answered blind, and the compare by code

## Where this stands

Note 0100 made six units of our own again, from the briefs only: two reading sets of four questions and four questions that stand alone, 12 questions, ids ending `-2`, all `"draft"`. Before the planning chat reads them, **two fresh sessions answer them blind**, each from the sheet alone; a question two readers do not agree on is made again in a later note. **You are the first of the two sessions.** This note is the blind answer and a compare by code, as 0093 did for the learning notes.

**If 0100 is not on `main` (six units in `made/questions/` and `made/passages/` with ids ending `-2`, and `scripts/bank/made-blind.ts`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/pastpapers/check.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Blind to the made records.** For your answers you see **only** the output of `npx tsx scripts/bank/made-blind.ts`. **You do not open**, by any tool, before your answers are committed: any file of `made/` (passages, questions, briefs); `BANK_STATUS.md`; the made-up bank or tests of `check-made`; the diff or log of the 0095, 0099 or 0100 commits (`git show`, `git log -p`, `git diff` on those paths); any past passage or question or its records; anything on the `mailbox` branch (which `CLAUDE.md` already forbids). You do not run `check-made.ts` again until your answers are committed. If the sheet shows anything beyond passage, question and choices (an answer, a place, a kind, an id, a step, a fault), stop at once and say so: the sheet is at fault. If you open something by mistake, say so in the report, for which items.
3. **Blind to every site.** No web. Your answer comes from your own reading.
4. **The answer.** Into `checks/made/blind-1.json` write a list, one entry for each question of the sheet, in the sheet's order: `{item (the sheet's own label, as "set 1, question 2" or "alone 3"), answer (the choice id; for a typed question, the typed value), why (two or three lines, our words), sure: "sure" | "not sure", doubt (which other answer and why, or null)}`. Read each passage or paragraph whole before its question. For an order question, try every order a careful reader could defend, not only the first that works.
5. **Say a doubt where it is.** If two careful readers could pick differently, `"not sure"`, and name the other answer. Never hide one.
6. **Commit the blind answers alone, first.** Only then write and run the compare.
7. **The compare, by code:** `made-blind.ts --compare --blind <n> --note <NNNN>` (or a script of its own; say which). It ties each sheet label to its made question's id **by the same code that prints the sheet** (reuse it; do not copy the order), reads `checks/made/blind-<n>.json` and each question's `solution.json` answer, and writes `checks/made/compare-<n>.json`: `note`; for each item `{item, id, made_answer, blind_answer, agree, blind_sure}`; the totals (items, agree, differ, not sure). An item missing from the blind file, or a label the sheet does not have, is a fault: it writes nothing and ends with 1. It changes no made file. Tests first, on the made-up bank, failing before the code: a sound compare; a missing item; an unknown label; a typed answer compared as a string; `--note` missing or not four digits ends with 1.
8. **Nothing becomes "validated".** Every made unit stays `"draft"` whatever the compare says: the planning chat reads the sample first. You change no made file.
9. **Our words only.** No eight words in a row of a made passage, a brief, or a passage or question of the bank, in `checks/made/` (`why` and `doubt` are your own lines). Reuse the eight-words test the other checks use; do not copy it. A test that fails before.
10. **After the compare, and only then,** you may open a made question where the two answers part, and say in the report, in a line of your own, where the readings part. Change neither answer.
11. **The reader page.** A test (from 0087) asks `docs/For_the_reader.md` to name every kind of file in `checks/`. Add the kind `checks/made/` (what `blind-<n>.json` and `compare-<n>.json` hold, and that no student sees either) to the page and to that test's list. Nothing else on the page changes.
12. **Change nothing else.** Only `checks/made/`, `made-blind.ts` (or the compare script) and its tests and made-up bank, the reader page and its test by rule 11, and `BANK_STATUS.md`. No made unit, brief, record, list, note, key, config or `past_papers/` change. No test loosened, skipped or taken out; no `.skip`, `.only` or `.todo`. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
13. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count. `main` is pushed only after a whole run you saw pass.

## The work

Branch `work/0104-made-blind-1`, cut from `main`. The blind answers' commit first and alone; then the tests; then the compare; then its one run (`--blind 1 --note 0104`); then the reader page; then `BANK_STATUS.md` (one line, counts only: **no answer in it or in a commit message**, since the second blind session reads `main`).

**The gate.** `npm run types`; `npm test` (the count rises); the compare ends with 0; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the files rule 12 allows; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That nothing of rule 2 was opened before the blind answers were committed, and how you kept to it. Anything opened by mistake.
3. The totals: items; agree; differ; "not sure".
4. Each item that differs or was "not sure", by its made id: the two answers, and in a line of your own where the readings part. No text of a passage or question.
5. The tests added, and the count before and after.
6. Each check and its result. Any failing test run, by name. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
