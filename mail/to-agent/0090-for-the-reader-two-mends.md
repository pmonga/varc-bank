# 0090 — `docs/For_the_reader.md`: two mends, and your three questions answered

## Where this stands

Note 0087 wrote `docs/For_the_reader.md` (merged `eb68882`; 0088 added its part, `a33cbc8`). I read it whole: it is sound and clear. Two things on it are not right for a reader, and this note mends them. **No record changes.**

**If 0087 and 0088 are not on `main`, stop and say so.** This note does not need 0089.

## Your three questions (0087, report section 5)

1. **`rests_on.paragraphs` is `[1]` for every question that stands alone, "the question's own words taken as one":** that stands. The planning chat ruled it on 17 Dec (a question that stands alone pointing at paragraph 1 of its own text: fine). Keep the line; add where it comes from.
2. **A "sure" record with a `doubt`:** allowed, as you wrote. The doubt is then a note, not a rival the solver could not rule out. Decided by me, the owner's to overrule.
3. **An empty `doubt` in `second-solve.json` means none:** as you wrote. Nothing in that file is changed.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/for-a-person.ts --check`, and `check-records.ts --paper <p> --solved` for all 24 papers: all pass before you change anything.
2. **Mend one: the `text` of a question that stands alone.** The page says `text` is "the question's words" and `direction` is "a line of the paper's directions set apart". It does not say what a reader will meet: in every question that stands alone, except the 6 whose `direction` is set, the paper's direction line sits at the head of `text`, inside it, and `direction` is null; for a summary question, the short passage to be summed up is in `text` too. (For a passage, the direction line is set apart, as the page says.) Write this plainly under `question.json`'s `text` and `direction`, with the counts from the records (how many stand alone with `direction` null; which papers the 6 set ones are in), so a reader knows to show `text` whole and not to look for the direction elsewhere. **The record's shape is not changed:** moving the line out is a change of shape, the planning chat's to decide.
3. **Mend two: section 8 says the shape of the records is "the supervisor's proposal; a draft until the planning chat decides".** That is not so. The planning chat decided it on the owner's behalf on 17 Dec, after the sample paper ("The shape of the records: keep it"), and he may change it. Write that it stands, with where it comes from. The lists are still a proposal, as the page says.
4. **A proof by code, failing before the mend.** Add to `tests/for-the-reader.test.ts` a test that counts, from the records, the questions that stand alone with `direction` null, and fails unless the page's line on `text` states that count. It checks a number, not meaning. See it fail, then mend the page. No test is loosened or removed.
5. **Our words only.** No text of a passage, question or choice on the page; examples made up or by id. No address of any site. `check-copy.ts` ends with 0.
6. **Change nothing else.** No record, check file, config or code beyond the test. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched.
7. **Scratch files in a folder of your own named for this note, never in `/tmp`.** Run `tsx` from the repo root only. No request to any site; no kept key page opened.

## The work

Branch `work/0090-for-the-reader-mends`, cut from `main`. One commit for the test, one for the page, then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count rises by the new test); `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/for-a-person.ts --check` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `git diff main --stat` shows only `docs/For_the_reader.md`, `tests/for-the-reader.test.ts` and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The counts written: questions that stand alone with `direction` null, and with it set (by paper); how many of the null ones you saw hold a direction line at the head of `text` (by your own look, ids only, no text), and any that do not.
3. The test: that it failed before the mend and passes after; the test count before and after.
4. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
