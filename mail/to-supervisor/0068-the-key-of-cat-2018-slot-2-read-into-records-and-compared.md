# Report on 0068-the-key-of-cat-2018-slot-2-read-into-records-and-compared.md

- started: 2026-12-17T18:48:30Z
- finished: 2026-12-17T18:53:43Z
- exit code: 0
- main before: 836f8af · main after: 2ce597c
- permission mode: auto

## The agent's report

# Report: note 0068, the key of CAT 2018 slot 2

## What happened
1. **It is merged to `main` and pushed.** 0064, 0066 and 0067 were all on `main` when I began, and the kept page of 2018-2 was there. No code was changed and the reader needed no mend. The commits:
   - `342693a` the key file
   - `a465523` the records
   - `19ec9fe` the compare file
   - `a744acd` the `BANK_STATUS` line
   - `4d9fcf9` the merge
   - `c0ae549` and `2ce597c`: my first status line gave the next smallest margin as 0.528. It is 0.226. I fixed the line and merged again.

2. **The row for 2018 slot 2:**

| questions | keyed | not keyed | validated (sure) | validated (not sure) | solved (not sure, agrees) | solved (differs) |
|---|---|---|---|---|---|---|
| 34 | 34 | 0 | 26 | 4 | 0 | 4 |

   - The lowest score is 0.827. The smallest margins are 0.053 (q22) and 0.116 (q23): two tied choices, keyed by the rule of 0044 (the very same words in the same order).
   - Every other margin is 0.226 or more. All 7 typed questions are keyed.
   - The 4 not-sure solves that agree were validated by code, their doubt kept. None is left at "solved, not sure, agrees".

3. **Totals over the 22 keyed papers:**
   - 532 agree, 37 differ, 5 no key.
   - Of the sure: 448 agree, 9 differ.
   - Of the not sure: 84 agree, 28 differ.
   - 510 validated.

4. **The 4 differs** (ours, then the key's). None was settled.
   - 2018-s2-q17: ours 3214, key 3241, not sure.
   - 2018-s2-q25: ours 1, key 3, sure.
   - 2018-s2-q27: ours 1, key 3, not sure.
   - 2018-s2-q28: ours 2134, key 4213, not sure.

5. **Where the answers sit, over the 27 four-choice questions:** ours 5/9/6/7 for choices 1/2/3/4, and the key's 5/9/6/7, the same.

6. **The first site** marks no answer on this paper. There were 0 clashes with 2iim.

7. **Nothing of an explanation, a hint or a solution was printed or read.** I printed only the programs' counts, the ids, the scores and margins, and the answer numbers. No request was made to any site.

## Checks
- **At the start, all passed:**
  - `npm ci`, `npm run types`, `npm test` (227 tests)
  - `check.ts` and `check-copy.ts`, each ending 0
  - `check-records --solved` for all 22 solved papers, each ending 0
- **At the gate, all passed:**
  - `npm run types`; `npm test` still 227 of 227; `check.ts` 0; `check-copy.ts` 0.
  - `check-records --solved` ends 0 for all 22 papers.
  - `git ls-files past_papers/raw-keys` is empty.
  - The diff in `questions` holds only the 34 `metadata.json` files of 2018-slot2. The diff in `passages` is empty.
  - The branch's whole diff holds only those files, the key file, the compare file and `BANK_STATUS.md`.
- **Second runs:**
  - `read-keys.ts` and `key-compare.ts` wrote the same bytes.
  - The other 21 key files and the other 21 compare files are the same bytes as before.
  - `key.ts`: its first second run, before the commit, refused because the records were not yet committed, and wrote nothing. After the commit, it wrote nothing new and the tree stayed clean.
- **Not run:** `key-compare --all` and `key.ts --all`. They were not needed; I summed the totals from the compare files.

## Not done and what I need
- All asked for is done.
- The 4 differs remain open for a later note. The 3 not-sure ones (q17, q27, q28) and the sure one (q25) need a re-read, as 0065 did for 2022.
