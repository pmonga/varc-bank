# Report on 0127-two-doubted-questions-made-again.md

- started: 2026-12-18T06:45:31Z
- finished: 2026-12-18T06:50:47Z
- exit code: 0
- main before: 7f78e3d · main after: a39b240
- permission mode: auto

## The agent's report

# Report: note 0127, two made sets made again

## 1. What happened
Merged to `main` with a merge commit (`a39b240`), and `main` is pushed. The commits:
- `5574b0e`: the two old sets taken out, with their eight questions.
- `f344f98`: `made-2025-s1-p3-2` added.
- `36e7f34`: `made-2025-s2-p1-4` added.
- `0178839`: the one new line in `made/RULES.md`, placed under the lines of notes 0115 and 0119 and credited as the note asks.
- `204d3de`: `BANK_STATUS.md`, one line, counts only.

Both checks the note asked for at the start held: the 0126 line is in `BANK_STATUS.md`, and both old sets were on `main`.

## 2. The two sets
Both passages are kept word for word, checked by code against the old records: text and paragraphs are the same. There is no `facts` list in either set.

**`made-2025-s1-p3-2`**
- q12-2, q14-2 and q15-2 are kept word for word. Their choices are placed by `made.ts` for the new ids.
- **q13-2 is written afresh, with a new stem and four new choices.** No choice says the barrier stands apart from the complaints.
  - My first version failed `check-made.ts`: it held eight words in a row of a past text (the check names no words). Under rule 8 I wrote the whole question again, with a new stem and four new choices, rather than changing a word. The second version passes.
  - Choice 1: takes the turn word as a retreat (twist).
  - Choice 2: the right answer.
  - Choice 3: makes the barrier last for good (too strong).
  - Choice 4: says the paragraph ties the two complaints and tells critics to weld (outside the text).

**`made-2025-s2-p1-4`**
- q02-4, q03-4 and q04-4 are kept word for word, placed by `made.ts`.
- **q01-4 is written afresh, with a new stem**, which now asks how the plant itself has changed. The doubted line about where the plant grows is gone. The right line is the same line as before, because it is the brief's answer; it was never doubted.
  - Choice 1: the right answer, the line on green plants in general.
  - Choice 2: the line on the roots in a sheath of fungus.
  - Choice 3: the line on having no chlorophyll. It is new and replaces the doubted line, carrying the same trap (what the plant lacks).
  - Choice 4: the line on no longer paying for leaves.

## 3. Why the doubting reader could not take a wrong choice
**q13-2**
- **Choice 1:** the paragraph never drops the definition, and it ends with the barrier gone, so the complaint is not left standing.
- **Choice 3:** the paragraph says the barrier goes once the methods are understood, which "never" and "whatever they learn" contradict.
- **Choice 4:** the paragraph says nothing of skill and asks no one to weld. Watching a sculptor is enough.

**q01-4**
- **Choice 2:** the fungus sheath on its roots is how the plant feeds. It is plainly a trait of the plant.
- **Choice 3:** having no green pigment is the plant's own loss of green, plainly a change in its body.
- **Choice 4:** giving up leaves is a change in the plant. "Paying" is only the passage's way of putting it.
- No wrong choice speaks only of where the plant lives. The right choice is the only line that is not about the ghost plant.

## 4. Rule 4
I changed no new choice for rule 4. One choice needed thought: q13-2 choice 4 gives advice to critics. It states nothing about how the world works, so it is not a claim of the real world.

## 5. Answer places
In every question, the right choice's place was set by `made.ts`.

| Question | Right choice | Longest? | How sure |
|---|---|---|---|
| s1 q12-2 | 3 | no | sure |
| s1 q13-2 | 2 | no (25 words; the longest is 27) | sure |
| s1 q14-2 | 2 | no | sure |
| s1 q15-2 | 4 | yes, a tie of one-word choices (the one allowed in this set) | sure |
| s2 q01-4 | 1 | no | sure |
| s2 q02-4 | 1 | no | sure |
| s2 q03-4 | 3 | no | sure |
| s2 q04-4 | 2 | no | sure |

## 6. What I opened
I opened nothing rule 2 forbids. I read only the two briefs, the two old sets, the two questions' rows in `blind-5.json` and `blind-6.json`, `made/RULES.md`, the code, and my own scratch. No program printed a sentence of a past paper to me.

## 7. Checks
- **Before:** tests 456, all pass. `npm ci`, types, check-made, check-notes, lists --check, check and check-copy all ended 0.
- **After:** tests 456, all pass. Types 0. check-made 0, with the closeness check. made-blind ran, and its sheet holds all eight new questions; the sheet is kept only in `scratch-0127/`. check-notes, lists --check, check and check-copy all ended 0.
- `git diff main` showed only the files rule 9 allows.
- No failing run, apart from the first check-made run on q13-2 described above.
- **Not run:** nothing the note named was skipped. No site was contacted.

## Not done, and what I need
- Both sets stay `"draft"`. Each still needs a fact list from a fresh session, then two new blind readings.
- I need no decision from the owner.
