# Report on 0037-the-2025-questions-that-differ-from-the-key.md

- started: 2026-12-17T15:08:16Z
- finished: 2026-12-17T15:15:11Z
- exit code: 0
- main before: cab8f59 · main after: b04c61f
- permission mode: auto

## The agent's report

# Report on note 0037: the 8 questions of 2025 where our answer and the key differed

I read all 8 again with the key known. I was persuaded on 5 and not on 3. The branch is merged to `main` with a merge commit and pushed. No request was sent to any site, no explanation was read and no code was changed. 0032 and 0036 were both on `main`, so rule 7 applied.

## 1. Commits
- `37274bc`: the 8 records, and the order pairs of 2025-3 q01.
- `1d036d3`: the three compare files, run again.
- `9f3d23b`: `BANK_STATUS.md`.
- `b04c61f`: the merge.

## 2. The 8 questions
| Question | Ours → key | Result | `sure` after | What decided it |
|---|---|---|---|---|
| 2025-1 q01 | 3142 → 2143 | (a) persuaded | sure | Sentence 3 restates what 4 sums up, so it comes after 4 (pair 4-3). The pairs are 2-1, 1-4, 4-3. 1's "in fact" needs 2's claim before it. Our reason for putting 3 first (it alone names its subject) does not hold for an excerpt. |
| 2025-1 q24 | gap 1 → gap 3 | (b) not persuaded | not sure | Ours: the pointing word in the first full sentence needs a need named before it. The key's: the sentence says silver "still is" used for show, which clashes with a need already worn away, and it fits the run of causes before the museums. |
| 2025-2 q07 | 2 → 3 | (a) persuaded | not sure | Sentences 1, 2 and 5 make one run on the man: his look, his voice, his mind. Sentence 3 judges a hunt for a colour that no other sentence sets up. |
| 2025-2 q09 | 4 → 3 | (b) not persuaded | not sure (was sure) | Ours: choice 4, from paragraph 1, is about users sharing the blame, not about the firms' claims. The key's: choice 3, from paragraph 4, is the author admitting a guess, so it affirms nothing. Against the key, that line sits beside the firm's stated aim and still reports the tilt. |
| 2025-2 q12 | 1432 → 1423 | (a) persuaded | sure | The pairs are 1-4, 4-2, 2-3. Sentence 3 reads a motive into the evidence in 2. Our own steps had spelled 1423; the answer was typed against them. |
| 2025-2 q15 | saxophone → milestone | (a) persuaded | not sure | The passage marks an instrument by three things: it receives, it acts on something, it improves over time. "Serving to know", which we had used, is not one of them. A milestone meets none of the three. |
| 2025-3 q01 | 2134 → 2143 | (a) persuaded | not sure | The pairs are 2-1, 1-4, 4-3. The paternal bond in 4 grows out of the personal tie in 1. Sentence 3 is the widest claim and closes. Sentence 4, with its side remark, reads as a step, not an ending. |
| 2025-3 q16 | gap 1 → gap 4 | (b) not persuaded | not sure | Ours: the sentence gives the first sentence its "how", and its once/now matches that sentence's turn. The key's: the sentence sums up, point for point, the last sentence's contrast between wages and capital income. |

## 3. Counts
- Persuaded: 5. We had marked none of them "sure".
- Not persuaded: 3, listed for a person. Two of them had been "sure" (2025-1 q24 and 2025-2 q09).

## 4. Kind of slip, for each persuaded question
- 2025-1 q01: order link missed.
- 2025-2 q07: order link missed (the run on the man).
- 2025-2 q12: other (the answer was typed against its own steps).
- 2025-2 q15: choice's scope missed (we used a mark the passage does not give).
- 2025-3 q01: order link missed.

## 5. Explanations
None was read. No kept key page was opened.

## 6. Checks
**At the start**, before any change, all passed: `npm ci`, types, 172 tests, `check.ts` (0), `check-copy.ts` (0), and `check-records --solved` for all 16 solved papers (0).

**At the gate**, all passed:
- Types: 0.
- Tests: 172 of 172.
- `check.ts`: 0.
- `check-copy.ts`: 0.
- `check-records --solved`: 0 for all 16 papers.
- `git diff main --stat -- questions`: only the 8 folders.
- `passages/`: unchanged.

**The key program (0036):**
- It refuses a record whose `agrees_with_ours` no longer matches the answer, so it could not mend those itself. I set `agrees_with_ours` by hand, to what code finds, for the 5 persuaded records.
- I then ran `key.ts` for the three papers. It changed nothing and marked none of the 8 "validated".
- One effect to know: to give key.ts a committed solve, I committed the records, then folded the hand-set value into that same commit before pushing.

**The compare, run again:** `key-compare.ts` for the three 2025 papers gives 69 agree and 3 differ. The 3 are the ones not persuaded.

**Not run:** nothing the note named was left out.

## 7. What is not done
- **Order pairs for 2025 slots 1 and 2.** These papers have no `order-pairs.json`, so I did not mend one. Creating one would mean listing every typed order in the paper, which no note asked for. The pairs are in the table above: 2-1, 1-4, 4-3 with 2 first (2025-1 q01), and 1-4, 4-2, 2-3 with 1 first (2025-2 q12).
- **The css of the 3 not persuaded.** It is unchanged. The note asks for a css mend only where persuaded.

## 8. What I need
- A person to settle 2025-1 q24, 2025-2 q09 and 2025-3 q16.
- A decision on whether `key.ts` should update `agrees_with_ours` itself after a re-solve, instead of refusing. Until then it is set by hand before the program is run, as here. This matters for the other 26.
