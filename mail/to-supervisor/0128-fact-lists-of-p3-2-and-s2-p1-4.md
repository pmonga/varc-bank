# Report on 0128-fact-lists-of-p3-2-and-s2-p1-4.md

- started: 2026-12-18T06:50:51Z
- finished: 2026-12-18T06:54:45Z
- exit code: 0
- main before: a39b240 · main after: ad6f9ec
- permission mode: auto

## The agent's report

# Report on note 0128: fact lists for `made-2025-s1-p3-2` and `made-2025-s2-p1-4`

I wrote both lists. All checks pass, and the work is merged to `main` and pushed. `made-2025-s2-p1-4` holds two claims marked "make again", so it needs the supervisor.

## 1. Merged
- Yes, with a merge commit (`ad6f9ec`). `main` and `work/0128-facts-p3-s2p1` are both pushed.
- `50cf8e7`: the two fact lists. No text changed.
- `cb80c16`: `BANK_STATUS.md`, one line, counts only.
- 0127 was on `main`: both passage folders were there.

## 2. Counts
| Set | Claims | True | Not sure | False | Cut | Said less | Make again | Made up | From choices |
|---|---|---|---|---|---|---|---|---|---|
| `made-2025-s1-p3-2` | 16 | 16 | 0 | 0 | 0 | 0 | 0 | no | 0 |
| `made-2025-s2-p1-4` | 30 | 28 | 2 | 0 | 0 | 0 | 2 | no | 3 (all marked true) |

## 3. Claims not marked true
Both are in `made-2025-s2-p1-4`, both in its fourth paragraph:
- **"The scales are tissue built for nothing."** Not sure. I don't know that they serve no use; scale leaves on other plants guard a young shoot, and these may guard the stem as it pushes up through the litter. The text was left as it is, marked "make again", because q02-4's stem rests on that sentence and the solution's reason for rejecting one of q02-4's choices rests on it too.
- **"The scales cannot be helped."** Not sure. A limit set by how the plant's shoot grows is a likely explanation, but some plants have lost the leaf at a joint almost wholly, so I can't stake the bank's name on "cannot". The text was left, marked "make again", because q02-4's right answer turns on that reason.

## 4. Text changed
None, in either set.

## 5. Sets holding a "make again" claim
- `made-2025-s2-p1-4` is now listed for the supervisor.
- `check-made.ts` still lists `made-2025-s1-p4-2` from note 0126 as well.

## 6. What I opened
Only the two new sets (passage, questions, solutions, one metadata record), `made/RULES.md` and the code (`check-made.ts`, to get the shape of the list). I did not open the old sets or their lists, git history, a past passage, question or record, `past_papers/`, a brief, `checks/` or `study/notes/`. Nothing was fetched, and I made no request to any site.

## 7. Tests and checks
- **Before:** `npm ci`, `npm run types`, `npm test` (456 passed), `check-made.ts`, `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` all ended with 0.
- **After:**
  - `npm run types`: 0.
  - `npm test`: 456 passed.
  - `check-made.ts`: 0. It no longer lists either set as without a fact list.
  - `made-blind.ts`: ran, and ended with 0.
  - `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts`: all 0.
  - `git diff main --stat`: only the two `passage.json` files and `BANK_STATUS.md`.
- No run failed, and nothing in the note was left unrun.
- Each claim also carries a field saying where it comes from (the passage, or a question and choice). `check-made.ts` accepts the extra field.

## What I need
The supervisor's decision on `made-2025-s2-p1-4`: it should be made again (in a later note) around q02-4 and the two doubted lines.
