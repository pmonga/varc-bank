# 0169 — Eight units of CAT 2025 (slot 3, and `q23-3`) "validated" by rule, and made "active" in the same note

## Where this stands

Notes 0156, 0158 and 0159 made these units: `made-2025-s2-q23-3`; the sets `made-2025-s3-p1-1` (questions `made-2025-s3-q02-1` to `q05-1`), `made-2025-s3-p3-1` (`q17-1` to `q20-1`), `made-2025-s3-p4-1` (`q21-1` to `q24-1`); and four that stand alone: `made-2025-s3-q07-1`, `q08-1`, `q09-1`, `q15-1`. Notes 0157, 0162 and 0163 wrote their fact lists. Blind sessions 12 and 13 answered the draft sheet (0164, 0166), and `checks/made/readers-12-13.json` sets them side by side: on every one of these questions the record and both blinds agree, and both are sure.

The supervisor answered every one of these questions blind before reading its record, and read each fact list (rounds 127 to 135).

The set `made-2025-s3-p2-1` is not one of them: its fact list holds a claim to be made again, and 0167 takes it out and makes `made-2025-s3-p2-2`. That new set is `"draft"` and stays so.

**This note sets `"validated"` the units that meet `check-made.ts` rule 8, then runs `made-active.ts`, as the owner's word of 18 Dec, 1:22 pm says: a made unit is marked `"active"` in the same step it is validated. It changes no code. It is note 0155 again, for these units.**

**If 0166 is not on `main` (`checks/made/readers-12-13.json` exists, by `git ls-tree main checks/made/` only, and `BANK_STATUS.md` has a 0166 line), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-records.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The units, and only these (8):** the sets `made-2025-s3-p1-1`, `made-2025-s3-p3-1`, `made-2025-s3-p4-1` (each its passage and its four questions, whole); `made-2025-s3-q07-1`, `made-2025-s3-q08-1`, `made-2025-s3-q09-1`, `made-2025-s3-q15-1`; `made-2025-s2-q23-3`. The supervisor expects all eight to pass.
3. **Found by the check, not by hand.** For each unit, as 0155 did: its passage (a set's) and its questions, `status: "validated"`, `version` +1, `updated`. In each question's `metadata.json` `review`, one entry: by `"supervisor"`, note `"0169"`, on the date, what: `"validated: fact list holds no doubted claim; blinds 12,13 agree and sure; the supervisor's read"`. Then run `check-made.ts`. If it fails for a unit, put that unit back to `"draft"` as it was (version and review too) and say which part of the rule it fails, for which question. Never change a blind file, a compare, a fact list, an answer or the code to make a unit pass.
4. **`made-2025-s3-p2-2` (and its questions) stays `"draft"`.** It has had no blind reading. Do not touch it. If `made-2025-s3-p2-1` is still on `main`, do not touch it either, and say so.
5. **Then made active, by the program.** `npx tsx scripts/bank/made-active.ts --dry` first: it should name exactly the 8 units of rule 2 and no other. Then run it for real. It writes the owner's entry with note `"0143"` (the program's own constant): leave that as it is, do not change the code. A unit it refuses stays `"validated"`: name it with the part it fails. Run `--dry` again after: no change.
6. **The units already active** (12 units) are not touched. Say that the check still passes them.
7. **Change nothing else.** Only the files of the units of rule 2 (expected 20: three `passage.json`, seventeen `metadata.json`) and `BANK_STATUS.md`. No made text, choice, answer, solution, fact list, brief, `checks/` file, past record, list, note, key, code, test, `made/RULES.md`, `docs/` page, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0169/`, never in `/tmp`. Run `tsx` from the repo root.
8. **Do not open a made question's text for this.** The check's output, the readers file and the blind files' `answer` and `sure` are enough.
9. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.**

## The work

Branch `work/0169-slot-3-validated-active`, cut from `main`. One commit for the `"validated"` changes; one for the run of `made-active.ts`; then `BANK_STATUS.md` (one line, counts only: units made active by this note; made units active, validated, draft in all).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` prints no change; `npx tsx scripts/bank/check-records.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds only the draft units left (expected: the one set `made-2025-s3-p2-2`, 4 items, if 0167 has merged; do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. Each unit made `"active"`, by id, with the blinds that carried each question. Any left `"validated"` or `"draft"`, by id, with the rule part and question id.
3. That the 12 units active before still pass, and `made-2025-s3-p2-2` is still `"draft"`.
4. Counts by code: made units active, validated, draft; files changed.
5. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
