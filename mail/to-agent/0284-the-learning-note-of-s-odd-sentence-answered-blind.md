# 0284 — The learning note of `S-odd-sentence` answered blind

## Where this stands

Note 0283 wrote one learning note, `S-odd-sentence`, `"draft"`: three examples and a try, each a five-choice item (choices "Sentence 1" to "Sentence 5"). Each example and the try is answered blind by a fresh session before a note is "validated" (the planning chat, 18 Dec 2026). You are that session. The tools are 0093's, with 0103's `--note`: `notes-blind.ts --skill <id>` for the sheet, `notes-blind.ts --compare --note 0284` for the compare, `check-notes.ts` rule 13 for "validated". This is the same work as note 0282 did for `S-order-sentences`.

**If 0283 is not on `main` (`study/notes/S-odd-sentence.json`, by `git ls-tree main study/notes/` only), or `checks/notes/S-odd-sentence-blind.json` already exists, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`: all pass before you change anything. A failing run is named, by test, even if a rerun passes. (`check-notes.ts` is run only after your answers are committed: rule 2.)
2. **Blind to the note.** For your answers you see **only** the output of `npx tsx scripts/bank/notes-blind.ts --skill S-odd-sentence`. **You do not open**, by any tool, before your answers are committed: any file of `study/notes/`; the report of 0283; any line of `BANK_STATUS.md` past its 0282 line; the diff or log of the 0283 commits (commit messages included); anything on the `mailbox` branch; the folder `scratch-0283/` if it is on the box. You do not run `check-notes.ts` until your answers are committed. If the sheet shows anything beyond order, passage, question and choices, stop at once and say so. If you open something by mistake, say so in the report, for which items.
3. **Blind to every site.** No web. Your answer comes from your own reading of the passage.
4. **The answer.** For each item, into `checks/notes/S-odd-sentence-blind.json`, in the shape 0093 used: `{item, answer, why (two or three lines, our words), sure: "sure" | "not sure", doubt (which other choice and why, or null)}`. Read the passage or the sentences whole first. Then:
   - The item asks which one of five sentences does not belong to the paragraph the other four make.
   - Take out each sentence in turn, all five. Each time, read the four left through as a paragraph, start to end: every join must find all it needs in what came before (a pointing word its thing, a turn its claim, a term its first use), and the four must keep to one point.
   - The answer is the one sentence whose taking-out leaves a whole paragraph. If two takings-out each leave a whole paragraph, or none does, say so in `doubt`.
   - A sentence that shares key words with the others, or shifts the speaker, is not the stray for that alone: test it as above.
5. **Say a doubt where it is.** Where two choices both hold, and a careful reader could pick the other, mark it `"not sure"` and name that choice. Never hide one.
6. **Commit the blind answers alone, first.** Only then run `check-notes.ts` and the compare.
7. **The compare:** `npx tsx scripts/bank/notes-blind.ts --compare --note 0284`. It writes `checks/notes/compare.json` with the items of all fifteen notes; the 56 items already compared must come out as they were, save the `note` line (say so, by code). It changes no note's answers or text.
8. **When the note may be "validated":** every item agrees and every blind answer was `"sure"`. Otherwise it stays `"draft"`, and its items that differ or were not sure are listed. **An item two readers do not agree on is made again, not mended,** in a later note; not here.
9. **After the compare, and only then,** you may open the note to read an item where the two answers part, and say in a line of your own where the readings part (which join each reading leans on). Change neither answer.
10. **Change nothing else.** Only the blind file, `checks/notes/compare.json`, the status line of the note if rule 8 validates it, and `BANK_STATUS.md`. No code, test, record, list, key, `made/`, `checks/made/`, config, `docs/` or `past_papers/` change. If a check or test stops this work, stop and say so; do not change it. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
11. **A test run that fails is read before anything is pushed.** Never pipe `npm test` into another command in a gate run; read its exit code and its count. Push `main` only after a whole run you saw pass.

## The work

Branch `work/0284-notes-blind-odd-sentence`, cut from `main`. The blind answers' commit first and alone; then the compare and the status; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (every test passes; say the count); the compare ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/bank/check-made.ts` ends with 0; `git diff main --stat` shows only the files rule 10 allows; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That no note was opened before the blind answers were committed, and how you kept to it.
3. The totals: items; agree; differ; "not sure".
4. Each item that differs or was "not sure", by item: the two answers, and in a line of your own where the readings part. No text of a passage.
5. The note's status after; that the items compared before came out the same.
6. Each check and its result. What was not run.
7. Any test run that failed, by name, even if a rerun passed.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
