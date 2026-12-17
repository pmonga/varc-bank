# Report on 0030-the-solve-cat-2021-slot-2.md

- started: 2026-12-17T14:19:21Z
- finished: 2026-12-17T14:26:54Z
- exit code: 0
- main before: 2180bab · main after: c9d7ba9
- permission mode: auto

## The agent's report

# Report: note 0030, CAT 2021 slot 2 solved blind

**1. Merged.** The branch `work/0030-solve-2021-2` is merged to `main` with a merge commit (`c9d7ba9`), and both are pushed. No request was made to any site.
- The build: `a071d05`, the records built empty.
- The solve: `86564d4`, with the order pairs.
- The key: no commit. `key.ts` ran after the solve was committed, but the kept page marks no key for this paper, so no file changed.
- Status: `16b2be1`.

Note 0016 is on `main`, and so are 0028 and 0029.

**2. The paper.** 24 questions and 4 passages: 16 questions tied to a passage, 8 alone. 5 are typed: 3 orders (q06, q12, q18) and 2 the sentence that does not belong (q01, q24). The build and the check fitted the paper unchanged, and the numbered sentences of each typed question run 1 to n.

**3. The count.** 24 solved: 22 sure, 2 not sure. All 24 have two ways.

**4. The key.** 0 questions have a key on the page, so none agree and none differ. All 24 have no key to compare.

**5. Not sure:**
- **q12** (an order). Our answer is 3214; the rival is 1432. The paragraph could open on the fusion example and rise to the claim about the method. Our order reads that claim as the opener.
- **q16.** Our answer is 1; the rival is 3. Calling the link between truth and power a myth could also be charged with giving fiction too much weight. We read choice 1 as the line that sets up a false either-or.

**6. The kinds.** No kind was added.

| Kind | Count |
|---|---|
| fact-stated | 4 |
| author-agrees | 3 |
| inference | 3 |
| summary | 3 |
| order-sentences | 3 |
| meaning-in-context | 2 |
| strengthen-weaken | 2 |
| odd-one-out | 2 |
| purpose-of-part | 1 |
| main-idea | 1 |

Loose fits:
- **q16** is filed as strengthen-weaken. It asks which quoted line overstates fiction, which is a judgement of the argument.
- **q03** is filed as meaning-in-context. It asks for the argument of one quoted sentence.

**7. The lists.** 15 skills and 14 knowledge entries, before and after; nothing added.

| Skill | Questions using it |
|---|---|
| S-eliminate | 23 |
| S-locate-and-read | 9 |
| S-supported-or-not | 9 |
| S-main-point | 5 |
| S-sentence-links | 5 |
| S-untangle-stem | 5 |
| S-map-argument | 4 |
| S-judge-summary | 3 |
| S-order-sentences | 3 |
| S-odd-sentence | 2 |
| S-test-argument | 2 |
| S-word-in-context | 2 |
| S-apply-idea | 1 |
| S-read-tone | 0 |
| S-place-sentence | 0 |

**8. Answers by choice** (19 choice questions): answer 1 for 5 questions, answer 2 for 5, answer 3 for 4, answer 4 for 5.

**9. The order pairs.** 3 typed orders: q06 has 3 pairs, q12 has 2, q18 has 2. All fit their answers on the first run, so rule 8 caught nothing and nothing was mended.

**10. Sample by rule:**

| Question | Kind | Skills | Best wrong choice |
|---|---|---|---|
| q04 | fact-stated | S-locate-and-read, S-eliminate | 3, very near |
| q09 | author-agrees | S-main-point, S-supported-or-not, S-eliminate | 4, far |
| q14 | author-agrees | S-untangle-stem, S-supported-or-not, S-eliminate | 3, near |
| q19 | meaning-in-context | S-locate-and-read, S-word-in-context, S-eliminate | 2, near |
| q24 | odd-one-out | S-odd-sentence, S-sentence-links, S-eliminate | 4, near |

**11. The checks.** All of these pass, at the start and at the gate:
- `npm ci`; `npm run types`; `npm test` (148 of 148).
- `check.ts`.
- `check-records --solved` for 2021-2 (with the order pairs) and for all 13 earlier papers.
- The copy check of note 0028.
- `check-records --paper 2021-2` without `--solved`, after the build.

On the first run of the solved check, the eight-words test failed twice in my own wording: one step of q15 and the `asks` of q21. I reworded both before the commit; no answer changed.

**Blind:**
- I solved from `question.json` and `passage.json` only, and read `study/skills.md` and `study/knowledge.md`.
- To see how a filled record is laid out, I opened the four files of one question of 2025 slot 3 (q01).
- I did not open the key in the read files, the kept page, `raw-keys/`, `keys/`, or any record of another paper.

**What was not run:** nothing in the note was skipped. No code was changed. The shape fitted every question. Nothing comes under rule 14: 2 of 24 are not sure, under a quarter, and no passage was read out wrongly.

**What I need:** nothing. This paper has no key from the kept page yet, so no question of it can be validated by key until one is fetched.
