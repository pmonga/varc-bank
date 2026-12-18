# Report on 0150-the-reader-page-names-the-sheet-field-and-0146-merged.md

- started: 2026-12-18T08:48:44Z
- finished: 2026-12-18T08:54:13Z
- exit code: 0
- main before: 3d6f48b · main after: 9b96e70
- permission mode: auto

## The agent's report

# Report on note 0150: the reader's page now names `sheet`, and 0146 is merged

Both preconditions held: `main` had neither `blind-10.json` nor `compare-10.json`, and `origin/work/0146-draft-blind-10` was at `66b491e`. Everything is merged to `main` and pushed (`9b96e70`).

## 1. Merge and commits
On `work/0150-reader-sheet-field`:
- `8d3acb5`: merge commit of `origin/work/0146-draft-blind-10`. `BANK_STATUS.md` conflicted with the lines of 0148 and 0149. I kept every line in note order (0146, 0148, 0149). 0146's line is word for word as 0146 wrote it.
- `ed90441`: the page's new line.
- `12d0505`: the `BANK_STATUS.md` line for 0150.
- `9b96e70`: merge into `main`, with a merge commit.

I deleted `work/0146-draft-blind-10` on `origin` after checking that `66b491e` is in `main`.

## 2. `npm test`
- On `main` before any change: 495 of 495 passed.
- After merging 0146, before the page's line: exit code 1. 494 passed and 1 failed, only in `tests/for-the-reader.test.ts`. The failing test is "knows every file of the records, and every path of each kind is named in its section". It received `made-compare: sheet` where it expected nothing.
- After the page's line: 495 of 495 passed. No test was changed.

## 3. The line added to the page
In the section for `checks/made/compare-<n>.json`:
- **`sheet`:** a string, closed: `draft` or `all`.
  - `draft` when the compare was of the draft sheet (`--draft`, note 0142): only the made sets whose passage is `"draft"`, and the standing-alone made questions whose metadata is `"draft"`.
  - `all` when the compare was of the sheet of every made unit.
  - A compare written before 0142 has no `sheet` and is read as `all`.
  - `made-blind.ts --readers` takes only compares of its own sheet.
- **Heading:** now also says "with `--draft` for the draft sheet, note 0142".

All of this is taken from `scripts/bank/made-blind.ts` (the code that writes and reads the field). Nothing else on the page changed. The page has no version or date line.

## 4. Rule 6: fields written by code that the page does not name
None. I read every program in `scripts/bank/` that writes into `checks/` against its section of the page:
- `made-blind.ts`: compare and readers files
- `compare.ts`
- `key-compare.ts`
- `for-a-person.ts`
- `notes-blind.ts`: `checks/notes/compare.json`

Every field each one writes is named, nested ones included. The other writers (`build.ts`, `key.ts`, `renumber.ts`, `made-active.ts`, `lists.ts`) do not write into `checks/`.

## 5. Checks
Each of these passed both at the start on `main` and in the final gate:

| Check | Result |
|---|---|
| `npm ci` (start only) | exit 0 |
| `npm run types` | exit 0 |
| `npm test` | 495 of 495 passed |
| `check-made.ts` | exit 0 |
| `check-notes.ts` | exit 0 |
| `lists.ts --check` | exit 0 |
| `pastpapers/check.ts` | exit 0 |
| `pastpapers/check-copy.ts` | exit 0 |

- `git diff main --stat` showed only `BANK_STATUS.md`, `docs/For_the_reader.md`, `checks/made/blind-10.json` and `checks/made/compare-10.json`.
- `git diff 66b491e -- checks/made/` is empty, so 0146's two files are unchanged by a byte.
- I did not run `npm test` again on `main` after the merge. `main` is the same tree as the branch I tested.
- No request was made to any site. Scratch files are in `scratch-0150/`.

## Not done, and what I need
Nothing is left undone, and I need nothing. Note 0147 can now be sent again.
