# 0087 — `docs/For_the_reader.md`: what each field of each record means, and which statuses may be shown

## Where this stands

All 24 papers are solved and keyed. The product's side will write a reader of its own for this bank, and has asked for one page to write it from (`from-owner.md` on the mailbox, 17 Dec, entry 2: "one page in the bank, `docs/For_the_reader.md`, saying what each field of each record means and which statuses may be shown. The build's reader will be written from it"). This note writes that page, and a check by code that keeps it whole. **No record changes.**

**If 0082 is not on `main`, stop and say so.** (It does not need 0083 to 0086; if they are on `main`, describe what they added too.)

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `npx tsx scripts/bank/check-records.ts --paper <p> --solved` for all 24 papers: all pass before you change anything.
2. **Describe what is there, from the files and the code.** Read `scripts/bank/records.ts`, `build.ts`, `key.ts`, `key-compare.ts`, `check-records.ts`, and the records themselves. Where the code and an earlier note differ, the code holds; say so in the report.
3. **The page holds, in plain words, short:**
   - **Where things are:** `questions/<year>-slot<slot>/qNN/` (four files), `passages/<year>-slot<slot>/pN/` (its files), `checks/<paper>/` (each file there), `past_papers/keys/<paper>.json`, `study/skills.md` and `study/knowledge.md`. How a question points to its passage; how the ids are formed.
   - **Every field of every file,** one line each: its name, its type, what it means, the values it may take (for a closed set, every value), and whether it may be empty. Nested fields by their path (for one, `key.agrees_with_ours`, `ways[].skills`). Include `answer_form` and how a typed answer is written; how choices are numbered; how `rests_on` names paragraphs by number.
   - **The statuses and the marks, and what each allows** (these are rulings already made; write them as they stand, with where each comes from):
     - `status`: each value and what puts a record there. "validated" means our first blind solve and the key agree, or a person has settled it. A record whose `review` holds "re-solved after the key was read" is never validated by code: only a person validates it.
     - `sure` / `doubt`: what "not sure" means; that a not-sure record keeps its rival choice and the case for it, even when validated.
     - `key`: the site's reading, **not an official key**, and must be shown as such wherever it is shown; `agrees_with_ours` set by code.
     - **Nothing is shown to a student as settled before a key agrees or a person has settled it** (the planning chat, 17 Dec). So: "validated" may be shown as settled; "solved" may not.
     - **What a student is shown from this bank at all is open with the owner** (in QA he ruled that past questions are held for a section of their own and only our made ones are shown; for VARC he has not said). Write that it is open. **Do not decide it.**
     - A past paper's passage is someone else's writing: the page says that it lives only in `passages/` and the question's own record, and that whether it may be shown word for word is open (a lawyer's look). Do not decide it.
     - Nothing of a site's solution, explanation or hints is in any record, and the reader must never look for one.
   - **What is not settled yet:** the lists (kinds, skills, knowledge, modules) are a proposal until the planning chat decides (0086); their ids may change, and the records will be mended to match in a later note. Say so.
4. **A check by code, and its test, failing before the page.** A test (in `tests/`) that walks every record of every kind and collects every field path that occurs, and fails if any path is not named on the page (by its path, in backticks). It checks names only, not meaning. Write the test first and see it fail; then the page.
5. **Our words only.** No text of a passage, a question or a choice on the page; examples, where needed, made up or by id. No address of any site. `check-copy.ts` ends with 0.
6. **Change nothing else.** No record, check, config or code beyond the new test. `docs/What_the_design_says.md` and `CLAUDE.md` are not touched.
7. **Scratch files in a folder of your own named for this note, never in `/tmp`.** Run `tsx` from the repo root only. No request to any site; no kept key page opened.

## The work

Branch `work/0087-for-the-reader`, cut from `main`. One commit for the test, one for the page, then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count rises by the new test); `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `git diff main --stat` shows only `docs/For_the_reader.md`, the test file(s) and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. How many field paths the page names, by file kind; the closed sets of values, each with its count of records in the bank (for one, `status`: how many of each).
3. The test: that it failed before the page and passes after; the test count before and after.
4. Any place where the code and an earlier note differ, and which you wrote.
5. Anything you were unsure how to describe, for the planning chat.
6. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
