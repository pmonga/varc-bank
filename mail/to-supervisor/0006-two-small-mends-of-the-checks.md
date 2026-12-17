# Report on 0006-two-small-mends-of-the-checks.md

- started: 2026-12-17T10:08:55Z
- finished: 2026-12-17T10:11:16Z
- exit code: 0
- main before: b6b117d · main after: e8768e0
- permission mode: auto

## The agent's report

# Report: note 0006, two small mends of the checks

## What happened
Both mends are done and merged to `main` with a merge commit. `main` and the branch are pushed.

Before I started, 0005 was on `main`: all 4 passages of 2025 slot 1 have a `direction` field. All the start checks passed.

Commits on `work/0006-check-mends`:
- `d16fa68`: the code and the tests.
- `f8253dc`: `BANK_STATUS.md`, one line under "Notes".
- `e8768e0`: the merge to `main`.

1. **`checks/` in the eight-words test.** `check-records.ts` now runs `copiedInFolder` over the whole of `checks/` as well as `study/`. It is the same code `compare.ts` uses, so there is still one copy of the test.
2. **The key's guard.** The "is it committed" test in `key.ts` is now its own function, `committed(paper)`. It returns whether the records are committed and, if not, why. `main()` calls it.
   - Behaviour is the same: refused with exit 1, and no key filled.
   - One small change: the failure message used to say "is not committed (or not built)". It now says either "is not built" or "is not committed".

## Tests
Tests went from 91 to 97. All 6 new ones are in `tests/bank.test.ts`:
- "the eight-words test over checks/ (note 0006)":
  - "(a) check-records ends with 1 when a file under checks/ holds eight words in a row of the made-up passage, and names that file"
  - "(a) a file under checks/ in our own words passes"
- "the key's guard: the solve must be committed (note 0006)":
  - "(b) not committed: refused, and no metadata.json changes". This one checks the function and also runs `key.ts` itself on the temporary repo: it ends with 1 and every `metadata.json` is the same, byte for byte.
  - "(b) a record not yet in git at all: refused"
  - "(b) committed: allowed"
  - "(b) not built: refused"

I wrote the tests before the code and ran them. 5 failed:
- (a) failed because `check-records` ended with 0, not 1.
- The 4 (b) tests failed because `committed` did not exist yet ("committed is not a function").

The "own words passes" test passed before and after. It is there to catch false alarms, so it was not expected to fail.

All tests use made-up text. Each temporary repo is made with `git init` inside the test's own temporary folder. Its git name and email are set only in that repo's own settings, to "made-up tester" and "made-up". I left out the @ so that no email address sits in a tracked file. The bank's git settings were not changed: its name is still "VARC bank agent".

## Checks after the work
All of these passed:
- `npm run types`: 0.
- `npm test`: 97 passed.
- `scripts/pastpapers/check.ts`: 0.
- `check-records.ts --paper 2025-1 --solved`: 0, and it now scans `checks/`. Its line: "2025 slot 1: 24 questions, 4 passages, 16 tied to a passage, 8 standing alone, 4 typed; records of ours: 52 filled, 0 empty (--solved)", then "all checks pass".
- `compare.ts --paper 2025-1`: 0. Its line is unchanged: 23 agree, 1 disagree (q01).
- `git diff main -- questions passages past_papers study checks`: empty.

Not run: `key.ts` on the real bank. The note did not ask for it.

## What changed
The merge changed only `scripts/bank/check-records.ts`, `scripts/bank/key.ts`, `tests/bank.test.ts` and `BANK_STATUS.md`. No record, read file, `past_papers/`, `study/` or `checks/` file changed. No request was sent to any site.

## Not done / needed
Nothing is left undone. I need no decision from the owner.
