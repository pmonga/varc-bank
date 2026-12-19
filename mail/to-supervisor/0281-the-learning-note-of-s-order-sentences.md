# Report on 0281-the-learning-note-of-s-order-sentences.md

- started: 2026-12-19T11:41:55Z
- finished: 2026-12-19T11:50:29Z
- exit code: 0
- main before: 177781ee · main after: 3593b744
- permission mode: auto

## The agent's report

# Report: note 0281, the learning note of `S-order-sentences`

## 1. Merged
Yes. Branch `work/0281-note-order-sentences` is merged to `main` with a merge commit (`3593b744`), and both are pushed. The branch has two commits:
- `4a772ab5`: the note.
- `a2736f34`: one line in `BANK_STATUS.md`, counts only.

No answer of any item is in a commit message or in the status line.

Before I started, 0280 was on `main` and `S-order-sentences.json` did not exist. Every start run passed on the first try: `npm ci`, types, tests (502), check, check-copy, `lists --check`, check-notes and check-made.

## 2. The note (`study/notes/S-order-sentences.json`, status `"draft"`)
It has 7 pieces:
- An idea of 6 lines.
- Know, with 4 entries: `K-reference-words`, `K-signal-words`, `K-paragraph-roles` and `K-choice-faults`.
- 3 examples, then the mistakes, then the try.

The same six-step routine runs in every item. All choices in an item have the same number of words, so no item counts toward "the right choice is the longest". Each choice id is the answer of one item only. "Too weak" is not used: no wrong order fits it, and the `shape` line says so.

| Item | Asks | Subject | Words | Pointing word alone settles a join? | How sure |
|---|---|---|---|---|---|
| Example 1 | which sentence opens | a piano in a market hall | 173 | no | sure |
| Example 2 | the opener is given; the order of the other four | a valley's post van | 176 | no | sure |
| Example 3 | the whole order of five | keeping the boxes goods came in | 161 | none | sure |
| Try | the whole order of five | rehearsing a conversation in advance | 148 | one join rests mostly on a pointing word | sure |

**The close wrong choice of example 3 is choice 4.** It is one move from the right order. Its opener and its first two pairs hold, and its last sentence can sound like an ending. It fails because a sentence that opens on "this view" and speaks of a door comes before the sentence that gives the view and the door. Its fault is "half right".

The try also has a close wrong choice, one move from the right order, also "half right".

For each set I read every choice through as a paragraph, and I also tried the likely orders that are not among the choices. Each set has one order only.

## 3. Facts of the world in each passage
- **Example 1:** none. The town, the hall and the people are invented.
- **Example 2:** none. The valley and the people are invented.
- **Example 3:**
  - many households keep the boxes their goods came in;
  - goods under guarantee may be sent back, and travel more safely in their own box;
  - guarantees run out;
  - boxes often outlast the goods.
- **Try:** many people rehearse a conversation before it happens, and a real conversation rarely goes as rehearsed.

## 4. The usual mistakes
I found 63 past questions whose first way names this skill, and read every second one: 32. Both counts are the supervisor's. All are typed order questions. I read only their `css.json` traps, their `solution.json` wrong-choice lines, and their doubt lines where a solve was unsure.

The 32 ids read:
- **2017:** s1-q19, s1-q27, s2-q01, s2-q19
- **2018:** s1-q02, s1-q21, s2-q17, s2-q26
- **2019:** s1-q14, s1-q27, s2-q17, s2-q19
- **2020:** s1-q03, s1-q26, s2-q08, s3-q05, s3-q26
- **2021:** s1-q06, s2-q06, s2-q18, s3-q14
- **2022:** s1-q07, s1-q11, s2-q08, s3-q01, s3-q22
- **2023:** s1-q24, s2-q19, s3-q20
- **2025:** s1-q19, s2-q24, s3-q06

The four mistakes, with the count of the 32 each was seen in:
- **Part for the whole (27):** placing a sentence by its look, such as one that sounds like an opener or a close, or two sentences that share a word.
- **Twist or reversal (23):** running a step backwards, such as a case, result or verdict set before what it rests on.
- **Outside the text (19):** a sentence leaning on something not yet given, such as a pointing word, a turn or a term.
- **Half right (17):** keeping one true pair but breaking another need.

No question I read showed the stem misread, so the note has no misread-question mistake. Each mistake points only to wrong choices with the same fault.

## 5. Checks
All passed on the final run:
- `npm run types`: 0.
- `npm test`: 502 of 502 passed.
- check-notes: 0 over 14 notes.
- `notes-blind --skill S-order-sentences`: runs.
- check-made: 0.
- `check-records --paper 2025-1 --solved`: 0.
- check: 0 (24 papers).
- check-copy: 0.
- `lists --check`: 0.
- `git diff main --stat`: only the new note and `BANK_STATUS.md`.

No test run failed at any point. No code, test, record or other file changed, and no request was made to any site. I did not open any kept page, key page or explanation.

**Not done:** the blind answers. A later note does them.

**Needed:** nothing.
