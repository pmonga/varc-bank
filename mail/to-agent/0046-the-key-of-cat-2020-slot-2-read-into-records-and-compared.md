# 0046 — The key of CAT 2020 slot 2: read, put into the records, compared

## Where this stands

Note 0041 did this work for CAT 2020 slot 1, and mended the reader for lettered typed questions; I have read it: sound. Note 0042 solves CAT 2020 slot 2; note 0045 keeps its 2iim VARC page in `past_papers/raw-keys/`. This note does the 0041 work for **2020 slot 2 only**, with the same three programs, in the same order:

- `scripts/pastpapers/read-keys.ts` writes `past_papers/keys/2020-slot2.json`;
- `scripts/bank/key.ts` puts the 2iim key into `metadata.key` and sets "validated" by code where its rule holds;
- `scripts/bank/key-compare.ts` writes `checks/2020-slot2/key-compare.json`.

No new code is wanted, unless the page breaks the reader.

**Stop and say so** if 0042 or 0045 is not merged on `main`, or if the page of 2020-2 is not kept. Notes 0043 and 0044 may or may not be merged: go on by the programs as they are on `main`, and say which were.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main`: all pass before you change anything.
2. **No request to any site.** The kept page is read as it is and never changed.
3. **The rules of 0031 hold whole** (its rules 3, 5, 6 and 7): what you may print of a page (a tree with word counts, a label of a stem line, and an answer mark of six words or fewer; **never a text of an explanation, a hint or a solution**); the match by code, bar 0.8 and margin 0.2, never lowered, no key guessed; the key file's shape; `.gitignore`, `config/pastpapers.json` and `fetch.ts` unchanged. A page not in the known shape: mend the reader with a test first on a made-up page (every word made up), or leave those questions without a key with their reason. Say which. **This paper has 26 questions.**
4. **The rules of `key.ts` as it is on `main` hold.** Give it `--note 0046`. A record with `"re-solved after the key was read"` is skipped. **Where the first site's mark and the 2iim key differ, nothing is written for that paper and the question is listed.**
5. **The compare only counts and lists.** No differ is settled, no answer changed, no explanation read, no solution or css touched.
6. **Only this paper.** No other paper's key file, records or compare file changes. If a reader mend is needed, every other key file must come out the same bytes; prove it.
7. **Scratch files in a folder of your own named for this note, never in `/tmp`.**

## The work

Branch `work/0046-key-2020-2`, cut from `main`. If the reader needs a mend: the test, then the mend. Then the key file (one commit), the records (one commit), the compare file (one commit), `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count never falls); `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each paper solved on `main`; `git ls-files past_papers/raw-keys` is empty; `git diff main --stat -- questions` shows only `metadata.json` files, and only of 2020 slot 2; `git diff main --stat -- passages` is empty; a second run of each of the three programs writes the same bytes; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits; which of 0042, 0043, 0044 and 0045 were on `main` when you began.
2. **One row:** questions; keyed (lowest score, smallest margin); not keyed (number and reason); validated (sure); validated (not sure); solved (not sure, agrees); solved (differs).
3. **The totals over all 17 keyed papers:** agree, differ, no key; of the sure, agree and differ; of the not sure, agree and differ; validated.
4. **Each differ:** number, ours, the key's, sure or not sure. Ids and choice numbers only.
5. The spread of choice positions, ours beside the key's.
6. Any first-site mark on this paper, and whether 2iim's is the same.
7. Whether any text of an explanation, a hint or a solution was printed or read: it must be none.
8. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
