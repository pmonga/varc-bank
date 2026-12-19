# Report on 0279-the-learning-note-of-s-sentence-links.md

- started: 2026-12-19T11:18:43Z
- finished: 2026-12-19T11:30:55Z
- exit code: 0
- main before: 9809cebf · main after: 2abb5ba5
- permission mode: auto

## The agent's report

# Report: note 0279, the learning note of `S-sentence-links`

## 1. Merged
Yes. The note is written as a draft, every check passes, and it is merged to `main` with a merge commit. `main` is pushed.

The start checks were fine: 0278 is on `main`, the note file did not exist before, and every start check passed, with 502 tests.

Commits on `work/0279-note-sentence-links`:
- `99e78f45`: the note.
- `e843935c`: `BANK_STATUS.md`, one line of counts only.
- Merge `2abb5ba5`.

No answer of any item is in a commit message or in `BANK_STATUS.md`.

## 2. The note
`study/notes/S-sentence-links.json` has `"status": "draft"`, `"note": "0279"`, and a `shape` line written as 0277's is. It holds seven pieces:
- **Idea:** 6 lines.
- **Know:** `K-reference-words`, `K-signal-words` and `K-choice-faults`.
- **Three examples and a try,** each with four choices.
- **Six mistakes.**

All four items use the same five-step routine. No answer id is used more than once. The right choice is never the longest:
- In examples 1 and 2 it is shorter than another choice.
- In example 3 and the try every choice is three words, so the check does not count them.

"Too weak" is not used. No wrong choice fits it, and the `shape` line says so.

| Item | What it asks | Subject | Words | Settled by a pointing word alone? | How sure |
|---|---|---|---|---|---|
| Example 1 | what "This" in sentence 7 points back to | a mountain hut's visitor book (invented) | 203 | no: the nearest thing named is a wrong choice | sure |
| Example 2 | which connective fits a marked place (a turn, a result, a restating, a case) | a village choir short of low voices (invented) | 162 | no, it is a connective | sure |
| Example 3 | which pair of 5 numbered sentences must sit side by side, in order | lists of things to do | 154 | no: the right join rests on a turn against a claim; one other join in the set leans mostly on a pointing word | sure |
| Try | the same, on 5 new sentences | two people stepping the same way | 141 | no: the right join rests on a problem and its answer; one other join leans mostly on a pointing word | sure |

**The close wrong choice of example 3** is a pair whose pointing word does find its thing, so one side holds. But the second sentence's "small enough" answers a size that only a third sentence gives. That third sentence would then lose its place, and its own pointing word would land on the wrong thing. Its fault is half right.

## 3. Facts of the world stated
- **Example 1:** a flood can shift stepping stones at a ford.
- **Example 2:** carols written in four parts; bass and tenor lines.
- **Example 3:** a list of things to do is usually defended as a help to memory; the entries that stay longest on a list have often not been forgotten. These are general claims, softened with "usually" and "often".
- **Try:** two people meeting head-on in a narrow corridor often step aside the same way.

No study, figure, quotation or real person appears. The hut and the village are marked as invented.

## 4. The usual mistakes
- **Counts:** 140 past questions name `S-sentence-links` in their first way, and I read 37: every fourth, plus the 3 of other kinds. Both match the supervisor's counts.
- **What was read:** only the trap lines in `css.json` and the wrong-choice lines in `solution.json`.
- **The 37 ids:**
  - 2017: s1-q08, s1-q27, s2-q09, s2-q27
  - 2018: s1-q21, s2-q01, s2-q26
  - 2019: s1-q09, s1-q17, s1-q21, s2-q17, s2-q33
  - 2020: s1-q14, s2-q07, s3-q02, s3-q23
  - 2021: s1-q15, s2-q06, s3-q01, s3-q24
  - 2022: s1-q11, s2-q08, s2-q13, s3-q01, s3-q24
  - 2023: s1-q18, s2-q07, s2-q24, s3-q14
  - 2024: s1-q03, s2-q14, s2-q24, s3-q19
  - 2025: s1-q17, s2-q05, s2-q23, s3-q07

The six mistakes:
1. **A link taken from one surface feature** (a shared word, the nearest thing named, the look of a sentence): 29 questions. Fault: part for the whole.
2. **A link run the wrong way** (a pointing word landing on the opposite thing, a turn with nothing to turn from, a case or result put before its claim or cause): 15. Fault: twist or reversal.
3. **A pair joined on one link that holds, while another link breaks:** 13. Fault: half right.
4. **A link taken as met before what it needs is given:** 12. Fault: outside the text.
5. **Things truly linked, but not the ones the question asks about:** 8. Fault: true but not what is asked.
6. **A choice's place in the list read as the number it names:** 1 (2023 slot 2, question 24). Fault: misread question; it points to example 3.

## 5. Checks
Everything was run at the start and again after the work, and every one passed:
- `npm run types`: passes.
- `npm test`: 502 tests, all pass. It was run three times (at the start, after the note, after the `BANK_STATUS.md` line) with no failure.
- `check-notes`: 0 over 13 notes.
- `notes-blind --skill S-sentence-links`: runs and prints 4 items.
- `check-made`: 0.
- `check-records --paper 2025-1 --solved`: 0.
- `check`: 0.
- `check-copy`: 0.
- `lists --check`: 0.
- `git diff main --stat`: only the new note and `BANK_STATUS.md`.

I also checked the note by hand for eight words in a row shared with the made passages and questions and with the other notes' passages, questions and choices. None was found; `check-notes` covers only the past papers.

**Not checked:** whether a blind reader agrees with the four answers. That is the later blind note.

## What I need
Nothing. Example 3 and the try put the question to the student as "which two must sit side by side, in the order given". When the owner rules on the shape of the odd-one and order notes, this framing may want looking at again.
