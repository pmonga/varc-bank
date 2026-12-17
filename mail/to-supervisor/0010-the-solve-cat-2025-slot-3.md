# Report on 0010-the-solve-cat-2025-slot-3.md

- started: 2026-12-17T11:58:48Z
- finished: 2026-12-17T12:06:51Z
- exit code: 0
- main before: 3f4dd65 · main after: fbb855f
- permission mode: auto

## The agent's report

# Report on note 0010: CAT 2025 slot 3, solved blind

## 1. Merged and pushed
The work is merged to `main` with a merge commit (`fbb855f`), and both `main` and `work/0010-solve-2025-3` are pushed.
- The build: `f5eee1a` (the records built empty, committed alone)
- The solve: `3253524` (committed before the key was run)
- The key: no commit. `key.ts` ran after the solve and found no key on the kept page for any question of this paper, so it changed nothing and there was nothing to commit.
- The status line: `61944ba` (`BANK_STATUS.md`)

Before starting I checked that note 0008 is on `main`: 2025 slot 2 passes `check-records --solved`.

## 2. The paper
- 24 questions and 4 passages.
- 16 questions are tied to a passage and 8 stand alone.
- 4 are typed: 2 put sentences in order, 2 find the sentence that does not belong.
- `build.ts` and `check-records.ts` fitted the paper unchanged, so no code was mended.

## 3. The count
- 24 solved: 19 sure, 5 not sure (under a quarter).
- All 24 have two ways.
- All 24 are `solved`, each with one review entry (agent, 0010, first blind solve). None is validated.

## 4. The key
- No question has a key on the kept page, so nothing agrees, nothing differs, and 24 have none.

## 5. Not sure
| Question | Rival | The doubt |
|---|---|---|
| q01 (typed order) | 2143 | The first two sentences are firm; it is unclear which of the last two closes the paragraph. |
| q06 (typed order) | 2431 | The survey sentence could open the paragraph instead of closing it. |
| q10 | 2 | Rules kept whatever the outcome is the textbook opposite of utilitarianism, but this choice still judges by the widest benefit. Our answer is only a partial opposite. |
| q14 (odd one out) | 1 | Both 1 and 3 could be left out, and four sentences still read well without either. |
| q16 | 2 (gap 4) | The sentence also works as the paragraph's closing line; gap 3 is arguable too. |

## 6. The kinds
| Kind | Count |
|---|---|
| inference | 4 |
| fact-stated | 4 |
| order-sentences | 2 |
| odd-one-out | 2 |
| summary | 2 |
| place-sentence | 2 |
| strengthen-weaken | 2 |
| meaning-in-context | 2 |
| main-idea | 2 |
| assumption | 1 |
| purpose-of-part | 1 |

No kind was added. One fit is loose: q10 asks for the opposite of a theory the passage defines. I filed it under meaning-in-context rather than add a kind.

## 7. The skills and knowledge lists
- Skills: 14 before, 14 after. None added.
- Knowledge: 11 before, 12 after. Added: `K-ethics-terms`. No skill names it yet: I kept `S-apply-idea` general rather than tie it to this narrow entry.
- Questions of this paper that use each skill:

| Skill | Questions |
|---|---|
| S-eliminate | 16 |
| S-locate-and-read | 9 |
| S-supported-or-not | 8 |
| S-sentence-links | 6 |
| S-main-point | 6 |
| S-untangle-stem | 5 |
| S-map-argument | 4 |
| S-test-argument | 3 |
| S-judge-summary | 3 |
| S-order-sentences | 2 |
| S-odd-sentence | 2 |
| S-place-sentence | 2 |
| S-apply-idea | 1 |
| S-word-in-context | 1 |

## 8. Answers by choice (20 choice questions)
| Answer | Count |
|---|---|
| 1 | 6 |
| 2 | 3 |
| 3 | 4 |
| 4 | 7 |

## 9. Sample
| Question | Kind | Skills | Best wrong choice |
|---|---|---|---|
| q03 | fact-stated | S-locate-and-read, S-eliminate, S-supported-or-not | 3, near |
| q08 | summary | S-judge-summary, S-main-point, S-eliminate | 1, near |
| q13 | inference | S-untangle-stem, S-supported-or-not, S-locate-and-read | 3, near |
| q18 | strengthen-weaken | S-untangle-stem, S-test-argument, S-supported-or-not | 1, near |
| q23 | meaning-in-context | S-word-in-context, S-eliminate | 2, near |

## 10. Checks
**All passed:**
- At the start: `npm ci`, `npm run types`, `npm test` (108 pass), `pastpapers/check.ts`, and `check-records --solved` for 2025-1 and 2025-2.
- After the build: `check-records --paper 2025-3` without `--solved`.
- At the gate: `npm run types`, `npm test` (108 pass), `pastpapers/check.ts` (ends with 0), and `check-records --solved` for 2025-1, 2025-2 and 2025-3, all ending with 0.

**One failure on the way, fixed in our words:** the first draft of q15 broke the eight-words rule twice, too close to the passage's closing sentence. I reworded both parts; the check was not changed or loosened.

**What I read to solve:**
- Only `question.json` and `passage.json` of this paper, plus `study/`.
- For the layout, one filled record of 2025 slot 1: q02, its solution, css and metadata. Its `question.json` I did not need.
- I did not open the read files' key, the kept page, or any other paper's records.

**Not run:** no request was made to any site.

**Shape points:**
- In the 8 questions that stand alone, `rests_on.paragraphs` is `[1]`, the one paragraph the question gives. For the 4 typed ones, the sentences meant are named in words.
- In q09 and q16 the choice ids do not match the gap numbers. The answers are stored as choice ids: q09 answer 1 is gap 3; q16 answer 1 is gap 1.
- Rule 13 was not triggered: 5 not sure is under a quarter, and no passage was read out wrongly.

## What I need
Nothing. Note 0011 (the second blind solve of this paper) can start from here.
