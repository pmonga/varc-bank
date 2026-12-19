# Report on 0251-the-set-2025-s2-p4-2-validated-and-active-the-old-p4-1-taken-out.md

- started: 2026-12-19T05:37:52Z
- finished: 2026-12-19T05:43:57Z
- exit code: 0
- main before: dbafaa23 · main after: 6cf0a265
- permission mode: auto

## The agent's report

# Report on note 0251: the set made-2025-s2-p4-2 validated and made active; the old set made-2025-s2-p4-1 taken out

## 1. Merged
Yes. The work is merged to `main` with a merge commit (`6cf0a265`), and both the branch and `main` are pushed. The commits on `work/0251-p4-2-active`:
- `f9b9b109`: the set validated (5 files).
- `c72ffe52`: the run of `made-active.ts` (5 files).
- `ab744e61`: the old set taken out (17 files).
- `b8dab89c`: the `BANK_STATUS.md` line.

## 2. Units made active
- **Made active:** the passage `made-2025-s2-p4-2` and the questions `made-2025-s2-q18-2`, `q19-2`, `q20-3` and `q21-2`.
- **What carried them:** blinds 32 and 33. I read `readers-32-33.json` by code: `all_agree` and `all_sure` are true on all 4 items.
- **How:** each unit got `status: "validated"`, version +1, today's date in `updated`, and one supervisor review entry for note 0251. `check-made` then ended with 0.
- **`made-active.ts`:**
  - `--dry` named only that set, with 5 files to write.
  - The real run wrote those same 5 files (the passage's `passage.json` and the questions' `metadata.json`), and no other file.
  - `--dry` run again afterwards showed no change.
- Nothing is left at "validated" or "draft".

## 3. The old set
Taken out with `git rm`: 17 files (1 passage and 4 questions). Git keeps them. Before the take-out I checked by code that:
- all 5 new units were "active";
- all 5 old units were "active";
- only `made-2025-s2-q18-1`, `q19-1`, `q20-1` and `q21-1` pointed to the passage `made-2025-s2-p4-1`.

Two places still name the old units, and I changed neither:
- the earlier records `checks/made/compare-10.json`, `compare-11.json` and `readers-10-11.json`;
- older lines in `BANK_STATUS.md`.

No check or test failed because of them.

## 4. Units active before
The other 45 units that were active before are untouched, and `check-made` still passes them; it looked at 46 units in all. No unit is "draft".

## 5. Counts by code
- **Made units now (`made-active.ts`, a set counts as one):** 46 active, 0 validated, 0 draft. That matches the note's expected count.
- **Files changed against `main` (`git diff main --stat`):** 23, all allowed by rule 7:
  - 5 files of the new set;
  - the 17 files of the old set;
  - `BANK_STATUS.md`.

## 6. Checks
**Start gate:** all passed.
- `npm ci`, `npm run types` and `npm test` (500 tests) passed.
- `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` each ended with 0.
- A bare run of `check-records` ended with 1 and asked for `--paper`, as it always does. The check per paper with `--solved` ended with 0 on all 24 papers.

**End gate:** all passed.
- `npm run types` passed.
- `npm test` passed with 500 tests, and again after the status line.
- `check-made` ended with 0.
- `made-active --dry`: no change.
- `check-records --solved`: 0 on all 24 papers.
- `made-blind.ts --draft` ran and its sheet has 0 items. The sheet was kept only in `scratch-0251/`, not in the repo.
- `check-notes` ended with 0, and again after the status line.
- `lists --check`, `pastpapers/check` and `check-copy` each ended with 0.

**No failing run.** Nothing was fetched, and no question's text or whole `metadata.json` was opened.

## What I need
Nothing.
