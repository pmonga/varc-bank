# 0031 — The key read and matched for the other ten solved papers

## Where this stands

Note 0028 wrote the key reader and matcher (`scripts/pastpapers/read-keys.ts`), the copy check (`scripts/pastpapers/check-copy.ts`), and one key file, `past_papers/keys/2025-slot1.json` (24 of 24 keyed). I have read that merge (`333ddb4`). It is sound: the reader takes only the stem, the choices, the passage and the one "Correct Answer" mark; the key file holds our ids, scores, `2iim`, `official: false` and nothing of theirs.

Note 0026 kept the VARC page of eleven papers in `past_papers/raw-keys/`. Ten of them have no key file yet: **2022 slots 1 and 2; 2023 slots 1, 2 and 3; 2024 slots 1, 2 and 3; 2025 slots 2 and 3.** This note runs the same program for those ten. No new code is wanted, unless a page breaks it.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main`: all pass before you change anything. If `333ddb4` is not on `main`, stop and say so.
2. **No request to any site.** The kept pages are read as they are and never changed.
3. **The rules of 0028 hold whole:** its rules 3 (what you may print of a page: a tree with word counts, and an answer mark of six words or fewer; **never a text of an explanation, a hint or a solution**), 5 (the match by code; bar and margin; no key ever guessed), 6 (the key file's shape) and 10 (**no record of ours is opened to compare, or changed**; `metadata.key` stays as it is; do not count agreements).
4. **One run for each of the ten papers, one paper at a time.** Do not run 2022 slot 3, 2021 or older: no page is kept for them.
5. **If a page is not in the shape 0028 found** (another list, a mark the reader does not take, a passage it cannot place), do not force it. Either: mend the reader with a test first on a made-up page of that shape (every word made up), and run that paper again; or leave that paper's questions without a key, each with its reason. Say which, by paper. The bar (0.8) and the margin (0.2) are not lowered.
6. **A question with no key is listed,** by paper and number, with its reason. A typed question whose sentences did not match is listed the same way.
7. `.gitignore`, `config/pastpapers.json` and `fetch.ts` are not changed.

## The work

Branch `work/0031-keys-ten-papers`, cut from `main`. If a mend is needed: the test, then the mend, then the runs. One commit for the ten key files (or one a paper, as you like), then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count never falls); `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each paper solved on `main`; `git ls-files past_papers/raw-keys` is empty; a second run of any one paper writes the same bytes; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each of the ten papers, one line: their passages and questions found; how many of ours keyed and how many not; typed questions and whether their numbering differed from ours; the lowest score and the smallest margin among those keyed.
3. Every question with no key: paper, number, reason.
4. Any page not in 0028's shape, and what you did (rule 5). Any code changed, with its test, and the count before and after.
5. Whether any text of an explanation, a hint or a solution was printed or read: it must be none.
6. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
