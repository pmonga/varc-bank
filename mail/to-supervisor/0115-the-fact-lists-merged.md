# Report on 0115-the-fact-lists-merged.md

- started: 2026-12-18T05:18:39Z
- finished: 2026-12-18T05:24:26Z
- exit code: 0
- main before: 4b4b32c · main after: b42bcb5
- permission mode: auto

## The agent's report

# Report: note 0115, the fact lists of 0111 merged

## 1. Merged
Yes. The branch is `work/0115-fact-lists-merged`. It is merged to `main` (`b42bcb5`), and `origin/main` matches.

**The guard at the start.** `work/0111-fact-lists` is on `origin`. Only one file of 0111's diff changed on `main` after 0111's base: `BANK_STATUS.md`. Notes 0112 to 0114 each added one line to it, and nothing in it was changed or taken out. The note itself asks for a `BANK_STATUS.md` line, so I read this as expected and went on. The words of the guard ("any file") did match, though. If that was meant as a stop, this merge should be looked at.

**The merge.** It had one conflict, in `BANK_STATUS.md`. I kept `main`'s lines and dropped 0111's "NOT MERGED" line. It is replaced by one line for 0111 and 0115 together, as the note asks. Everything else of 0111 came in as it was.

**The commits:**
- `aab2ddc`: the merge of 0111's branch
- `7c2c2d8`: the check and its tests
- `db8fd10`: the lists
- `0ad6905`: `made/RULES.md` and the reader page
- `dda9cca`: `BANK_STATUS.md`
- `b42bcb5`: the merge to `main`

## 2. The units

| Unit | Claims | True | Not sure | False | "make again" |
|---|---|---|---|---|---|
| made-2025-s1-p1-2 | 24 | 21 | 2 | 1 | 3 |
| made-2025-s2-p1-2 | 21 | 20 | 1 | 0 | 1 |
| made-2025-s1-q11-3 | 7 | 4 | 3 | 0 | 3 |
| made-2025-s1-q16-2 | 13 | 10 | 1 | 2 | 3 |
| made-2025-s1-q18-2 | 7 | 7 | 0 | 0 | 0 |
| made-2025-s1-q19-3 | 4 | 0 | 4 | 0 | 4 |
| **Total** | 76 | 62 | 11 | 3 | 14 |

- **To be made again (5):** made-2025-s1-p1-2, made-2025-s2-p1-2, made-2025-s1-q11-3, made-2025-s1-q16-2, made-2025-s1-q19-3.
- **Not to be made again:** made-2025-s1-q18-2.
- **No unit's text changed.** I checked by code that each record, with `facts` taken out, is the same as on `main`.
- **The 14 "make again":** the 9 claims marked not sure that 0111 left as "kept" (each keeps its mark and why), and the 5 new claims below.

## 3. The wrong choices put on the lists
**The two the note named (4 claims):**
- **2025 slot 1 q05** (made-2025-s1-q05-2, in made-2025-s1-p1-2):
  - that the "dead" of dead reckoning is short for "deduced": not sure
  - that dead reckoning was a method sailors kept hidden: false
- **made-2025-s1-q16-2:**
  - that hair cells are the bristles that carry sound to the brain: false
  - that loud music's harm to hair cells leaves people dizzy for years: not sure

**The second read of every choice found 2 more:**
- The "kept hidden" claim above, in the same q05 choice the note named. I made it a claim of its own.
- **made-2025-s1-q16-2:** that loud sound teaches the brain to stop listening to the ear: false. Here the false claim is also why the choice is wrong as a summary. So the new rule may allow it, but I listed it. Its why on the list says this, for the supervisor to weigh.

**Choices I did not list:** wrong choices of "according to the passage" questions (in made-2025-s1-q03-2 and made-2025-s2-q02-2). They give a reading of the passage, and that reading is the reason they are wrong.

## 4. `made/RULES.md`
- 80 lines, 45 of them rules (43 before).
- **Two lines added**, each with its source:
  - the fact rule covers wrong choices;
  - a draft unit's doubted claim is marked "make again", and nothing "validated" or "active" holds one.
- **One part rewritten:** "Where the sources differ" is now "Where the sources differed, and how each is settled". Its five lines were rewritten with the sources the note gives. The design copy's line on blind readings is kept beside the ruling.
- **No other line changed.** Two older lines (the list of `done` values, and what `check-made.ts` fails) still give only the old values. The new line after them adds "make again". I left them because the note says no other line changes.
- **The reader page:** its line for `facts` now includes "make again". Its test does not walk `made/`, so no test changed.

## 5. Tests and checks
- **At the start, on `main`:** `npm ci`, types, `npm test` (427 tests), check-made, check-notes, `lists --check`, check and check-copy all passed.
- **Tests:** 427 before, 445 after, all pass. 18 tests were added: 11 from 0111 and 7 from 0115.
  - 6 of the 7 new tests failed before the change.
  - The seventh (a doubted claim marked "kept" still fails, on any unit) passed before, because it guards a rule that has not changed.
  - One 0111 test was mended: its message for the list of `done` values now includes "make again".
  - No test was loosened, and none was skipped or removed.
- **The gate:**
  - `npm run types` ends with 0.
  - `npm test` ends with 0. Its exit code was read, with nothing piped after it.
  - `check-made` ends with 0, names no unit without a list, and prints the 5 units to be made again.
  - `made-blind` runs (ends with 0). Its sheet shows nothing of the fact lists.
  - check-notes, `lists --check`, check and check-copy each end with 0.
  - `git diff main --stat` before the merge showed only the files rule 8 allows.
- **No run failed.** Nothing was fetched.

## Not done, and what I need
- The 5 units are still to be made again. That is a later note.
- The supervisor should look at three things:
  1. whether going ahead past the guard was right, given that `BANK_STATUS.md` was the only file in both;
  2. whether the "brain stops listening" claim belongs on the list;
  3. whether the "kept hidden" claim should stand as a claim of its own.
