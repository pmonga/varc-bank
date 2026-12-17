# Report on 0088-the-list-for-a-person-by-code.md

- started: 2026-12-17T21:06:16Z
- finished: 2026-12-17T21:12:39Z
- exit code: 0
- main before: eb68882 · main after: a33cbc8
- permission mode: auto

## The agent's report

# Report on note 0088: the list for a person, made by code

## 1. Merged
Merged to `main` with a merge commit (`a33cbc8`). `main` and `work/0088-for-a-person` are both pushed.

- `7e764ab` adds the tests. They failed then, because the program was not there yet.
- `c9d7251` adds `scripts/bank/for-a-person.ts`.
- `78c802c` adds `checks/for-a-person.json`, its line and fields in `docs/For_the_reader.md`, and one line in the reader test.
- `c57c81b` adds one line to `BANK_STATUS.md`, counts only.

0086 and 0087 were both on `main` before I started.

## 2. Counts (from the code)
76 questions are on the list. All 76 have status `solved`. The counts match your 30 / 39 / 7.

- **settle: 30.** The key and our answer differ.
- **glance: 39.** Re-solved after the key was read, and now agreeing.
- **no_key: 7.** The same 7 you named: 2017-1 q03, q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05, q21.

By paper (settle / glance / no_key):

| Paper | settle | glance | no_key |
|---|---|---|---|
| 2025-3 | 1 | 1 | 0 |
| 2025-2 | 1 | 3 | 0 |
| 2025-1 | 1 | 1 | 0 |
| 2024-3 | 2 | 2 | 0 |
| 2024-2 | 1 | 3 | 0 |
| 2024-1 | 0 | 2 | 0 |
| 2023-3 | 0 | 1 | 0 |
| 2023-2 | 3 | 1 | 0 |
| 2023-1 | 1 | 3 | 0 |
| 2022-3 | 2 | 2 | 0 |
| 2022-2 | 1 | 0 | 0 |
| 2022-1 | 3 | 3 | 0 |
| 2021-3 | 1 | 0 | 0 |
| 2021-2 | 0 | 0 | 0 |
| 2021-1 | 1 | 1 | 0 |
| 2020-3 | 0 | 1 | 2 |
| 2020-2 | 2 | 0 | 1 |
| 2020-1 | 1 | 1 | 1 |
| 2019-2 | 0 | 3 | 0 |
| 2019-1 | 2 | 0 | 0 |
| 2018-2 | 2 | 2 | 0 |
| 2018-1 | 1 | 3 | 1 |
| 2017-2 | 1 | 4 | 0 |
| 2017-1 | 3 | 2 | 2 |

Each entry holds only: id, year, slot, number, group, kind, our answer, the key, `sure`, `status`, and `cases_in`.

- **`cases_in`:** `solution.json: doubt` when the doubt field is filled, then always `solution.json: ways`. 69 entries have both; the 7 no_key ones have `ways` only.
- **Rule I added:** a question in the settle group with an empty `doubt` stops the program.
- **Stale compare files:** the program also stops if a record's answer or `sure` does not match its `key-compare.json`. That way a stale compare file cannot slip through.

## 3. Tests
- The new tests in `tests/for-a-person.test.ts` failed before the program was written and pass after it (6 tests).
- The made-up bank has one record of each group and one that agrees and was never re-solved, which stays off the list.
- `--check` ends with 1 on a stale file and on a missing one, and writes nothing.
- Test count: 240 before, 246 after.

## 4. Records that could not be placed
None.

## 5. Checks
| Check | Result |
|---|---|
| Start (on `main`, before any change): `npm ci`, `npm run types`, `npm test` (240), `check.ts`, `check-copy.ts`, `check-records --solved` × 24 | all pass |
| Gate: `npm run types` | pass |
| Gate: `npm test` | 246 pass |
| Gate: `for-a-person.ts --check` | 0 |
| Gate: `check.ts` | 0 |
| Gate: `check-copy.ts` | 0 |
| Gate: `check-records --solved` × 24 | all 0 |
| `git diff main --stat` | only the 5 files the note allows |
| After the merge: `npm test` and `--check` | pass, 0 |

No request was sent to any site, no kept key page was opened and no explanation was read. No record, key, compare, config, `study/` or `past_papers/` file changed. I made no scratch files.

## Not quite as the note words it (for the supervisor to judge)
- **One line in `tests/for-the-reader.test.ts`:** I added the new file to the reader test's list of known files, with `by_paper` keys written as `<paper>`. Without that line, the 0087 test fails on any file in `checks/` it does not know. The line makes the test stricter: it now checks the new file's fields too. Without the page's new section the test fails, which I confirmed.
- **The page got a short subsection, not just a line:** to name the fields, I added a `### for-a-person.json` subsection at the end of section 2 ("Where things are"), next to the new table row. The test reads field names only from a section headed with the file's name. Nothing else on the page changed.

## What I need
Nothing. Settling the 76 is for the person the owner names.
