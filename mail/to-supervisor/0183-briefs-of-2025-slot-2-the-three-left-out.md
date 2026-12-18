# Report on 0183-briefs-of-2025-slot-2-the-three-left-out.md

- started: 2026-12-18T12:16:31Z
- finished: 2026-12-18T12:21:28Z
- exit code: 0
- main before: 670f202 · main after: 283366e
- permission mode: auto

## The agent's report

# Report: note 0183, briefs of 2025 slot 2: q05, q06, q22

**What happened:** I wrote all three briefs, and they are merged to `main` and pushed. Before starting, `BANK_STATUS.md` had one 0165 line (by `grep -c`) and none of the three brief files existed.

## 1. Merged and commits
- `f1a0318`: the three briefs, in one commit.
- `549eb57`: `BANK_STATUS.md`, one line, counts only.
- `283366e`: the merge commit to `main`. The branch `work/0183-briefs-2025-s2-left-out` and `main` are both pushed.

## 2. The briefs
| Parent | Kind | Sentences | Traps | Parent solved | `parent_close` |
|---|---|---|---|---|---|
| 2025-s2-q05 | place the sentence | 8, plus the given one | 3 | not sure | yes |
| 2025-s2-q06 | summary | 7 | 3 | not sure | yes |
| 2025-s2-q22 | odd one out | 5 | 4 | not sure | yes |

None of the three parents was solved "sure".

## 3. `parent_doubt`
None of the three has a `parent_doubt`. In each case the key agrees with our first solve, so the answer is settled, and note rule 7 asks for `parent_doubt` only where the key differs. What made each parent close is in its `parent_close`.

This is not the same as the earlier briefs `2025-s1-q10` and `q17`. They carry a `parent_doubt` even though their keys also agreed. I followed this note's rule 7. If the shape should match those briefs, a later note can add the field.

## 4. Rule 2, by the code
All three are allowed:
- each is `validated`;
- none is on `checks/for-a-person.json`;
- none has a "re-solved after the key was read" review;
- each stands alone.

The brief check in `check-made.ts` runs rule 2's own function on each parent, and it raised nothing.

## 5. `kind_of_writing` word counts
- q05: 19 words
- q06: 17 words
- q22: 16 words

Question briefs in `made/briefs/` had no such field until now. I added it because rule 5 of the note asks for it. The check does not require it and did not object to it.

## 6. Rewrites
- The check did not fail any brief, so none was rewritten for it.
- q06's `kind_of_writing` was first 21 words, over the limit of 20. I shortened it once before the push, by amending the commit that had not yet been pushed.

## 7. Files not opened
I opened nothing that rule 3 or rule 7 forbids. I read only:
- the parents' own records in `questions/` (question, solution, css, metadata);
- `checks/for-a-person.json`, only to check rule 2;
- the three model briefs, `made/RULES.md`, `study/knowledge.md` and the code of `check-made.ts`.

I did not open `past_papers/raw/`, `past_papers/raw-keys/`, any key page or explanation, `checks/made/`, `made/questions/`, `made/passages/` or `study/notes/`. I made no request to any site.

## 8. Tests and checks
- **Before I changed anything:** `npm ci`, `npm run types` and `npm test` (500 passed) all passed. So did `check-made` (23 briefs), `check-notes`, `lists --check`, `pastpapers/check` (24 papers) and `check-copy`. Each ended with 0.
- **After, on the branch:** `npm run types` passed and `npm test` passed with 500 tests (exit code read directly, not piped). `check-made` ended with 0 over 26 briefs. `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` each ended with 0.
- `git diff main --stat` showed only the three briefs and `BANK_STATUS.md`.
- Nothing failed at any point.
- **Not run:** all the gate commands passed on the branch; I did not run them again on `main` after the merge. That merge brought only these four files, because `main` had not moved.

**What is not done:** the units made from these briefs come in a later note.

**What I need:** nothing.
