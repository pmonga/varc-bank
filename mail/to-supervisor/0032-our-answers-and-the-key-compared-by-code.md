# Report on 0032-our-answers-and-the-key-compared-by-code.md

- started: 2026-12-17T14:33:44Z
- finished: 2026-12-17T14:38:16Z
- exit code: 0
- main before: 5a26e13 · main after: d288eda
- permission mode: auto

## The agent's report

# Report on note 0032: our answers compared with the 2iim key, by code

The program was written and run for all 11 keyed papers, and the branch is merged to `main` and pushed. Of 264 questions, 230 agree with the key, 34 differ and 0 have no key. Nothing was settled: no record changed and no status changed.

## 1. Merge and commits
Note 0031 was already on `main` with all 11 key files. Branch `work/0032-key-compare`, merged with merge commit `d288eda`:
- `d337899`: the program `scripts/bank/key-compare.ts` (`--paper <y>-<s>` or `--all`) and 9 tests.
- `2b4de0a`: the 11 `checks/<paper>/key-compare.json` files.
- `cb6e58a`: the `BANK_STATUS.md` line.

## 2. One row a paper
| Paper | Questions | Agree | Differ | No key | Sure: agree / differ | Not sure: agree / differ |
|---|---|---|---|---|---|---|
| 2022-1 | 24 | 18 | 6 | 0 | 17 / 3 | 1 / 3 |
| 2022-2 | 24 | 23 | 1 | 0 | 19 / 0 | 4 / 1 |
| 2023-1 | 24 | 20 | 4 | 0 | 17 / 2 | 3 / 2 |
| 2023-2 | 24 | 20 | 4 | 0 | 18 / 1 | 2 / 3 |
| 2023-3 | 24 | 23 | 1 | 0 | 19 / 1 | 4 / 0 |
| 2024-1 | 24 | 22 | 2 | 0 | 21 / 0 | 1 / 2 |
| 2024-2 | 24 | 20 | 4 | 0 | 18 / 2 | 2 / 2 |
| 2024-3 | 24 | 20 | 4 | 0 | 19 / 3 | 1 / 1 |
| 2025-1 | 24 | 22 | 2 | 0 | 18 / 1 | 4 / 1 |
| 2025-2 | 24 | 20 | 4 | 0 | 16 / 1 | 4 / 3 |
| 2025-3 | 24 | 22 | 2 | 0 | 19 / 0 | 3 / 2 |

## 3. Totals
| | Questions | Agree | Differ | No key | Sure: agree / differ | Not sure: agree / differ |
|---|---|---|---|---|---|---|
| 2025, three slots | 72 | 64 | 8 | 0 | 53 / 2 | 11 / 6 |
| All 11 papers | 264 | 230 | 34 | 0 | 201 / 14 | 29 / 20 |

## 4. Every differ (paper, number: ours → key, our sure, second solve)
- 2022-1:
  - q01: 3 → 2, not sure
  - q06: 2 → 4, sure
  - q09: 2 → 4, sure
  - q11: 1243 → 2143, not sure
  - q20: 2 → 4, not sure
  - q24: 3 → 4, sure
- 2022-2:
  - q13: 3 → 4, not sure
- 2023-1:
  - q05: 5 → 3, not sure
  - q07: 2413 → 4123, sure
  - q21: 1 → 3, sure
  - q24: 4312 → 4123, not sure
- 2023-2:
  - q12: 4 → 3, not sure
  - q19: 4213 → 4132, not sure
  - q21: 2 → 1, sure
  - q22: 1 → 3, not sure
- 2023-3:
  - q12: 4 → 2, sure
- 2024-1:
  - q03: 2 → 1, not sure
  - q13: 1 → 2, not sure
- 2024-2:
  - q08: 3 → 1, sure
  - q13: 2 → 1, sure
  - q14: 2 → 4, not sure
  - q18: 4 → 2, not sure
- 2024-3:
  - q03: 3 → 2, sure
  - q07: 4 → 3, not sure
  - q14: 1 → 4, sure
  - q17: 2 → 3, sure
