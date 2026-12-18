# Report on 0149-briefs-of-2025-slot-3-the-four-that-stand-alone.md

- started: 2026-12-18T08:43:36Z
- finished: 2026-12-18T08:48:40Z
- exit code: 0
- main before: 7d61dc0 · main after: 3d6f48b
- permission mode: auto

## The agent's report

# Report on note 0149: briefs of the four standing-alone questions of CAT 2025 slot 3

**What happened:** The four briefs are written and merged to `main` with a merge commit, and `main` is pushed. Note 0148's line was already in `BANK_STATUS.md`, so the note went ahead.

## 1. Commits
- `88dc3aa`: the four briefs. Before I pushed the branch I corrected this commit's message: the first one said 17 traps, and the true count is 13.
- `d93949d`: one line in `BANK_STATUS.md`.
- `3d6f48b`: the merge into `main`. Pushed; `main` and `origin/main` are the same.

## 2. The briefs
| Parent | Kind | Sentences / words (rough) | Traps |
|---|---|---|---|
| 2025-s3-q07 | odd-one-out | 5 / 77 | 4 |
| 2025-s3-q08 | summary | 5 / 141 | 3 |
| 2025-s3-q09 | place-sentence | 4 / 99 (plus the given sentence) | 3 |
| 2025-s3-q15 | summary | 6 / 167 | 3 |

That is 13 traps in all.

## 3. `parent_doubt`
None. All four were solved "sure" on the first try, and the key agrees with each one.

## 4. Which parents rule 2 allows
I checked this against the code in `check-made.ts` and our records, and it matches the note:
- **Allowed:** q07, q08, q09 and q15. Each is validated, not on the list for a person, not re-solved after the key, and solved "sure".
- **Blocked:** q01 and q16 are not validated, are on the list for a person, and were re-solved after the key. q06 and q14 are validated but solved "not sure".

## 5. Briefs written again
None. The brief check passed on the first run.

## 6. What I opened
I did not open `checks/made/`, `past_papers/raw/`, `past_papers/raw-keys/`, any key page or any explanation. I read only:
- the four parents' records in `questions/`;
- two earlier briefs as models, plus the others in `made/briefs/` for their counts;
- `check-made.ts`;
- `study/knowledge.md`;
- the list of ids in `checks/for-a-person.json`, to check rule 2.

No request was made to any site.

## 7. Checks
- **Tests:** 495 passed before and 495 after.
- **Start:** `npm ci`, `npm run types`, `npm test` and all five checks passed before I changed anything.
- **Gate, on the branch before the merge:**
  - `npm run types` passed.
  - `npm test` exited 0, with 495 passed in 16 files.
  - `check-made.ts` ended with 0, over 23 briefs.
  - `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` each ended with 0.
  - `git diff main --stat` shows only the four briefs and `BANK_STATUS.md`.
- **Failing runs:** none.
- **Not run:** the gate again on `main` after the merge. The merge was a plain merge commit of the checked branch, and nothing else had landed on `main` in between.

**Not done:** nothing from the note.

**What I need:** nothing.

Scratch files are in `scratch-0149/`, which is not tracked.
