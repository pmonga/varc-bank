# Report on 0053-the-not-sure-that-agree-with-the-key-validated.md

- started: 2026-12-17T16:56:39Z
- finished: 2026-12-17T17:02:47Z
- exit code: 0
- main before: 06865c9 · main after: f5ba396
- permission mode: auto

## The agent's report

# Report: note 0053, a not-sure solve the 2iim key agrees with is now "validated"

## What happened
- **Merged to `main` and pushed** (merge commit `f5ba396`). The branch `work/0053-not-sure-agree-validated` is pushed too. Commits:
  - `90359c3`: the tests.
  - `c7d5469`: the code.
  - `2b6b0ae`: the records.
  - `bf2d5f2`: `BANK_STATUS.md`.
- `docs/What_the_design_says.md` on `main` is v1.02 (`344e3f9`). Note 0052 was already on `main` (`06865c9`) when I began, so 2019 slot 1 is included.
- **`check-records.ts` rule 9 (a) is mended:** a record may be "validated" when it holds a key that agrees with our solve, sure or not sure, and its review has no "re-solved after the key was read" entry. Rule (b) is unchanged. The comment at the top now names `from-owner.md` entry 3 and the design copy v1.02. The failure message no longer says "not sure"; nothing else in the check changed.
- **`key.ts` is mended:**
  - A not-sure solve that the 2iim key agrees with now becomes "validated". It gets one review entry by code with `what` = "the 2iim key agrees with a not-sure solve; its doubt is kept". Its `updated` and `version` change, and nothing else.
  - A sure solve that agrees is handled as before. A solve that differs stays "solved". A record already validated is not touched again.
  - The comment says that every later key run validates a not-sure solve that agrees in the same way.
- **The run** was `key.ts --all --note 0053`, over every paper with a key file (19). It validated 54 records. Only `metadata.json` files changed; no passage changed.
- No request was made to any site, no kept key page was opened, and no explanation was read.

## One row a paper
| Paper | Questions | Validated (sure) | Validated (not sure, new here) | Solved: agrees, re-solved after the key | Solved: differs | No key |
|---|---|---|---|---|---|---|
| 2019-1 | 34 | 27 | 5 | 0 | 2 | 0 |
| 2020-1 | 26 | 20 | 3 | 0 | 2 | 1 |
| 2020-2 | 26 | 19 | 4 | 0 | 2 | 1 |
| 2020-3 | 26 | 18 | 5 | 0 | 1 | 2 |
| 2021-1 | 24 | 20 | 2 | 0 | 2 | 0 |
| 2021-2 | 24 | 22 | 2 | 0 | 0 | 0 |
| 2021-3 | 24 | 20 | 3 | 0 | 1 | 0 |
| 2022-1 | 24 | 17 | 1 | 0 | 6 | 0 |
| 2022-2 | 24 | 19 | 4 | 0 | 1 | 0 |
| 2022-3 | 24 | 19 | 1 | 0 | 4 | 0 |
| 2023-1 | 24 | 17 | 3 | 0 | 4 | 0 |
| 2023-2 | 24 | 18 | 2 | 0 | 4 | 0 |
| 2023-3 | 24 | 19 | 4 | 0 | 1 | 0 |
| 2024-1 | 24 | 21 | 1 | 0 | 2 | 0 |
| 2024-2 | 24 | 18 | 2 | 0 | 4 | 0 |
| 2024-3 | 24 | 19 | 1 | 0 | 4 | 0 |
| 2025-1 | 24 | 18 | 4 | 1 | 1 | 0 |
| 2025-2 | 24 | 16 | 4 | 3 | 1 | 0 |
| 2025-3 | 24 | 19 | 3 | 1 | 1 | 0 |
| **Total** | **472** | **366** | **54** | **5** | **43** | **4** |

- That makes 420 of 472 validated. No record is validated by a person, and none falls outside these columns.
- The "differs" column includes the 3 records in 2025 whose re-solve moved them off the key.

## Ids validated in this note
- 2019-1: q01 q08 q10 q27 q33
- 2020-1: q06 q10 q15
- 2020-2: q08 q16 q20 q23
- 2020-3: q06 q18 q24 q25 q26
- 2021-1: q17 q19
- 2021-2: q12 q16
- 2021-3: q15 q22 q24
- 2022-1: q05
- 2022-2: q09 q10 q19 q24
- 2022-3: q17
- 2023-1: q16 q17 q18
- 2023-2: q08 q17
- 2023-3: q11 q13 q14 q19
- 2024-1: q21
- 2024-2: q02 q17
- 2024-3: q22
- 2025-1: q02 q06 q10 q17
- 2025-2: q05 q06 q13 q22
- 2025-3: q06 q10 q14

## Tests
The count went from 196 to 202.

**Added: six tests**, in `key-into-records.test.ts`, under "a not sure solve the 2iim key agrees with is validated, its doubt kept (note 0053)":
- (a) A not-sure solve that agrees is validated with the one entry, and its solution file is unchanged byte for byte.
- (b) A not-sure solve that differs stays solved.
- (c) A not-sure solve that agrees but was re-solved after the key stays solved. If it is marked validated, the check fails it until a person settles it.
- (d) The check passes a validated not-sure record whose key agrees, and fails one whose key differs or is empty.
- (e) A validated not-sure record with no doubt said fails the check.
- (f) A second run writes the same bytes.

**Mended, by name** (each mend keeps everything the old test proved):
- 0036 (b): it now expects "validated", the one entry, the solution file unchanged and the check passing.
- 0036 (h): instead of "a not sure that agrees fails", it now checks that a not-sure record that differs fails and a not-sure record with no key fails.
- 0036 (i): it also checks that the not-sure record stays as it is on a second run.
- 0043 (b): its first key run now validates q03. The re-solve in that test then sets the record back to "solved", as a re-solve after validation must, or the check fails it.
- bank.test 0007 (d), and (d, g) for "active": a not-sure record with a key that agrees now passes. A not-sure record with no key, or with a key that disagrees, fails.

**Before the code:** 7 tests failed: the new (a) and (e), and the mended 0036 (b), 0036 (i), 0043 (b), and 0007 (d) and (d, g).

**Passed before the code, and why:**
- New (b): a not-sure solve that differs was already left as "solved".
- New (c): the rule for a re-solved record did not change.
- New (d): only the check passing a validated not-sure record is new behaviour, and the code had not yet validated any record for it to see.
- New (f): it was already the same bytes.
- Mended 0036 (h): the old check already failed these cases.

## Checks
- **At the start**, all passed: `npm ci`, `npm run types`, `npm test` (196), `check.ts` ended with 0, `check-copy.ts` ended with 0, and `check-records --solved` ended with 0 for all 19 solved papers.
- **At the end**, all passed:
  - `npm run types`; `npm test`: 202 pass.
  - `check.ts` and `check-copy.ts` both ended with 0.
  - `check-records --solved` ended with 0 for all 19 papers. Every solved paper has a key file, so no paper without one was there to check.
  - `git diff main --stat -- questions` shows only 54 `metadata.json` files; `-- passages` is empty.
- `key-compare.ts --all`, run again, wrote the same bytes.
- A second `key.ts --all` run changed nothing.
- **Not run:** nothing in the gate was skipped.

## Not done / what I need
Nothing. Nothing in the note went against `CLAUDE.md` or the design copy.
