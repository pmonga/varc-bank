# Report on 0097-the-learning-notes-of-m-inference.md

- started: 2026-12-18T02:51:24Z
- finished: 2026-12-18T03:02:47Z
- exit code: 0
- main before: bf4185d · main after: e278b8d
- permission mode: auto

## The agent's report

# Report on note 0097: the two learning notes of `M-inference`

## 1. What happened
- **Merged to `main` and pushed.** Both notes are new and `draft`. Nothing else changed: `git diff main --stat` showed only the two notes and `BANK_STATUS.md`.
- Before I started, both `checks/notes/compare.json` and `checks/apply-idea-read.json` were on `main`.
- Branch: `work/0097-notes-inference`, cut from `main`. Commits:
  - `c3df4b8`: the note of `S-supported-or-not`
  - `a0e3607`: the note of `S-apply-idea`
  - `444cf13`: `BANK_STATUS.md` (one line, counts only)
  - `e278b8d`: the merge commit
- No request was made to any site, and no key page or explanation was opened.

## 2. The notes
Each note has 7 pieces: idea, know, 3 examples, mistakes, try. Each has the shape line of 0092 plus its own routine. The right choice is the longest in 0 of 4 items in each note, and no answer id is used more than once in a note.

**`S-supported-or-not`** (routine: read the stem and name its kind; for each choice, find the line and say whether the passage says it, supports it, overstates, twists or never says it; keep only what the text carries)

| Item | Subject | Words | Stem | Right choice longest? | How sure |
|---|---|---|---|---|---|
| Example 1 | a library that lends seeds | 172 | can be inferred | no | sure |
| Example 2 | closing village post offices | 178 | author would agree | no | sure |
| Example 3 | why queues are obeyed | 196 | can be inferred | no | sure |
| Try | official apologies for old wrongs | 186 | author would agree | no | sure |

- In example 3, the close wrong choice is the "too strong" one (it says the delay plays no part).
- Choices true of the world but not supported by the passage are in example 1 and example 3.

**`S-apply-idea`** (routine: name the idea in one line before reading a choice; read the stem against that line; test each case; take the one that passes and check the passage does not name it)

| Item | Subject | Words | Stem | Right choice longest? | How sure |
|---|---|---|---|---|---|
| Example 1 | paths worn across grass | 165 | a new case like the idea | no | sure |
| Example 2 | old rules whose reasons are lost | 183 | the idea's opposite | no | sure |
| Example 3 | the keystone of an arch | 185 | an analogy | no | sure |
| Try | why experts explain badly | 180 | a new case like the idea | no | sure |

- In example 3, the close wrong choice is the "half right" one: an unnoticed clerk who carries the most work.
- In every item, the case in the right choice is not named in the passage.

**The passages:** all 8 are our own writing, each on its own subject. None is on the subject of a past passage, of another note, or of the passages made in 0095.
- 0 runs of eight words in a row against the bank's passages and questions, the 48 kept key pages, or the items of the other notes.
- The only overlaps with other notes are in the required shape line and the line saying which records were read.
- The first draft reused a stock CAT stem ("which of the following can be inferred…"). I reworded it.

## 3. The usual mistakes
**`S-supported-or-not`.** 12 questions read (every 10th of 120): 2017-s1-q17, 2018-s1-q13, 2018-s2-q30, 2019-s2-q14, 2020-s2-q13, 2021-s1-q10, 2021-s2-q16, 2022-s1-q17, 2022-s2-q17, 2023-s1-q12, 2024-s2-q07, 2025-s2-q11.
- Keeping a choice that sounds likely or true of the world but is not in the text. Outside the text, seen in 4.
- Keeping a choice that uses the passage's words but turns them, or gives one person's view to another. Twist or reversal, seen in 4.
- Keeping a choice a step past the lines ("only", "no part", "gone"). Too strong, seen in 2.
- Keeping a choice the passage does say, but about another thing than the stem asks. True but not what is asked, seen in 2.
- Reading "whose view" loosely: a doubtful, mocking or truism point taken as rejected, or a view the passage reports taken as the author's own. Misread question, seen in 3; points to example 2.
- 3 questions showed no mistake that fits this skill: two under turned stems (their mistake is taught in the `S-untangle-stem` note), and one asked which quoted line overstates.

**`S-apply-idea`.** 13 questions read (every 3rd of 39): 2017-s2-q30, 2018-s2-q22, 2019-s1-q30, 2020-s1-q05, 2020-s2-q16, 2020-s3-q18, 2021-s1-q07, 2022-s1-q03, 2022-s3-q16, 2023-s2-q10, 2024-s2-q09, 2024-s3-q02, 2025-s1-q09.
- Taking a case that has one part of the idea but not the other. Half right, seen in 5.
- Taking a case that matches another point of the passage, not its idea. True but not what is asked, seen in 4.
- Taking a case that names the passage's factor but works the other way. Twist or reversal, seen in 3.
- Naming the idea from one's own sense of a word or of the world. Outside the text, seen in 3.
- Reading "opposite" or "works against" as any case that is different or sounds harmful. Misread question, seen in 2; points to example 2.
- 1 question (2024-s3-q02) showed no mistake that fits.

## 4. Checks
All of these were run at the start and again before the merge, and all passed:
- `npm ci`, `npm run types`: pass.
- `npm test`: 387 of 387 pass.
- `check-notes.ts`: 0 over all 5 notes (also passed on `main` after the merge).
- `notes-blind.ts --skill` runs for both new notes (exit 0), and its sheets show no answer.
- `check.ts`: 0. `check-copy.ts`: 0. `lists.ts --check`: 0.
- `check-records.ts --solved`: 0 for 24 of 24 papers.

**Not run or not done:**
- No blind answers yet; a later note does that.
- No person has read the items. "Sure" above is my own judgement.

## 5. What is not done, and what I need
- **Left untouched:** `scratch-0095/` is an untracked folder left by an earlier run. I left it alone. My own scratch folder, `scratch-0097/`, is also untracked.
- **Needed:** nothing. Nothing in the note went against `CLAUDE.md`, the code or the design page.
