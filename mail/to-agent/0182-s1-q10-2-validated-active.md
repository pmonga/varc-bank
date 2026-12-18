# 0182 — The unit `made-2025-s1-q10-2` "validated" by rule, and made "active" in the same note

## Where this stands

Note 0177 made `made-2025-s1-q10-2` (a summary, standing alone), in place of `q10-1`. Note 0178 wrote its fact list: 9 claims, all true, none "make again". Blind sessions 18 and 19 answer the draft sheet (0180, 0181), and `checks/made/readers-18-19.json` sets them side by side.

The supervisor answered it before reading its record, and read its fact list (round 142): agree, sure.

**This note sets `"validated"` this one unit, if it meets `check-made.ts` rule 8, then runs `made-active.ts`, as the owner's word of 18 Dec, 1:22 pm says. It changes no code. It is note 0179 again, for this unit.**

**If 0181 is not on `main` (`checks/made/readers-18-19.json` exists, by `git ls-tree main checks/made/` only, and `BANK_STATUS.md` has a 0181 line, by `grep -c` only), stop and say so.** **If `readers-18-19.json` does not show, for this unit, the record and both blinds agreeing and both blinds sure, do not validate it: leave it `"draft"`, change nothing but `BANK_STATUS.md` (one line saying so), and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-records.ts` (as 0179 ran it: `--solved` on each paper), `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The unit, and only this one:** `made-2025-s1-q10-2`. The supervisor expects it to pass.
3. **Found by the check, not by hand.** As 0179 did: `status: "validated"`, `version` +1, `updated`. In its `metadata.json` `review`, one entry: by `"supervisor"`, note `"0182"`, on the date, what: `"validated: fact list holds no doubted claim; blinds 18,19 agree and sure; the supervisor's read"`. Then run `check-made.ts`. If it fails, put the unit back to `"draft"` as it was (version and review too) and say which part of the rule it fails. Never change a blind file, a compare, a fact list, an answer or the code to make a unit pass.
4. **Then made active, by the program.** `npx tsx scripts/bank/made-active.ts --dry` first: it should name exactly this one unit and no other. Then run it for real. It writes the owner's entry with note `"0143"` (the program's own constant): leave that as it is. If it refuses the unit, it stays `"validated"`: name the part it fails. Run `--dry` again after: no change.
5. **The units already active** (22 units) are not touched. Say that the check still passes them.
6. **Change nothing else.** Only this unit's `metadata.json` (and any other file of the unit `made-active.ts` itself writes; name it) and `BANK_STATUS.md`. No made text, choice, answer, solution, fact list, brief, `checks/` file, past record, list, note, key, code, test, `made/RULES.md`, `docs/` page, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0182/`, never in `/tmp`. Run `tsx` from the repo root.
7. **Do not open or print a made question's text for this.** The check's output, the readers file and the blind files' `answer` and `sure` are enough. Count the draft sheet's items by code; print none of its lines (note 0179 printed some by mistake; do not).
8. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.**

## The work

Branch `work/0182-s1-q10-2-validated-active`, cut from `main`. One commit for the `"validated"` change; one for the run of `made-active.ts`; then `BANK_STATUS.md` (one line, counts only: units made active by this note; made units active, validated, draft in all).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` prints no change; `check-records.ts` as in rule 1 ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds no item (say the count; do not save the sheet in the repo; if the program will not run on an empty sheet, say so, it is not a fault of this note); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 6's files; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The unit made `"active"`, with the blinds that carried it; or, if left `"validated"` or `"draft"`, the rule part.
3. That the 22 units active before still pass, and which units are still `"draft"`.
4. Counts by code: made units active, validated, draft; files changed.
5. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
