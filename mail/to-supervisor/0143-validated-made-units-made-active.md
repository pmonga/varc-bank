# Report on 0143-validated-made-units-made-active.md

- started: 2026-12-18T08:10:46Z
- finished: 2026-12-18T08:21:18Z
- exit code: 0
- main before: 006979b · main after: d11225b
- permission mode: auto

## The agent's report

# Report: note 0143, validated made units made active

All 9 validated made units are now `"active"`, and the work is merged to `main` and pushed.

## 1. Merge and commits
Branch `work/0143-made-active` was merged to `main` with a merge commit (`d11225b`). Both are pushed.
- `8968f32`: the tests (failing).
- `ee7e150`: the code and the pages.
- `72b5b2a`: the program's run on `made/` (only the 29 files).
- `b7111ef`: `BANK_STATUS.md`, one line.

## 2. Units made `"active"`
- **Sets:** `made-2025-s1-p1-3`, `made-2025-s1-p2-2`, `made-2025-s1-p3-2`, `made-2025-s1-p4-2`, `made-2025-s2-p1-5`.
- **Standing alone:** `made-2025-s1-q11-4`, `made-2025-s1-q16-3`, `made-2025-s1-q18-2`, `made-2025-s1-q19-4`.
- That is 29 files. A script compared each one with its last commit: only `status`, `version` (+1), `updated` and the one owner's review entry changed (0 files differ otherwise).
- None was left `"validated"`.

## 3. Counts, by code
- **Made units:** 9 active, 0 validated, 4 draft (the units 0140 made, still draft).
- **Past records:** 0 active out of 642 (566 validated, 76 solved). Past passages have no status, so none was checked.

## 4. Tests: 478 before, 495 after (17 added)
- **check-made:** (a) to (h), plus one test that messages name only ids and numbers.
- **made-active:** (k) to (o), plus one run from the command line.
- **check-records:** (i) and (j).
- All 23 new or mended tests failed before the change. For that run the new program was a stub that was never committed.

**Mended tests (none removed):**
- **The one the note names**, in `tests/check-made.test.ts`. Before, it asserted that `"active"` on a unit meeting the validated rule fails as "status is not draft or validated". Now it asserts that such a unit fails, per question, when it has no supervisor's entry. The "made must be written by AI" part is unchanged.
- **Also mended, because the new rule broke it:** "a status not draft" in `tests/check-made.test.ts`. It set a passage to `"active"`, which is now on the list. It now sets a word outside the list (`"held"`), with the same assertion. It passed both before and after the change.
- **Also mended:** the check-records loop in `tests/bank.test.ts`, cases (b,g) to (f,g). Before, they asserted that a past record `"active"` passes on the same terms as `"validated"`. Now the `"active"` cases assert that rule 9 is read as before, plus a failure saying a past record is never `"active"`. The `"validated"` cases are unchanged.

## 5. Where rule 7 applies
- **`scripts/bank/check-made.ts`:**
  - `STATUSES_MADE` now includes `"active"`.
  - Both status messages name the three statuses.
  - `blindProblems` takes the status it names.
  - There is a new `supervisorProblems`.
  - In `checkMade`, the rule 8 loop reads a unit as validated or active. It also returns each unit's status and the faults it would have as `"active"` (`units`). `made-active.ts` reads this, so the rule is not written a second time.
- **`scripts/bank/made-blind.ts`:** no change was needed. Its `isDraft` only takes `"draft"`, so active units are not on the draft sheet; the sheet still has 7 items.
- **Nothing else** under `scripts/bank/` reads made statuses.

The new program is `scripts/bank/made-active.ts`. After it writes, it runs `check-made.ts` again.

## 6. Checks
**At the start, all passed:**
- `npm ci`, `npm run types` and `npm test` (478).
- `check-made.ts`, `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts`.
- `check-records.ts` run bare ends with 1, because it asks for `--paper`. That is not a failing check. Run with `--solved` on all 24 papers, it ends with 0.

**At the gate, all passed:**
- `npm run types` ended with 0.
- `npm test` passed 495 of 495; its exit code was read from a log, not through a pipe.
- `check-made.ts` ended with 0, on the branch and again on `main`.
- `made-active.ts --dry` after the run: 0 units to change.
- Past records: 0 on all 24 papers.
- `made-blind.ts` ran, both the whole sheet and `--draft`.
- `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` each ended with 0.
- `git diff main --stat` shows only the files rule 9 allows.

**Failing runs:** none. **Not run:** nothing in the note was left out. No request was made to any site.

**Not done:** nothing. **Needed:** nothing.
