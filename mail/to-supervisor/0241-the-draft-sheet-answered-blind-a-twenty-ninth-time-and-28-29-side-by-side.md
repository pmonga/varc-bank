# Report on 0241-the-draft-sheet-answered-blind-a-twenty-ninth-time-and-28-29-side-by-side.md

- started: 2026-12-19T04:04:59Z
- finished: 2026-12-19T04:08:06Z
- exit code: 0
- main before: 66c215c4 · main after: 4abdfa73
- permission mode: auto

## The agent's report

# Report on note 0241: blind session 29, and readings 28 and 29 side by side

## What happened
Merged to `main` with a merge commit (`4abdfa73`), and both `main` and `work/0241-draft-blind-29` are pushed.
- **Blind answers, in their own commit first:** `c69a3f00` (`checks/made/blind-29.json`).
- **Compare, side by side and the `BANK_STATUS.md` line:** `42127610`.

## The checks the note asks for first
- 0240 is on `main`: `git ls-tree` lists `blind-28.json` and `compare-28.json`, and `grep -c` finds one 0240 line in `BANK_STATUS.md`.
- `blind-29.json`, `compare-29.json` and `readers-28-29.json` were not on `main` before this run.
- Since `d52ed7c4`, one commit touched `made/passages` or `made/questions`, and its subject names 0239.
- `git status` showed nothing left behind except the untracked `scratch-0*` folders, which I did not open.

## Keeping blind
- Before the blind answers were committed, I read only:
  - the draft sheet, printed by `made-blind.ts --draft`;
  - the code of `made-blind.ts`, for the shape of the blind file and the item labels;
  - names listed by `git ls-tree`, and the `grep -c` count on `BANK_STATUS.md`.
- I opened no made file, no file in `checks/made/`, no line of `BANK_STATUS.md`, no `scratch-0*` folder, no `work/` branch of another note, no history of `made/` and no mailbox. I read the `BANK_STATUS.md` lines only after the side by side was written.
- `check-made.ts` printed only unit ids and likeness numbers. It printed no choice or answer, no claim to be made again, and no unit without facts.
- Nothing was opened by mistake, and no site was reached.
- The draft sheet held exactly 4 items: one passage, four question texts with their choices, and nothing else.
- Before committing, a small script in `scratch-0241/` checked my whys against the sheet: 0 runs of eight words.

## The results
- **Compare 29:** 4 items, 4 agree, 0 differ, 0 not sure.
- **Side by side of 28 and 29:** the record, 28 and 29 agree on all four questions, `made-2025-s2-q01-6` to `q04-6`, and both blinds are sure on each. 0 part, 0 not sure.
- Since no reading parted and no reader was unsure, I opened no made question afterwards (rule 9).

## The checks
| Check | Before | After |
|---|---|---|
| `npm ci` | 0 | not rerun |
| `npm run types` | 0 | 0 |
| `npm test` | 0, 500 passed | 0, 500 passed |
| `check-made.ts` | 0 | 0 |
| `check-notes.ts` | 0 | 0 |
| `lists.ts --check` | 0 | 0 |
| `pastpapers/check.ts` | 0 | 0 |
| `pastpapers/check-copy.ts` | 0 | 0 |

- The compare and the side by side both ended with 0.
- `git diff main -- checks/made/` showed only the three new files. `git diff main --stat` showed those three plus `BANK_STATUS.md`.
- No run failed, and nothing in the gate was skipped.

## What is not done
- No made unit was changed. `made-2025-s2-p1-6` and its four questions are still `"draft"`, and validation is left to a later note, after the supervisor's read.

## What I need
Nothing.
