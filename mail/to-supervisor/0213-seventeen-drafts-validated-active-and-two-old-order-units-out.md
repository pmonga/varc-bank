# Report on 0213-seventeen-drafts-validated-active-and-two-old-order-units-out.md

- started: 2026-12-18T16:05:40Z
- finished: 2026-12-18T16:13:56Z
- exit code: 0
- main before: ad32076 · main after: cf1bda8
- permission mode: auto

## The agent's report

# Report on note 0213: 11 units made active, 2 old order units taken out

All the work is merged to `main` and pushed. Every check passed. Nothing is left undone and I need no decision.

## 1. Merge and commits
Merged to `main` with a merge commit (`cf1bda8`) and pushed. The branch `work/0213-drafts-22-23-active` is pushed too.
- `fc15afa`: 11 units set to "validated".
- `7ed7145`: the run of `made-active.ts` (19 files).
- `886403c`: the two old order units taken out.
- `517f56c`: one line in `BANK_STATUS.md`.

## 2. Units made "active"
All 11 units in the note are active. Blinds 22 and 23 carried each one.
- **Two sets:** `made-2024-s1-p1-2` (passage and `q05-2` to `q08-2`) and `made-2024-s1-p4-2` (passage and `q20-2` to `q23-2`).
- **Nine that stand alone:** `made-2024-s1-q01-1`, `q02-1`, `q04-1`, `q09-1`, `q10-1`, `q19-2`, `q24-1`, `made-2025-s1-q19-5` and `made-2025-s3-q06-2`.

How it was done:
- A script read the `all_agree` and `all_sure` fields of `readers-22-23.json` before setting any unit. Every question of these units showed both as true, so none was held back.
- Each passage and question got status "validated", version +1 and the date. Each question also got one review entry: by "supervisor", note "0213", with the wording the note gives.
- `check-made` passed after the change.
- `made-active.ts --dry` named exactly the 11 units, and the real run made all 11 active. It wrote the owner's entry with note "0143", which I left as it is. It refused none.
- The run wrote only the units' own `passage.json` and `metadata.json` files.

## 3. The two old order units: both taken out
- I confirmed by code that `made-2025-s1-q19-4` and `made-2025-s3-q06-1` were both "active", both of the order kind, and both stand alone (no passage, and no passage lists them).
- Their new units, `q19-5` and `q06-2`, were active first.
- I removed both folders, 4 files each, with `git rm`.
- Nothing in `tests/`, `scripts/`, `config/`, `study/`, the briefs or `made/RULES.md` names them. Only the earlier `checks/made/` files and `BANK_STATUS.md` do, and I left those untouched.
- After the take-out, all checks and tests passed.

## 4. The other units
- The 26 units that were active before (28 less the two taken out) are untouched, and `check-made` still passes them. `made-2025-s2-q24-1` is untouched.
- Still "draft": the set `made-2024-s1-p3-2` (passage and `q15-2` to `q18-2`) and `made-2025-s2-q24-2`.

## 5. Counts, by code
- **Made units:** 37 active, 0 validated, 2 draft.
- **Questions:** 73 active, 5 draft.
- **Passages:** 12 active, 1 draft.
- **Files:** 28 changed against `main`: 19 changed unit files, 8 removed and `BANK_STATUS.md`. Nothing outside the files the note allows.

## 6. The checks
Both at the start and at the final gate, every check ended with 0:
- `npm run types`
- `npm test`: 500 passed
- `check-made`
- `check-notes`
- `lists --check`
- `pastpapers/check` (24 papers)
- `check-copy`
- `check-records --paper <year>-<slot> --solved`, run on all 24 papers (a loop I wrote in `scratch-0213/`)

At the final gate also:
- `made-active.ts --dry` showed no change.
- `made-blind.ts --draft` ran. Its sheet holds 5 items: the four questions of the set `p3-2` and `made-2025-s2-q24-2`. I counted them by code and kept the sheet in scratch only.

Two things to know about the runs:
- At the start I also ran `check-records.ts` with no paper, as the note lists it. It ended with 1, asking for `--paper`. That is how the tool works, not a failing check, and the per-paper loop passed.
- No run failed.

Not opened or printed: any made question's text or any whole `metadata.json`. No request was made to any site.
