# Report on 0079-the-2017-slot-1-questions-that-differ-from-the-key.md

- started: 2026-12-17T20:11:55Z
- finished: 2026-12-17T20:14:14Z
- exit code: 0
- main before: a467259 · main after: a467259
- permission mode: auto

## The agent's report

# Report on note 0079: the 5 CAT 2017 slot 1 questions that differ from the key

## What happened

I stopped at the start checks. Nothing was changed, and no branch was cut, committed, merged or pushed.

- Note 0075 is on `main` (merge `109b174`).
- The list in `checks/2017-slot1/key-compare.json` matches the note: 5 differ (2017 slot 1 q07, q08, q19, q20, q30).
- **`npx tsx scripts/pastpapers/check-copy.ts` ends with 1 on `main`, before any change.** Two tracked files each hold one run of eight words that also appears in a kept key page:
  - `tests/bank_made_up.ts`
  - `tests/keys_made_up.ts`
- Rule 1 of the note says every start check must pass before anything is changed, and `CLAUDE.md` says a failing check is never worked around. So none of the 5 questions was read again.

## The cause

The run comes from the key page of 2017 slot 2, which note 0077 kept at 20:06 today. I tested this with a script of my own in `../scratch-0079`, run from the repo root with the repo's own `tsx`:
- With that one page left out, both test files hold 0 runs.
- With it in, each holds 1.

The run's words were never printed, and the page was not opened. The 0077 line in `BANK_STATUS.md` does not mention check-copy.

There is also a folder `../scratch-0078`, last written at 20:10–20:11. It looks like a run of note 0078 hit the same failure. It has no branch. I did not run or open its files.

## The checks at the start

| Check | Result |
|---|---|
| `npm ci` | 0 |
| `npm run types` | 0 |
| `npm test` | 227 of 227 pass |
| `check.ts` | 0 |
| `check-copy.ts` | **1** (the 2 files above) |
| `check-records.ts --paper <p> --solved`, all 24 solved papers (2017-1 to 2025-3) | 0 each |

**Not run:** `key.ts` and `key-compare.ts` for 2017-1, and the end gate (the diff of `questions`, `passages/` unchanged, the merge).

## What is not done

All of note 0079:
- the 5 re-reads
- the record changes
- any change to the order pairs
- the key run and the new compare files
- the `BANK_STATUS.md` line

## The 5 questions, the counts and the slips

None was re-read, so there is nothing to give: no line for each question, no counts of persuaded and not persuaded, and no kinds of slip.

## Pages opened, tools run

- No explanation was opened, and no kept key page was opened by me. The copy check and my one script read the kept pages by code, and printed counts only.
- No request was made to any site.
- No tool was run from outside the repo.

## What I need

A note that mends the two made-up test files (or rules another way) so that `check-copy.ts` ends with 0 again. It must be a mend, not a loosening, and the choice is not mine. Then note 0079 can be sent again as it is.
