# 0082 — The made-up test stems reworded, so `check-copy.ts` ends with 0 again

## Where this stands

Note 0077 kept the 2iim page of CAT 2017 slot 2. Since then `scripts/pastpapers/check-copy.ts` ends with 1 on `main`: two of our made-up test files each hold one run of eight words that the new page also holds, in its directions over the typed sentence questions (your reports on 0078 and 0079). So 0078, 0079 and 0080 stopped at their start, rightly, and 0081 will stop too. They are sent again after this one, as 0083 to 0086.

The words are our own made-up stems, written in the usual CAT form of a direction line; the page happens to print the same form. **The check is right to flag it and stays as it is.** The mend is in our test data: the made-up stems are reworded so they no longer follow the paper's direction wording. This is a test mended, not loosened: every test proves what it proved before.

Decided by the supervisor, the owner's to overrule.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, and `npx tsx scripts/bank/check-records.ts --paper <p> --solved` for all 24 papers: all pass. Run `npx tsx scripts/pastpapers/check-copy.ts` and confirm it ends with 1, naming only `tests/bank_made_up.ts` and `tests/keys_made_up.ts`. If it names anything else, stop and say so.
2. **`scripts/pastpapers/check-copy.ts` is not changed.** Not its bar of eight words, not what it reads, not what it skips. No file or folder is added to any list it leaves out. No other check, config or `.gitignore` is changed.
3. **Reword the direction lines of the made-up stems** in `tests/bank_made_up.ts` and `tests/keys_made_up.ts`: the four-sentence order stem and the five-sentence odd-one stem, in every place they occur in those files (our bank's version and "their" version alike). Every word stays made up. Keep what the code under test needs from a stem (for one, that it is typed, that it names how many sentences, that the sentence lines are numbered 1 to 5); change the wording around it. If a test elsewhere (for one, `tests/keys.test.ts`) quotes the start of one of these stems, mend that line to match. Read the code under test before you reword, so you know what it reads.
4. **Look wider, once.** Any other line in `tests/` that follows a CAT direction line word for word (for one, `tests/pastpapers_kept.test.ts` holds one as `DIRECTION`): leave it if `check-copy.ts` does not flag it and the test needs the real wording to prove what it proves; say which in the report, with the reason. Change nothing else.
5. **Proof.** Before: `check-copy.ts` ends with 1. After: it ends with 0. `npm test`: the same count of tests, all pass; no test removed, skipped, or made weaker (no expectation dropped or widened).
6. **No request to any site. No kept key page is opened or printed.** The check reads the pages by code; print only counts and file names, never the run of words.
7. **Scratch files in a folder of your own named for this note, inside your own space, never in `/tmp`.** Run `tsx` from the repo root only.

## The work

Branch `work/0082-test-stems`, cut from `main`. One commit for the test files, then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count does not fall); `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `git diff main --stat` shows only files in `tests/` and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The lines changed: file and line, and what the code under test needed kept from each stem.
3. `check-copy.ts` before and after (exit code; the files it named before).
4. The test count before and after; that no expectation was dropped or widened.
5. Rule 4: any other line in `tests/` you looked at, kept or changed, and why.
6. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
