# Report on 0106-the-learning-note-of-s-read-tone.md

- started: 2026-12-18T04:15:36Z
- finished: 2026-12-18T04:23:19Z
- exit code: 0
- main before: c0e85ba · main after: 9ce9f59
- permission mode: auto

## The agent's report

# Report on note 0106: the learning note of `S-read-tone`

## 1. Merged or not
Merged to `main` with a merge commit (`9ce9f59`), and pushed. The branch `work/0106-note-read-tone` is pushed too.
- `81a5f81`: the note, `study/notes/S-read-tone.json`, with `"status": "draft"` and `"note": "0106"`.
- `dedb873`: one line in `BANK_STATUS.md`. It gives counts only and no answer.

Before starting, I checked that `S-main-point` and `S-map-argument` are both on `main` with `"validated"`. They are.

## 2. The note's pieces
The note has seven pieces: idea (5 lines), know, three examples, mistakes and a try.
- **Know** has three entries: `K-tone-words` (it says both words of a pair must fit), `K-context-clues`, and `K-choice-faults`, which sets direction, strength and target against the six faults.
- **The routine** has the same five steps in every item. Step 4 is written once for each choice.

| Item | Subject | Words | Paragraphs | Kind of stem | Target | Right choice longest? | How sure |
|---|---|---|---|---|---|---|---|
| Example 1 | the humble pencil | 197 | 3 | attitude towards X | the pencil | no | sure |
| Example 2 | needless warnings printed on goods | 189 | 3 | tone of the passage | the whole passage | no | sure |
| Example 3 | company mission statements | 215 | 3 | attitude towards X (turns on mock praise) | the statements | no | sure |
| The try | cooks who never measure | 211 | 3 | attitude towards X (turns on irony) | the cooks, not their scales | no | sure, with one doubt below |

- **Irony:** example 2 and the try also turn on words meant the other way round.
- **Too strong:** a wrong choice that is right in direction but too strong is in example 1, example 2 and the try.
- **Wrong target:** a wrong choice naming the writer's feeling about something else in the passage is in example 1, example 3 and the try.
- **The close wrong choice of example 3** is named as "the close one" in its line. It is filed as "half right": one word of its pair fits the mocking surface, and it fails on **direction**.
- **The try** is no easier than example 3. It has a wrong-target trap, an irony trap and a too-strong choice.
- **One doubt:** the try's wrong-target choice could be read by some as applying to the cooks themselves. Its line says plainly why it does not: the writer grants them one point and doubts their main claim.
- **Passage subjects:** each passage has its own subject, apart from the seven notes and `made/`. Keyword searches of the past passages found no passage on these subjects. Example 3's subject was picked so it stays clear of the existing "official apologies" passage.

## 3. The usual mistakes
I read every question whose first way uses `S-read-tone`. There are 12, as `study/counts.json` says: 2017-s1-q02, 2017-s1-q06, 2017-s2-q17, 2018-s1-q14, 2018-s1-q17, 2018-s1-q30, 2020-s2-q17, 2023-s2-q20, 2024-s1-q16, 2024-s3-q11, 2024-s3-q13, 2024-s3-q24.
- **Wrong direction**, often mockery or mock praise read straight. Twist or reversal; seen in 8.
- **A feeling or reason no line shows.** Outside the text; seen in 8.
- **The wrong target**, or what a line says instead of how it is meant. True but not what is asked; seen in 6.
- **A label stronger than the writing.** Too strong; seen in 1 (2024-s3-q24).
- **A tone stem read as "is the writer right".** Misread question; seen in 1 (2024-s3-q24). It points to example 2.
- **Two wrong lines fit no mistake:** a firm stance read as balanced, which is too weak and has no name among the six faults, and a question asked for effect called analysis. The note's `read.rule` says so.

## 4. Checks
- **At the start, everything passed:** `npm ci`, types, tests 423 of 423, check, check-copy, lists --check, check-notes, check-made, and check-records --solved for all 24 papers. No run failed.
- **The gate, before pushing `main`:**
  - `npm run types` 0; `npm test` 423 passed of 423, exit code 0 read directly.
  - `check-notes` 0 over all 8 notes; `notes-blind --skill S-read-tone` ran (exit 0).
  - `check-made`, `check`, `check-copy` and `lists --check` all 0; check-records --solved 0 for all 24 papers.
  - `git diff main --stat` showed only the note and `BANK_STATUS.md`.
- **Eight words in a row:** my own scan found 0 runs shared with the past read files, our question and passage records, the other notes, `made/` and 48 kept key pages.
- **Not done:** no blind answer of the items yet; that is a later note's work.

## 5. Conflicts and what I need
- **Passage length:** the note allows passages of 150 to 260 words, but `check-notes.ts` caps them at 220. The check is not changed here, so every passage is 189 to 215 words.
- **I need:** a decision from the owner on whether a too-weak reading should get its own fault name. The `shape` line proposes it.
