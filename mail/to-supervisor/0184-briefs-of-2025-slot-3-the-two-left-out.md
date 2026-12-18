# Report on 0184-briefs-of-2025-slot-3-the-two-left-out.md

- started: 2026-12-18T12:21:33Z
- finished: 2026-12-18T12:26:04Z
- exit code: 0
- main before: 283366e · main after: a327f9e
- permission mode: auto

## The agent's report

# Report on note 0184: briefs for CAT 2025 slot 3, the two standing-alone questions left out

Both briefs are written and merged to `main`, and `main` is pushed. Every check passed before and after the change.

Before starting, I checked the two stop conditions. The 0183 line is on `main` (`grep -c` returned 1). Neither `2025-s3-q06.json` nor `2025-s3-q14.json` existed yet.

**1. Merged.** Commits on `work/0184-briefs-2025-s3-left-out`:
- `b0f2432`: the two briefs.
- `d80586c`: one line in `BANK_STATUS.md`.
- `a327f9e`: merge commit on `main`.

**2. The briefs**

| Brief | Kind | Sentences | Traps | Parent solved | `parent_close` |
|---|---|---|---|---|---|
| `2025-s3-q06` | order the sentences | 4 (about 120 words) | 1 (the parent's one wrong order) | not sure | yes |
| `2025-s3-q14` | odd one out | 5 (about 103 words) | 4 | not sure | yes |

Neither parent was solved "sure".

**3. `parent_doubt`:** none. For both parents the second site's key gives the same answer as our first solve, so the answer is settled.

**4. Rule 2, by the code:** both parents are allowed. Each is "validated", neither is on `checks/for-a-person.json`, and neither review has an entry saying it was re-solved after the key was read. The person list has one similar-looking id, `2024-s3-q14`, which is a different question. `check-made.ts` checks rule 2 again on each brief, and it passed.

**5. `kind_of_writing`:** 19 words for `2025-s3-q06`, 16 words for `2025-s3-q14`. Both are within the limit of 20.

**6. Rewrites:** none. Both briefs passed the brief check of `check-made.ts` on the first run, with 0 problems.

**7. What I opened:**
- I did not open `checks/made/`, `made/questions/`, `made/passages/` or `study/notes/`.
- I did not open any kept page (`past_papers/raw/` or `past_papers/raw-keys/`), any explanation or any key page.
- I read only:
  - `question.json`, `solution.json`, `css.json` and `metadata.json` of the two parents
  - the model briefs, three earlier briefs and the grain rule in `made/RULES.md`
  - `checks/for-a-person.json` and `check-made.ts`

**8. Tests and checks**

| Check | Before | After |
|---|---|---|
| `npm ci` | passed | not rerun |
| `npm run types` | passed | passed |
| `npm test` | 500 passed | 500 passed |
| `check-made.ts` | exit 0, 26 briefs | exit 0, 28 briefs |
| `check-notes.ts` | exit 0 | exit 0 |
| `lists.ts --check` | exit 0 | exit 0 |
| `pastpapers/check.ts` | exit 0 | exit 0 |
| `pastpapers/check-copy.ts` | exit 0 | exit 0 |

- No run failed.
- `git diff main --stat` showed only the two briefs and `BANK_STATUS.md`.
- No request went to any site.
- Scratch files are in `scratch-0184/`.

**Not checked:** no code tests the grain rule (that a brief names nothing of the parent's world). I checked the two briefs against it by reading them only.

**Not done:** none of this note's work is left. The made units for these two parents come in a later note.

**Needed:** nothing.
