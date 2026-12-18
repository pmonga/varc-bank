# Report on 0093-the-learning-notes-of-m-stated-detail-answered-blind.md

- started: 2026-12-18T02:09:14Z
- finished: 2026-12-18T02:14:17Z
- exit code: 0
- main before: 989267a · main after: 989267a
- permission mode: auto

## The agent's report

# Report: note 0093, blind answers and compare for the notes of M-stated-detail

**Not merged.** The work is done and pushed on `work/0093-notes-blind-stated-detail`, but one test fails, so `main` is unchanged.

## 1. Commits (on the branch)
- **Blind answers, alone and first:** `43f99e0`, the three files `checks/notes/<skill>-blind.json`.
- `a03775b`: the tests.
- `59ea595`: the compare (`notes-blind.ts --compare`) and the rule 9 check in `check-notes.ts`, numbered there as rule 13.
- `6cfad39`: `compare.json`, and the three statuses set to `"validated"`.
- `e714a11`: the `BANK_STATUS.md` line.

## 2. Kept blind
- Before the blind commit I saw only the output of `notes-blind.ts --skill` for each skill, plus the source of `notes-blind.ts`.
- I did not open:
  - `study/notes/`
  - `check-notes.ts` or its tests
  - the made-up notes
  - the 0092 diffs or report
- The start run of `check-notes.ts` went to `/dev/null`, unread.
- The sheets showed only the order, passage, question and choices.
- Nothing was opened by mistake.

## 3. Totals
12 items: 12 agree, 0 differ, 0 "not sure".

## 4. Items that differ or were not sure
None.

## 5. Status of each note (on the branch)
`S-locate-and-read`, `S-untangle-stem` and `S-eliminate` are each `"validated"`. Only the status line changed. On `main` all three are still `"draft"`, because the branch is not merged.

## 6. Tests
- **Count:** 306 → 332 (26 new in `tests/notes-compare.test.ts`).
- **The new tests:** rows and totals; a blind file with a fault (missing or doubled item, bad answer, sure or doubt, eight words of a past text or of the note's own passage); the validated rule (no blind file, no compare, an item that differs, an item not sure, a stale compare, a compare edited by hand).
- **Before the code:** all 26 failed.
- **One test mended:** the 0092 test "draft passes, and so does validated". It now passes `validated` only when a blind file agrees on every item, is sure, and has been compared. Nothing was loosened or removed.

## 7. Checks
- **Pass (end with 0):**
  - `npm run types`
  - `notes-blind.ts --compare`
  - `check-notes.ts`
  - `pastpapers/check.ts`
  - `check-copy.ts`
  - `lists.ts --check`
- **`git diff main --stat`:** shows only the files rule 12 allows.
- **Fails:** `npm test`, 331 of 332 pass. The failing test is `tests/for-the-reader.test.ts` (note 0087). It requires `docs/For_the_reader.md` to name every kind of file in `checks/`, and the page does not name the three new blind files.
- **Will fail next:** `checks/notes/compare.json` will also be tested against the section for a paper's `compare.json`, whose fields are different.

## What is not done
- **The merge.** Rule 12 forbids touching `docs/For_the_reader.md` and `tests/for-the-reader.test.ts`. The gate needs `npm test` to pass. Both cannot hold in this note, so I stopped before merging.

## What I need
A ruling or a note that lets two more files change on this branch:
- `tests/for-the-reader.test.ts`: add a kind for `<skill>-blind.json`, and one for `checks/notes/compare.json`, kept apart from a paper's `compare.json`.
- `docs/For_the_reader.md`: a section for each of the two, naming their fields.

The test still demands every field be named; nothing in it is loosened. After that the branch can be merged as it stands.