- 2025-1:
  - q01: 3142 → 2143, not sure, second 2143
  - q24: 3 → 2, sure, second 3
- 2025-2:
  - q07: 2 → 3, not sure, second 2
  - q09: 4 → 3, sure, second 4
  - q12: 1432 → 1423, not sure, second 1423
  - q15: 4 → 1, not sure, second 1
- 2025-3:
  - q01: 2134 → 2143, not sure, second 2143
  - q16: 1 → 2, not sure, second 1

In 2025, the second solve sides with the key on 4 of the 8 differs and with us on the other 4. 14 of the 34 differs were marked sure.

## 5. The first site's marks
There are 9 marks, all on q01 of each paper: none in 2025-1 or 2025-3, one in each of the other nine papers. All 9 agree with the 2iim key; none differ. In 2022-1, q01 the first site and 2iim agree with each other and differ from ours (this was already known from note 0024).

## 6. The spread (four-choice questions only; positions 1/2/3/4)
| Paper | Four-choice questions | Ours | Key |
|---|---|---|---|
| 2022-1 | 21 | 2/9/8/2 | 2/7/6/6 |
| 2022-2 | 21 | 3/3/6/9 | 3/3/5/10 |
| 2023-1 | 20 | 3/4/8/5 | 2/4/9/5 |
| 2023-2 | 20 | 7/4/6/3 | 7/3/8/2 |
| 2023-3 | 20 | 2/4/5/9 | 2/5/5/8 |
| 2024-1 | 22 | 6/8/5/3 | 5/9/5/3 |
| 2024-2 | 22 | 2/8/1/11 | 4/8/0/10 |
| 2024-3 | 22 | 5/4/9/4 | 4/4/10/4 |
| 2025-1 | 20 | 9/3/4/4 | 9/4/3/4 |
| 2025-2 | 20 | 4/4/6/6 | 5/4/7/4 |
| 2025-3 | 20 | 6/3/4/7 | 5/4/4/7 |
| All | 228 | 49/54/62/63 | 48/55/62/63 |

**My reading:** the keys lean where ours lean. Where we pick choice 4 most (2022-2, 2023-3, 2024-2, 2025-3), the key does too, by about the same amount. So the lean is the paper's, not the solver's. The one exception goes the other way: in 2022-1 we chose 4 only 2 times against the key's 6, and 4 of that paper's 6 differs are a key of 4.

## 7. Tests
`tests/key-compare.test.ts` adds 9 tests, on a made-up paper in a temporary folder. The count went from 152 to 161, and none was loosened. All 9 failed before the program existed. The tests check:
- (a) an agree, a differ and a no key, for a choice question;
- (b) a typed agree, and a typed differ with the same digits in another order;
- (c) a question missing from the key file counts as no key;
- (d) the totals, split by sure and not sure;
- (e) the spread;
- (f) the first site's mark and whether it agrees with the 2iim key, and the second solve's answer;
- (g) a paper not solved is refused, and nothing is written;
- (h) a paper with no key file, or a key file naming a question not in the paper, is refused, and nothing is written;
- (i) no record changes, and a second run writes the same bytes.

## 8. Checks
- **At the start, before any change:** `npm ci`, `npm run types`, `npm test` (152), `check.ts` and `check-copy.ts` all passed. `check-records --solved` passed for all 14 solved papers.
- **At the gate:** `npm run types` passed. `npm test` passed with 161. `check.ts` and `check-copy.ts` both ended with 0. `check-records --solved` ended with 0 for all 14 papers. `git diff main --stat -- questions passages` was empty. A second run of the program wrote the same bytes (same sha256).
- **Not done, as the note says:** no request to any site, no page in `raw-keys/` opened, no explanation read, no record or status changed.
- **No compare for 2021 slots 1–2 and 2022 slot 3:** they are solved but have no key file.

## What is not done, and what I need
- The 34 differs are listed only. They wait for the later note: the one-question explanation read and the two cases.
- 14 of the differs were marked sure. They may be worth reading first.
- I need no decision from the owner for this note.
