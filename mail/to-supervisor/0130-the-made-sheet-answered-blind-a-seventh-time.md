# Report on 0130-the-made-sheet-answered-blind-a-seventh-time.md

- started: 2026-12-18T06:57:31Z
- finished: 2026-12-18T07:01:09Z
- exit code: 0
- main before: a564ec4 · main after: 294c7ea
- permission mode: auto

## The agent's report

# Report: note 0130, blind session 7

## What happened
- **Merged to `main` and pushed.** Merge commit `294c7ea` from `work/0130-made-blind-7`.
- **Commits:**
  - `e3bfc4a`: the blind answers (`checks/made/blind-7.json`). It was committed alone, before the compare.
  - `83dad16`: the compare (`checks/made/compare-7.json`).
  - `6a09e84`: one line in `BANK_STATUS.md`, counts only.
- I first checked that the 0129 line is in `BANK_STATUS.md`. It is. I read no other line of that file before the answers were committed.

## How I stayed blind
- Before the answers were committed, I saw only the sheet printed by `made-blind.ts` and the output of the start checks. `check-made.ts` printed only unit ids, likeness figures and counts: no choice and no answer.
- To learn the item labels and the shape of an entry, I read the code of `scripts/bank/made-blind.ts`. Its header names the fields `{item, answer, why, sure, doubt}`, so I did not open `blind-1.json`. That code is not on rule 2's list, and it holds no answer.
- Nothing under `made/` or `checks/made/` was opened before the commit. No earlier reading, no commit of notes 0095 to 0129, no past paper and nothing on the `mailbox` branch was opened. Nothing was opened by mistake.
- The sheet showed only passages, questions and choices. No web was used.
- After the compare, I opened only the `questions` lists of the four re-made passages, to map labels to ids. They hold ids only.

## Totals against the made answers
| | Items | Agree | Differ | Not sure |
|---|---|---|---|---|
| Whole sheet | 24 | 24 | 0 | 0 |
| The 16 questions of the four re-made sets (`made-2025-s1-p2-2`, `-p3-2`, `-p4-2`, `made-2025-s2-p1-4`) | 16 | 16 | 0 | 0 |

- **No item differs or is "not sure"**, so there is no question to list and no reason to open a made question under rule 8.
- For the order question (`made-2025-s1-q19-4`), I typed the answer as four digits with no separators. It matched the record.

## Checks
- **Before any change:** all passed.
  - `npm ci`, `npm run types`
  - `npm test`: 16 files, 456 tests passed
  - `check-made.ts`, `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts`, `pastpapers/check-copy.ts`: each ended with 0
- **Gate:** all passed.
  - `npm run types`: passed.
  - `npm test`: 456 passed. I read its exit code and count from a log file, never through a pipe.
  - The compare ended with 0. It also checks that no `why` or `doubt` holds eight words in a row of a made passage or question, a brief, or a past passage or question, and it found none.
  - The same five scripts ended with 0 again.
  - `git diff main -- checks/made/` shows only the two new files.
  - `git diff main --stat` shows only `BANK_STATUS.md`, `blind-7.json` and `compare-7.json`.
- No test run failed.
- **Not run:** no fetch and no request to any site. The side-by-side of readings 7 and 8 was not run; it belongs to the next note.

## Not done
- Blind session 8 and the side-by-side of 7 and 8. Per the note, these come later.
- No unit's status was changed.

## What I need
Nothing.
