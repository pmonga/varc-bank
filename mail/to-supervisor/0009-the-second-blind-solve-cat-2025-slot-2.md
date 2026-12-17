# Report on 0009-the-second-blind-solve-cat-2025-slot-2.md

- started: 2026-12-17T11:52:09Z
- finished: 2026-12-17T11:58:45Z
- exit code: 0
- main before: 2ef11f3 · main after: 3f4dd65
- permission mode: auto

## The agent's report

# Report: note 0009, the second blind solve of CAT 2025 slot 2, and the compare

## 1. What happened
The work is merged to `main` with a merge commit (`3f4dd65`), and both the branch and `main` are pushed. Branch: `work/0009-second-solve-2025-2`.
- Second solve, committed on its own first: `2b81e4e`
- Compare, committed on its own after that: `25f91d8`
- `BANK_STATUS.md`: `8a905b2`, one line under "Notes", counts only.

`compare.ts` worked on this paper without any change. No code was changed and no record was changed.

## 2. Keeping blind
- Note 0008 was merged before I started, and `check-records --solved` ended with 0. I only read its pass or fail.
- For the solve I opened only the four `passage.json` files and the 24 `question.json` files of 2025 slot 2, using small inline print commands.
- I also opened `checks/2025-slot1/second-solve.json` and the `question.json` files of slot 1, which are not on the forbidden list. I used them to copy the entry shape, and to confirm that a "where does the sentence fit" answer is recorded as the choice id, not the blank number.
- Before the solve was committed, I did not open any `solution.json`, `css.json`, `reading.json` or `metadata.json` of this paper. I also did not open `study/`, `past_papers/read/` (directly), the kept page, any 0008 diff or log, or any mail.
- One thing to know: to find a copied 8-word run in my own draft, I ran the repo's own `copiedRuns` (from `check-records.ts`) through a short scratch script. That code reads `past_papers/read/`, just as `check-records` does. It printed only the name of my field that matched, not any text from the paper. I reworded that line (q17), and later deleted the scratch folder.
- I opened nothing by mistake.
- `BANK_STATUS.md` names no not-sure question of this paper.
- After the compare, I read the first solve's `solution.json` for the 3 questions that disagree, and no others.

## 3. Totals
24 questions: 21 agree and 3 disagree. Of the 3, 1 is RC and 2 are VA.

## 4. The disagreements
| Question | First solve | Second solve | Where the two readings part |
|---|---|---|---|
| 2025 slot 2 q06 (summary, VA) | 1, not sure | 4, sure | The first solve keeps the inventor's lost credit at the centre and counts the added "capitalist motive" against 4. The second counts the slip in 1 (who got the small sum) as the bigger fault. |
| 2025 slot 2 q12 (typed order, VA) | 1432, sure | 1423, sure | The first solve's own check line describes the order 1-4-2-3 (the phrase, the assumption under it, the evidence, the motive). That line matches the second solve, so the first answer looks like a slip in entering it. **A person should look at this record; I did not change it.** |
| 2025 slot 2 q15 (RC, the "instrument" question) | 4 (saxophone), not sure | 1 (milestone), not sure | The first solve counts a milestone as a passive aid to knowing (close to the receptive kind) and makes the saxophone the misfit. The second counts the milestone as doing no work at all. Each solve names the other's answer as its rival. |

## 5. Sure and not sure
- Second solve: 16 sure, 8 not sure.
- Either solve marked 9 questions not sure. Both solves marked 5 not sure.

## 6. Checks
| Check | When | Result |
|---|---|---|
| `npm ci` | start | ran clean |
| `npm run types` | start and gate | 0 |
| `npm test` | start and gate | 108 pass, at both |
| `npx tsx scripts/pastpapers/check.ts` | start and gate | 0 |
| `check-records --paper 2025-2 --solved` | start and gate | 0 |
| `compare --paper 2025-2` | gate | 0 |
| `git diff main -- questions passages study` | gate | empty |

- `check-records` failed once during the work. It found one copied 8-word run in my draft (q17), before anything was committed. I reworded the line, and the check then passed.
- What was not run: no fetch and no key, since the note asks for neither. No request was sent to any site.

## 7. Not done, and what I need
- The 3 disagreements are listed for a person and not settled.
- q12 especially needs a person to check whether the first record's answer is a slip.
