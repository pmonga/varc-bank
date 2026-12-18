# Report on 0159-four-standalones-of-2025-slot-3-made.md

- started: 2026-12-18T10:04:53Z
- finished: 2026-12-18T10:15:37Z
- exit code: 0
- main before: 65fd9bd · main after: a94c4c8
- permission mode: auto

## The agent's report

# Report on note 0159: the four standing-alone questions of CAT 2025 slot 3, made from their briefs

## 1. What happened
- Merged to `main` with a merge commit (`a94c4c8`) and pushed. Branch `work/0159-made-2025-s3-alone`.
- The commits:
  - `c897e7f` q07-1
  - `b629298` q08-1
  - `3001c64` q09-1
  - `8f2f124` q15-1
  - `88901c6` the line in `BANK_STATUS.md`
- 0152 and 0158 are both on `main`. My subjects differ from 0158's sets.
- All four units are `draft`, our own writing, with no facts list yet. Made units now: 12 active, 0 validated, 9 draft.

## 2. The units
`check-made.ts` passed all four on the first full run. None had to be written again.

| Unit | Subject, field | Words (brief) | Likeness | Shared five-word runs | How sure |
|---|---|---|---|---|---|
| q07-1, odd one out | why people dance; human ways | 83 (77) | 0.157 | 0 | sure |
| q08-1, summary | a self-builder's earth walls; building | 148 (141) | 0.207 | 0 | sure |
| q09-1, gap | why trams in an invented city shudder; machines | 105 (99) | 0.199 | 0 | sure |
| q15-1, summary | animal prints in mud; tracking, with the logic of a trace | 163 (167) | 0.218 | 0 | sure |

- All four are within a tenth of their brief's words.
- q15-1's likeness is the nearest to the limit of 0.23. The cause is the argument's shape, which the brief fixes.

## 3. The summaries
- **Right choice the longest:** not in q08-1, and not in q15-1.
- **Closest wrong choice in q08-1:** it holds only the shaping by hand and the low cost, and drops both wishes to get away (part for the whole).
- **Closest wrong choice in q15-1:** it follows the paragraph's own order and opening, but drops the ground and the conclusion about logic (half right).
- **"Right longest" count over the standing-alone questions with choices:** 1 before and 1 after.
  - Before: 2 counted.
  - After: 4 counted out of 7 with choices. The 3 gap questions all tie and are not counted.

## 4. The gap and the odd one out
- **q09-1:** I give the kinds of mark without gap numbers, because naming the gaps that fail would give the answer away (rule 14). The marks are:
  - a pointer word with nothing before it ("all eleven" before the eleven are named);
  - a fixed pair broken ("It showed…" needs the shudder just before it);
  - a run from exact back to broad, which also leaves "Within that part" with nothing to point to.
- **q07-1, the odd sentence tried in each place:**
  - First: the opener would bring dancing in as new after the odd sentence has already named it, and the scholars' question is never taken up.
  - After the opener: it parts the partner's "it" from dancing and splits the pair of themes.
  - After the partner: "Nor" is left with no denial before it.
  - Before the closer: it parts "That urge" from the urge it points back to.
  - Last: it adds a new topic after the run has closed.
- **q07-1, the four traps and the tie that holds each:**
  - The opener that reads like science is taken up by its partner's "it".
  - The partner's stress on how hard dancing is pairs with the opener on the same two themes.
  - The urge line that looks spare holds the "Nor" link, and the closer points back to it.
  - The closer that seems to dangle points back with "That urge".

## 5. The search
Searched by code over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only. Words with their other forms:
- **Dance:** danc*, dancer, ballet, choreograph*, footwork, twirl. Hits: 5 in 3 past units (2, 2, 1), all passing; the rest 0. Also searched sway, beat and tempo, but the text does not use them.
- **Earth walls:** cob, rammed, cement, earthen/mud, adobe: 0. Plaster: 1 in 1 unit.
- **Trams:** tram*, axle, shudder*, rails, washers, depot: 0. Bolts had a real hit in 4 units, so the word is not used.
- **Prints:** paw, hoof, spoor, tracker, mud: 0. Footprints: 5 in 3 units, passing. Banks: many, all the word "bank".
- **Subjects dropped for real hits:**
  - gifts (13 units);
  - naming (37);
  - gardens and lawns (a 0158 unit, and 2025 slot 2 q17);
  - ledgers (3 made units);
  - cooking (9);
  - maps (2024 slot 1 q09);
  - recordings (2024 slot 2 p3);
  - wax seals ("seals": 12 in one past passage).

## 6. Where rule 6 bit
- **1 case set as a supposition:** q09-1's city, date and survey are a pictured, made-up case.
- **4 claims said less:**
  - "every known society" and "no known people";
  - "seems inborn";
  - "often" from soil dug on the plot;
  - "a new estate", where I first had "a growing number" of self-builders, which I took out.

## 7. Traps and brief lines that were hard
- **Hard traps: 2.**
  - q08-1's twist ("a high price made the cause of the harm") only works if the text calls block houses cheap, so the text does.
  - q09-1's "breaks a fixed pair" trap needed a mark of its own, so the list of signs opens with "It showed".
- **Brief lines I could not follow without the parent: 1.** In q08's `right_answer`, the brief says "one small extra word" without saying which; I used "may". Also, q07's trap on the parent's sentence 2 ("reads like a separate point of science") is only faintly kept.

## 8. What I opened
I opened only the four briefs, `made/RULES.md`, `study/knowledge.md` (the fault list and ids), the three shape units, `CLAUDE.md`, `BANK_STATUS.md` and the code. I did not open `study/skills.md`, `study/kinds.md` or `docs/What_the_design_says.md`, which the note allowed. I opened no past passage, question or record, nothing in `past_papers/`, `checks/` or `study/notes/`, and no other made unit. No program printed a sentence of a past paper to me.

## 9. Tests and checks
- **Start, all passing:** types, `npm test` 495, check-made, check-notes, lists `--check`, check and check-copy all ended with 0.
- **Gate, all passing:** types 0; `npm test` 495 passed (exit code checked, not piped); check-made 0; check-notes 0; lists `--check` 0; check 0; check-copy 0.
- **`made-blind.ts --draft`:** it ran, and its sheet holds the 4 new questions with the new questions at alone 2 to 5. It is not saved in the repo.
- **`git diff main --stat`:** only the 16 unit files and `BANK_STATUS.md`.
- No run failed. `check-records` was not run, since the note does not ask for it.

## Not done, and what I need
- **Not done:** the fact lists (a fresh session) and the blind readings, both for later notes.
- **What I need:** nothing.
