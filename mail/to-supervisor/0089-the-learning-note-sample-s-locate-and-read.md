# Report on 0089-the-learning-note-sample-s-locate-and-read.md

- started: 2026-12-17T21:12:43Z
- finished: 2026-12-17T21:21:37Z
- exit code: 0
- main before: a33cbc8 · main after: 01845e5
- permission mode: auto

## The agent's report

# Report: note 0089, the sample learning note for `S-locate-and-read`

## 1. Merged
Note 0088 was on `main` before I started. All the start checks passed before any change. The branch `work/0089-learning-note-sample` is merged to `main` with a merge commit, and both are pushed. The commits:
- `8c7a297`: the test (it failed, because the check was not there yet)
- `e1fb8eb`: `scripts/bank/check-notes.ts`
- `f09af54`: `study/notes/S-locate-and-read.json`
- `d4a9db0`: the line in `BANK_STATUS.md`
- `01845e5`: the merge

## 2. The note
It has 7 pieces, in this order: the idea (5 lines), know (`K-question-stems` and `K-choice-faults`), 3 examples, the usual mistakes, and one to try. Every question asks for a reason or a change at one spot in the passage. Each wrong choice has one line and the name of its fault.

| Piece | Subject | Words | Answer | How sure |
|---|---|---|---|---|
| Example 1 | bicycle couriers, hill town | 181 | 2 | sure |
| Example 2 | making salt in pans | 190 | 3 | sure |
| Example 3 | libraries ending late fines | 181 | 1 | sure. Choice 3 is the nearest wrong one: the passage says it, but it is not the change the question asks for. |
| Try | lichens and city air | 177 | 4 (kept in `kept_apart`) | sure |

None of the four subjects matches the subject of any past passage. The check found no run of eight words from the bank. No published source was used.

## 3. The usual mistakes
**Ids read (13):** 2017-s1-q02, 2017-s2-q13, 2018-s1-q17, 2019-s1-q10, 2019-s2-q11, 2020-s2-q18, 2021-s1-q10, 2022-s1-q04, 2022-s3-q20, 2023-s3-q02, 2024-s1-q18, 2025-s1-q03, 2025-s3-q22.

The rule's counts agreed with the note: 287 questions use the skill, and 241 use it as their first way. I read only their `css.json` traps and `solution.json` wrong-choice lines. The mistakes, with how many of the 13 showed each:
- A choice that sounds likely but the passage never says: 7.
- A choice that borrows a word of the lines but not their sense: 5.
- A choice that is true elsewhere in the passage, or not what the question asks: 5.
- A choice with the right pieces turned round: 5.
- A choice a shade stronger than the lines: 2.
- Under an EXCEPT stem, striking a choice because it sounds odd: 2. No example shows this one, and it names no choice fault.

## 4. The shape
The note keeps rule 2's pieces as written. I added these, as proposals:
- **The same five steps in every example and in the try:** read the stem; go to the lines; read the lines around them; say the answer in your own words; test each choice and strike it by its fault.
- **A fixed name for each fault:** every wrong line uses one of the six fault names of `K-choice-faults`, and the check holds to them.
- **A link from each mistake to the examples:** a `shown_in` field points to the choices in the examples that show that mistake.
- **A subject for each passage.**

One change I would suggest to rule 2: let the usual mistakes cover the stem as well as the choices. The EXCEPT mistake is about the question, not a choice.

## 5. The tests
The new test failed before the check was written and passes after. Tests went from 246 to 278 (32 new: one sound made-up note, and one test for each fault named in rule 7, plus a few more). No test was removed or loosened.

The check does a little more than rule 7 names: it also fails a note whose idea runs past six lines, a wrong choice with no fault name, or a try whose answer is not kept in its own field.

## 6. Checks
All of these pass: `npm run types`, `npm test` (278), `check-notes.ts` ends with 0, `check.ts` 0, `check-copy.ts` 0, `lists.ts --check` 0, and `check-records --solved` 0 on all 24 papers. `git diff main --stat` showed only the 5 allowed files.

What was not checked:
- No second person or fresh session answered the examples blind. "Sure" is my own judgement.
- I made no request to any site, and opened no kept page or key page.

**Not done:** by the note, I stopped after this one note.

**Needed:** the planning chat's ruling on the shape of a learning note, before any other note is written.
