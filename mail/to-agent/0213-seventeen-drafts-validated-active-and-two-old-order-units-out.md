# 0213 — Two sets and nine that stand alone "validated" by rule and made "active"; the two old order units they replace taken out

## Where this stands

Blind sessions 22 and 23 answered the draft sheet (0210, 0211). `checks/made/readers-22-23.json` sets them side by side: on 20 of the 22 items the record and both blinds agree, and both are sure. The supervisor answered the items before reading their answers (rounds 160 to 165) and read every fact list: sound.

**Validated and made active by this note (the supervisor expects all to pass):**
- **The set `made-2024-s1-p1-2`:** its passage and `made-2024-s1-q05-2`, `q06-2`, `q07-2`, `q08-2`.
- **The set `made-2024-s1-p4-2`:** its passage and `made-2024-s1-q20-2`, `q21-2`, `q22-2`, `q23-2`.
- **Nine that stand alone:** `made-2024-s1-q01-1`, `q02-1`, `q04-1`, `q09-1`, `q10-1`, `q19-2`, `q24-1`; `made-2025-s1-q19-5`, `made-2025-s3-q06-2`.

**Not in this note; they stay `"draft"`:**
- The set `made-2024-s1-p3-2` (passage and `q15-2` to `q18-2`): one reader was "not sure" on `q16-2`, and a passage is validated only with all its questions. A later note makes `q16` again.
- `made-2025-s2-q24-2`: both readers part from the record. A later note makes it again. The old `made-2025-s2-q24-1` stays active until then.

**The old order units replaced (the owner's side, 18 Dec, entry 12: a pure chain is made again, and stays live until the new one is):** once `made-2025-s1-q19-5` and `made-2025-s3-q06-2` are `"active"`, the old `made-2025-s1-q19-4` and `made-2025-s3-q06-1` are taken out.

**If 0211 is not on `main` (`git ls-tree main checks/made/` lists `readers-22-23.json`, and `BANK_STATUS.md` has a 0211 line, by `grep -c` only), stop and say so.** **For each unit: if `readers-22-23.json` does not show the record and both blinds agreeing and both blinds sure (its `all_agree` and `all_sure` fields, read by code), do not validate it: leave it `"draft"` and say so. For a set, that holds for the whole set if any one of its questions fails.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-records.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **These units, and only these** (the list above).
3. **Found by the check, not by hand.** As 0174 and 0195 did: each passage and question, `status: "validated"`, `version` +1, `updated`. In each question's `metadata.json` `review`, one entry: by `"supervisor"`, note `"0213"`, on the date, what: `"validated: fact list holds no doubted claim; blinds 22,23 agree and sure; the supervisor's read"`. Then run `check-made.ts`. If a unit fails, put it (a set: the whole set) back to `"draft"` as it was (version and review too) and say which part of the rule it fails. Never change a blind file, a compare, a fact list, an answer or the code to make a unit pass.
4. **Then made active, by the program.** `npx tsx scripts/bank/made-active.ts --dry` first: it should name exactly the units you validated and no other. Then run it for real. It writes the owner's entry with note `"0143"` (the program's own constant): leave that as it is. If it refuses a unit, that unit stays `"validated"`: name the part it fails. Run `--dry` again after: no change.
5. **The old two taken out, only after rule 4.** If `made-2025-s1-q19-5` is now `"active"`, take out `made/questions/made-2025-s1-q19-4/` (all its files) by `git rm`; if `made-2025-s3-q06-2` is now `"active"`, take out `made/questions/made-2025-s3-q06-1/` the same way. Git keeps them. Confirm by code first that each old one is `"active"` and is a question that stands alone. If its new one is not active, leave the old one as it is and say so. **If, after a take-out, a check or a test fails because something still names the old unit (a note, a list, a test), put the old unit back, leave it active, and say what names it.** Do not change an earlier `checks/made/` file: those are a record of what was read then.
6. **Every other unit is not touched:** the 28 units already active (but the two taken out), `made-2025-s2-q24-1`, and the drafts named above. Say that the check still passes the active ones.
7. **Change nothing else.** Only these units' `passage.json` and `metadata.json` (and any other file of a unit `made-active.ts` itself writes; name it), the two old units taken out, and `BANK_STATUS.md`. No made text, choice, answer, solution, fact list, brief, `checks/` file, past record, list, note, key, code, test, `made/RULES.md`, `docs/` page, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0213/`, never in `/tmp`. Run `tsx` from the repo root.
8. **Do not open or print a made question's text, or a whole `metadata.json`, for this.** The check's output, the readers file's agree and sure fields, and the blind files' `sure` are enough. To place the review entry, read the `review` field only, by code. Count the draft sheet's items by code; print none of its lines.
9. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.**

## The work

Branch `work/0213-drafts-22-23-active`, cut from `main`. One commit for the `"validated"` changes; one for the run of `made-active.ts`; one for the two old units taken out; then `BANK_STATUS.md` (one line, counts only: units made active by this note; units taken out; made units active, validated, draft in all).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` prints no change; `npx tsx scripts/bank/check-records.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds only the units left `"draft"` (expected 5 items: the set `p3-2`'s four and `made-2025-s2-q24-2`; say the count; do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. Each unit made `"active"`, with the blinds that carried it; any left `"validated"` or `"draft"`, with the rule part.
3. The two old units: taken out or not, and why.
4. That the units active before still pass; which units are still `"draft"`.
5. Counts by code: made units active, validated, draft; files changed.
6. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
