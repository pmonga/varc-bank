# Report on 0080-the-2017-slot-2-questions-that-differ-from-the-key.md

- started: 2026-12-17T20:14:16Z
- finished: 2026-12-17T20:14:45Z
- exit code: 0
- main before: a467259 · main after: a467259
- permission mode: auto

## The agent's report

I stopped at the start without changing anything: notes 0078 and 0079 are not on `main`, and the note says to stop in that case.

**What happened**
- `main` and `origin/main` both end at the 0077 merge (`a467259`). Neither 0078 nor 0079 was merged.
- `checks/2017-slot2/key-compare.json` does not exist. That folder holds only `order-pairs.json`, so there is no list of differing questions to read again.
- I looked at the loop's reports for 0078 and 0079 (I read them, changed nothing):
  - Both runs stopped at their start checks and merged nothing.
  - The cause in both is the same: `scripts/pastpapers/check-copy.ts` ends with 1 on `main`.
  - Two of our test files, `tests/bank_made_up.ts` and `tests/keys_made_up.ts`, each hold one run of eight words that also appears in the 2017 slot 2 key page that 0077 kept. The run is in the directions over the typed sentence questions.
- No branch was cut, no commit made, nothing merged or pushed.

**What was checked and what was not**
- `git status` is clean, so no earlier run left work behind.
- I checked from the git log that 0078 and 0079 are missing from `main`, and that the compare file is absent.
- None of the start checks or gate checks was run (`npm ci`, types, tests, `check.ts`, `check-copy.ts`, `check-records --solved`), because the stop condition comes first. That `check-copy.ts` fails is what 0078 and 0079 report; I did not run it myself to confirm.
- No explanation or kept key page was opened. No request was made to any site. No tool was run.

**Not done**
- All of 0080: no question was read again, no record was changed, `key.ts` and `key-compare.ts` were not run, and `BANK_STATUS.md` has no new line.

**What I need**
- A decision on the `check-copy.ts` failure. Either:
  - reword the stems of the two made-up tests, or
  - change how the check treats the second site's directions block.

  Mending a test is allowed, but a note should ask for it. Loosening the check is not allowed without a ruling.
- Then 0078 (key 2017 slot 2 and compare), then 0079, then 0080 again.
