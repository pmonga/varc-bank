# Report on 0038-the-key-of-four-more-papers-read-into-records-and-compared.md

- started: 2026-12-17T15:15:15Z
- finished: 2026-12-17T15:20:33Z
- exit code: 0
- main before: b04c61f · main after: 60e1436
- permission mode: auto

## The agent's report

# Report: note 0038, the key of four more papers

## 1. Merged
Yes. I merged to `main` with a merge commit (`60e1436`) and pushed the branch and `main`.
- `afc5d88`: the four key files.
- `8dbccd7`: the records.
- `96cd431`: the four compare files.
- `a2d2c11`: `BANK_STATUS.md`.

One error I could not fix: the message of `afc5d88` says "92 of 96 keyed, 4 not". The truth is **91 keyed, 5 not**. `main` is not rewritten, so that message stays. `BANK_STATUS.md` and the later commits give the right counts.

Notes 0034 (all four pages kept) and 0036 were on `main`. I wrote no new code and mended no reader.

## 2. One row a paper

| Paper | Questions | Keyed (lowest score, smallest margin) | Not keyed | Validated | Solved, not sure, agrees | Solved, differs |
|---|---|---|---|---|---|---|
| 2022 slot 3 | 24 | 24 (0.927, 0.375) | 0 | 19 | 1 | 4 |
| 2021 slot 1 | 24 | 22 (0.909, 0.500) | 2: q02, q23 | 18 | 2 | 2 |
| 2021 slot 2 | 24 | 22 (0.978, 0.321) | 2: q03, q19 | 20 | 2 | 0 |
| 2021 slot 3 | 24 | 23 (0.955, 0.357) | 1: q10 | 19 | 3 | 1 |

**Why 5 are not keyed:** in each, "their marked choice matched none of ours surely (tied)".
- The page is in the known shape. Each question matched ours at score 1.
- But another of our choices shares most of the same words, so the margin is under 0.2 (0.056 to 0.153).
- I left them without a key and with that reason. The bar and the margin stay as they were.
- A check of mine, counts only: in each of the 5, exactly one of our choices has their marked choice's words in the same order. A later note could decide whether to match by word order. I did not do it: it would be new code, and the note did not ask for it.

## 3. Totals
**Four papers:** 84 agree, 7 differ, 5 no key.
- Of the sure: 76 agree, 4 differ (and 5 no key).
- Of the not sure: 8 agree, 3 differ.

**All 15 keyed papers:** 319 agree, 36 differ, 5 no key.
- Of the sure: 279 agree, 16 differ (and 5 no key).
- Of the not sure: 40 agree, 20 differ.
- Records validated across the bank: 277 (201 before, 76 now).

## 4. Each differ

| Question | Ours | Key | Solve |
|---|---|---|---|
| 2022-s3-q01 | 4321 | 4312 | sure |
| 2022-s3-q11 | 3 | 2 | not sure |
| 2022-s3-q20 | 1 | 2 | not sure |
| 2022-s3-q22 | 3214 | 2314 | sure |
| 2021-s1-q14 | 4 | 1 | not sure |
| 2021-s1-q21 | 3 | 2 | sure |
| 2021-s3-q03 | 3 | 2 | sure |

None is settled. They wait for a later note.

## 5. Spread of choice positions (1/2/3/4), ours against the key's

| Paper | Questions with 4 choices | Ours | Key |
|---|---|---|---|
| 2022 slot 3 | 21 | 4/5/7/5 | 3/7/6/5 |
| 2021 slot 1 | 19 | 8/4/3/4 | 7/5/2/3 |
| 2021 slot 2 | 19 | 5/5/4/5 | 5/5/4/3 |
| 2021 slot 3 | 19 | 2/1/10/6 | 1/2/9/6 |

## 6. First site against 2iim
Only one first-site mark exists in these papers: 2021 slot 1 q01. It agrees with 2iim, so there was no clash and nothing was held back.

## 7. Explanations, hints, solutions
None was printed or read. I printed only counts, scores, word counts, ids and choice numbers. I made no request to any site.

## 8. Checks
At the start, all passed:
- `npm ci`, `npm run types`, `npm test` (172 tests).
- `check.ts` and `check-copy.ts`: both ended with 0.
- `check-records.ts --paper <p> --solved`: 0 for all 16 solved papers (2020 slot 1 to 2025 slot 3).

At the gate, all passed:
- `npm run types`, and `npm test` with 172 tests (the count did not fall).
- `check.ts` and `check-copy.ts`: both ended with 0.
- `check-records.ts --solved`: 0 for all 16 solved papers.
- `git ls-files past_papers/raw-keys` is empty.
- `git diff main -- questions` shows only `metadata.json` files (91), and only of the four papers.
- `git diff main -- passages` is empty.
- Nothing changed in `.gitignore`, `config`, `scripts` or `tests`.
- A second run of each of the three programs, for each of the four papers, wrote the same bytes.

Not run: nothing the note named was skipped. 2020 slot 1 was not keyed, as the note said.

## What I need
A decision for a later note: should the 5 tied questions (2021 slot 1 q02 and q23; 2021 slot 2 q03 and q19; 2021 slot 3 q10) be keyed with a rule that also uses word order? That is new code, so it needs a ruling first.
