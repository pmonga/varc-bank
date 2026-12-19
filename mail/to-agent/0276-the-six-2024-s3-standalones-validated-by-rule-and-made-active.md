# 0276 — The six made questions of 2024 slot 3 that stand alone "validated" by rule and made "active"

## Where this stands

The six that stand alone were made from the briefs of 2024 slot 3 (0272), got their fact lists (0273), and were answered blind twice (0274, 0275). `checks/made/readers-40-41.json` sets them side by side: on all 6 items the record and both blinds agree, and both are sure. The supervisor read each merge and the fact lists: sound. By the owner's pace (19 Dec), two blind readings are enough: no further blind is run.

**Validated and made active by this note (the supervisor expects all to pass):**
- `made-2024-s3-q01-1`, `made-2024-s3-q06-1`, `made-2024-s3-q08-1`, `made-2024-s3-q18-1`, `made-2024-s3-q19-1`, `made-2024-s3-q20-1`.

**Nothing is taken out by this note.** These parents have no older made unit. If any of `made-2024-s3-q01-0`, `q06-0`, `q08-0`, `q18-0`, `q19-0`, `q20-0`, or the same ids ending `-2`, is under `made/`, stop and say so.

**If 0275 is not on `main` (`git ls-tree main checks/made/` lists `readers-40-41.json`, and `BANK_STATUS.md` has a 0275 line, by `grep -c` only), stop and say so.** **If `readers-40-41.json` does not show, for a question, the record and both blinds agreeing and both blinds sure (its `all_agree` and `all_sure` fields, read by code), do not validate that question: leave it `"draft"` and say so.** The others go on.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-records.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **These six units, and only these** (the list above). Each stands alone: it has no passage file.
3. **Found by the check, not by hand.** As 0227 did for units that stand alone: each question, `status: "validated"`, `version` +1, `updated`. In its `metadata.json` `review`, one entry: by `"supervisor"`, note `"0276"`, on the date, what: `"validated: fact list holds no doubted claim; blinds 40,41 agree and sure; the supervisor's read"`. Then run `check-made.ts`. If a unit fails any part, put that unit back to `"draft"` as it was (version and review too) and say which part of the rule it fails. Never change a blind file, a compare, a fact list, an answer or the code to make a unit pass.
4. **Then made active, by the program.** `npx tsx scripts/bank/made-active.ts --dry` first: it should name exactly the units you validated and no other. Then run it for real. It writes the owner's entry with the program's own note constant: leave that as it is. If it refuses a unit, that unit stays `"validated"`: name the part it fails. Run `--dry` again after: no change.
5. **No unit is taken out.** No `git rm` in this note.
6. **Every other unit is not touched:** the 48 units active now (a set counts as one). Say that the check still passes the active ones.
7. **Change nothing else.** Only these units' `metadata.json` (and any other file of a unit `made-active.ts` itself writes; name it), and `BANK_STATUS.md`. No made text, choice, answer, solution, fact list, brief, `checks/` file, past record, list, note, key, code, test, `made/RULES.md`, `docs/` page, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0276/`, never in `/tmp`. Run `tsx` from the repo root.
8. **Do not open or print a made question's text, or a whole `metadata.json`, for this.** The check's output, the readers file's agree and sure fields, and the blind files' `sure` are enough. To place the review entry, read the `review` field only, by code. Read `BANK_STATUS.md` by `grep -c` only, and add your line without printing the file.
9. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.**

## The work

Branch `work/0276-s3-alone-active`, cut from `main`. One commit for the `"validated"` changes; one for the run of `made-active.ts`; then `BANK_STATUS.md` (one line, counts only: units made active by this note; made units active, validated, draft in all).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` prints no change; `npx tsx scripts/bank/check-records.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds only units left `"draft"` (expected 0 items; say the count; do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; merge to `main` with a merge commit; push.

Expected after, as `made-active.ts` counts (a set as one): 54 active, 0 validated, 0 draft (48 active + 6 draft before; the six made active).

## In your report

1. Merged or not; the commits.
2. Each unit made `"active"`, with the blinds that carried it; any left `"validated"` or `"draft"`, with the rule part.
3. That nothing was taken out.
4. That the units active before still pass; which units are still `"draft"`.
5. Counts by code: made units active, validated, draft; files changed.
6. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
