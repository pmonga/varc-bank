# Report on 0101-the-learning-notes-of-m-main-idea.md

- started: 2026-12-18T03:42:24Z
- finished: 2026-12-18T03:54:42Z
- exit code: 0
- main before: d4708c8 · main after: 607400c
- permission mode: auto

## The agent's report

# Report on note 0101: the learning notes of `M-main-idea`

## What happened
- **Merged to `main`** with a merge commit, and pushed. Both `S-supported-or-not.json` and `S-apply-idea.json` were already on `main`.
- Commits on `work/0101-notes-main-idea`:
  - `6f086e5`: the `S-main-point` note
  - `6fcabde`: the `S-map-argument` note
  - `1db5f8d`: `BANK_STATUS.md`, one line with counts only
  - Merge commit: `607400c`
- Both notes are `"draft"`, note `"0101"`, and use the same shape line as the notes already there, followed by each skill's own routine.
- **Pieces in each note:** idea, know, 3 examples, mistakes, try.
- **Know:** both notes hold `K-paragraph-roles` and `K-signal-words`. I also added `K-choice-faults` to both, and `K-summary-tests` to `S-main-point`.

## The items
All 8 passages are our own writing, each on its own subject, each in 3 paragraphs. The right choice is the longest in 0 of 4 items in each note. No choice id is the answer more than once in a note.

**`S-main-point`:**

| Item | Subject | Words | Stem | Right choice longest? | How sure |
|---|---|---|---|---|---|
| Example 1 | repair cafés | 189 | central idea | no | sure |
| Example 2 | tipping in restaurants | 196 | best title | no | sure |
| Example 3 | proverbs that contradict each other | 206 | main point | no | sure |
| Try | reforming English spelling | 213 | one-line gist | no | sure |

- In example 3, choice 3 is the close wrong choice. Its fault is "twist or reversal".
- Wrong choices true of one paragraph only are in all 4 items. Choices that go past the text are in example 2 and the try.

**`S-map-argument`:**

| Item | Subject | Words | Stem | Right choice longest? | How sure |
|---|---|---|---|---|---|
| Example 1 | putting clocks forward in summer | 172 | what paragraph 2 does | no | sure |
| Example 2 | school places drawn by lot | 184 | turns on a signal word ("yet" after a short concession) | no | sure |
| Example 3 | teaching children to write by hand | 211 | how the passage is built | no | sure |
| Try | giving storms names | 202 | what paragraph 3 does (also turns on "yet") | no | sure |

- In example 3, choice 2 is the close wrong choice. Its fault is "half right".
- Of the 8 items, I am least sure of `S-map-argument` example 2: the right choice says "fair", a word the passage never uses, though its last two paragraphs carry the idea. I still mark it sure.

## The usual mistakes
**`S-main-point`:** 125 questions have it in their first way. I read every 10th from the first, 13 in all: 2017-s1-q01, 2017-s2-q06, 2018-s1-q25, 2019-s1-q03, 2020-s1-q01, 2020-s2-q12, 2021-s1-q18, 2021-s3-q19, 2022-s2-q14, 2022-s3-q23, 2023-s3-q10, 2024-s2-q11, 2025-s2-q17.
- A part taken for the whole: part for the whole, seen in 7.
- A claim added: outside the text, seen in 7.
- The point turned, or the view the author argues against given as the author's: twist or reversal, seen in 7.
- The point stretched too wide: too strong, seen in 5.
- 2018-s1-q25 and 2023-s3-q10 showed no mistake that fits here. Both ask what would weaken the passage.

**`S-map-argument`:** 95 questions have it in their first way. I read every 8th from the first, 12 in all: 2017-s1-q01, 2017-s1-q20, 2018-s1-q24, 2018-s2-q19, 2019-s1-q16, 2020-s2-q25, 2021-s2-q13, 2022-s1-q21, 2023-s1-q10, 2023-s3-q18, 2024-s3-q14, 2025-s1-q21.
- A turn word missed, so the view the passage answers is taken as its own: twist or reversal, seen in 7.
- A role no line gives the part: outside the text, seen in 5.
- Something true of the passage but not this part's job: true but not what is asked, seen in 3.
- One paragraph's job taken for the whole passage's: part for the whole, seen in 2.
- More said of a part than the passage says: too strong, seen in 2.
- One half of the map right and the other wrong: half right, seen in 1.
- 2018-s2-q19 showed no mistake that fits here. It asks what would make the argument fail.

Neither note has a "misread question" mistake. Every mistake points only to wrong choices whose line names the same fault.

## Checks
- **`npm test` failed once at the start: 1 of 405.** The test was `tests/check-notes.test.ts > check-notes: the command > ends with 0 on a sound note and 1 on a faulty one, with or without --skill`. Its error line: `TestTimeoutError: Test timed out in 5000ms.` The box load was about 10 at the time. That run happened before I had changed anything, but I had written the two notes before I read its result. So I set the notes aside and reran every start check on the clean state: 405 of 405 passed, and every other check ended with 0. Then I put the notes back.
- **At the end, with both notes in place:**
  - `npm run types`: 0.
  - `npm test`: 405 of 405 pass; I saw the whole run pass before pushing.
  - `check-notes`: 0 over all seven notes.
  - `notes-blind --skill`: runs for both notes.
  - `check`, `check-copy` and `lists --check`: each 0.
  - `check-records --solved`: 0 on all 24 papers.
  - `git diff main --stat`: only the two notes and `BANK_STATUS.md`.
- **Copying:** my own script found 0 runs of eight words shared with the bank, our records, `made/`, the 48 kept key pages, or the other notes' passages, questions and choices. The only shared runs are in the line that says how the mistakes were sampled, worded the same way as in the other notes.
- **Subjects:** I searched the past passages by keyword for each subject and dropped three candidates that were near a past passage. That search is by keyword only.
- **Not checked:** nobody has answered the items blind yet; that is for a later note.

## Where the note and the code differ
- The note allows passages of 150 to 260 words, but `check-notes.ts` stops at 220. I kept every passage between 172 and 213, so both rules hold and nothing was changed.

## What is not done, and what I need
- Nothing is left undone in this note.
- No decision is needed from the owner.
- The items are ready for a blind answering note.
