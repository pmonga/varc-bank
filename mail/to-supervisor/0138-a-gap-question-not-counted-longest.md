# Report on 0138-a-gap-question-not-counted-longest.md

- started: 2026-12-18T07:30:34Z
- finished: 2026-12-18T07:34:13Z
- exit code: 0
- main before: 19f19db · main after: c683dc8
- permission mode: auto

## The agent's report

# Report on note 0138: a question whose choices all tie is no longer counted "right choice longest"

## What happened

0137 was on `main`, so I did the work. Rule 6 of `check-made.ts` no longer counts a question whose choices all have the same number of words. A question whose right choice ties with only some of the choices still counts. The header line of the rule and line 55 of `made/RULES.md` now say so. All checks pass and the branch is merged to `main` and pushed.

1. **Merged.** Branch `work/0138-tie-not-longest`, with these commits:
   - `d50cf03`: the tests, first, failing before the change.
   - `7734714`: the code and the RULES line.
   - `18b8bca`: `BANK_STATUS.md`, one line.
   - `c830637`: the merge to `main`.
   - **The first push of `main` was refused.** The planning chat had pushed `8114bd2` (design copy v1.05) to `main` while I worked. I read it: it only changes section 6 (made passages are our own writing only, for now) and does not conflict with this note. I merged it with a merge commit (`c683dc8`), ran the whole gate again (all passed, 469 tests) and pushed. No force push; nothing on `main` was rewritten.

2. **Tests added** (4), under "a question whose choices all tie is not counted (note 0138)":
   - a. "two standing-alone questions whose choices all tie pass rule 6": failed before the change.
   - b. "two questions of a set whose choices all tie pass": failed before the change.
   - c. "one standing-alone question whose choices all tie and one whose right choice is the longest alone pass": failed before the change.
   - d. "two standing-alone questions whose right choice ties with one other for longest still fail": passed before the change too. It is a guard that a part tie still counts.
   - The failures before the change were the rule-6 messages, and nothing else.
   - In tests a and c, the second standing-alone question is the first question of the set taken out of its passage. That move causes other problems in the check, so these two tests do not expect a clean run. They expect no rule-6 problem, and exactly the same problems as the same move with no ties.
   - The existing tests of rule 6 are unchanged and pass.

3. **Made questions the rule no longer counts: 2.**
   - `made-2025-s1-q11-4`: the gap question, standing alone.
   - `made-2025-s1-q15-2`: a meaning-in-context question in the set `made-2025-s1-p3-2`. Each of its four choices is one word. The note named only the gap question, but this one fits the rule as written (all choices the same word count). For that set, the count goes from 1 to 0.
   - "Right choice longest" among the standing-alone questions: 1 before, 0 after.

4. **Checks:**
   - At the start, all of the note's start checks passed: `npm ci`, `npm run types`, `npm test` (465 tests), `check-made`, `check-notes`, `lists --check`, `pastpapers/check`, `check-copy`.
   - At the gate, all passed: `npm run types`, `npm test` (469 tests), `check-made` (0, nine made units), `check-notes` (0), `lists.ts --check` (0), `pastpapers/check` (0) and `check-copy` (0). `made-blind.ts` ran and changed no tracked file.
   - `git diff main --stat` showed only the four allowed files.
   - No run failed.
   - `check-notes.ts` was not changed. No learning note has a gap item.
   - Nothing was fetched.
   - My scratch files are in `scratch-0138/`.

## Not done

Nothing in this note is left undone.

## What I need

Nothing is blocking. One question for the owner: should a question whose one-word choices all tie, like `made-2025-s1-q15-2`, also be left out of rule 6, as the rule now does? The supervisor's ruling covers it as written, but the note only named gap questions.
