# 0064 — The key reader reads a direction line their page sets apart

## Where this stands

Note 0058 left 2 questions of CAT 2019 slot 2 without a key: **q17 and q18**, weak (0.796 and 0.768). Its report says why: the 2iim page sets the direction line of the typed questions apart, as a passage of its own (the shape 0052 found), while our records hold that line in the question's words. So the two shortest typed questions fall under the bar. Their sentences matched well.

CAT 2018 and 2017 have more typed questions than any paper so far, so this shape will come again. This note mends the reader for it, once, by a closed rule, and keys what the mend reaches.

**Stop and say so** if 0058 is not merged on `main`. Note 0063 (the key of 2018 slot 1) may or may not be merged: go on by what is on `main`, and say which.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main`: all pass before you change anything.
2. **No request to any site.** The kept pages are read as they are and never changed.
3. **The rules of 0031 hold whole** (its rules 3, 5, 6 and 7): what you may print of a page (a tree with word counts, a label of a stem line, and an answer mark of six words or fewer; **never a text of an explanation, a hint or a solution**); bar 0.8 and margin 0.2, **never lowered**; no key guessed; the key file's shape; `.gitignore`, `config/pastpapers.json` and `fetch.ts` unchanged.
4. **The mend is a closed rule, about where text sits on their page, not about what it means.** For example: a block their page sets as a passage, that matches none of our passages surely, and that stands over questions our records hold as alone, is read as the direction line of each question under it, and joined before that question's words before the match. You may choose another rule of the same kind; say which, and why. No rule that judges a sentence by its words.
5. **The test first,** on a made-up page (every word made up): it fails before the mend and passes after. Name it in the report.
6. **Every other key file comes out the same bytes.** The only key files that may change are 2019 slot 2 and, if 0063 is merged, 2018 slot 1. In each, only the entries of questions that had no key before may change. Prove it (sha256 before and after).
7. **The 4 unkeyed questions of 2020** (2020-1 q21, 2020-2 q10, 2020-3 q05, q21) have other reasons. They are not this note's. If the mend keys any of them anyway, the bytes rule above stops you: stop and say so.
8. **Then the two programs, for each changed paper only:** `scripts/bank/key.ts --note 0064` and `scripts/bank/key-compare.ts --paper <p>`. The rules of `key.ts` as it is on `main` hold. A record with `"re-solved after the key was read"` is skipped. Only the `metadata.json` of a newly keyed question changes. Where the first site's mark and the 2iim key differ, nothing is written for that paper and the question is listed.
9. **The compare only counts and lists.** No differ is settled, no answer changed, no explanation read, no solution or css touched.
10. **Scratch files in a folder of your own named for this note, never in `/tmp`.**

## The work

Branch `work/0064-key-direction-line`, cut from `main`. The test, then the mend (one commit). The key files (one commit). The records (one commit). The compare files (one commit). `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count never falls; no test removed or loosened); `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each paper solved on `main`; `git ls-files past_papers/raw-keys` is empty; `git diff main --stat -- questions` shows only `metadata.json` files of newly keyed questions; `git diff main --stat -- passages` is empty; a second run of each program writes the same bytes; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits; whether 0063 was on `main` when you began.
2. The rule you chose, in one or two lines, and the test that failed before.
3. For each changed paper: questions newly keyed (ids, score, margin); still not keyed (ids and reason); for each newly keyed: validated (sure / not sure), solved (not sure, agrees), or differs (ours, the key's, sure or not sure).
4. The proof that every other key file, and every other entry, kept its bytes.
5. **The totals over all keyed papers:** agree, differ, no key; of the sure, agree and differ; of the not sure, agree and differ; validated.
6. Whether any text of an explanation, a hint or a solution was printed or read: it must be none.
7. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
