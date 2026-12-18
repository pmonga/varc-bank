# Report on 0164-the-draft-sheet-answered-blind-a-twelfth-time.md

- started: 2026-12-18T10:42:30Z
- finished: 2026-12-18T10:46:20Z
- exit code: 0
- main before: 9f778c0 · main after: 550ce81
- permission mode: auto

## The agent's report

# Report: note 0164, blind session 12

## What happened
- **Merged** to `main` with a merge commit (`550ce81`), and both `main` and the branch are pushed. Branch: `work/0164-draft-blind-12`.
- **The blind answers' commit**, made alone and first: `b4836d8`. It holds only `checks/made/blind-12.json`.
- **Then:** `28d48a3` holds `compare-12.json` and one line in `BANK_STATUS.md` (counts only).
- **Before starting:** `BANK_STATUS.md` has a 0162 line and a 0163 line (checked by `grep -c` only). None of `blind-12`, `compare-12`, `blind-13` or `readers-12-13` was on `main`. Every subject line on `made/passages` and `made/questions` since `a94c4c8` names 0162 or 0163.

## Blindness
- Before the blind commit, I saw only the draft sheet's output. It showed passages, questions and choices, and nothing else, with 21 questions.
- I also read the code of `made-blind.ts`, to get the file's shape and the item labels.
- The start output of `check-made.ts` printed only unit ids, counts and likeness numbers. It showed no choice and no answer.
- Before the blind commit I opened no file of `made/`, no file of `checks/made/` (I only listed names with `git ls-tree`), no line of `BANK_STATUS.md`, no `scratch-0*` folder other than my own `scratch-0164/`, no past paper, nothing on `mailbox`, and no site.
- Nothing was opened by mistake.
- I read `BANK_STATUS.md` only after the blind commit, to add the new line. The run's prompt says to read that file first, but the note forbids it before the answers are committed, so I followed the note.

## Results
- **21 items on the draft sheet: 21 agree, 0 differ, 0 "not sure".** The compare ended with 0 and wrote `"sheet": "draft"`.
- No question differed or was "not sure", so no made question was opened after the compare.
- Two questions had a doubt that I settled and recorded in their `why`:
  - `made-2025-s3-q15-1`: gap 2 could also be argued.
  - `set 2, question 3`: choice (1) is close but stronger than the comparison needs.

## Checks
- **At the start:** `npm ci`, `npm run types`, `npm test` (16 files, 495 tests), `check-made.ts`, `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` all passed (exit 0).
- **The gate after the work:**
  - `npm run types` passed.
  - `npm test` gave 495 out of 495. I read its exit code, without a pipe.
  - The compare and all five checks ended with 0.
  - `git diff main -- checks/made/` shows only the two new files.
  - `git diff main --stat` shows only `blind-12.json`, `compare-12.json` and `BANK_STATUS.md`.
- No run failed at any point.
- **Not run:** nothing that the note named was skipped.

## Not done, by the note's design
- No unit was made "validated" or "active".
- Blind session 13 and the side-by-side of readings 12 and 13 are for the next note.

## What I need
Nothing.
