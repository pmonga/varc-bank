# Report on 0058-the-key-of-cat-2019-slot-2-read-into-records-and-compared.md

- started: 2026-12-17T17:39:38Z
- finished: 2026-12-17T17:44:01Z
- exit code: 0
- main before: 7eebd02 · main after: 274c49a
- permission mode: auto

## The agent's report

# Report: note 0058, the 2iim key of CAT 2019 slot 2

## What happened

1. **Merged** to `main` with a merge commit (274c49a), and both branches are pushed. The commits are 881b57b (the key file), c9b1d03 (the records), d1182be (the compare file) and d8c76d9 (`BANK_STATUS.md`). When I began, notes 0053, 0055, 0056 and 0057 were all merged on `main`, and the page of 2019 slot 2 was kept. No code changed.

2. **The row for 2019 slot 2:**
   - **Questions:** 34.
   - **Keyed:** 32 (lowest score 0.809, smallest margin 0.442; the bar stays 0.8 and the margin 0.2).
   - **Not keyed:** 2 (q17, q18), both weak, at 0.796 and 0.768. The page is in the shape note 0052 found: it sets the direction line of the 4 four-sentence typed questions apart, as a passage. Our records hold that line in the question's words, so the two shortest of those questions fall under the bar. Their sentences are not the problem. The page does not break the reader, and the note wants no new code, so I did not mend the reader and left the two without a key, with their reason.
   - **Validated, sure:** 28.
   - **Validated, not sure:** 2.
   - **Solved, not sure, agrees:** 0.
   - **Solved, differs:** 2.

3. **Totals over the 20 keyed papers:**
   - 462 agree, 38 differ, 6 have no key.
   - Of the sure: 397 agree, 15 differ.
   - Of the not sure: 65 agree, 23 differ.
   - Validated: 450.

4. **Each differ** (none settled):
   - 2019-s2-q30: ours 2, the key's 1; sure.
   - 2019-s2-q33: ours 3, the key's 1; not sure.

5. **Spread of choice positions** (1/2/3/4): ours 6/9/7/5, the key's 7/8/7/5.

6. **The first site** marks one question, q01, with 1. 2iim gives the same, so there were 0 clashes.

7. **No text** of an explanation, a hint or a solution was printed or read. I printed only word counts, scores and counts by code, and the reader prints no word of the page.

## Checks

8. Each check below ran at the start and again at the gate, and passed:
   - `npm ci`.
   - `npm run types`.
   - `npm test`: 209 tests pass, the same count as before.
   - `check.ts` ended with 0.
   - `check-copy.ts` ended with 0.
   - `check-records.ts --solved` ended with 0 for all 20 solved papers.

   At the gate also:
   - `git ls-files past_papers/raw-keys` is empty.
   - The diff in `questions/` holds only the 32 `metadata.json` files of 2019 slot 2, and the diff in `passages/` is empty.
   - `.gitignore`, `config/`, `scripts/` and `tests/` are unchanged.
   - Every other key file has the same bytes as before (checked against their sha256).
   - A second run of each program wrote the same bytes. For `key.ts`, the second run had to wait until after the records commit: before it, the program refused because the records were not committed, and wrote nothing.
   - `key-compare.ts --all` left every other compare file unchanged.

   I made no request to any site. My scratch files are in `.scratch/0058/`, which git does not track.

## What is not done, and what I need

- q17 and q18 have no key. Getting one needs a reader change: for example, counting the passage the page sets apart, which matches none of ours, as the direction line of the questions under it. A note would have to ask for that.
- The 2 differs, q30 and q33, wait for a note that has them read again with the key known.
