# Report on 0036-the-key-into-the-records-and-validated-by-code.md

- started: 2026-12-17T14:58:30Z
- finished: 2026-12-17T15:08:13Z
- exit code: 0
- main before: 816ac9c · main after: cab8f59
- permission mode: auto

## The agent's report

# Report: note 0036, the 2iim key into the records

## 1. What happened
- Note 0032 was already merged on `main`, so the work went ahead.
- Merged to `main` with a merge commit (`cab8f59`) and pushed. The branch `work/0036-key-into-records` is pushed too.
- Commits:
  - `d54e332`: the tests.
  - `dc802cd`: the code.
  - `5719b71`: the records, in one commit.
  - `ff934bc`: `BANK_STATUS.md`.
- I mended `scripts/bank/key.ts` rather than writing a new script. It takes `--paper` or `--all`, where `--all` means the papers that have a key file. It does rules 4 and 6.
- Three other files changed:
  - `records.ts` gained `readKeyFile` and `keyOf` (rule 4), so the program and the check share one copy.
  - `check-records.ts` was mended for rule 5.
  - `key-compare.ts` now takes the first site's mark from the read file, because `metadata.key` now holds the 2iim key. Before the run, every read-file key matched its metadata key, so its output is the same bytes.
- **One choice to know about:** the program's own start check lets a record pass if it still holds the kept-page key as it was before 0036, because that is exactly what the program mends. The command-line check never lets that through, and the 9 kept-page keys of the 11 papers all agree with the 2iim key. A key left empty still passes, as today; that is the state before the program runs on a new paper.

## 2. By paper

| Paper | Questions | Key from 2iim | Validated | Solved (not sure, agrees) | Solved (differs) |
|---|---|---|---|---|---|
| 2022-1 | 24 | 24 | 17 | 1 | 6 |
| 2022-2 | 24 | 24 | 19 | 4 | 1 |
| 2023-1 | 24 | 24 | 17 | 3 | 4 |
| 2023-2 | 24 | 24 | 18 | 2 | 4 |
| 2023-3 | 24 | 24 | 19 | 4 | 1 |
| 2024-1 | 24 | 24 | 21 | 1 | 2 |
| 2024-2 | 24 | 24 | 18 | 2 | 4 |
| 2024-3 | 24 | 24 | 19 | 1 | 4 |
| 2025-1 | 24 | 24 | 18 | 4 | 2 |
| 2025-2 | 24 | 24 | 16 | 4 | 4 |
| 2025-3 | 24 | 24 | 19 | 3 | 2 |
| **Total** | **264** | **264** | **201** | **29** | **34** |

These totals are the counts the note expected. No record was re-solved after its key was read.

## 3. First site and 2iim differ
None.

## 4. Tests
- Count: 161 before, 172 after. None loosened.
- New file `tests/key-into-records.test.ts`, 11 tests:
  - (a) agrees with a sure solve: validated, with the one review entry; nothing else in the record changes.
  - (b) agrees with a not-sure solve: stays solved.
  - (c) differs: stays solved, `agrees_with_ours` false.
  - (d) no key file, or a key file that does not key the question: the read file's key, nothing validated.
  - (e) the first site and 2iim differ: refused, the question listed, nothing written.
  - (f) a record with the "re-solved after the key was read" entry stays solved; marked validated, the check fails it unless a person settled it.
  - (g) the check fails a key that is not what the files make.
  - (h) the check fails a record marked validated without rule 9.
  - (i) a second run writes the same bytes.
  - (j) no solution, css, question or passage file changes.
  - (k) a paper that fails `check-records --solved` is refused.
- Run before the code: (a), (b), (c), (e), (f) and (g) failed. (d), (h), (j) and (k) passed, because they prove behaviour that already existed. (i) passed because without the new code nothing was written.
- Old tests mended, not loosened:
  - `tests/bank.test.ts`: 1 expected message changed (same test), and the counts now have the new fields. A check was added that a key from the read file validates nothing.
  - `tests/key-compare.test.ts`: its set-up now writes the key file before running `key.ts`, as the new rule needs. Its test (f) is now the case where the two sites differ.

## 5. Checks
All of these ended with 0, at the start and again before the merge:
- `npm ci`, `npm run types` and `npm test`.
- `check.ts` and `check-copy.ts`.
- `check-records --solved` for all 16 solved papers (the 5 with no key file too).

After the run:
- A second `key.ts --all` changed no file.
- `key-compare.ts --all` wrote the same bytes.
- `git diff main --stat -- questions` showed only `metadata.json` files (264).
- `git diff main --stat -- passages` was empty.
- A check by code on each of the 264 changed records: the 201 validated changed only key, status, one review entry by code, the date and version +1; the other 63 changed only their key; all now hold `from: "2iim"`.

Not done or not run:
- No request was made to any site, no file in `past_papers/raw-keys/` was opened, and no explanation was read.
- `key.ts` was not run on the 5 papers with no key file (2020-1, 2021 slots 1 to 3, 2022-3). They stay as they were.
- The 34 that differ are untouched apart from their key; they wait for a later note.

## What I need
Nothing.
