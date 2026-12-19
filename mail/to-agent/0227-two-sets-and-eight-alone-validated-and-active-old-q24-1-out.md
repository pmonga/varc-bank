# 0227 — Two sets and eight that stand alone "validated" by rule and made "active"; the old order unit `made-2025-s2-q24-1` taken out

## Where this stands

Blind sessions 24 and 25 answered the draft sheet (0224, 0225). `checks/made/readers-24-25.json` sets them side by side: on all 16 items the record and both blinds agree, and both are sure. The supervisor read both merges and the fact lists (0222, 0223 and earlier): sound. By the owner's pace (19 Dec), two blind readings are enough: no further blind is run.

**Validated and made active by this note (the supervisor expects all to pass):**
- **The set `made-2024-s1-p3-3`:** its passage and `made-2024-s1-q15-3`, `q16-4`, `q17-3`, `q18-3`.
- **The set `made-2024-s2-p1-1`:** its passage and `made-2024-s2-q01-1`, `q02-1`, `q03-1`, `q04-1`.
- **Eight that stand alone:** `made-2024-s2-q05-1`, `q15-1`, `q16-1`, `q17-1`, `q22-1`, `q23-1`, `q24-1`; `made-2025-s2-q24-3`.

**The old order unit replaced (the owner's side, 18 Dec, entry 12):** once `made-2025-s2-q24-3` is `"active"`, the old `made-2025-s2-q24-1` is taken out.

**If 0225 is not on `main` (`git ls-tree main checks/made/` lists `readers-24-25.json`, and `BANK_STATUS.md` has a 0225 line, by `grep -c` only), stop and say so.** **For each unit: if `readers-24-25.json` does not show the record and both blinds agreeing and both blinds sure (its `all_agree` and `all_sure` fields, read by code), do not validate it: leave it `"draft"` and say so. For a set, that holds for the whole set if any one of its questions fails.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-records.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **These units, and only these** (the list above).
3. **Found by the check, not by hand.** As 0213 did: each passage and question, `status: "validated"`, `version` +1, `updated`. In each question's `metadata.json` `review`, one entry: by `"supervisor"`, note `"0227"`, on the date, what: `"validated: fact list holds no doubted claim; blinds 24,25 agree and sure; the supervisor's read"`. Then run `check-made.ts`. If a unit fails, put it (a set: the whole set) back to `"draft"` as it was (version and review too) and say which part of the rule it fails. Never change a blind file, a compare, a fact list, an answer or the code to make a unit pass.
4. **Then made active, by the program.** `npx tsx scripts/bank/made-active.ts --dry` first: it should name exactly the units you validated and no other. Then run it for real. It writes the owner's entry with the program's own note constant: leave that as it is. If it refuses a unit, that unit stays `"validated"`: name the part it fails. Run `--dry` again after: no change.
5. **The old one taken out, only after rule 4.** If `made-2025-s2-q24-3` is now `"active"`, take out `made/questions/made-2025-s2-q24-1/` (all its files) by `git rm`. Git keeps it. Confirm by code first that the old one is `"active"` and is a question that stands alone. If the new one is not active, leave the old one as it is and say so. **If, after the take-out, a check or a test fails because something still names the old unit (a note, a list, a test), put it back, leave it active, and say what names it.** Do not change an earlier `checks/made/` file: those are a record of what was read then.
6. **Every other unit is not touched:** the 37 units already active (but the one taken out). Say that the check still passes the active ones.
7. **Change nothing else.** Only these units' `passage.json` and `metadata.json` (and any other file of a unit `made-active.ts` itself writes; name it), the old unit taken out, and `BANK_STATUS.md`. No made text, choice, answer, solution, fact list, brief, `checks/` file, past record, list, note, key, code, test, `made/RULES.md`, `docs/` page, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0227/`, never in `/tmp`. Run `tsx` from the repo root.
8. **Do not open or print a made question's text, or a whole `metadata.json`, for this.** The check's output, the readers file's agree and sure fields, and the blind files' `sure` are enough. To place the review entry, read the `review` field only, by code. Read `BANK_STATUS.md` by `grep -c` only, and add your line without printing the file.
9. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.**

## The work

Branch `work/0227-drafts-24-25-active`, cut from `main`. One commit for the `"validated"` changes; one for the run of `made-active.ts`; one for the old unit taken out; then `BANK_STATUS.md` (one line, counts only: units made active by this note; units taken out; made units active, validated, draft in all).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` prints no change; `npx tsx scripts/bank/check-records.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds only units left `"draft"` (expected 0 items; say the count; do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; merge to `main` with a merge commit; push.

Expected after: 46 active, 0 validated, 0 draft (37 + 10 units, less the one taken out).

## In your report

1. Merged or not; the commits.
2. Each unit made `"active"`, with the blinds that carried it; any left `"validated"` or `"draft"`, with the rule part.
3. The old unit: taken out or not, and why.
4. That the units active before still pass; which units are still `"draft"`.
5. Counts by code: made units active, validated, draft; files changed.
6. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
