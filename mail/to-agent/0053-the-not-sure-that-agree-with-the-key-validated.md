# 0053 — A "not sure" solve that the 2iim key agrees with is "validated", its doubt kept (0040 again)

## Where this stands

You declined note 0040, rightly: the design copy said "validated" only when the key agrees with a **sure** solve, and `from-owner.md` entry 3 said a not-sure solve the key agrees with is "Validated". The planning chat has mended its page. **`docs/What_the_design_says.md` v1.02 (`344e3f9`), section 1, now says:** a question is "validated" when the key agrees with our own blind solve, sure or not sure, or a person has settled it; a not-sure one keeps its doubt and its rival; **a record rewritten after its key was seen is never validated by code, only by a person.** The two now say the same. This note is 0040 as it was, with the numbers of today.

Your 0040 report counted 37 such records in 15 papers. Papers keyed since (2020 slots 1 to 3, and 2019 slot 1 if 0052 has merged) add more. Take the number from the files, not from here.

**If `docs/What_the_design_says.md` on `main` is not v1.02, stop and say so.** If 0052 is not merged, go on with the papers keyed on `main`, and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main`: all pass before you change anything.
2. **No request to any site. No kept key page is opened** (`past_papers/raw-keys/`). No explanation is read. This note reads only `past_papers/keys/*.json` and our records.
3. **`check-records.ts` rule 9, mended to the ruling:** (a) becomes: the record holds a key (value not null) and `agrees_with_ours` is true, **whether the solve is sure or not sure**, and its review holds no `"re-solved after the key was read"` entry. (b) is unchanged. A record with that entry is validated only by (b). Mend the comment at the top of the file to say this, and name `from-owner.md` entry 3 and the design copy v1.02. Nothing else in the check changes.
4. **A not-sure record that is validated keeps its doubt.** Your 0040 report found the check already fails a not-sure solve with no doubt, whatever its status. That stays. Add one test that proves it for a validated not-sure record, if no test does yet.
5. **The program (`scripts/bank/key.ts`), mended:** where the 2iim key agrees and the solve is **not sure**, the record is "solved", and its review has no `"re-solved after the key was read"` entry: `status` = `"validated"`; one entry added to `review`: `by: "code"`, `note` = the note given on the command line (`--note 0053` in this run), `what: "the 2iim key agrees with a not-sure solve; its doubt is kept"`, `on` = the date; `updated` = the date; `version` + 1. Nothing else in the record changes. The sure case stays as it is (its `what` unchanged). A differ stays "solved". Mend the comment at the top of the file.
   - No `solution.json`, `css.json`, `question.json` or passage changes. Byte for byte.
   - A record already "validated" is not touched again: a second run writes the same bytes.
   - From this note on, each later key run (`key.ts --paper`) validates a not-sure solve that agrees in the same way. Say so in the file's comment.
6. **Tests first,** on a made-up paper in a temporary folder: a not-sure solve that the 2iim key agrees with → validated, with the one entry above, its solution file unchanged; a not-sure solve that differs → stays solved; a not-sure solve with the "re-solved after the key was read" entry that agrees → stays solved, and the check fails it if marked validated with no entry by "person"; the check now passes a validated not-sure record whose key agrees; the check fails a validated not-sure record whose key differs or is empty; a second run writes the same bytes. Each test that proves new behaviour fails before its code; say which passed before and why. Mend the old tests that said "a not sure solve that agrees stays solved": mend, never loosen; say which, by name.
7. **Run it with `--all --note 0053`** (every paper with a key file on `main`). Then run `key-compare.ts --all` again: its files must come out the same bytes. If not, say why.

## The work

Branch `work/0053-not-sure-agree-validated`, cut from `main`. The tests, then the code, then the run (one commit for the records), then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count never falls); `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each paper solved on `main` (a paper with no key file too); `git diff main --stat -- questions` shows only `metadata.json` files; `git diff main --stat -- passages` is empty; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits; whether 0052 was on `main` when you began.
2. **One row a paper** (each keyed paper): questions; validated (sure); validated (not sure, new in this note); solved (agrees, re-solved after the key); solved (differs); no key. Then the totals.
3. The ids of the records validated in this note, by paper (ids only).
4. The tests added and mended, by name; the count before and after.
5. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
