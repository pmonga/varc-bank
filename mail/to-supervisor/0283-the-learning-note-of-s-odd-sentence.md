# Report on 0283-the-learning-note-of-s-odd-sentence.md

- started: 2026-12-19T12:03:55Z
- finished: 2026-12-19T12:16:32Z
- exit code: 0
- main before: a40aa633 · main after: 4d66e698
- permission mode: auto

## The agent's report

# Report on note 0283: the learning note of `S-odd-sentence`

## 1. Merged
Yes. `work/0283-note-odd-sentence` is merged to `main` with a merge commit (4d66e698), and both the branch and `main` are pushed. Before starting I checked that 0282 is on `main` and that the note did not exist yet. Commits, in order:
- a25c8c23: the tests, failing before the change.
- f9e06466: the check (rule 4).
- 9bb7fb2f: the note.
- 63e731d1: `BANK_STATUS.md`, one line with counts only.

## 2. The check
I added 5 tests to `tests/check-notes.test.ts`. None were removed or loosened. The tests add `S-odd-sentence` to the test's made-up skills list inside the test file itself, so `notes_made_up.ts` is unchanged.
- **(a)** A note of `S-odd-sentence` with five choices, each with its own id, passes. Before the change it failed: the check gave code 1 with "not four choices" for both examples and the try.
- **(a)** The same note with an id used twice fails. Before the change it failed, because the error said "four choices", not "five choices".
- **(b)** A note of `S-odd-sentence` with one item of four choices fails. Before the change it failed, because the error named no five.
- **(b)** A note of `S-odd-sentence` with four choices in every item fails. Before the change it failed, because the check passed with code 0.
- **(c)** A note of another skill with five choices still fails. This one passed before and after.

The change: a new constant, `FIVE_CHOICES = { skill: "S-odd-sentence", choices: 5 }`, sits beside `MOST_SAME_ANSWER`. Rule 4 now wants five choices for that skill and four for every other. The error line names the number it wanted. The rest of rule 4 is unchanged, and the head comment notes the change with 0283.

`notes-blind.ts` and the compare do not hold four anywhere, so I did not change them.

## 3. The note
Seven pieces: an idea of 6 lines, a know piece with 4 entries (`K-paragraph-unity`, `K-reference-words`, `K-signal-words`, `K-choice-faults`), 3 examples, the mistakes, and the try.

Each item is five numbered sentences, and the choices are "Sentence 1" to "Sentence 5" (each id is the sentence's number). The answer ids are spread over 4 of the 5, none used more than once. "Too weak" is not used, because it fits no choice here. The `shape` line says so.

| Item | Subject | Words | How the odd sentence fails | Join on a pointing word alone? | Sure |
|---|---|---|---|---|---|
| Example 1 | a town clock wound by hand | 161 | another point of the same subject | none | sure |
| Example 2 | a hill village's rainwater cistern | 151 | not needed; shares key words with the opener | none | sure |
| Example 3 | everyone photographing the same view | 156 | shifts the time | none | sure |
| Try | a spare key left with a neighbour | 149 | shifts the focus | one | fairly sure |

- **Close wrong choice of example 3:** the critics' sentence. It shifts the speaker, so it looks like the stray. But the next sentence opens on "The charge", which needs a charge already made, and only the critics' sentence makes one.
- **The try:** I rewrote two joins so that taking out any sentence but the stray leaves a broken paragraph. As a reader I find one taking-out only. It is still the item the blind session should test hardest.

## 4. Facts of the world the passages state
- **Example 1:** none; the town is invented.
- **Example 2:** none; the village is invented.
- **Example 3:** crowds take phone pictures at famous viewpoints; postcards are sold there; early cameras used glass plates, which were heavy, so travellers took far fewer pictures.
- **Try:** people leave spare keys with neighbours; a key under the mat is the obvious place to look.

## 5. The usual mistakes
48 past questions name the skill, all odd-one-out, and every second one gives 24. Both counts match the supervisor's. I read only their `css.json` traps, `solution.json` wrong-choice lines and doubts.

The 24 ids read: 2017-s1-q08, 2017-s1-q29, 2017-s2-q10, 2018-s1-q04, 2018-s1-q27, 2018-s2-q25, 2019-s1-q01, 2019-s1-q20, 2019-s2-q33, 2020-s1-q13, 2020-s2-q07, 2020-s3-q06, 2021-s1-q16, 2021-s2-q01, 2021-s3-q06, 2023-s1-q05, 2023-s2-q05, 2023-s3-q14, 2024-s1-q03, 2024-s2-q14, 2024-s3-q06, 2025-s1-q17, 2025-s2-q07, 2025-s3-q07.

- **Part for the whole** (seen in 23): a needed sentence is picked for one mark that makes it look like an aside, such as a detail, an example, a name, a list or a quotation.
- **True but not what is asked** (seen in 8): the opener or frame is picked because it could stand alone.
- **Outside the text** (seen in 7): a pointing word or time word is taken to reach outside the five sentences.
- **Twist or reversal** (seen in 6): a turn or qualification is taken as a step off the subject.
- **Half right** (seen in 4): a real overlap with another sentence is taken for a repeat.

No question read showed the stem itself misread, so there is no "misread question" mistake. Each mistake's question ids are listed in the note.

## 6. Checks
- **Start:** every check named in rule 1 passed: `npm ci`, types, tests (502), `check.ts`, `check-copy.ts`, `lists.ts --check`, `check-notes.ts`, `check-made.ts`.
- **Gate:** types pass. `npm test` passed 507 of 507 (up from 502), checked by its exit code. `check-notes` ends with 0 over 15 notes. `notes-blind --skill S-odd-sentence` runs and shows 5 choices for each of the 4 items. `check-made` 0, `check-records --paper 2025-1 --solved` 0, `check` 0, `check-copy` 0, `lists --check` 0. `git diff main --stat` shows only the four files the note allows.
- **One failure on the way:** in the first gate run, `check-made` ended with 1. One plain wrong line of the note shared eight words in a row with a `css.json` line of made unit `made-2025-s3-q14-1`. No test failed. I reworded the line in the note and ran the whole gate again; everything passed.
- **My own test:** I also checked the note against the other notes' passages, questions and choices and every file in `made/`. Zero runs remain. My first question wording had shared eight words with the `S-order-sentences` question, so I reworded it.
- **Not run:** `check-records` for papers other than 2025 slot 1.

## Not done, and what I need
Nothing is left undone. The note stays `"draft"` until a later note answers its items blind. I need no decision.
