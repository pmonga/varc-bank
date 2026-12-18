# Report on 0111-the-fact-lists-of-the-made-units.md

- started: 2026-12-18T04:45:20Z
- finished: 2026-12-18T04:55:23Z
- exit code: 0
- main before: 721d1e3 · main after: 721d1e3
- permission mode: auto

## The agent's report

# Report on note 0111: fact lists of the made units. Not merged.

**Not merged.** The gate fails at `check-made.ts`: it ends with 1 and reports 9 problems in 4 units. Rule 4 and rule 6 of the note pull against each other. Rule 4 says to leave a doubted claim standing when a question rests on it. Rule 6 makes the check fail any doubted claim that is kept. All 9 doubted claims are of that kind, so both rules cannot pass. I did not loosen the check.

The branch `work/0111-fact-lists` is pushed. `main` is unchanged at 721d1e3.

## 1. Commits on the branch
- b147efc: the check in `check-made.ts`, with its tests (written first; 8 failed before the change).
- ee53050: the six fact lists. No unit's text changed.
- 3872f14: `made/RULES.md` and the line on the reader page.
- c1366b2: `BANK_STATUS.md`, one line, counts only.

## 2. The six units (none is made up; none cut; none said less)

| Unit | Claims | True | Not sure | False |
|---|---|---|---|---|
| made-2025-s1-p1-2 | 22 | 21 | 1 | 0 |
| made-2025-s2-p1-2 | 21 | 20 | 1 | 0 |
| made-2025-s1-q11-3 | 7 | 4 | 3 | 0 |
| made-2025-s1-q16-2 | 10 | 10 | 0 | 0 |
| made-2025-s1-q18-2 | 7 | 7 | 0 | 0 |
| made-2025-s1-q19-3 | 4 | 0 | 4 | 0 |
| **Total** | **71** | **62** | **9** | **0** |

## 3. Claims not marked true
All 9 are "not sure" and all are left standing by rule 4.

- **made-2025-s1-p1-2:** that two named groups of the public followed the contest as a curiosity. I cannot vouch that those two groups did. Lines of wrong choices in set questions 1 and 3 (2025 slot 1, made from q02 and q04) turn on the onlookers and their curiosity.
- **made-2025-s2-p1-2:** that the plant lives among the forest's "rotters". Its partner fungi are the root fungi of trees, which are mostly not the fungi that rot leaves and wood. Set question 4 (made from 2025 slot 2 q04) rests on this, in its right choice and its steps.
- **made-2025-s1-q11-3** (a gap question, so it rests on every sentence):
  - "seldom one family's work; every household took a share" goes further than I can vouch for.
  - That the custom faded because farm work came to be paid by the hour is a cause I cannot vouch for.
  - That the saying in the sentence to be placed is an old one: the forms I know use a different word.
- **made-2025-s1-q19-3** (an order question, so it rests on every sentence):
  - the belief said to be common about children of big families;
  - the belief said to be common about only children (the usual belief I know is a different one);
  - the scene at a big family's meal, stated as fact;
  - the shouting fading within a year or two of leaving home.

**Wrong choices that carry doubtful facts.** I read the note's "a choice that states a fact as true" as not covering a wrong choice, because the bank marks it wrong. Two are left out of the lists and named here for you to judge:
- In 2025 slot 1, the question made from q05 (in made-2025-s1-p1-2), one wrong choice gives a popular account of where a word comes from that I believe to be unfounded.
- In made-2025-s1-q16-2, one wrong choice misstates what hair cells are and adds an after-effect that is doubtful.

## 4. Text changes
None. The blind readings in `checks/made/` stand untouched.

## 5. `made/RULES.md`
It has 43 rule lines. The notes themselves are only on the `mailbox` branch, which I may not touch. So each line comes from the repo's record of a note (`BANK_STATUS.md`, commit messages, code headers) or from the design copy. Two lines, "no invented study…" and "wrong for a reason a student can see", have no source in the repo except this note.

Five places where sources differ, both sides written, none picked:
- **How many blind readings:** the design copy says one fresh session; notes 0095 and 0105 use two.
- **When the fact list is written:** the design copy says before "validated"; this note says before the blind readings.
- **What the fact rule covers:** the design copy says a made passage; this note adds standing-alone questions and choices.
- **Who gates "validated":** the two sources word it differently.
- **Rule 4 against rule 6** of this note, as above.

## 6. Checks
- **Tests:** 427 before, 438 after, all pass (the npm test exit code was read directly).
- **Passed:** `npm run types` 0, `made-blind` runs (exit 0), `check-notes` 0, `lists --check` 0, `check` 0, `check-copy` 0.
- **Failed:** `check-made` 1, the 9 claims above.
- **`git diff main --stat`:** only files rule 10 allows.
- **Start checks:** all passed. No run failed except `check-made` at the end.

## What I need
A ruling from the supervisor on rule 4 against rule 6. There are two clean ways:
- **Make the units again.** Remake made-2025-s1-p1-2, made-2025-s2-p1-2, made-2025-s1-q11-3 and made-2025-s1-q19-3 so they claim nothing doubtful. After that the check passes and this branch can merge.
- **Change the check.** Add a `done` value that the check accepts, meaning "left for the supervisor".

Also say whether wrong choices fall under the fact rule.
