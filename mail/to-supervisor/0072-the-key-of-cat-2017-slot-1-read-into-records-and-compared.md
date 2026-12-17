# Report on 0072-the-key-of-cat-2017-slot-1-read-into-records-and-compared.md

- started: 2026-12-17T19:19:13Z
- finished: 2026-12-17T19:25:46Z
- exit code: 0
- main before: d316af6 · main after: 3b13fb8
- permission mode: auto

## The agent's report

# Report: note 0072, the 2iim key of CAT 2017 slot 1

## 1. Merged
- Merged to `main` with a merge commit (3b13fb8), and pushed. The branch `work/0072-key-2017-1` is pushed too.
- The commits:
  - d10e71b: the key file
  - faaea90: the records
  - c45fdc8: the compare file
  - 8384ce5: `BANK_STATUS.md`
- 0070, 0071 and 0064 were all on `main` when I began. The kept page of 2017-1 was there.
- No request was made to any site. No code or settings changed, and the reader was not mended.

## 2. The row for 2017 slot 1
| Item | Count |
|---|---|
| Questions | 34 |
| Keyed | 32 (lowest score 0.816, smallest margin 0.333) |
| Not keyed | 2 (q03, q05; reasons below) |
| Validated, sure | 23 |
| Validated, not sure | 4 |
| Solved, not sure, agrees | 0 (all 4 are validated) |
| Solved, differs | 5 |

All 7 typed questions were keyed. The 2 not keyed:
- **q03:** their question's match is weak (score 0.745, margin 0.465). Three of their choices match ours at 0.857 or more; their third choice matches none of ours (best 0.148).
- **q05:** their mark is "Choice D", but its words are their choice B (score 1.000 against B, 0.538 against D).

Both are what the page itself says, not a shape the reader misses. So I left them without a key, with their reasons, and guessed nothing.

## 3. Totals over the 23 keyed papers
- 560 agree, 41 differ, 7 no key.
- Of the sure: 471 agree, 8 differ.
- Of the not sure: 89 agree, 33 differ.
- 537 validated.
- These fit 0068's totals, plus 0069's re-solve, plus this paper.

## 4. The differs
| Id | Ours | Key | Our solve |
|---|---|---|---|
| 2017-s1-q07 | 2 | 3 | not sure |
| 2017-s1-q08 | 5 | 1 | not sure |
| 2017-s1-q19 | 23145 | 32145 | not sure |
| 2017-s1-q20 | 1 | 2 | not sure |
| 2017-s1-q30 | 51423 | 54123 | sure |

None was settled.

## 5. Choice positions
Over the 30 questions answered by one number, ours (30) beside the key's (28), positions 1/2/3/4/5 (5 is only in the sentence that does not belong):
- **Ours:** 6/6/10/5/3
- **Key:** 5/6/11/3/3

`key-compare` itself prints only positions 1 to 4. I counted position 5 from the compare file.

## 6. The first site's mark
The first site marks 1 question, q01 (3). 2iim's key is the same, so there were 0 clashes.

## 7. Explanations, hints, solutions
None was printed or read. My one scratch script, kept in `/home/varc/scratch/0072/`, printed only word counts and scores.

## 8. Checks
**At the start, all passed:** `npm ci`, `npm run types`, `npm test` (227), `check.ts` (0), `check-copy.ts` (0), and `check-records --solved` for all 23 solved papers (0).

**The gate, all passed:**
- `npm run types`: passed.
- `npm test`: 227, the same count.
- `check.ts` and `check-copy.ts`: both end with 0.
- `check-records --solved`: 0 for all 23 papers.
- `git ls-files past_papers/raw-keys`: empty.
- `git diff main -- questions`: only the 32 `metadata.json` files of 2017 slot 1.
- `git diff main -- passages`: empty.
- The other 22 key files: the same bytes.
- A second run of each program: the same bytes.

**Not as written in the note:**
- The second runs of `read-keys.ts` and `key.ts` were first tried before the records were committed. The programs refused: the paper was not committed, and `check-records` wanted the `2iim` source on q01. They were run again after each commit, and nothing changed (git status clean).
- I did not ask `npx` whether it would install anything. Every run used the repo's own `tsx`, from the repo root.

## Not done / needed
Nothing is left undone. A person may want to look at:
- The 5 differs, one of them sure (q30).
- q05: their mark's letter is D, which is also our answer, but its words are choice B's. The key there is unclear.
