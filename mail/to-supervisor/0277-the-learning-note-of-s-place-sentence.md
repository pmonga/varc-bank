# Report on 0277-the-learning-note-of-s-place-sentence.md

- started: 2026-12-19T10:46:14Z
- finished: 2026-12-19T11:00:55Z
- exit code: 0
- main before: 8df0bedd · main after: 2cdb99d4
- permission mode: auto

## The agent's report

# Report on note 0277: the learning note of `S-place-sentence`

## 1. What happened
Merged to `main` with a merge commit (`2cdb99d4`). Both the branch `work/0277-note-place-sentence` and `main` are pushed.

Before I started, 0276 was on `main` and `study/notes/S-place-sentence.json` did not exist. All the start checks passed: types, tests (500), check, check-copy, lists --check, check-notes and check-made.

The commits, in order:
- `605cdfe9`: the test alone (it fails before the mend).
- `1ae344dd`: the mend of point 9 in `check-notes.ts`.
- `47a5b0c6`: the note.
- `a1cb93e4`: `BANK_STATUS.md`, one line, counts only.

## 2. The mend
Point 9 now leaves out an item whose choices all have the same number of words. A part tie still counts. The rule, its comment and the header line of point 9 name notes 0277 and 0138.

- **Failed before the mend:** "a note whose items all have four choices of equal word count passes point 9". The old code flagged the right choice as the longest.
- **Passed before and after:** "two items whose right choice is the longest, the others not all equal (a part tie), still end with 1".
- **Tests:** 500 before, 502 after. None was removed or loosened.

## 3. The note
It has 7 pieces, and its status is `"draft"`:
- an idea of 6 lines;
- know, with 4 entries: K-reference-words, K-signal-words, K-paragraph-unity, K-choice-faults;
- 3 examples, easiest first;
- 6 usual mistakes;
- the try.

Each item is a gap question with four choices, "Gap 1" to "Gap 4". The gaps are marked as the made gap questions mark them.

The stem is my own wording, not the made one. If the note held the made stem, `check-made` would fail that made question for sharing eight words with a note.

The answer ids fall on 3 of the 4 gaps. None is the answer more than twice, and the answers are not all the last gap. No wrong gap of an item shares a fault with another wrong gap of the same item. "Too weak" fits no wrong gap here, so it is not used, and the `shape` line says so.

| Item | Subject | Words | Sentence needs / offers | Settled by a pointing word alone? | How sure |
|---|---|---|---|---|---|
| Example 1 | a station's lost-property office | 144 | needs a small set named and a set to contrast it with; offers a claimed/unclaimed difference | yes, one plain pointing word | sure |
| Example 2 | a snow plough shared by farms | 167 | needs a machine and its owners; offers the reason for sharing | no: the pointing word seems to allow two wrong gaps, both struck on sense | fairly sure |
| Example 3 | reading a novel twice | 174 | needs a difference between readings already shown; offers a question the next line answers | no, earned from content | fairly sure |
| Try | giving directions to a stranger | 189 | needs places only the speaker knows; offers a failure that the next line responds to | no, earned from content; only one join rests on a pointing word | fairly sure |

- **Close wrong gap of Example 3:** gap 4. The side before holds, because a third reading has just shown a difference. But the question would then come after its own answer: the line above it already answers it, and only a summing-up follows.
- **Close call in Example 2:** the plough's cost placed last is the wrong gap I am least sure of. It fails because it puts the cause after its effect and splits the breakdown from the farms' response.

## 4. Facts of the world the passages state
- **Example 1:** few owners manage well without a phone (general). The station and its ledger are made up.
- **Example 2:** none. The valley and the farms are made up.
- **Example 3:** plenty of keen readers never reread a novel; rereaders often notice craft on a second reading, and a later reading can read differently. All are general.
- **Try:** many people help badly when asked the way; a newcomer can sometimes give clearer directions than someone born in a town. Both are general, the second hedged.

## 5. The usual mistakes
I read all 27 questions whose first way uses `S-place-sentence`, the same count as the supervisor's. I used only their `css.json` traps and `solution.json` wrong-choice lines.

The ids: 2022-s1-q01, q24; 2022-s2-q01, q20; 2022-s3-q11, q24; 2023-s1-q08, q23; 2023-s2-q07, q24; 2023-s3-q07, q12; 2024-s1-q01, q10, q24; 2024-s2-q16, q17, q23; 2024-s3-q17, q19, q20; 2025-s1-q11, q24; 2025-s2-q05, q23; 2025-s3-q09, q16.

| Mistake | Seen in | Fault |
|---|---|---|
| Placing the sentence before what it needs has been given | 18 | outside the text |
| Taking a gap because one side holds, without testing the other | 16 | half right |
| Dropping it on the subject into a run on another step, or after the paragraph has moved on | 17 | true but not what is asked |
| Putting it where the order of ideas runs backwards | 9 | twist or reversal |
| Taking a gap on one echoing word or image | 11 | part for the whole |
| Reading a choice's place in the list as the gap's number | 1 (2023-s2-q24) | misread question; it points to example 1 |

## 6. Checks
On the branch and again on `main` after the merge:
- `npm run types`: 0.
- `npm test`: 502 pass.
- check-notes: 0 over 12 notes.
- `notes-blind --skill S-place-sentence`: runs. It shows the items with no answers and writes no file.
- check-made: 0.
- check: 0.
- check-copy: 0.
- lists --check: 0.
- `git diff main --stat`: only the four files rule 12 allows.

`check-records.ts --paper 2025-slot1 --solved` ends with 1, because the tool only accepts the paper written as `2025-1`. Run as `--paper 2025-1 --solved`, it ends with 0. I did not change the tool.

No test run failed. Not run: check-records on the other 23 papers (the note did not ask). No site was fetched.

## Not done / needed
Nothing is left from this note. The note stays `"draft"` until a later note answers its items blind.
