# Report on 0144-q23-made-again-for-its-doubted-opener.md

- started: 2026-12-18T08:21:22Z
- finished: 2026-12-18T08:26:07Z
- exit code: 0
- main before: d11225b · main after: 8babe23
- permission mode: auto

## The agent's report

# Report: note 0144, `made-2025-s2-q23-1` made again as `made-2025-s2-q23-2`

## 1. Merged
Yes. `main` is pushed and at `8babe23`. Before starting I confirmed that the 0143 line is in `BANK_STATUS.md` (I read only that line) and that the old unit was on `main`.

Commits on `work/0144-q23-again`:
- `62af2f7`: the old unit taken out, in a commit of its own.
- `028b56f`: the new unit added.
- `a3a8eb1`: `BANK_STATUS.md`, one line with counts only.
- `8babe23`: the merge commit on `main`.

## 2. The opening line
- **Old claim:** that most accounts of rural life pass over the change.
- **New claim:** that the wider word would hide the change. This says nothing about what other writers, books or accounts do.
- **Words changed:** 7 old words replaced by 5 new ones, in one place. The paragraph goes from 195 to 193 words.
- **Checked by code:**
  - The question text differs from the old one only in that one place.
  - The instruction and the given sentence are the same, character for character.
  - The four choices and every other field of `question.json` are the same.
  - The gaps have not moved.
  - `made.ts` gives the new id the same choice places as the old one, so the choice ids, the `wrong` list and the traps still line up.

## 3. Why each wrong gap fails
- **Gap 1:** nothing comes before it, so "the narrower word", "the wider one" and "those centuries" all point at nothing.
- **Gap 2:** the two words are named by then, but no centuries are named yet. It would also split the line that brings up the change from the next line, which says what the change was.
- **Gap 4:** the sentence would give a "first gain" after the line that has already given "a second gain as well". By then the paragraph has also moved on to the further matter.

The new words do not make a second gap defensible. At gap 2, "those centuries" still has nothing to refer to.

## 4. The solution and its records
Three places changed, each only because it used the old words:
- `css.json` `rests_on.in_our_words`: "an overlooked change" became "a change the wider word would hide".
- `solution.json`, the `wrong` line for gap 2: "the change most accounts pass over" became "the change the wider word would hide".
- `solution.json` `check`: "promises an overlooked change" became "promises a change the wider word would hide".

Everything else is word for word the same.

In `metadata.json`:
- The id is the new one, note `0144`, `status` `"draft"`, version 1, and the dates are 18 Dec 2026.
- There is one review entry, saying the unit was made again.
- There is no `facts` list, as rule 7 says.

## 5. How sure
Sure. The ruling rests on "those centuries" and on "a second gain as well", and neither was touched.

## 6. What I opened
I opened only the brief, the old unit, `made/RULES.md`, `scripts/bank/made.ts`, the header of `made-blind.ts`, and one earlier made unit's review entries, to copy their shape. I did not open `checks/made/`, any past passage or question, `passages/`, `questions/`, `past_papers/` or `study/notes/`. No program showed me a sentence of a past paper.

## 7. Checks
- **Before:** `npm ci`, `npm run types`, `npm test` (495 passed), `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0. No run failed.
- **After:**
  - `npm run types`: 0.
  - `npm test`: 495 passed, exit 0, not piped.
  - `check-made.ts`: 0. The closeness check ran: likeness 0.185, no shared run of five words.
  - `made-blind.ts --draft`: 0. The sheet has the new opening words once and the old words nowhere. It holds 7 draft items and was not saved in the repo.
  - `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts`, `check-copy.ts`: all 0.
  - `git diff main --stat` shows only the old unit out, the new unit in, and `BANK_STATUS.md`.
- **Not run:** no fact check of the new words by a fresh session, and no blind readings.

## Not done, and what is needed
- The new unit still needs a fact list, written by a fresh session in a later note.
- It then needs two new blind readings.

Nothing in this note went against `CLAUDE.md`, the code or the design copy. I have no questions for the owner.
