# Report on 0019-the-solve-cat-2024-slot-3.md

- started: 2026-12-17T12:41:46Z
- finished: 2026-12-17T12:49:59Z
- exit code: 0
- main before: ad5e87c · main after: 41c85f4
- permission mode: auto

## The agent's report

# Report: note 0019, the blind solve of CAT 2024 slot 3

## 1. Merged
Yes. `work/0019-solve-2024-3` is merged to `main` with a merge commit (`41c85f4`), and both branches are pushed.
- Build: `418eb21` (the empty records only)
- Solve: `7b72ae9`
- Key: `493ae35`, a commit of its own after the solve
- Status page: `b0fcb00`

Before I started: note 0016 is on `main`, and so are 0017 and 0018. The earlier run left nothing behind.

## 2. The paper
24 questions and 4 passages: 16 questions are tied to a passage and 8 stand alone. 2 are typed (q06 and q08), and both are "the sentence that does not belong". `build.ts` and `check-records.ts` fitted the paper without any change.

## 3. The count
- 24 solved, none validated.
- 22 sure, 2 not sure. That is under a quarter of the paper.
- All 24 questions have more than one way: two each.

## 4. The key the page marks
1 question has one (q01), and it agrees with ours. None differ, and 23 have no key. No answer was changed after the key went in.

## 5. Not sure
- **2024 slot 3 q07** (a summary): ours is 4, the rival is 2. Choice 2's first half is just as close, and the "troll" line can be read as mockery, which choice 2 claims.
- **2024 slot 3 q22** (reasons for a phrase, with EXCEPT): ours is 2, the rival is 1. Choice 1 has close ties forming "among people", where the passage has the machine forming them with people. That could make 1 the reason not given.

## 6. The kinds
| Kind | Count |
|---|---|
| fact-stated | 5 |
| inference | 4 |
| summary | 3 |
| place-sentence | 3 |
| odd-one-out | 2 |
| author-agrees | 2 |
| tone | 2 |
| meaning-in-context | 2 |
| strengthen-weaken | 1 |

No kind was added. Two fit only loosely:
- **q13** (meaning-in-context): it asks whether a phrase is literal or figurative.
- **q15** (meaning-in-context): it asks why a name was given to three strategies, which is close to purpose-of-part.

## 7. The lists
- **Skills:** 15 before and 15 after. None added.
- **Knowledge:** 13 before and 14 after. Added `K-figurative-language`, a draft.
- **One skill changed:** `S-word-in-context` now also rests on `K-figurative-language`.

How many questions of this paper use each skill:

| Skill | Questions |
|---|---|
| S-eliminate | 22 |
| S-supported-or-not | 9 |
| S-locate-and-read | 8 |
| S-untangle-stem | 8 |
| S-sentence-links | 5 |
| S-main-point | 4 |
| S-map-argument | 4 |
| S-judge-summary | 3 |
| S-place-sentence | 3 |
| S-read-tone | 3 |
| S-apply-idea | 2 |
| S-odd-sentence | 2 |
| S-word-in-context | 2 |
| S-test-argument | 1 |

## 8. The answers by choice (22 choice questions)
| Answer | Questions |
|---|---|
| 1 | 5 |
| 2 | 4 |
| 3 | 9 |
| 4 | 4 |

## 9. The order pairs
The paper has no typed order, so `checks/2024-slot3/order-pairs.json` is `{}` (0 orders, 0 pairs). Rule 8 caught nothing and nothing was mended.

## 10. Sample
| Question | Kind | Skill ids | Best wrong choice |
|---|---|---|---|
| q04 | inference | S-apply-idea, S-untangle-stem, S-eliminate, S-supported-or-not | 2, near |
| q09 | author-agrees | S-untangle-stem, S-supported-or-not, S-eliminate | 1, near |
| q14 | fact-stated | S-map-argument, S-locate-and-read, S-eliminate, S-supported-or-not | 4, near |
| q19 | place-sentence | S-place-sentence, S-sentence-links, S-eliminate | 3, near |
| q24 | tone | S-read-tone, S-main-point, S-eliminate | 3, near |

## 11. Checks
All of these were run on the branch before the solve commit, and again on `main` after the merge. All pass:
- `npm ci` (start only), `npm run types`, `npm test` (116 tests)
- `scripts/pastpapers/check.ts`
- `check-records --solved` for 2025-1, 2025-2, 2025-3, 2024-1, 2024-2 and 2024-3 (2024-3 with the order-pairs file)
- `check-records` without `--solved` on the empty records, which passed

What the check caught in my first fill, mended before the solve commit:
- 6 css files gave the wrong count of steps for the first way (q11, q12, q13, q15, q23, q24).
- One step of q13 had eight words in a row of the paper.

How I solved: from `question.json` and `passage.json` only, plus `study/skills.md` and `study/knowledge.md`. To see the layout I opened the four files of **2024 slot 2 q01** only. I did not open the kept page, the read files' key or the site's solution, and made no request to any site.

Rule 14: nothing to report. 2 of 24 are not sure, and the passages were read out correctly.

Two choices of mine, for the supervisor to rule on:
- **No paragraph number for questions that stand alone.** `rests_on.paragraphs` holds `[1]` for each of the 8, meaning the one paragraph given.
- **A scratch folder that was not git-ignored.** I wrote the records with a script in `scratch-0019/` inside the repo; it was never committed, and I deleted it at the end.

## What is not done, and what I need
Nothing is left undone for this note. I have no question for the owner.
