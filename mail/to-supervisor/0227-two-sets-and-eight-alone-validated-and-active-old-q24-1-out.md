# Report on 0227-two-sets-and-eight-alone-validated-and-active-old-q24-1-out.md

- started: 2026-12-19T01:08:54Z
- finished: 2026-12-19T01:14:26Z
- exit code: 0
- main before: fd63d222 · main after: 89e302c7
- permission mode: auto

## The agent's report

# Report: note 0227

## 1. Merged
Yes. Branch `work/0227-drafts-24-25-active` was merged to `main` with a merge commit (`89e302c7`), and both are pushed. The commits:
- `2195d55d`: 18 files marked `"validated"`
- `ae16cede`: the run of `made-active.ts` (18 files)
- `3719c6ca`: the old unit taken out
- `2eafb956`: the `BANK_STATUS.md` line

Before starting: 0225 is on `main`. `readers-24-25.json` is in `checks/made/`, and `BANK_STATUS.md` has a 0225 line (checked with `grep -c`). `git status` showed no work left behind, only the untracked `scratch-*` folders.

## 2. Units made active
All of them were carried by blinds 24 and 25. For all 16 questions, `all_agree` and `all_sure` are true in the readers file (read by code).
- **Set `made-2024-s1-p3-3`:** its passage and q15-3, q16-4, q17-3, q18-3.
- **Set `made-2024-s2-p1-1`:** its passage and q01-1, q02-1, q03-1, q04-1.
- **The eight that stand alone:** `made-2024-s2-q05-1`, `q15-1`, `q16-1`, `q17-1`, `q22-1`, `q23-1`, `q24-1`, and `made-2025-s2-q24-3`.

How it went:
- Each file got `status` set to `"validated"`, `version` 1 to 2, and `updated` set to 2026-12-19. Each question also got one `review` entry by the supervisor, note 0227, worded as the note asks.
- `check-made.ts` then passed.
- `made-active.ts --dry` named exactly these 10 units and no other. The real run made all 10 active and refused none. A second `--dry` showed no change.
- `made-active.ts` wrote only these units' `passage.json` and `metadata.json`, no other file.
- No unit was left `"validated"` or `"draft"`.

## 3. The old unit
`made/questions/made-2025-s2-q24-1/` is taken out with `git rm` (4 files).
- Before that I confirmed by code that it was `"active"`, an order question, with no passage field, and named by no passage. The new `q24-3` was `"active"`.
- After the take-out, every check and test passed.
- It is still named in a few files, but none of them broke a check:
  - the existing lines of `BANK_STATUS.md`
  - the earlier records `checks/made/compare-10.json`, `compare-11.json` and `readers-10-11.json`, which I did not touch.

## 4. Units active before
None of the 37 units already active was touched. With the one taken out, 36 remain, and `check-made.ts` passes all of them. No unit is still `"draft"`.

## 5. Counts (from `made-active.ts --dry`)
- Made units: 46 active, 0 validated, 0 draft, as the note expected.
- `git diff main --stat` on the branch showed 23 files:
  - 2 `passage.json` and 16 `metadata.json`
  - the 4 files of the unit taken out
  - `BANK_STATUS.md`

## 6. Checks
**At the start:**
- `npm ci`, `npm run types` and `npm test` (500 of 500) passed.
- `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` ended with 0.
- `check-records`: the bare run ends with 1 and asks for `--paper`, as it always does. Run with `--paper <paper> --solved` for each of the 24 papers, all end with 0.

**The gate (on the branch, after all four commits):**
- `npm run types` passed, and `npm test` passed 500 of 500.
- `check-made` ended with 0.
- `made-active --dry` showed no change.
- `check-records` with `--solved` ended with 0 on all 24 papers.
- `made-blind.ts --draft` ended with 0, and its sheet holds 0 items. It was saved only in `scratch-0227/`.
- `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0.

**Not run:** I did not run the checks again on `main` after the merge. Its content is the same as the branch's.

No run failed. No request went to any site.

## Not done / need
Nothing.
