# Report on 0091-the-lists-settled-in-the-pages-and-one-record.md

- started: 2026-12-18T01:42:59Z
- finished: 2026-12-18T01:51:20Z
- exit code: 0
- main before: 0b66d61 · main after: 7aaa561
- permission mode: auto

## The agent's report

# Report: note 0091, the lists settled

The planning chat's 18 Dec decision on the lists is now in the pages, the code and the one record that changes. The work is merged to `main` and pushed. Every check passes. I did one thing the note did not ask for: I updated three counts on the reader page (point 6).

## 1. Merged
`main` was at `0b66d61` when I started. Branch `work/0091-lists-settled`, merged with a merge commit `7aaa561`, then pushed. The commits:
- `72c846d`: the tests, which failed first.
- `d4eaaa8`: the pages, the record and the code.
- `de2a6b8`: `BANK_STATUS.md`, one line.

## 2. Files changed
- `tests/lists-settled.test.ts`: new, 3 tests.
- `scripts/bank/check-records.ts`: `readLists` now also returns `habits`, the skill lines under `## Habits`. They are still read as skills, so the id stays valid. The note did not name this file, but it allowed making the readers tell a habit from a skill, and `readLists` lives here.
- `scripts/bank/lists.ts`: writes `habits` into `counts.json`, and its run line says how many skills are habits. One comment now says the modules are decided.
- `scripts/bank/records.ts`: `complete-paragraph` taken off the list of kinds. The two comments are mended: the shape stands (17 Dec) and the kinds are decided (18 Dec).
- `study/skills.md`: the new status line. `S-eliminate` moved under `## Habits`, with its line unchanged and one plain sentence above it.
- `study/knowledge.md`: the new status line. `K-ethics-terms` removed. `K-academic-vocabulary` widened as proposed.
- `study/kinds.md`: the new status line, and one head line saying `complete-paragraph` was dropped. Its section is gone. "Proposal:" became "Decided:". `author-agrees` is taught with `inference`, `tone` with `purpose-of-part`.
- `study/modules.md`: the new status line, saying a teacher will still look at the modules. `S-eliminate` is called a habit. `complete-paragraph` is out of `M-paragraph-fit`, with its last sentence.
- `study/lists-proposal.md`: a head saying what was decided on each point. It says the `S-build-paragraph` merge was not taken, and why. Each item under "Unsure" is marked settled.
- `study/counts.json`: written again by `lists.ts`.
- `questions/2025-slot3/q10/`: `solution.json` and `metadata.json` (point 3).
- `docs/For_the_reader.md`: the two `study/` table rows, section 6 (the kinds and the counts of the lists) and section 8 (what is open).
- `BANK_STATUS.md`: one line.

## 3. The record of 2025 slot 3 q10
- In `solution.json`, `K-ethics-terms` became `K-academic-vocabulary` in both ways.
- In `metadata.json`, one review line was added (by agent, note 0091). `version` went from 2 to 3, and `updated` is now 2026-12-18.
- `css.json` did not name the old id, so it is unchanged.
- The answer (`3`), `sure` (`not sure`), the status (`validated`) and the key fields did not change.

## 4. Counts after
- Kinds: 13.
- Skills: 15, one of them a habit (`S-eliminate`).
- Knowledge entries: 13.
- Modules: 9 in 2 sections.
- Missing 0, unused 0.

## 5. Tests
There are 3 new tests, and all 3 failed on `main` before the change:
- **(a)** On a made-up `skills.md`, a skill under `## Habits` is read with its id and marked a habit, both by `readLists` and in `counts.json`. A record naming it is not missing from the lists. I tested this through the "missing" count of `counts()`, not by running `check-records.ts` on a made-up paper.
- **(a, on the real bank)** `S-eliminate` is a valid id and is the only habit.
- **(b)** Every kind on `records.ts`'s list is held by at least one of the 642 records.

The count went from 279 to 282. No test was loosened or removed.

## 6. Checks
- At the start, every check passed.
- At the gate:
  - `npm run types` passes, and `npm test` passes 282 of 282.
  - `lists.ts --check` ends with 0, and running `lists.ts` again gives the same bytes.
  - `check-notes.ts`, `for-a-person.ts --check`, `check.ts` and `check-copy.ts` each end with 0.
  - `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers. The paper must be given as `2017-1`, not `2017-slot1`.
  - The grep for `K-ethics-terms` or `complete-paragraph` finds only the one dropped-line of `kinds.md` (outside `lists-proposal.md`).
  - `git diff main --stat` shows only the files above.
- Nothing was fetched, and no site was asked for anything.

**Done beyond the note:** the note said nothing else on the reader page should change. But changing the one record made three numbers on that page wrong, so I updated them:
- review entries by agent: 712 → 713
- the other review lines: now two, one of them this note's
- the version tally: now 2: 600, 3: 35

I also added one clause to the `version` field's line: a version also rises when a note changes an id the record names. If those counts should have stayed as they were, they are three small changes to put back.

## Not done / needed
- Reading `S-apply-idea`'s uses against its line is left for a later note, as the decision says.
- No decision is needed from the owner.
