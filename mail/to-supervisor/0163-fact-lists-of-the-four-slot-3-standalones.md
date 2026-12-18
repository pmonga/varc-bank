# Report on 0163-fact-lists-of-the-four-slot-3-standalones.md

- started: 2026-12-18T10:37:50Z
- finished: 2026-12-18T10:42:26Z
- exit code: 0
- main before: 8904e62 · main after: 9f778c0
- permission mode: auto

## The agent's report

# Report: note 0163, fact lists of the four slot 3 standing-alone questions

**1. Merged.** The work is merged to `main` with a merge commit (`9f778c0`), and the branch and `main` are both pushed. Before starting I checked that 0159 is in `BANK_STATUS.md`, and that `git status` showed nothing left behind apart from old scratch folders.

Commits:
- `40ba74a`: list of q07-1
- `574b650`: list of q08-1
- `be59531`: list of q09-1
- `776f02a`: list of q15-1
- one commit for the `BANK_STATUS.md` line

**2. Counts.**

| Question | Claims | True | Not sure | False | Cut / said less / make again | Made up | From choices |
|---|---|---|---|---|---|---|---|
| q07-1 | 7 | 7 | 0 | 0 | 0 / 0 / 0 | no | 0 |
| q08-1 | 8 | 8 | 0 | 0 | 0 / 0 / 0 | no | 0 only from a choice; 4 text claims are also said in choices (noted in their lines) |
| q09-1 | 3 general claims | 3 | 0 | 0 | 0 / 0 / 0 | yes | none (its choices are gap numbers) |
| q15-1 | 7 | 7 | 0 | 0 | 0 / 0 / 0 | no | 2 |

In total there are 25 claims, and all 25 are marked true.
- **Writer's views:** q07-1 has 2 lines that the text gives as the writer's view, and q15-1 has 1 line that is the writer's argument. Each was judged as the view it is.
- **Choices left off:** choices whose false claim is the very reason they are wrong were not listed. These are q08-1 choices 1 and 2, and q15-1 choice 4.

**3. Claims not marked true.** None.

**4. Text changes.** No text changed. No `version`, `updated` or `word_count` changed.

**5. "Make again".** None of the four questions holds a "make again" claim. `check-made.ts` still lists one unit holding one: `made-2025-s3-p2-1`, from note 0162, which is not this note's.

**6. What I opened.** For each question I opened only its `question.json`, `solution.json` and `metadata.json`. I also read `made/RULES.md`, the fact-list part of `check-made.ts`, and the `facts` of `made-2025-s2-q17-1` and `made-2025-s2-q23-3` for their shape. I opened no past passage or question or their records, nothing in `past_papers/`, no brief, nothing in `checks/` or `study/notes/`, no other made unit, and no 0159 report or scratch file. Nothing was fetched.

**7. Checks.**
- **Before any change:** `npm ci` passed, `npm run types` passed, and `npm test` passed 495 of 495. `check-made.ts`, `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` each ended with 0.
- **After the change:**
  - `npm run types` passed, and `npm test` passed 495 of 495.
  - `check-made.ts` ended with 0. It names no unit as lacking a list, and names one unit holding a make-again claim, `made-2025-s3-p2-1`.
  - `made-blind.ts --draft` ran and ended with 0.
  - `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` each ended with 0.
  - `git diff main --stat` showed only the four `metadata.json` files and `BANK_STATUS.md`.
- **Failing runs:** none.
- **Not run:** nothing the note names was left out.

**Not done:** nothing. **Needed:** nothing. Nothing in the note went against the code, `CLAUDE.md` or the design copy.
