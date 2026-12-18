# Report on 0131-s2-p1-made-again-for-two-doubted-lines.md

- started: 2026-12-18T07:01:13Z
- finished: 2026-12-18T07:05:39Z
- exit code: 0
- main before: 294c7ea · main after: cbac424
- permission mode: auto

## The agent's report

# Report on note 0131: `made-2025-s2-p1-4` made again as `made-2025-s2-p1-5`

## 1. Merged
Merged to `main` with a merge commit, and both the branch and `main` are pushed. Branch `work/0131-s2p1-again`. Both starting conditions held: 0130 is on `main` (I looked only at that line) and so was the old set.
- `4d93eb3`: the old set taken out, in a commit of its own.
- `05cd976`: the new set added.
- `5fd770c`: `BANK_STATUS.md`, one line, counts only.
- `cbac424`: the merge.

## 2. The passage
- **First sentence changed, in paragraph 4:** the old claim was that the scales are tissue with no use at all. The new one says only that the scales seem to do little for the plant.
- **Second sentence changed, in paragraph 4:** the old claim was that the scales cannot be avoided. The new one says the reason the plant still bears them may lie in the way it grows. The next sentences (the heath family, a leaf at each joint) are unchanged.
- **Word count:** 544 before, 557 after.
- **Checked by code:** both texts have 32 sentences, and only these 2 differ. The fields that differ are id, note, questions, text, paragraphs (made from the text), word count and the facts list (left out, as rule 8 asks). The dates are the same day.
- **One change beyond the list in the gate:** I also rewrote the passage's description of paragraph 4. It said "a waste held unavoidable", which the new text no longer says, so leaving it would have made the record false. Say if it should be put back.

## 3. `q02-5`
- **Stem:** new. It asks why the plant *may* still bear its "small extravagance".
- **Choice 4 (right):** kept from `q02-4`. It rests only on the claims about how the family builds a shoot and that the leaves' growth was stopped, both marked true in 0128.
- **Choice 3:** kept. It rests on a claim marked true. A doubting reader could not take it: it is the reason the plant gave up leaves, and it argues against keeping anything leaf-like.
- **Choice 1:** new. The old choice said the scales catch "a little" light, and that could be read as matching the new "seem to do little". A doubting reader could not take the new one: the passage says outright that the plant has no chlorophyll and cannot feed itself.
- **Choice 2:** kept. It rests on a claim marked true. A doubting reader could not take it: the savings are what the plant gains by giving up leaves, not a reason it still has scales.

## 4. Rule 4
- Choice 1 of `q02-5` is false of the real world, but that is the very reason it is wrong: the passage states the true thing. Note 0119 allows this.
- The two new sentences of the passage are both hedged ("seem", "may").
- No other new line states or supposes anything of the world.

## 5. The questions
`q01-5`, `q03-5` and `q04-5` rest on paragraphs 2, 3 and 5 and on the cross at the end of paragraph 4, not on the two doubted sentences.

| Question | Answer's place | Right choice is the longest? | How sure |
|---|---|---|---|
| `q01-5` | 3 | no (9 words; the longest has 14) | sure |
| `q02-5` | 4 | no (8 words; the others have 9 to 10) | sure |
| `q03-5` | 3 | no (11 words; the longest has 12) | sure |
| `q04-5` | 2 | no (9 words; the longest has 10) | sure |

So the right choice is the longest in no question of the set.

## 6. What I opened
I did not open `checks/made/`, any past passage or question, `passages/`, `questions/`, `past_papers/` or `study/notes/`. No program printed a sentence of a past paper. The blind sheet was written only to my scratch folder (`scratch-0131/`) and is not in the repo.

## 7. The checks
- **Before any change:** `npm ci`, `npm run types`, `npm test` (456 of 456 passed), `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0.
- **After the change:**
  - `npm run types` ended with 0.
  - `npm test`: 456 of 456 passed, exit code 0.
  - `check-made` ended with 0: likeness to the parent 0.179, no shared run of five words, no eight-word overlap with the bank. It lists `made-2025-s2-p1-5` as having no facts list yet, which is expected.
  - `made-blind` ran, and its sheet holds the new passage and the four new questions.
  - `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` each ended with 0.
  - `git diff main --stat` shows only the old set out, the new set in, and `BANK_STATUS.md`.
- **No run failed.** Nothing in the gate was skipped.

## Not done, and what is needed
- **Fact list:** the new set has none yet. A fresh session needs to write it in a later note.
- **Blind readings:** two new blind readings are needed after that.
- **No owner decision is needed** for this note.
