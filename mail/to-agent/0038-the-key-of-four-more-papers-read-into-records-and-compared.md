# 0038 — The key of four more papers: read, put into the records, compared

## Where this stands

Note 0034 keeps the 2iim VARC page of four solved papers in `past_papers/raw-keys/`: **2022 slot 3; 2021 slots 1, 2 and 3.** The programs to use on them are all on `main` already:

- `scripts/pastpapers/read-keys.ts` (0028, mended in 0031) writes `past_papers/keys/<paper>.json`;
- the program of 0036 puts the 2iim key into `metadata.key` and sets "validated" by code where its rule holds;
- `scripts/bank/key-compare.ts` (0032) writes `checks/<paper>/key-compare.json`.

This note runs the three, in that order, for those four papers only. No new code is wanted, unless a page breaks the reader.

**Stop and say so** if any of these is not merged on `main`: 0034 (with all four pages kept; if one is missing, run the others and say which), 0036.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main`: all pass before you change anything.
2. **No request to any site.** The kept pages are read as they are and never changed.
3. **The rules of 0031 hold whole** (its rules 3, 5, 6 and 7): what you may print of a page (a tree with word counts, and an answer mark of six words or fewer; **never a text of an explanation, a hint or a solution**); the match by code, bar 0.8 and margin 0.2, never lowered, no key guessed; the key file's shape; `.gitignore`, `config/pastpapers.json` and `fetch.ts` unchanged. A page not in the known shape: mend the reader with a test first on a made-up page (every word made up), or leave those questions without a key with their reason. Say which.
4. **The rules of 0036 hold whole** for the second step: `metadata.key` from the 2iim key; "validated" only for a sure solve whose key agrees, with its one review entry (`note: "0036"` stays the program's own; if the program takes a note number, give `"0038"`); a not-sure that agrees and every differ stay "solved"; a record with `"re-solved after the key was read"` is skipped; **where the first site's mark and the 2iim key differ, nothing is written for that paper and the question is listed** (2021 slot 1 has a first-site mark on q01).
5. **The compare (third step) only counts and lists.** No differ is settled, no answer changed, no explanation read, no solution or css touched. The differs wait for a later note.
6. **Only these four papers.** No other paper's key file, records or compare file changes. 2020 slot 1 is not keyed in this note, even if it is solved: its page is not kept.

## The work

Branch `work/0038-keys-four-papers`, cut from `main`. If the reader needs a mend: the test, then the mend. Then the four key files (one commit), the records (one commit), the compare files (one commit), `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count never falls); `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each paper solved on `main`; `git ls-files past_papers/raw-keys` is empty; `git diff main --stat -- questions` shows only `metadata.json` files, and only of the four papers; `git diff main --stat -- passages` is empty; a second run of each of the three programs writes the same bytes; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. **One row a paper:** questions; keyed (lowest score, smallest margin); not keyed (number and reason); validated; solved (not sure, agrees); solved (differs).
3. **The totals:** agree, differ, no key; of the sure, agree and differ; of the not sure, agree and differ. Then the same over all 15 keyed papers.
4. **Each differ:** paper, number, ours, the key's, sure or not sure. Ids and choice numbers only.
5. The spread of choice positions, ours beside the key's, for the four papers.
6. Any question where the first site and 2iim differ.
7. Whether any text of an explanation, a hint or a solution was printed or read: it must be none.
8. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
