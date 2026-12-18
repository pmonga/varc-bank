# 0102 — The learning notes of `M-main-idea` answered blind

## Where this stands

Note 0101 wrote two learning notes, `S-main-point` and `S-map-argument`, each `"draft"`. Each example and each one to try is answered blind by a fresh session before a note is "validated" (the planning chat, 18 Dec 2026). You are that session. The tools are 0093's: `notes-blind.ts --skill <id>` for the sheet, `notes-blind.ts --compare` for the compare, `check-notes.ts` rule 13 for "validated".

**If 0101 is not on `main` (`study/notes/S-main-point.json` and `study/notes/S-map-argument.json`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-notes.ts`: all pass before you change anything.
2. **Blind to the note.** For your answers you see **only** the output of `npx tsx scripts/bank/notes-blind.ts --skill <id>`, for each of the two skills. **You do not open**, by any tool, before your answers are committed: any file of `study/notes/`; the report of 0101; `BANK_STATUS.md` past its 0100 line; or the diff or log of the 0101 commits. You do not run `check-notes.ts` again until your answers are committed. If the sheet shows anything beyond order, passage, question and choices, stop at once and say so. If you open something by mistake, say so in the report, for which items.
3. **Blind to every site.** No web. Your answer comes from your own reading of the passage.
4. **The answer.** For each item, into `checks/notes/<skill>-blind.json`, in the shape 0093 used: `{item, answer, why (two or three lines, our words), sure: "sure" | "not sure", doubt (which other choice and why, or null)}`. Read the passage whole before the question.
5. **Say a doubt where it is.** Where two choices both seem to cover the passage, or a part's role could be read two ways, and a careful reader could pick another choice, mark it `"not sure"` and name that choice. Never hide one.
6. **Commit the blind answers alone, first.** Only then run the compare.
7. **The compare:** `npx tsx scripts/bank/notes-blind.ts --compare`. It writes `checks/notes/compare.json` with the items of all seven notes; the items already compared (0093's, and 0098's if it is merged) must come out as they were (say so, by code). It changes no note's answers or text.
8. **When a note may be "validated":** every item agrees and every blind answer was `"sure"`. Otherwise it stays `"draft"`, and its items that differ or were not sure are listed. **An item two readers do not agree on is made again, not mended,** in a later note; not here.
9. **After the compare, and only then,** you may open a note to read the item where the two answers part, and say in a line of your own where the readings part. Change neither answer.
10. **Change nothing else.** Only the two blind files, `checks/notes/compare.json`, the status line of a note that rule 8 validates, and `BANK_STATUS.md`. No code, test, record, list, key, config or `past_papers/` change. If a check or test stops this work, stop and say so; do not change it. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`.

## The work

Branch `work/0102-notes-blind-main-idea`, cut from `main`. The blind answers' commit first and alone; then the compare and the statuses; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (every test passes; say the count); the compare ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `git diff main --stat` shows only the files rule 10 allows; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That no note was opened before the blind answers were committed, and how you kept to it.
3. The totals: items; agree; differ; "not sure".
4. Each item that differs or was "not sure", by skill and item: the two answers, and in a line of your own where the readings part. No text of a passage.
5. Each note's status after; that the items compared before came out the same.
6. Each check and its result. What was not run.
7. Any test run that failed, by name, even if a rerun passed; `main` is pushed only after a run you saw pass whole.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
