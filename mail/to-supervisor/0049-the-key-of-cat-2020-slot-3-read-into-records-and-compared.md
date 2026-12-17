# Report on 0049-the-key-of-cat-2020-slot-3-read-into-records-and-compared.md

- started: 2026-12-17T16:25:12Z
- finished: 2026-12-17T16:30:04Z
- exit code: 0
- main before: 42e230f · main after: 2aa5370
- permission mode: auto

## The agent's report

# Report: note 0049, the key of CAT 2020 slot 3

The 2iim key of 2020 slot 3 is read, put into the records and compared. 24 of 26 questions are keyed, 18 are validated by code, and 1 differs from ours. No code changed, no request was made, and nothing was settled.

## 1. Merge
- Merged to `main` with a merge commit (2aa5370) and pushed. Branch `work/0049-key-2020-3`, also pushed.
- The commits:
  - cb464b2: the key file.
  - 28ce798: the records.
  - e1fc96c: the compare file.
  - ddc76f7: `BANK_STATUS.md`.
- Notes 0043, 0044, 0046, 0047 and 0048 were all on `main` when I began.

## 2. The row

| questions | keyed (lowest score, smallest margin) | not keyed | validated (sure) | validated (not sure) | solved (not sure, agrees) | solved (differs) |
|---|---|---|---|---|---|---|
| 26 | 24 (0.92; 0.118) | 2 | 18 | 0 | 5 | 1 |

- **The smallest margin, 0.118,** is on q24: a tied choice, keyed by the rule that exactly one of ours has the same words in the same order. Every other margin is 0.346 or more. The bar (0.8) and the margin (0.2) were not lowered.
- **The 2 not keyed** were refused by the reader's own guards. I did not mend the reader, and no key was guessed. Both are sure solves.
  - 2020-s3-q05 (a typed order): the page's mark has 22 words beside the order, and they are none of its sentences (best score 0.21).
  - 2020-s3-q21: the page's mark names choice C, but its words are choice B's word for word (score 1.0). The letter and the words disagree, which looks like a misprint on the page.
  - For a person: the values these two broken marks seem to give match our answers (q05 by the mark's digits, q21 by the mark's words). They were not used.

## 3. Totals over the 18 keyed papers
- 393 agree, 41 differ, 4 have no key.
- Of the sure solves: 341 agree, 18 differ.
- Of the not sure solves: 52 agree, 23 differ.
- 339 are validated.
- These are 0046's totals plus this paper's.

## 4. The one differ
- 2020-s3-q23: ours 1, the key's 3, not sure. It is listed, not settled.

## 5. Choice positions (21 questions with four choices)
- Ours: 4 / 6 / 3 / 8.
- The key's: 4 / 6 / 3 / 7. The key has one fewer because q21 has no key.

## 6. The first site
It marks 1 question, q01 (choice 2). The 2iim key is the same, so there are no clashes.

## 7. Explanations, hints and solutions
None were printed or read. To look at q05 and q21 I printed only the mark's letter or digits, word counts and match scores.

## 8. Checks
All of these passed:
- `npm ci` and `npm run types`.
- `npm test`: 190, before and after. The count did not fall.
- `check.ts`: 0. `check-copy.ts`: 0.
- `check-records --solved` for all 18 solved papers, at the start and at the end: 0 each.
- `git ls-files past_papers/raw-keys` is empty.
- Against `main`, the questions folder shows only `metadata.json` of 2020 slot 3 (24 files), and the passages folder shows nothing.
- No other paper's key file or compare file changed. `.gitignore`, `config/`, `scripts/` and `tests/` are unchanged.
- A second run of each of the three programs wrote the same bytes.
  - The second runs of `read-keys.ts` and `key.ts` worked only after the records were committed. Before that, both refused (their own guards).

Not run: `key.ts --all` and `key-compare.ts --all`. The note asked for this paper only.

## Not done, and what I need
- Nothing is left undone in this note.
- A person may want to look at q05 and q21, which have no key because of the page, and at q23, which differs from the key.
