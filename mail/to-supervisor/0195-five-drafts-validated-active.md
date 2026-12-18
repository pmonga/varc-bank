# Report on 0195-five-drafts-validated-active.md

- started: 2026-12-18T13:26:37Z
- finished: 2026-12-18T13:31:38Z
- exit code: 0
- main before: 1a8445f · main after: a73e3d3
- permission mode: auto

## The agent's report

# Report — note 0195: the five draft units made "validated", then "active"

**1. Merged.** The branch `work/0195-five-drafts-validated-active` is merged to `main` with a merge commit (`a73e3d3`). Both are pushed.
- `cda703e`: the five units set `"validated"`.
- `88ec733`: the `made-active.ts` run (5 files).
- `86d3d49`: `BANK_STATUS.md`, one line, counts only.

**2. All five units are now `"active"`.** In blinds 20 and 21 (`readers-20-21.json`), both blinds agree and both are sure on each unit.
- `made-2025-s2-q05-1`
- `made-2025-s2-q06-2`
- `made-2025-s2-q22-1`
- `made-2025-s3-q06-1` (typed)
- `made-2025-s3-q14-1` (typed)

For each unit: status `"validated"`, version 1 → 2, and one review entry (by `"supervisor"`, note `"0195"`, on 2026-12-18, with the note's words). `check-made.ts` then ended with 0. `made-active.ts --dry` named exactly these five. The real run made them active and refused none. It wrote only their `metadata.json`, and its owner's entry (note `"0143"`) is left as written. `--dry` run again afterwards: 0 to make active. No unit is left `"validated"` or `"draft"`.

**3.** `check-made.ts` still passes the 23 units that were active before (28 units checked, "all checks pass"). No unit is still `"draft"`.

**4. Counts (from `made-active.ts`):** 28 active, 0 validated, 0 draft. Files changed against `main`: 6 (the five `metadata.json` files and `BANK_STATUS.md`). No other file changed.

**5. Checks.** I ran each check at the start and again at the gate. Every run ended with 0 and none failed, so nothing was rerun.
- `npm ci`, `npm run types`: 0.
- `npm test`: 0, 500 of 500 tests passed (16 files). Its exit code was read from a log, not through a pipe.
- `check-made.ts`: 0.
- `check-records.ts --solved` on each of the 24 papers: all 0.
- `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts`, `pastpapers/check-copy.ts`: 0.
- `made-blind.ts --draft`: ran and ended with 0. Its sheet holds 0 items and was kept in `scratch-0195/` only, not in the repo.

**Not run, and one slip:**
- I did not open any made question's text or a whole `metadata.json`. I did not open the draft sheet's lines, and the sheet was empty in any case.
- One slip: when I printed the readers file's agree and sure fields, the blinds' nested answer fields came out in my own console as well. Nothing was saved and none of it is in any file, commit or this report.

**Needs:** nothing.
