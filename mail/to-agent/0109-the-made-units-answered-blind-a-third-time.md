# 0109 — The made units answered blind a third time, after the remake

## Where this stands

Note 0108 made two made questions again from their briefs (`q19` and `q11`, ids ending `-3`), and took out the two `-2` units. The made sheet (`npx tsx scripts/bank/made-blind.ts`) still has 12 questions: ten of `-2` that two blind readers agreed on, sure, and the two `-3`. **Before the planning chat reads our own sets, two fresh sessions answer the whole sheet blind again.** You are the first of the two (blind session 3). The whole sheet, not only the two new ones: it is cheap, and a reader who knows which two are new reads them differently.

**If 0108 is not on `main` (two units with ids ending `-3` in `made/questions/`, and no `q19-2` or `q11-2` unit), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/pastpapers/check.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Blind to the made records and to every earlier reading.** For your answers you see **only** the output of `npx tsx scripts/bank/made-blind.ts` (the sheet). **You do not open**, by any tool, before your answers are committed: any file of `made/`; anything in `checks/made/`; `BANK_STATUS.md`; the made-up bank or tests of `check-made` or of the compare; the diff or log of the 0095, 0099, 0100, 0104, 0105 or 0108 commits (`git show`, `git log -p`, `git diff` on those paths); any past passage or question or its records; anything on the `mailbox` branch (which `CLAUDE.md` already forbids). You do not run `check-made.ts` or the compare until your answers are committed. If the sheet shows anything beyond passage, question and choices, stop at once and say so. If you open something by mistake, say so in the report, for which items.
3. **Blind to every site.** No web.
4. **The answer.** Into `checks/made/blind-3.json`, in the shape of `blind-1.json` (0104, rule 4): one entry for each question of the sheet, in its order, `{item, answer, why, sure, doubt}`. Read each passage or paragraph whole before its question. **For an order question, try every order a careful reader could defend,** not only the first that works. **For a sentence to be placed, try it in every gap.**
5. **Say a doubt where it is.** If two careful readers could pick differently, `"not sure"`, and name the other answer.
6. **Commit the blind answers alone, first.** Then run the compare: `npx tsx scripts/bank/made-blind.ts --compare --blind 3 --note 0109`. It writes `checks/made/compare-3.json`. No code change unless the compare fails on a sound blind file; then say why, and mend it with a test that failed first.
7. **Nothing becomes "validated".** Every made unit stays `"draft"`. You change no made file, and no earlier file of `checks/made/`.
8. **After the compare, and only then,** you may open a made question where your answer parts from the made one, or that you marked "not sure", and say in a line of your own where the readings part. Change no answer.
9. **Our words only.** No eight words in a row of a made passage, a brief, or a passage or question of the bank, in `checks/made/`. The existing eight-words test covers it.
10. **Change nothing else.** Only `checks/made/blind-3.json`, `checks/made/compare-3.json` and `BANK_STATUS.md` (and code and a test only by rule 6). No made unit, brief, record, list, note, key, config or `past_papers/` change. No test loosened, skipped or taken out; no `.skip`, `.only` or `.todo`. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count. `main` is pushed only after a whole run you saw pass.
12. **No answer of a made question in `BANK_STATUS.md` or a commit message:** the next blind session reads both.

## The work

Branch `work/0109-made-blind-3`, cut from `main`. The blind answers' commit first and alone; then the compare's run; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test`; the compare ends with 0; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the files rule 10 allows; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That nothing of rule 2 was opened before the blind answers were committed, and how you kept to it. Anything opened by mistake.
3. Your totals against the made answers: items; agree; differ; "not sure".
4. Each item that differs or was "not sure", by its made id: the two answers, and a line of your own on where they part. No text of a passage or question.
5. Each check and its result. Any failing test run, by name. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
