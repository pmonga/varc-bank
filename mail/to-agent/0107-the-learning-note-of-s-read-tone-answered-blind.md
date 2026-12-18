# 0107 — The learning note of `S-read-tone` answered blind

## Where this stands

Note 0106 writes one learning note, `S-read-tone` (`M-purpose-and-tone`), `"draft"`. Each example and the one to try is answered blind by a fresh session before a note is "validated" (the planning chat, 18 Dec 2026). You are that session. The tools are 0093's, with 0103's `--note`: `notes-blind.ts --skill <id>` for the sheet, `notes-blind.ts --compare --note 0107` for the compare, `check-notes.ts` rule 13 for "validated".

**If 0106 is not on `main` (`study/notes/S-read-tone.json`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-notes.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Blind to the note.** For your answers you see **only** the output of `npx tsx scripts/bank/notes-blind.ts --skill S-read-tone`. **You do not open**, by any tool, before your answers are committed: any file of `study/notes/`; the report of 0106; `BANK_STATUS.md` past its 0105 line; or the diff or log of the 0106 commits. You do not run `check-notes.ts` again until your answers are committed. If the sheet shows anything beyond order, passage, question and choices, stop at once and say so. If you open something by mistake, say so in the report, for which items.
3. **Blind to every site.** No web. Your answer comes from your own reading of the passage.
4. **The answer.** For each item, into `checks/notes/S-read-tone-blind.json`, in the shape 0093 used: `{item, answer, why (two or three lines, our words), sure: "sure" | "not sure", doubt (which other choice and why, or null)}`. Read the passage whole before the question.
5. **Say a doubt where it is.** A tone choice can differ from another by a shade. Where two choices both seem to fit the writer's feeling in direction, strength and target, and a careful reader could pick the other, mark it `"not sure"` and name that choice. Never hide one.
6. **Commit the blind answers alone, first.** Only then run the compare.
7. **The compare:** `npx tsx scripts/bank/notes-blind.ts --compare --note 0107`. It writes `checks/notes/compare.json` with the items of all eight notes; the items already compared must come out as they were, save the `note` line (say so, by code). It changes no note's answers or text.
8. **When the note may be "validated":** every item agrees and every blind answer was `"sure"`. Otherwise it stays `"draft"`, and its items that differ or were not sure are listed. **An item two readers do not agree on is made again, not mended,** in a later note; not here.
9. **After the compare, and only then,** you may open the note to read an item where the two answers part, and say in a line of your own where the readings part. Change neither answer.
10. **Change nothing else.** Only the blind file, `checks/notes/compare.json`, the status line of the note if rule 8 validates it, and `BANK_STATUS.md`. No code, test, record, list, key, `made/`, `checks/made/`, config, `docs/` or `past_papers/` change. If a check or test stops this work, stop and say so; do not change it. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
11. **A test run that fails is read before anything is pushed.** Never pipe `npm test` into another command in a gate run; read its exit code and its count. Push `main` only after a whole run you saw pass.

## The work

Branch `work/0107-notes-blind-read-tone`, cut from `main`. The blind answers' commit first and alone; then the compare and the status; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (every test passes; say the count); the compare ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/bank/check-made.ts` ends with 0; `git diff main --stat` shows only the files rule 10 allows; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That no note was opened before the blind answers were committed, and how you kept to it.
3. The totals: items; agree; differ; "not sure".
4. Each item that differs or was "not sure", by item: the two answers, and in a line of your own where the readings part (direction, strength or target). No text of a passage.
5. The note's status after; that the items compared before came out the same.
6. Each check and its result. What was not run.
7. Any test run that failed, by name, even if a rerun passed.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
