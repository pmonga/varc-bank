# 0174 — The set `made-2025-s3-p2-2` "validated" by rule, and made "active" in the same note

## Where this stands

Note 0167 made the set `made-2025-s3-p2-2` (its passage and questions `made-2025-s3-q10-2` to `q13-2`). Note 0168 wrote its fact list. Blind sessions 14 and 15 answered the draft sheet (0170, 0171), and `checks/made/readers-14-15.json` sets them side by side: on all four questions the record and both blinds agree, and both are sure.

The supervisor answered all four questions blind before reading their records, and read the fact list (rounds 136 to 138).

**This note sets `"validated"` this one set, if it meets `check-made.ts` rule 8, then runs `made-active.ts`, as the owner's word of 18 Dec, 1:22 pm says. It changes no code. It is note 0169 again, for one set.**

**If 0171 is not on `main` (`checks/made/readers-14-15.json` exists, by `git ls-tree main checks/made/` only, and `BANK_STATUS.md` has a 0171 line), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-records.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The unit, and only this one:** the set `made-2025-s3-p2-2`, its passage and its four questions, whole. The supervisor expects it to pass.
3. **Found by the check, not by hand.** As 0169 did: the passage and each question, `status: "validated"`, `version` +1, `updated`. In each question's `metadata.json` `review`, one entry: by `"supervisor"`, note `"0174"`, on the date, what: `"validated: fact list holds no doubted claim; blinds 14,15 agree and sure; the supervisor's read"`. Then run `check-made.ts`. If it fails, put the set back to `"draft"` as it was (version and review too) and say which part of the rule it fails, for which question. Never change a blind file, a compare, a fact list, an answer or the code to make a unit pass.
4. **Other draft units stay `"draft"`.** If 0172 has merged, `made-2025-s1-q10-1` and `made-2025-s1-q17-1` are draft and have had no blind reading. Do not touch them.
5. **Then made active, by the program.** `npx tsx scripts/bank/made-active.ts --dry` first: it should name exactly this one set and no other. Then run it for real. It writes the owner's entry with note `"0143"` (the program's own constant): leave that as it is. If it refuses the set, it stays `"validated"`: name the part it fails. Run `--dry` again after: no change.
6. **The units already active** (20 units) are not touched. Say that the check still passes them.
7. **Change nothing else.** Only the files of this set (expected 5: one `passage.json`, four `metadata.json`) and `BANK_STATUS.md`. No made text, choice, answer, solution, fact list, brief, `checks/` file, past record, list, note, key, code, test, `made/RULES.md`, `docs/` page, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0174/`, never in `/tmp`. Run `tsx` from the repo root.
8. **Do not open a made question's text for this.** The check's output, the readers file and the blind files' `answer` and `sure` are enough.
9. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.**

## The work

Branch `work/0174-s3-p2-2-validated-active`, cut from `main`. One commit for the `"validated"` changes; one for the run of `made-active.ts`; then `BANK_STATUS.md` (one line, counts only: units made active by this note; made units active, validated, draft in all).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` prints no change; `npx tsx scripts/bank/check-records.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds only the draft units left (expected: 2 items, the two of 0172, if it has merged; 0 if not; do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The set made `"active"`, by id, with the blinds that carried each question; or, if left `"validated"` or `"draft"`, the rule part and question id.
3. That the 20 units active before still pass, and which units are still `"draft"`.
4. Counts by code: made units active, validated, draft; files changed.
5. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
