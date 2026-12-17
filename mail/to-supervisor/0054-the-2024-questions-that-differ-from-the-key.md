# Report on 0054-the-2024-questions-that-differ-from-the-key.md

- started: 2026-12-17T17:02:50Z
- finished: 2026-12-17T17:12:07Z
- exit code: 0
- main before: f5ba396 · main after: aacdf3f
- permission mode: auto

## The agent's report

# Report for note 0054: the 10 questions of 2024 where our answer and the key differed

## 1. Merged
Merged to `main` with a merge commit (`aacdf3f`) and pushed. Branch `work/0054-differs-2024` is also pushed.
- `427db20`: the 10 records.
- `79779ae`: the key program's run and the three compare files.
- `28cc045`: `BANK_STATUS.md`.

Note 0043 was on `main` before I started (`372c8b9`). The files listed the same 10 questions as the note.

## 2. The 10, one line each

| Paper, number | Ours → key | Result | `sure` before → after | Why |
|---|---|---|---|---|
| 2024-1 q03 (typed, odd sentence) | 2 → 1 | (a) persuaded | not sure → not sure | We missed that sentence 2's "direct" theory is the term sentence 5's "direct duties" close on, so 2 belongs. Sentence 1 only repeats sentence 3's claim, in a voice of its own. The deciding link is 2 → 5. |
| 2024-1 q13 | 1 → 2 | (a) | not sure → not sure | We missed that the line's "back then" points to today, which the next sentence describes. Choice 2's reason is just the line's own definition turned round, not an added cause. Choice 1 claims people were more accepting, which the line does not say. |
| 2024-2 q08 | 3, key 1 | (b) not persuaded | sure → not sure | Ours: read as written, the stem needs a statement the passage holds true, and paragraph 2 says fed animals lose their fear. The key's: it reads the stem as "which clashes with the passage's concerns", and paragraph 6 raises climate as a concern. The two part at the stem's double turn, not at any line of the passage. |
| 2024-2 q13 | 2 → 1 | (a) | sure → not sure | Choice 1 says past advances had harmless results. We missed that paragraph 4 makes the Industrial Revolution's carbon the gravest global result, which choice 1 contradicts. Choice 2 is only unstated, not denied. |
| 2024-2 q14 (typed, odd sentence) | 2 → 4 | (a) | not sure → not sure | We missed that sentence 2 takes up the "potential" sentence 5 ends on (link 5 → 2). Sentence 4 alone turns to a former government's plan, in the past tense, and nothing links to it. |
| 2024-2 q18 | 4 → 2 | (a) | not sure → not sure | We missed paragraph 3's line on medieval recipes and sauces, so a change in cooking does have a ground. Paragraph 3's three uses match choices 1, 3 and 4. Supply (choice 2) is kept apart from demand (paragraph 2). |
| 2024-3 q03 | 3, key 2 | (b) | sure → not sure | Ours: paragraph 6 is the passage's proof that saving a language works, and choice 3 removes it. The key's: paragraph 5's education, read with paragraph 2's list of "killer" languages, would push students toward those very languages. |
| 2024-3 q07 | 4 → 3 | (a) | not sure → not sure | We missed that the text's second half (her deliberate, trollish provocation and the outrage it causes) supports "challenges norms". Choice 4 drops that half. |
| 2024-3 q14 | 1, key 4 | (b) | sure → not sure | Ours: paragraph 7 says demand rests on the toasting culture, which the young may curb. The key's: paragraph 6 names ageism as one of the three causes of success, and paragraph 7 puts the risk in millennials as they grow older. |
| 2024-3 q17 | 2 → 3 | (a) | sure → sure | We missed that the pronoun just after gap 1 needs the opening's children next to it. The sentence also sums up a scene, so it belongs after the scene and before the title. |

## 3. Counts
- **Persuaded:** 7. Of these, we had marked 3 "sure" (2024-2 q13, 2024-3 q07, 2024-3 q17). After the re-solve, 1 is "sure" and 6 are "not sure".
- **Not persuaded:** 3, all of which we had marked "sure". All 3 are now "not sure", with both cases in `doubt`.
- **For a person:** 2024-2 q08, 2024-3 q03, 2024-3 q14.

## 4. What kind of slip ours was
- **Order link missed:** 3 (2024-1 q03, 2024-2 q14, 2024-3 q17).
- **Line misread:** 2 (2024-1 q13, 2024-2 q18).
- **A choice's scope missed:** 2 (2024-2 q13, 2024-3 q07).

## 5. Explanations and key pages
None was opened, and no request was made to any site. I did not open the first site's solution, explanation or hints. I read only `question.json`, `passage.json`, our records and `key-compare.json`.

## 6. Checks
**At the start, on `main`, all passed:**
- `npm ci`, `npm run types`, `npm test` (202 tests).
- `check.ts` ended with 0, `check-copy.ts` ended with 0.
- `check-records --solved` ended with 0 for all 19 solved papers.

**After the work, all passed:**
- types 0; tests 202 pass; `check.ts` 0; `check-copy.ts` 0.
- `check-records --solved` 0 for all 19 papers. This includes the eight-words rule and the order check.
- `git diff main --stat -- questions` shows only the 10 folders, and `passages/` is unchanged.

**Other results:**
- Between the two commits, `check-records` failed only on the stale `agrees_with_ours` of the 7 persuaded. That was expected: `key.ts` then set it.
- `key.ts` validated none of the 10. It raised the 7 persuaded records' version a second time (2 → 3), by its own rule.
- `key-compare`: 2024 now has 69 agreeing and 3 differing, the 3 listed above.
- Across the bank's 472 questions: 420 validated, 12 agree with the key but were re-solved after it, 36 differ, 4 have no key.

**Not run or not changed:**
- No `order-pairs.json` changed. The two typed questions are odd-sentence questions, not orders, and none of the 10 is an order.
- The design copy was not reopened. Nothing in the note spoke against `CLAUDE.md`.

## What is not done, and what I need
- 2024-2 q08, 2024-3 q03 and 2024-3 q14 need a person to settle them.
- None of the 10 can be validated until a person reviews it.
