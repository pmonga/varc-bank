# 0040 — A "not sure" solve that the 2iim key agrees with is "validated", its doubt kept

## Where this stands

Note 0036 put the 2iim key into each record and set "validated" by code only where a **sure** solve agrees. It kept every **not sure** solve that agrees as "solved". That was my error in note 0036, not yours. The planning chat's ruling (`from-owner.md`, 17 Dec, entry 3) says: **"Agree, and our solve was not sure: the answer stands; the record keeps its doubt and the rival choice … 'Validated'."** Entry 2 says the same: a not-sure question stays "solved" **until a key agrees** or a person settles it. So a not-sure solve that the key agrees with is "validated", and keeps its doubt and its rival whole.

On `main` after 0036 there are 29 such records in the eleven first keyed papers. Notes 0037 and 0038 run before this one and may change that number; take the number from the files, not from here.

**If 0036 is not merged on `main`, stop and say so.** If 0038 is not merged, go on with the papers that are keyed on `main`, and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main`: all pass before you change anything.
2. **No request to any site. No kept key page is opened** (`past_papers/raw-keys/`). No explanation is read. This note reads only `past_papers/keys/*.json` and our records.
3. **`check-records.ts` rule 9, mended to the ruling:** (a) becomes: the record holds a key (value not null) and `agrees_with_ours` is true, **whether the solve is sure or not sure**. (b) is unchanged. A record with the `"re-solved after the key was read"` entry is still validated only by (b). Mend the comment at the top of the file to say this, and name `from-owner.md` entry 3. Nothing else in the check changes.
4. **A not-sure record that is validated keeps its doubt.** The check already asks a not-sure solve for its doubt and rival; that stays as it is. If it does not already fail a validated not-sure record with no doubt, add that, with a test.
5. **The program (`scripts/bank/key.ts`), mended:** where the 2iim key agrees and the solve is **not sure**, and the record is "solved" and has no `"re-solved after the key was read"` entry: `status` = `"validated"`; one entry added to `review`: `by: "code"`, `note: "0040"`, `what: "the 2iim key agrees with a not-sure solve; its doubt is kept"`, `on` = the date; `updated` = the date; `version` + 1. Nothing else in the record changes. The sure case stays as 0036 made it (its `what` unchanged). A differ stays "solved".
   - No `solution.json`, `css.json`, `question.json` or passage changes. Byte for byte.
   - A record already "validated" is not touched again: a second run writes the same bytes.
6. **Tests first,** on a made-up paper in a temporary folder: a not-sure solve that the 2iim key agrees with → validated, with the one entry above, its solution file unchanged; a not-sure solve that differs → stays solved; a not-sure solve with the "re-solved after the key was read" entry that agrees → stays solved, and the check fails it if marked validated with no entry by "person"; the check now passes a validated not-sure record whose key agrees; the check fails a validated not-sure record whose key differs or is empty; a second run writes the same bytes. Each test that proves new behaviour fails before its code; say which passed before and why. Mend the old tests that said "not sure that agrees stays solved" (note 0036's test (b)): mend, never loosen; say which, by name.
7. **Run it with `--all`** (every paper with a key file on `main`). Then run `key-compare.ts --all` again: its files must come out the same bytes. If not, say why.

## The work

Branch `work/0040-not-sure-agree-validated`, cut from `main`. The tests, then the code, then the run (one commit for the records), then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count never falls); `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each paper solved on `main` (the papers with no key file too); `git diff main --stat -- questions` shows only `metadata.json` files; `git diff main --stat -- passages` is empty; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits; whether 0037 and 0038 were on `main` when you began.
2. **One row a paper** (each keyed paper): questions; validated (sure); validated (not sure, new in this note); solved (not sure, agrees, re-solved after the key); solved (differs). Then the totals.
3. The ids of the records validated in this note, by paper (ids only).
4. The tests added and mended, by name; the count before and after.
5. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
