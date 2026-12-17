# Report on 0083-the-key-of-cat-2017-slot-2-read-into-records-and-compared.md

- started: 2026-12-17T20:27:57Z
- finished: 2026-12-17T20:33:41Z
- exit code: 0
- main before: 7b71a57 · main after: ee50ed3
- permission mode: auto

## The agent's report

# Report: note 0083, the 2iim key of CAT 2017 slot 2

**What happened.** The key for 2017 slot 2 is read, written into the records and compared. All 34 questions got a key. 29 agree with our answer and are now validated; 5 differ. The work is merged to `main` and pushed (merge `ee50ed3`). No code changed, no site was contacted, and no differ was settled.

## 1. Merge and commits
- **Merged:** yes. The branch is `work/0083-key-2017-2`, also pushed.
- **When I began:** 0072, 0076, 0077 and 0082 were all already merged on `main`. The working tree was clean.
- **Commits:**
  - `18615e1` the key file
  - `11e264f` the records
  - `1a62513` the compare file
  - `adb7816` `BANK_STATUS.md`

## 2. The row for 2017 slot 2
| Questions | Keyed | Not keyed | Validated, sure | Validated, not sure | Solved, not sure, agrees | Solved, differs |
|---|---|---|---|---|---|---|
| 34 | 34 | 0 | 24 | 5 | 0 | 5 |

- **Lowest score:** 0.808.
- **Smallest margin:** 0.087, on q02. That question's choice was a tie, so it was keyed by the rule that takes the one choice with exactly the same words in the same order. Every other margin is 0.333 or more.
- **Typed questions:** all 7 keyed. The bar (0.8) and the margin (0.2) were not changed.

## 3. Totals over all 24 keyed papers
- **All 642 questions:** 599 agree, 36 differ, 7 have no key.
- **Sure:** 497 agree, 4 differ.
- **Not sure:** 102 agree, 32 differ.
- **Validated:** 566.

The sums from the compare files and the counts from the records give the same numbers.

## 4. The differs
| Question | Ours | Key | Our solve |
|---|---|---|---|
| 2017-s2-q01 | 54213 | 53421 | not sure |
| 2017-s2-q11 | 32514 | 43512 | not sure |
| 2017-s2-q13 | 3 | 4 | sure |
| 2017-s2-q18 | 1 | 4 | sure |
| 2017-s2-q28 | 1 | 3 | sure |

## 5. Which choice the answers fall on
Over the 27 four-choice questions:

| | Choice 1 | Choice 2 | Choice 3 | Choice 4 |
|---|---|---|---|---|
| Ours | 7 | 5 | 9 | 6 |
| Key | 5 | 5 | 9 | 8 |

## 6. First-site marks
The first site marks no question on this paper. There is nothing to compare with 2iim, and there were 0 clashes.

## 7. Explanations, hints and solutions
None was printed or read. I printed only counts, scores, labels and answer values.

## 8. Checks
- **Before I started:** `npm ci` ran; `npm run types` passed; `npm test` passed 227 of 227; `check.ts` and `check-copy.ts` ended with 0; `check-records --solved` ended with 0 for all 24 papers.
- **Before the merge:**
  - `npm run types` passed.
  - `npm test` passed 227 of 227, the same count as before.
  - `check.ts` and `check-copy.ts` ended with 0.
  - `check-records --solved` ended with 0 for all 24 papers.
  - `git ls-files past_papers/raw-keys` is empty.
  - The changes under `questions/` are only the 34 `metadata.json` files of 2017 slot 2; nothing under `passages/` changed.
  - `scripts`, `tests`, `.gitignore` and `config/pastpapers.json` are unchanged.
  - The other 23 key files and 23 compare files have the same bytes as before.
- **Second runs:** each of the three programs was run again and wrote the same bytes. `key.ts` refused its second run until the records were committed, because it requires that; after the commit, it changed nothing.
- **Not run:** nothing the note asked for was skipped. My scratch folder was inside the repo, never committed, and is now removed.

## Not done, and what I need
- **Not done:** the 5 differs are left as they are, as the note says.
- **Needed:** nothing.
