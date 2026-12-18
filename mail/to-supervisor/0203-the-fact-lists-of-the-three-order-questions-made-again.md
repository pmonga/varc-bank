# Report on 0203-the-fact-lists-of-the-three-order-questions-made-again.md

- started: 2026-12-18T14:52:16Z
- finished: 2026-12-18T14:56:43Z
- exit code: 0
- main before: b08a06c · main after: eb6d529
- permission mode: auto

## The agent's report

# Report on note 0203: fact lists for the three remade CAT 2025 order questions

## 1. Merged
Yes. `work/0203-facts-2025-order-again` was merged to `main` with a merge commit (eb6d529), and both were pushed. Commits:
- 05e3eaf: list for `made-2025-s1-q19-5`
- 50d4cbb: list for `made-2025-s2-q24-2`
- f625df6: list for `made-2025-s3-q06-2`
- ad43021: `BANK_STATUS.md`, one line

Before starting: 0200 is on `main` (`grep -c` found it). None of the three had a `facts` list.

## 2. Counts
| Question | Claims | True | Not sure | False | Cut / said less / make again | `made_up` |
|---|---|---|---|---|---|---|
| 2025 slot 1, q19 (`-5`) | 6 | 6 | 0 | 0 | 0 / 0 / 0 | true |
| 2025 slot 2, q24 (`-2`) | 9 | 9 | 0 | 0 | 0 / 0 / 0 | false |
| 2025 slot 3, q06 (`-2`) | 4 | 4 | 0 | 0 | 0 / 0 / 0 | true |

Rule 4, whether each text makes plain that its case is made up:
- **Slot 1, q19:** a first-person family with no names, places, years or figures. The text never says it is made up. It just has nothing real in it. Only its general claims about ink, pens and left-handed writing are listed.
- **Slot 2, q24:** no made-up case. It is a general account of how a candle burns.
- **Slot 3, q06:** it only uses made-up names: a town, a boatman, a year (2019) and a poll's figures, told as a first-person report. The text never says they are invented. This is for the supervisor to weigh against the line in `made/RULES.md`: "no invented study, figure, quotation or person presented as real". I changed nothing for it.

## 3. Claims not marked true
None.

The nearest calls, which I judged true and explain in each claim's "why":
- **Slot 3, q06:** the claim that a wind's name set "from a desk" stays in print. It is the writer's argument, judged as a general tendency.
- **Slot 2, q24:** "only the carbon specks show". It holds for the three products the sentence names.

## 4. Text
No text changed. Version and `updated` are unchanged, as in 0189.

## 5. "Make again"
None of the three. `check-made.ts` does list three other units as holding "make again" claims: `made-2024-s1-p1-1`, `-p3-1` and `-p4-1`. Those came from 0202, not from this note.

## 6. Rule 7: does any text retell a real story?
- **Slot 1, q19:** no. It is a general family memory about smudged ink, with no real history behind it that I know of.
- **Slot 2, q24:** no. It explains how a candle burns, not a story.
- **Slot 3, q06:** no. I know of no real town whose renamed wind was turned down like this.

## 7. What I opened
Only what rule 2 allows: the three questions' own files (`question.json`, `solution.json`, `metadata.json`), `made/RULES.md`, the code, and the `facts` of `made-2025-s3-q14-1` and `made-2025-s2-q23-3`. For each question I wrote its list in scratch before opening its solution or metadata. I did not open any past passage or question, `past_papers/`, a brief, `checks/`, `study/notes/`, any other made unit (including the old order units), or 0200's report or scratch files. Nothing was fetched.

## 8. Checks
- **Before:** `npm ci`, `npm run types`, `npm test` (500 passed), `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended 0. No run failed.
- **After:**
  - `npm run types`: 0.
  - `npm test`: 500 passed, exit code 0, not piped.
  - `check-made.ts`: 0. None of the three is now printed as without a list. Seven units are still without one: the 2024 slot 1 standalones from 0201, which belong to other notes.
  - `made-blind.ts --draft`: ran. The sheet holds 22 items and is saved in `scratch-0203/` only, not in the repo.
  - `check-notes`, `lists --check`, `pastpapers/check`, `check-copy`: all 0.
  - `git diff main --stat` showed only the three `metadata.json` files and `BANK_STATUS.md`.
- **Not run:** nothing named in the note was skipped.

## What I need
Only the supervisor's view on whether 2025 slot 3, q06 is acceptable as it stands: it gives made-up names and figures as a real report, without saying they are invented (see 2).
