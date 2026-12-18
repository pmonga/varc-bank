# Report on 0151-the-draft-sheet-answered-blind-an-eleventh-time-again.md

- started: 2026-12-18T08:54:17Z
- finished: 2026-12-18T09:01:03Z
- exit code: 0
- main before: 9b96e70 · main after: 7f0fbcb
- permission mode: auto

## The agent's report

# Report: note 0151, blind session 11 on the draft sheet, and readings 10 and 11 side by side

## 1. What happened
The work is merged to `main` with a merge commit (`7f0fbcb`). Both `main` and `work/0151-draft-blind-11` are pushed.
- `0cd7582`: the blind answers, committed on their own (`checks/made/blind-11.json`).
- `bd662ec`: `compare-11.json` and `readers-10-11.json`, both written by `made-blind.ts`.
- `55d297e`: one line in `BANK_STATUS.md`, counts only.

The three checks before starting all passed:
- `blind-10.json` and `compare-10.json` are on `main` (found by `git ls-tree`).
- `BANK_STATUS.md` has a 0150 line (`grep -c` gave 1).
- No 11 file or `readers-10-11.json` existed yet, and no commit after `7eff152` touches `made/passages` or `made/questions`.

## 2. Staying blind
Before the blind answers were committed, I opened nothing that rule 2 forbids. For my answers I used only two things:
- the output of `made-blind.ts --draft`. It showed only passages, questions and choices.
- the code of `made-blind.ts`, to get the shape of the file.

How I kept to it:
- I listed `checks/made/` by `git ls-tree` only.
- I found the 0150 line in `BANK_STATUS.md` with `grep -c` only.
- `check-made.ts` printed only unit ids.

After the side by side, and as rule 9 allows, I read the readers row and blind 10's doubt for `made-2025-s2-q23-2`. I did not need to open the made question itself. Nothing was opened by mistake.

## 3. The draft sheet
- 7 items.
- My answers agree with the record on all 7. None differ.
- I marked none "not sure". On `made-2025-s2-q23-2` I marked "sure" but named a rival gap in the doubt.

## 4. Readings 10 and 11
- On 6 of the 7 questions, the record and both blinds agree and both blinds are sure.
- On all 7, the three answers agree.
- One question is "not sure": `made-2025-s2-q23-2`, the sentence to be placed. All three give the same answer, but blind 10 marked it "not sure". Both blinds named the same rival gap. In my view, the rival is tempting because of how a later sentence refers back to the bond. Both blinds turned it down because the sentence refers to a time span that the passage has not yet named at that gap.
- No answer was changed. Nothing is now "validated" or "active".

## 5. Checks
- **Before any change:** `npm ci`, `npm run types`, `npm test` (495 passed), `check-made.ts`, `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` all ended with 0.
- **After:**
  - The compare ended with 0, and the side by side ended with 0.
  - `npm run types` ended with 0.
  - `npm test` passed 495, run once before and once after the `BANK_STATUS.md` line.
  - The other five checks named above all ended with 0 again.
  - `git diff main -- checks/made/` showed only the three new files.
  - `git diff main --stat` showed only the files rule 11 allows.
- No run failed. Every check the note names was run.

**What is not done:** the validation, which the note leaves to a later note.
**What I need:** nothing.
