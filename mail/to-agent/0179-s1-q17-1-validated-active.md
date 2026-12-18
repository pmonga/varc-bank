# 0179 — The unit `made-2025-s1-q17-1` "validated" by rule, and made "active" in the same note

## Where this stands

Note 0172 made the standalone `made-2025-s1-q17-1`. Note 0173 wrote its fact list. Blind sessions 16 and 17 answered the draft sheet (0175, 0176), and `checks/made/readers-16-17.json` sets them side by side: on this question the record and both blinds agree, and both are sure.

The supervisor answered it blind before reading its record, and read its fact list (rounds 139 and 140).

`made-2025-s1-q10-1` was read the same way, but its fact list marks one claim "make again"; notes 0177 and 0178 make it again as `made-2025-s1-q10-2`. **Neither of those two is touched here.**

**This note sets `"validated"` this one unit, if it meets `check-made.ts` rule 8, then runs `made-active.ts`, as the owner's word of 18 Dec, 1:22 pm says. It changes no code. It is note 0174 again, for one standalone.**

**If 0176 is not on `main` (`checks/made/readers-16-17.json` exists, by `git ls-tree main checks/made/` only, and `BANK_STATUS.md` has a 0176 line), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-records.ts` (as 0174 ran it: `--solved` on each paper), `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The unit, and only this one:** `made-2025-s1-q17-1`. The supervisor expects it to pass.
3. **Found by the check, not by hand.** As 0174 did: `status: "validated"`, `version` +1, `updated`. In its `metadata.json` `review`, one entry: by `"supervisor"`, note `"0179"`, on the date, what: `"validated: fact list holds no doubted claim; blinds 16,17 agree and sure; the supervisor's read"`. Then run `check-made.ts`. If it fails, put the unit back to `"draft"` as it was (version and review too) and say which part of the rule it fails. Never change a blind file, a compare, a fact list, an answer or the code to make a unit pass.
4. **Other draft units stay `"draft"`.** `made-2025-s1-q10-1` (if still there) and `made-2025-s1-q10-2` (if 0177 has merged) are not touched.
5. **Then made active, by the program.** `npx tsx scripts/bank/made-active.ts --dry` first: it should name exactly this one unit and no other. Then run it for real. It writes the owner's entry with note `"0143"` (the program's own constant): leave that as it is. If it refuses the unit, it stays `"validated"`: name the part it fails. Run `--dry` again after: no change.
6. **The units already active** (21 units) are not touched. Say that the check still passes them.
7. **Change nothing else.** Only this unit's `metadata.json` (and any other file of the unit `made-active.ts` itself writes; name it) and `BANK_STATUS.md`. No made text, choice, answer, solution, fact list, brief, `checks/` file, past record, list, note, key, code, test, `made/RULES.md`, `docs/` page, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0179/`, never in `/tmp`. Run `tsx` from the repo root.
8. **Do not open a made question's text for this.** The check's output, the readers file and the blind files' `answer` and `sure` are enough.
9. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.**

## The work

Branch `work/0179-s1-q17-1-validated-active`, cut from `main`. One commit for the `"validated"` change; one for the run of `made-active.ts`; then `BANK_STATUS.md` (one line, counts only: units made active by this note; made units active, validated, draft in all).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` prints no change; `check-records.ts` as in rule 1 ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds only the draft units left (expected: 1 item, `made-2025-s1-q10-2`, if 0177 has merged; say the count either way; do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The unit made `"active"`, with the blinds that carried it; or, if left `"validated"` or `"draft"`, the rule part.
3. That the 21 units active before still pass, and which units are still `"draft"`.
4. Counts by code: made units active, validated, draft; files changed.
5. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
