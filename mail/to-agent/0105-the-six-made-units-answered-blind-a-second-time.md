# 0105 — The six made units answered blind a second time

## Where this stands

Note 0100 made six units of our own again (12 questions, ids ending `-2`, all `"draft"`). Note 0104 had a fresh session answer them blind from the sheet alone, and wrote the compare by code (`checks/made/blind-1.json`, `checks/made/compare-1.json`). **You are the second blind session.** Two readers answering blind is the rule before the planning chat reads our own sets; a question the readers do not agree on is made again in a later note.

**If 0104 is not on `main` (`checks/made/blind-1.json`, `checks/made/compare-1.json`, and the compare in `made-blind.ts` or a script of its own), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/pastpapers/check.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Blind to the made records and to the first blind session.** For your answers you see **only** the output of `npx tsx scripts/bank/made-blind.ts` (the sheet). **You do not open**, by any tool, before your answers are committed: any file of `made/`; anything in `checks/made/`; `BANK_STATUS.md`; the made-up bank or tests of `check-made` or of the compare; the diff or log of the 0095, 0099, 0100 or 0104 commits (`git show`, `git log -p`, `git diff` on those paths); any past passage or question or its records; anything on the `mailbox` branch (which `CLAUDE.md` already forbids). You do not run `check-made.ts` or the compare until your answers are committed. If the sheet shows anything beyond passage, question and choices, stop at once and say so. If you open something by mistake, say so in the report, for which items.
3. **Blind to every site.** No web.
4. **The answer.** Into `checks/made/blind-2.json`, in the same shape as 0104's rule 4: one entry for each question of the sheet, in its order, `{item, answer, why, sure, doubt}`. Read each passage or paragraph whole before its question. For an order question, try every order a careful reader could defend, not only the first that works.
5. **Say a doubt where it is.** If two careful readers could pick differently, `"not sure"`, and name the other answer.
6. **Commit the blind answers alone, first.** Then run the compare: `--blind 2 --note 0105` (or as 0104 named it). It writes `checks/made/compare-2.json`. No code change unless the compare fails on a sound blind file; then say why, and mend it with a test that failed first.
7. **Then the three readings side by side, by code:** for each question, the made answer, blind 1, blind 2, and each blind's sure. Write it to `checks/made/readers.json` with the totals: all three agree and both blind sure; any that part; any "not sure". It changes no made file. (A short script of its own, or a flag of the compare; a test for it, failing first.)
8. **Nothing becomes "validated".** Every made unit stays `"draft"`. You change no made file and no answer of `blind-1.json`.
9. **After the compare, and only then,** you may open a made question where the readings part, and say in a line of your own where they part. Change no answer.
10. **Our words only.** No eight words in a row of a made passage, a brief, or a passage or question of the bank, in `checks/made/`. The existing eight-words test covers it.
11. **The reader page.** If `readers.json` is a kind 0104 did not name on `docs/For_the_reader.md`, add it there and to that test's list. Nothing else on the page changes.
12. **Change nothing else.** Only `checks/made/`, the code and tests of rules 6 and 7, the reader page and its test by rule 11, and `BANK_STATUS.md`. No made unit, brief, record, list, note, key, config or `past_papers/` change. No test loosened, skipped or taken out; no `.skip`, `.only` or `.todo`. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`.
13. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count. `main` is pushed only after a whole run you saw pass.

## The work

Branch `work/0105-made-blind-2`, cut from `main`. The blind answers' commit first and alone; then the compare's run; then the side-by-side (test first); then `BANK_STATUS.md` (one line, counts only; no answer in it or in a commit message).

**The gate.** `npm run types`; `npm test`; the compare ends with 0; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the files rule 12 allows; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That nothing of rule 2 was opened before the blind answers were committed, and how you kept to it. Anything opened by mistake.
3. Your totals against the made answers: items; agree; differ; "not sure".
4. The three readings: how many questions all three agree on with both blind sure; each that parts or is "not sure", by its made id, with the three answers and a line of your own on where they part. No text of a passage or question.
5. The tests added, and the count before and after.
6. Each check and its result. Any failing test run, by name. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
