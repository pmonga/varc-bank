# Report on 0078-the-key-of-cat-2017-slot-2-read-into-records-and-compared.md

- started: 2026-12-17T20:08:47Z
- finished: 2026-12-17T20:11:51Z
- exit code: 0
- main before: a467259 · main after: a467259
- permission mode: auto

## The agent's report

I stopped before changing anything. A start check fails: `npx tsx scripts/pastpapers/check-copy.ts` ends with 1. The note says every start check must pass before any change, and CLAUDE.md says a failing check is reported and never worked around. So I cut no branch, made no commit and merged nothing.

## What happened

1. 0072, 0076 and 0077 were all merged on `main` when I began, and the kept page of 2017 slot 2 is there. Nothing was left over from an earlier run (`git status` clean).
2. The start checks:
   - `npm ci`: ends with 0.
   - `npm run types`: passes.
   - `npm test`: 227 tests pass.
   - `scripts/pastpapers/check.ts`: ends with 0 (24 papers, 642 questions).
   - `check-records.ts --paper <p> --solved`: ends with 0 for all 24 papers, 2017-2 among them.
   - **`check-copy.ts`: ends with 1.** Two tracked files each hold one run of eight words from a kept key page: `tests/bank_made_up.ts:28` and `tests/keys_made_up.ts:62`.
3. Where the failure comes from:
   - The run is on the page that note 0077 kept (the 2017 slot 2 page). It is on the page once, not in a script or style block.
   - The reader takes the block that holds it as one of the page's passages: the directions over a set of typed sentence questions, as that site prints them.
   - Our two made-up tests word their stems in the same CAT style, so they share the eight words "five sentences labelled 1 2 3 4 and…".
   - Our own read files of 2017 put those directions in other words: neither slot holds that run. So the check does not count it as the paper's own words.
   - 0077's report does not say whether it ran `check-copy.ts`. It is the only note that added a page since the last time the check passed.

## Not done

All of 0078's work: no `past_papers/keys/2017-slot2.json`, no `key.ts`, no `key-compare.ts`, no `BANK_STATUS.md` line. So report items 2 to 6 (the row, the totals over all papers, the differs, the spread of choice positions, the first site's mark) have no answer yet. The gate was not run.

## What was printed or read of the page

- No text of an explanation, a hint or a solution was printed or read.
- The only page words printed were the eight-word run above. I printed it from our own test file's line, and on the page it sits in a block of directions.
- Besides that I printed only counts: the reader found 8 passage blocks and 34 questions; the run is on the page once.
- No request was made to any site.
- My scratch files are in `../scratch-0078/`, outside the repo.

## What I need

A ruling on how to make `check-copy.ts` pass again, without loosening it. What I propose: a short note that rewords the made-up stem in those two test lines so it no longer follows the paper's direction wording (every word stays made up; the test counts and what they prove stay the same), then runs `check-copy.ts` again. After that, 0078 can run again as written.
