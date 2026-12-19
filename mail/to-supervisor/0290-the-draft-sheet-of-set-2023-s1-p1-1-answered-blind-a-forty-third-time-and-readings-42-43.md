# Report on 0290-the-draft-sheet-of-set-2023-s1-p1-1-answered-blind-a-forty-third-time-and-readings-42-43.md

- started: 2026-12-19T13:34:50Z
- finished: 2026-12-19T13:38:29Z
- exit code: 0
- main before: 9c52f5e6 · main after: 03a86647
- permission mode: auto

## The agent's report

# Report: note 0290, blind session 43 and readings 42 and 43 side by side

## 1. What happened
The work is merged to `main` with a merge commit (`03a86647`), and both the branch `work/0290-draft-blind-43` and `main` are pushed.

- **Blind answers, committed alone and first:** `8f45c1c4` (`checks/made/blind-43.json`).
- **Then:** `8a26d65e` (the compare, `compare-43.json`), `f8782834` (the side by side, `readers-42-43.json`) and `d03367c7` (the one `BANK_STATUS.md` line, counts only).

The starting checks held:
- 0289 is on `main`: `blind-42.json` and `compare-42.json` are listed, and `grep -c` found 1 line for 0289.
- No `blind-43.json`, `compare-43.json` or `readers-42-43.json` was there yet.
- No commit since `9c52f5e6` touches `made/passages` or `made/questions`.

## 2. Staying blind
Nothing named in rule 2 was opened before the blind answers were committed, and nothing was opened by mistake.
- For the answers I saw only the output of `made-blind.ts --draft`. I saved it to `scratch-0290/` and counted its lines by code before reading it.
- I read only the code of `made-blind.ts`, for the file's shape and the item labels. I opened no blind file.
- I did not read any line of `BANK_STATUS.md`, although `CLAUDE.md` says to read it first; the note forbids it. I only counted its lines and checked its last byte, then appended my line with `>>`.
- No web and no site.

The sheet held exactly 4 items: one set and its 4 questions. It showed only the passage, the questions' text and their choices.

`check-made` printed unit ids and likeness figures only: no choice or answer, no claim to be made again, no unit without facts.

Before committing, I checked my whys against the sheet for runs of eight words: there were 0. The compare's own eight-words test also passed.

## 3. The draft sheet
4 items: 4 agree, 0 differ, 0 "not sure".

## 4. Readings 42 and 43, item by item
For `made-2023-s1-q01-1`, `q02-1`, `q03-1` and `q04-1`, the record, reading 42 and reading 43 all agree, and both readers were sure. Nothing parts and no reader was unsure, so rule 9 did not apply and I opened no made file afterwards either.

## 5. Checks
| Check | Before | After |
|---|---|---|
| `npm run types` | 0 | 0 |
| `npm test` | exit 0, 510/510 tests, 16 files | exit 0, 510/510 tests, 16 files |
| `check-made.ts` | 0 | 0 |
| `check-notes.ts` | 0 | 0 |
| `lists.ts --check` | 0 | 0 |
| `pastpapers/check.ts` | 0 | 0 |
| `pastpapers/check-copy.ts` | 0 | 0 |

`npm ci` also ended with 0. The compare ended with 0, and so did the side by side.

- `git diff main -- checks/made/` showed only the three new files.
- `git diff main --stat` showed only those three files and `BANK_STATUS.md`.
- No run failed.

**Not run:** no fetch and nothing else beyond the note.

## What is not done
The set `made-2023-s1-p1-1` stays "draft". Validating it is a later note, after the supervisor's read. My scratch files are in `scratch-0290/`, untracked.

## What I need
Nothing.
