# Report on 0047-the-solve-cat-2020-slot-3.md

- started: 2026-12-17T16:11:47Z
- finished: 2026-12-17T16:22:40Z
- exit code: 0
- main before: aec1c4b · main after: 2a1b4ca
- permission mode: auto

## The agent's report

# Report: note 0047, the blind solve of CAT 2020 slot 3

**1. Merged.** The work is merged to `main` with a merge commit (`2a1b4ca`), and both the branch and `main` are pushed. Notes 0042 to 0046 were all merged before I started.
- Build: `56141ed` (the empty records only)
- Solve: `63270e4` (the solve, with the order pairs)
- Key: `66da936` (alone)
- `BANK_STATUS.md`: `b38908e`

**2. The paper.** 26 questions and 4 passages: 18 questions tied to a passage, 8 standing alone. 5 are typed: 3 are orders (q05, q07, q26) and 2 are the sentence that does not belong (q06, q23). The build and the check fitted the paper unchanged, and no code was changed.

**3. The count.**
- All 26 are `solved`, none validated.
- 20 are sure and 6 not sure, which is under a quarter.
- Every question has two ways.

**4. The key.**
- Only the kept page marks a key here, for 1 question (q01), and it agrees with ours. None of the 26 has a key from 2iim, so none was validated.
- 0 differ; 25 have no key.
- I ran `key.ts` with `--note 0047`, so any review entry it writes names this note rather than its default, 0036.

**5. Not sure.**
| Question | Rival | The doubt |
|---|---|---|
| q06 | 4 | Sentences 3 and 4 both follow the core run, and the paragraph can take either one. |
| q18 | 1 | The longest paragraph is about empire and politics, but the passage keeps returning to the self. |
| q23 | 3 | Sentence 5's point on training data ties it to sentence 1 as well as to the context sentence. |
| q24 | 1 | It differs from ours only on how autonomy relates to disinterestedness ("shown through" against "draws from"). |
| q25 | 4 | Choice 4 gives the lesson the body draws, but drops the opening comparison. |
| q26 | 2413 | It fails on no link; 4132 and 3412 survive the same way. |

**6. The kinds.**
| Kind | Count |
|---|---|
| fact-stated | 5 |
| author-agrees | 4 |
| inference | 4 |
| strengthen-weaken | 3 |
| summary | 3 |
| order-sentences | 3 |
| odd-one-out | 2 |
| main-idea | 1 |
| purpose-of-part | 1 |

No kind was added. Two fit only loosely:
- q02 asks which line of the passage backs a claim, filed as strengthen-weaken.
- q18 asks which kind of writing travel writing is most like, filed as inference.

**7. The lists.** Nothing was added: 15 skills and 14 knowledge entries, before and after. Questions of this paper that use each skill:

| Skill | Questions |
|---|---|
| S-eliminate | 26 |
| S-locate-and-read | 14 |
| S-untangle-stem | 6 |
| S-sentence-links | 6 |
| S-supported-or-not | 5 |
| S-main-point | 4 |
| S-map-argument | 3 |
| S-judge-summary | 3 |
| S-order-sentences | 3 |
| S-apply-idea | 2 |
| S-test-argument | 2 |
| S-word-in-context | 2 |
| S-odd-sentence | 2 |
| S-place-sentence | 0 |
| S-read-tone | 0 |

**8. Answers by choice** (21 choice questions): 4 answer 1, 6 answer 2, 3 answer 3, 8 answer 4.

**9. The order pairs.**
- q05 has 3 pairs, q07 has 2, and q26 has 3. All fit, so the check caught nothing and nothing was mended.
- I wrote the pairs after the answers, read off the steps of each first way, and each step names the link that fixes its pair.
- Rule 8 b, 9 near rivals tried for each order:
  - q05: none survived; sure.
  - q07: none survived; 3421 came nearest and fails on its pointing phrase; sure.
  - q26: 3 survived (2413, 4132 and 3412), so it is marked not sure with 2413 named.

**10. The sample.**
| Question | Kind | Skill ids | Best wrong, closeness |
|---|---|---|---|
| q04 | author-agrees | S-untangle-stem, S-supported-or-not, S-eliminate, S-locate-and-read | 1, near |
| q09 | inference | S-locate-and-read, S-word-in-context, S-eliminate | 3, far |
| q14 | inference | S-untangle-stem, S-supported-or-not, S-eliminate, S-locate-and-read | 3, far |
| q19 | fact-stated | S-untangle-stem, S-locate-and-read, S-eliminate | 4, near |
| q24 | summary | S-judge-summary, S-word-in-context, S-eliminate | 1, very near |

**11. The checks.** All of these passed at the start, before the solve commit, and again on `main` after the merge:
- `npm ci` (at the start only), `npm run types`, and `npm test` (190 tests).
- `check.ts` and `check-copy.ts` both end with 0; the copy check was rerun with the order-pairs file staged.
- `check-records --solved` ends with 0 for 2020-3 and for all 17 other solved papers.
- `check-records` without `--solved` on the empty records ended with 0.

The words check caught 3 runs of eight words from the past paper in my first draft (in q04 and q06). I reworded them before the commit.

What I opened and what I did not:
- To see the layout of a filled record I opened the four files of 2024 slot 1 q01, and nothing else of another paper.
- I did not open a read file's key, the kept page, `raw-keys/`, `keys/`, or any `key-compare.json`.
- No request was made to any site. My scratch folder (`scratch-0047/`) was never committed and is deleted.

Nothing came up under rule 14: no passage was read out wrongly, and the not-sure count is under a quarter.

What the note asked that I changed:
- Rule 1's list of solved papers says "2020-3"; I took it to mean 2020-2 and ran that paper.
- I added `--note 0047` to the `key.ts` command (see section 4).

**What I need:** nothing.
