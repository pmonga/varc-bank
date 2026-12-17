# Report on 0076-the-solve-cat-2017-slot-2.md

- started: 2026-12-17T19:50:00Z
- finished: 2026-12-17T20:04:59Z
- exit code: 0
- main before: 109b174 · main after: f2f9575
- permission mode: auto

## The agent's report

# Report: note 0076, the blind solve of CAT 2017 slot 2

CAT 2017 slot 2 is built and solved blind, and merged to `main`, which is pushed. All 24 papers are now solved. The key script found no key for this paper, so nothing could be compared.

**1. Merged, and the commits**
- Note 0070 is merged, and so are 0071 to 0075. All start checks passed before I changed anything.
- Branch `work/0076-solve-2017-2`, merged with a merge commit (`f2f9575`).
- Build: `478bd02`, the empty records committed alone.
- Solve: `f1c4300`, committed before the key.
- Key: `9dfacd7`, an empty commit. The key script found nothing to write, so I recorded the run the way note 0066 did.
- Status line: `9e093d5`.

**2. The paper.** 34 questions, 5 passages, 24 tied to a passage, 10 standing alone, 7 typed. This matches the note's count.
- The typed ones are q01, q09, q10, q11, q19, q27, q34. Each reads 5 sentences, numbered 1 to 5.
- Every paragraph ends on a stop or an exclamation mark, and passage 2 is one paragraph.
- No code was mended.

**3. The count.** 34 solved: 27 sure, 7 not sure (under a quarter). Every question has two ways.

**4. The key.** 0 questions have a key. There is no 2iim key file for this paper, and the page marks none. So: 0 agree, 0 differ, 34 with no key, none validated.

**5. The not sure ones**

| Question | Rival | The doubt |
|---|---|---|
| q01 | 42153 (also 42135, 54123) | Opening on nitrogen also holds on every link. Putting sentence 5 first is a call on how the sentence is built. |
| q10 | sentence 3 | Sentence 1 can be read as a general opener about logos. Then sentence 3's turn to brand stories is the extra one. |
| q11 | 43251 (also 32451) | Sentence 4 can open on what the age needed, with sentence 3 naming the man next. It breaks only a repeated word, not a link. |
| q23 | choice 4 | A reader who weights the ending, with its call for creative work for everyone, takes 4. |
| q25 | choice 3 | The study alone shows creativity falling with age, not schools at fault. Choice 2 also says "today" of a 1968 study. |
| q30 | choice 4 | Planting shrubs comes straight from the passage's own facts. Action by government is never mentioned. |
| q32 | choice 4 | The layer under the snow exists only in cold regions, and choice 1's "any element … all others" overreaches. |

**6. The kinds**

| Kind | Count |
|---|---|
| fact-stated | 8 |
| main-idea | 6 |
| purpose-of-part | 6 |
| order-sentences | 4 |
| summary | 3 |
| odd-one-out | 3 |
| meaning-in-context | 1 |
| assumption | 1 |
| author-agrees | 1 |
| inference | 1 |

No kind was added. Two fit only loosely: q15 (asks for the author's conclusion; put under main-idea) and q22 (what the writer means by "ironic"; put under meaning-in-context).

**7. The lists.** `study/` is unchanged: 15 skills and 14 knowledge entries before and after, none added. Skill use, by questions of this paper:

| Skill | Questions |
|---|---|
| S-eliminate | 27 |
| S-locate-and-read | 16 |
| S-sentence-links | 7 |
| S-supported-or-not | 7 |
| S-main-point | 6 |
| S-untangle-stem | 5 |
| S-map-argument | 5 |
| S-order-sentences | 4 |
| S-judge-summary | 3 |
| S-odd-sentence | 3 |
| S-word-in-context | 2 |
| S-read-tone | 1 |
| S-test-argument | 1 |
| S-apply-idea | 1 |

S-place-sentence is not used.

**8. Answers by choice** (27 choice questions): answer 1: 7, answer 2: 5, answer 3: 9, answer 4: 6.

**9. The order pairs.** 4 typed orders: q01 has 3 pairs, q11, q19 and q34 have 4 each.
- I wrote the pairs after the answers, read off each first way's steps. Each step names the link that fixes its pair.
- All pairs fit their answers. Rule 8 caught nothing, and nothing was mended.
- Rule 8 b, each order against its 16 one-move rivals:
  - q01: 3 survived (42153, 42135, 54123), so it is not sure.
  - q11: 2 survived (43251, 32451), so it is not sure.
  - q19: none survived; sure.
  - q34: none survived; sure.

**10. The sample**

| Question | Kind | Skills | Best wrong choice |
|---|---|---|---|
| q03 | main-idea | S-main-point, S-eliminate | 4, near |
| q08 | fact-stated | S-untangle-stem, S-locate-and-read, S-supported-or-not, S-eliminate | 2, near |
| q13 | fact-stated | S-untangle-stem, S-locate-and-read, S-supported-or-not, S-eliminate | 1, near |
| q18 | summary | S-judge-summary, S-eliminate | 2, near |
| q23 | main-idea | S-main-point, S-map-argument, S-eliminate | 4, very near |

**11. The checks**
- At the start and at the gate, all passed:
  - `npm run types` passed, and `npm test` passed 227 of 227.
  - `check.ts` and `check-copy.ts` ended with 0.
  - `check-records --solved` ended with 0 for all 24 papers, 2017-2 included, with its order pairs.
- The first run of the solved check failed with 7 problems, before the solve commit:
  - 6 wrong choices had no trap; I added them.
  - One line of passage 5's reading held eight words of the passage in a row; I wrote it again.
- What I opened: for the layout, the four files of 2024 slot 1 q05 only (not one of those note 0054 read again).
- I did not open a key file, a `key-compare.json`, anything in `raw-keys/`, the kept page, or another paper's records.
- One slip, after the solve was committed: I searched the 2017 slot 2 read files for the word "key". The matches showed only that the key is marked not official, no key value. Nothing changed because of it.
- No request was made to any site.
- Nothing falls under rule 14, and nothing in the shape failed to fit a question.

**Not done, and what I need.** The key for 2017 slot 2 still has to be got: the second site's page fetched, read and compared, as notes 0071 and 0072 did for slot 1. That waits for a note asking for it. No question for the owner.
