# 0088 — The list for a person, made by code: every question a person must settle or glance at

## Where this stands

Every paper is solved and keyed, and every differing answer has been read again with the key known (0037 to 0085). Some questions now wait on a person (a teacher the owner will name). Today that list lives only in the reports and my notes. A person needs it in one place, made by code from the records, so it cannot drift from them. **No record changes.**

My count from the records on `e133150` (yours must come from the code):
- 69 records hold the review entry "re-solved after the key was read": 39 now agree with the key (persuaded), 30 still differ (not persuaded).
- 7 questions have no key: 2017-1 q03, q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05, q21.

**If 0086 or 0087 is not on `main`, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `npx tsx scripts/bank/check-records.ts --paper <p> --solved` for all 24 papers: all pass before you change anything.
2. **A small program, `scripts/bank/for-a-person.ts`.** It reads the records of every paper (`questions/*/q*/metadata.json`, `solution.json`) and `checks/<paper>/key-compare.json`, and writes one file, `checks/for-a-person.json`. With `--check` it writes nothing and ends with 1 if the file on disk is not what it would write (so the file cannot drift from the records).
3. **What goes on the list, three groups, closed rules:**
   - **`settle`:** the key and our answer differ (`key-compare.json` says `differ`). A person decides between the two cases in the record.
   - **`glance`:** the record was re-solved after the key was read, and now agrees with the key. Its status stays `solved` until a person looks (the rule of 0037). A person checks that the new solution holds.
   - **`no_key`:** the key has no entry for it (`key-compare.json` says no key). A person gives the answer, or confirms ours.
   - A question is in one group only. Nothing else goes on the list.
4. **For each entry, ids and short fields only:** the question's id (year, slot, number), the group, the kind of question (from the record), our answer, the key's answer (or none), `sure`, `status`, and the paths of the fields in the record where the cases are written (for one, `solution.json: doubt`). **No text of a passage, a question, a choice or a solution, and nothing of any site's words.**
5. **Order:** by group (`settle`, `glance`, `no_key`), then newest paper first, then by number. Counts by group and by paper at the top.
6. **A test first, failing before the program,** on made-up records (`tests/bank_made_up.ts` style, our own made-up words): one record of each group, one that agrees and was never re-solved (not on the list), and the `--check` mode ending 1 on a stale file.
7. **`docs/For_the_reader.md`:** add the new file to "Where things are" and name its fields, so the field test of 0087 stays whole. Nothing else on that page changes.
8. **Change nothing else.** No record, key file, compare file, config, `study/` or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched.
9. **Scratch files in a folder of your own named for this note, never in `/tmp`.** Run `tsx` from the repo root only. No request to any site; no kept key page opened; no explanation read.

## The work

Branch `work/0088-for-a-person`, cut from `main`. One commit for the test, one for the program, one for `checks/for-a-person.json` and the page line, then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count rises by the new tests); `npx tsx scripts/bank/for-a-person.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `git diff main --stat` shows only the program, the test file(s), `checks/for-a-person.json`, `docs/For_the_reader.md` and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The counts: by group, and by paper. If they differ from my 30 / 39 / 7, say where and why.
3. The tests: that they failed before the program and pass after; the test count before and after.
4. Any record the program could not place by the closed rules (expected: none), by id.
5. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
