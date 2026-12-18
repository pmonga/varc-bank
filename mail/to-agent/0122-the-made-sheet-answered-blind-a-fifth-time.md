# 0122 — The made sheet answered blind a fifth time

## Where this stands

Notes 0118, 0119 and 0120 made eight new units (three reading sets of 2025 slot 1, `-1`; two sets made again, `-3`; three standing-alone questions made again, `q11-4`, `q16-3`, `q19-4`). Note 0121 writes their fact lists, and may change a few words of their text. Each new unit needs two blind readings before it can be "validated". **You are the first of the two (blind session 5).** You answer the whole made sheet (`npx tsx scripts/bank/made-blind.ts`), not only the new ones: it is cheap, and a reader who knows which are new reads them differently.

**If 0121 is not on `main` (no `facts` list in `made/questions/made-2025-s1-q19-4/metadata.json`), stop and say so.** Check that by `git log --oneline main` and the 0121 line of `BANK_STATUS.md` only: do not open the file itself (rule 2). If `BANK_STATUS.md` has no 0121 line, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes. `check-made.ts` prints only unit ids; if it prints a choice or an answer, stop reading its output and say so.
2. **Blind to the made records and to every earlier reading.** For your answers you see **only** the output of `npx tsx scripts/bank/made-blind.ts` (the sheet). **You do not open**, by any tool, before your answers are committed: any file of `made/`; anything in `checks/made/`; any line of `BANK_STATUS.md` but the 0121 line (the stop line above); the made-up bank or tests of `check-made` or of the compare; the diff or log of any commit of notes 0095 to 0121 on `made/` or `checks/made/` (`git show`, `git log -p`, `git diff`); any past passage or question or its records; anything on the `mailbox` branch (which `CLAUDE.md` already forbids). You do not run the compare until your answers are committed. If the sheet shows anything beyond passage, question and choices (an answer, a fact list, a why), stop at once and say so. If you open something by mistake, say so in the report, for which items.
3. **Blind to every site.** No web.
4. **The answer.** Into `checks/made/blind-5.json`, in the shape of `blind-1.json`: one entry for each question of the sheet, in its order, `{item, answer, why, sure, doubt}`. Read each passage or paragraph whole before its question. **For an order question, try every order a careful reader could defend,** not only the first that works. **For a sentence to be placed, try it in every gap.** For each question, rule out each wrong choice by its fault, in the `why`.
5. **Say a doubt where it is.** If two careful readers could pick differently, `"not sure"`, and name the other answer.
6. **Commit the blind answers alone, first.** Then run the compare: `npx tsx scripts/bank/made-blind.ts --compare --blind 5 --note 0122`. It writes `checks/made/compare-5.json`. No code change unless the compare fails on a sound blind file; then say why, and mend it with a test that failed first.
7. **Nothing becomes "validated".** Every made unit stays `"draft"`. You change no made file, and no earlier file of `checks/made/`.
8. **After the compare, and only then,** you may open a made question where your answer parts from the made one, or that you marked "not sure", and say in a line of your own where the readings part. Change no answer.
9. **Our words only.** No eight words in a row of a made passage, a brief, or a passage or question of the bank, in `checks/made/`. The existing eight-words test covers it.
10. **Change nothing else.** Only `checks/made/blind-5.json`, `checks/made/compare-5.json` and `BANK_STATUS.md` (and code and a test only by rule 6). No made unit, brief, record, list, note, key, config or `past_papers/` change. No test loosened, skipped or taken out; no `.skip`, `.only` or `.todo`. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count. `main` is pushed only after a whole run you saw pass.
12. **No answer of a made question in `BANK_STATUS.md` or a commit message:** the next blind session reads both.

## The work

Branch `work/0122-made-blind-5`, cut from `main`. The blind answers' commit first and alone; then the compare's run; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); the compare ends with 0; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the files rule 10 allows; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That nothing of rule 2 was opened before the blind answers were committed, and how you kept to it. Anything opened by mistake.
3. Your totals against the made answers: items on the sheet; agree; differ; "not sure". The same three counts for the eight new units' questions alone (by the ids of "Where this stands").
4. Each item that differs or was "not sure", by its made id: the two answers, and a line of your own on where they part. No text of a passage or question.
5. Each check and its result. Any failing test run, by name. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
