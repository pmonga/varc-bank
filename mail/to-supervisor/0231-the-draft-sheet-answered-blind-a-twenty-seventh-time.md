# Report on 0231-the-draft-sheet-answered-blind-a-twenty-seventh-time.md

- started: 2026-12-19T01:57:25Z
- finished: 2026-12-19T02:00:10Z
- exit code: 0
- main before: ad398c3c · main after: bcd8fb7d
- permission mode: auto

## The agent's report

# Report on note 0231: blind session 27, and readings 26 and 27 side by side

## 1. What happened
I merged `work/0231-draft-blind-27` into `main` with a merge commit (`bcd8fb7d`) and pushed both the branch and `main`.
- **Blind answers:** `3babe406`. Committed first, alone, with only `checks/made/blind-27.json`.
- **Compare and side by side:** `29a3d7b9`. Adds `compare-27.json` and `readers-26-27.json`.
- **Status:** `2e45cc70`. One counts-only line in `BANK_STATUS.md`.

I made no made unit "validated" or "active". I changed no made file and no earlier file of `checks/made/`.

## 2. Keeping blind
Before the blind commit I opened only:
- `CLAUDE.md` (in my context).
- The draft sheet, saved in `scratch-0231/`.
- The lines of `made-blind.ts` that give the shape of the answers and the sheet's labels.
- The output of `check-made.ts`, which showed only unit ids, likeness scores and counts. It showed no choice or answer, and no unit holding a claim to be made again or having no facts.

My gate checks used only `git ls-tree` file names, `grep -c` on `BANK_STATUS.md`, and the subject lines from `git log --format=%s`. The only subject line since `f1ec68c4` on made passages or questions is 0229's.

I read no line of `BANK_STATUS.md` until after the blind commit, though `CLAUDE.md` says to read it first; the note forbids it before then. I used no web. Nothing was opened by mistake.

The sheet held exactly 4 items: one set of a passage and four questions. It showed only the passage, the question text and the choices.

## 3. The compare
4 items on the draft sheet: 4 agree, 0 differ, 0 not sure. The compare ended with 0.

## 4. Readings 26 and 27
For all 4 items, the record, reading 26 and reading 27 agree, and both readings are sure. The side by side gives: items 4, all agree and sure 4, part 0, not sure 0. It ended with 0. No item parted and no reader was unsure, so I opened no made question afterwards.

## 5. Checks
| Check | Before | After |
|---|---|---|
| `npm ci` | 0 | not rerun |
| `npm run types` | 0 | 0 |
| `npm test` | 500 passed of 500, exit 0 | 500 passed of 500, exit 0 |
| `check-made.ts` | 0 | 0 |
| `check-notes.ts` | 0 | 0 |
| `lists.ts --check` | 0 | 0 |
| `pastpapers/check.ts` | 0 | 0 |
| `pastpapers/check-copy.ts` | 0 | 0 |

- No run failed.
- Before committing, I ran my own script over the whys against the sheet: no run of eight words in a row. The compare's own test of this also passed.
- `git diff main -- checks/made/` showed only the three new files.
- `git diff main --stat` showed only those three files and `BANK_STATUS.md`.
- Not run: nothing the note names was skipped.

## What is not done
Validating `made-2025-s1-p3-3` is left to a later note, after the supervisor's read, as the note says.

## What I need
Nothing.
