# 0093 — The learning notes of `M-stated-detail` answered blind, and the compare by code

## Where this stands

Note 0092 wrote three learning notes (`S-locate-and-read`, `S-untangle-stem`, `S-eliminate`), each `"draft"`. The planning chat's rule (18 Dec 2026): **each example and each one to try is answered blind by a fresh session before the note is "validated".** You are that fresh session. This note is the blind answer and a compare by code, as 0004 did for the second solve.

**If 0092 is not on `main` (three notes in `study/notes/`, and `scripts/bank/notes-blind.ts`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-notes.ts`: all pass before you change anything.
2. **Blind to the note.** For your answers you see **only** the output of `npx tsx scripts/bank/notes-blind.ts --skill <id>`, for each of the three skills. **You do not open**, by any tool, before your answers are committed: any file of `study/notes/`; the made-up notes or tests of 0092; the report of 0092; or the diff or log of the 0092 commits (`git show`, `git log -p`, `git diff` on those paths). You do not run `check-notes.ts` again until your answers are committed. If the sheet shows anything beyond order, passage, question and choices (an answer, a step, a fault), stop at once and say so: the sheet is at fault. If you open something by mistake, say so in the report, for which items.
3. **Blind to every site.** No web. Your answer comes from your own reading of the passage.
4. **The answer.** For each item of each sheet (the examples and the try), write into `checks/notes/<skill>-blind.json` a list of `{item ("example 1", "example 2", "example 3", "try"), answer (the choice id), why (two or three lines, our words), sure: "sure" | "not sure", doubt (which other choice and why, or null)}`. Read the passage whole before the question.
5. **Say a doubt where it is.** If two careful readers could pick differently, `"not sure"`. Never hide one.
6. **Commit the blind answers alone, first.** Only then write and run the compare.
7. **The compare, by code:** `notes-blind.ts --compare` (or a script of its own; say which) reads each `<skill>-blind.json` and each note's answers (the try's from `kept_apart`) and writes `checks/notes/compare.json`: for each item `{skill, item, note_answer, blind_answer, agree, blind_sure}`, and the totals. It changes no note's answers or text.
8. **When a note may be "validated".** A note's status becomes `"validated"` only when **every** item of it agrees and the blind answer was `"sure"` on every one. Otherwise it stays `"draft"`, and its items that differ or were "not sure" are listed. **An item two readers do not agree on is made again, not mended,** in a later note; you do not mend it here.
9. **`check-notes.ts` holds that rule:** it ends with 1 when a note says `"validated"` and `checks/notes/<skill>-blind.json` is missing, or `compare.json` shows an item of that note that does not agree or was not sure. A test first, on made-up notes and made-up blind files, failing before the check. No test loosened or removed.
10. **Our words only.** No eight words in a row of a note's passage, or of a passage or question of the bank, in `checks/notes/` (`why` and `doubt` are your own lines, not the passage's). The compare runs the same eight-words test the other checks use; reuse it, do not copy it.
11. **After the compare, and only then,** you may open a note to read the item where the two answers part, and say in the report, in a line of your own, where the readings part. Change neither answer.
12. **Change nothing else.** Only `checks/notes/`, the status line of a note that is validated by rule 8, the compare code and its tests, `check-notes.ts` for rule 9, and `BANK_STATUS.md`. No record, list, key, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`.

## The work

Branch `work/0093-notes-blind-stated-detail`, cut from `main`. The blind answers' commit first and alone; then the tests; then the compare and the check; then the statuses; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count rises); the compare ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `git diff main --stat` shows only the files rule 12 allows; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That no note was opened before the blind answers were committed, and how you kept to it. Anything opened by mistake.
3. The totals: items; agree; differ; "not sure".
4. Each item that differs or was "not sure", by skill and item: the two answers, and in a line of your own where the readings part. No text of a passage.
5. Each note's status after.
6. The tests added, and the count before and after.
7. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
