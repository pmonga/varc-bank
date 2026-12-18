# 0195 — The five draft units "validated" by rule, and made "active" in the same note

## Where this stands

Five made units stand at `"draft"`: `made-2025-s2-q05-1`, `made-2025-s2-q06-2`, `made-2025-s2-q22-1`, `made-2025-s3-q06-1` (typed), `made-2025-s3-q14-1` (typed). Each has its fact list (notes 0187, 0189, 0192), with no claim doubted and none "make again". Blind sessions 20 and 21 answer the draft sheet (0193, 0194), and `checks/made/readers-20-21.json` sets them side by side.

The supervisor answered each before reading its record, and read each fact list (rounds 147, 149, 151): all five agree, sure.

**This note sets `"validated"` each of the five units that meets `check-made.ts` rule 8, then runs `made-active.ts`, as the owner's word of 18 Dec, 1:22 pm says. It changes no code. It is note 0182 again, for five units.**

**If 0194 is not on `main` (`git ls-tree main checks/made/` lists `readers-20-21.json`, and `BANK_STATUS.md` has a 0194 line, by `grep -c` only), stop and say so.** **For each unit: if `readers-20-21.json` does not show the record and both blinds agreeing and both blinds sure, do not validate that unit: leave it `"draft"` and say so.** If none of the five qualifies, change nothing but `BANK_STATUS.md` (one line saying so).

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-records.ts` (as 0182 ran it: `--solved` on each paper), `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **These five units, and only these.** The supervisor expects all five to pass.
3. **Found by the check, not by hand.** As 0182 did, for each unit that qualifies: `status: "validated"`, `version` +1, `updated`. In its `metadata.json` `review`, one entry: by `"supervisor"`, note `"0195"`, on the date, what: `"validated: fact list holds no doubted claim; blinds 20,21 agree and sure; the supervisor's read"`. Then run `check-made.ts`. If a unit fails, put it back to `"draft"` as it was (version and review too) and say which part of the rule it fails. Never change a blind file, a compare, a fact list, an answer or the code to make a unit pass.
4. **Then made active, by the program.** `npx tsx scripts/bank/made-active.ts --dry` first: it should name exactly the units you validated and no other. Then run it for real. It writes the owner's entry with note `"0143"` (the program's own constant): leave that as it is. If it refuses a unit, that unit stays `"validated"`: name the part it fails. Run `--dry` again after: no change.
5. **The units already active** (23 units) are not touched. Say that the check still passes them.
6. **Change nothing else.** Only these units' `metadata.json` (and any other file of a unit `made-active.ts` itself writes; name it) and `BANK_STATUS.md`. No made text, choice, answer, solution, fact list, brief, `checks/` file, past record, list, note, key, code, test, `made/RULES.md`, `docs/` page, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0195/`, never in `/tmp`. Run `tsx` from the repo root.
7. **Do not open or print a made question's text, or a whole `metadata.json`, for this.** The check's output, the readers file's agree and sure fields, and the blind files' `sure` are enough. To place the review entry, read the `review` field only (by code), not the whole file (0182 printed a whole file by mistake; do not). Count the draft sheet's items by code; print none of its lines.
8. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.**

## The work

Branch `work/0195-five-drafts-validated-active`, cut from `main`. One commit for the `"validated"` changes; one for the run of `made-active.ts`; then `BANK_STATUS.md` (one line, counts only: units made active by this note; made units active, validated, draft in all).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` prints no change; `check-records.ts` as in rule 1 ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds no item, or only the units left `"draft"` (say the count; do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 6's files; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. Each unit made `"active"`, with the blinds that carried it; any left `"validated"` or `"draft"`, with the rule part.
3. That the 23 units active before still pass, and which units are still `"draft"`.
4. Counts by code: made units active, validated, draft; files changed.
5. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
