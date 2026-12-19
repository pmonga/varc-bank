# 0258 — The set `made-2025-s3-p3-2` "validated" by rule and made "active"; the old set `made-2025-s3-p3-1` taken out

## Where this stands

The set `made-2025-s3-p3-2` was made from the loosened brief (0252, 0253), got its fact list (0254), had its fourth question made again as `made-2025-s3-q20-3` (0255), and was answered blind twice on that text (0256, 0257). `checks/made/readers-34-35.json` sets them side by side: on all 4 items the record and both blinds agree, and both are sure. The supervisor read each merge and the fact list: sound. By the owner's pace (19 Dec), two blind readings are enough: no further blind is run.

**Validated and made active by this note (the supervisor expects all to pass):**
- **The set `made-2025-s3-p3-2`:** its passage and `made-2025-s3-q17-2`, `q18-2`, `q19-2`, `q20-3`.

**The old set replaced (the owner's side, entry 13: the passage made again on another walk of life):** once the new set is `"active"`, the old set is taken out: the passage `made-2025-s3-p3-1` and its questions `made-2025-s3-q17-1`, `q18-1`, `q19-1`, `q20-1`.

**If 0257 is not on `main` (`git ls-tree main checks/made/` lists `readers-34-35.json`, and `BANK_STATUS.md` has a 0257 line, by `grep -c` only), stop and say so.** **If `readers-34-35.json` does not show, for every one of the four questions, the record and both blinds agreeing and both blinds sure (its `all_agree` and `all_sure` fields, read by code), do not validate the set: leave it all `"draft"` and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-records.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **These units, and only these** (the list above).
3. **Found by the check, not by hand.** As 0242 did: the passage and each question, `status: "validated"`, `version` +1, `updated`. In each question's `metadata.json` `review`, one entry: by `"supervisor"`, note `"0258"`, on the date, what: `"validated: fact list holds no doubted claim; blinds 34,35 agree and sure; the supervisor's read"`. Then run `check-made.ts`. If any part fails, put the whole set back to `"draft"` as it was (version and review too) and say which part of the rule it fails. Never change a blind file, a compare, a fact list, an answer or the code to make a unit pass.
4. **Then made active, by the program.** `npx tsx scripts/bank/made-active.ts --dry` first: it should name exactly the five units you validated and no other. Then run it for real. It writes the owner's entry with the program's own note constant: leave that as it is. If it refuses a unit, the set stays `"validated"`: name the part it fails. Run `--dry` again after: no change.
5. **The old set taken out, only after rule 4.** If the passage `made-2025-s3-p3-2` and all four of its questions are now `"active"`, take out `made/passages/made-2025-s3-p3-1/` and `made/questions/made-2025-s3-q17-1/`, `q18-1/`, `q19-1/`, `q20-1/` (all their files) by `git rm`. Git keeps them. Confirm by code first that each old unit is `"active"`, and that the four questions point to the passage `made-2025-s3-p3-1` and no other question does. If the new set is not all active, leave the old set as it is and say so. **If, after the take-out, a check or a test fails because something still names an old unit (a note, a list, a test), put the whole old set back, leave it active, and say what names it.** Do not change an earlier `checks/made/` file: those are a record of what was read then.
6. **Every other unit is not touched:** the 46 units active now (a set counts as one), but the old set taken out. Say that the check still passes the active ones.
7. **Change nothing else.** Only these units' `passage.json` and `metadata.json` (and any other file of a unit `made-active.ts` itself writes; name it), the old set taken out, and `BANK_STATUS.md`. No made text, choice, answer, solution, fact list, brief, `checks/` file, past record, list, note, key, code, test, `made/RULES.md`, `docs/` page, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0258/`, never in `/tmp`. Run `tsx` from the repo root.
8. **Do not open or print a made question's text, or a whole `metadata.json`, for this.** The check's output, the readers file's agree and sure fields, and the blind files' `sure` are enough. To place the review entry, read the `review` field only, by code. Read `BANK_STATUS.md` by `grep -c` only, and add your line without printing the file.
9. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.**

## The work

Branch `work/0258-p3-2-active`, cut from `main`. One commit for the `"validated"` changes; one for the run of `made-active.ts`; one for the old set taken out; then `BANK_STATUS.md` (one line, counts only: units made active by this note; units taken out; made units active, validated, draft in all).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` prints no change; `npx tsx scripts/bank/check-records.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds only units left `"draft"` (expected 0 items; say the count; do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; merge to `main` with a merge commit; push.

Expected after, as `made-active.ts` counts (a set as one): 46 active, 0 validated, 0 draft (46 active + 1 draft before; the new set made active, the old set taken out). The old set is 17 files: say the count.

## In your report

1. Merged or not; the commits.
2. Each unit made `"active"`, with the blinds that carried it; any left `"validated"` or `"draft"`, with the rule part.
3. The old set: taken out or not, and why.
4. That the units active before still pass; which units are still `"draft"`.
5. Counts by code: made units active, validated, draft; files changed.
6. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
