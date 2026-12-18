# Report on 0139-briefs-of-2025-slot-2.md

- started: 2026-12-18T07:34:17Z
- finished: 2026-12-18T07:40:22Z
- exit code: 0
- main before: c683dc8 · main after: 38a474f
- permission mode: auto

## The agent's report

# Report: note 0139, briefs of CAT 2025 slot 2

**1. Merged.** The work is on `main` and pushed: merge commit `38a474f`. 0138 was on `main` before I started. The branch `work/0139-briefs-2025-s2` has three commits:
- `d6c8e3d`: the passage brief `2025-s2-p4`
- `0200202`: the briefs for `2025-s2-q17`, `q23` and `q24`
- `20eec76`: one line in `BANK_STATUS.md`

**2. The four briefs, all `draft`:**

| Brief | Words, paragraphs | Features or joins | Questions | Traps |
|---|---|---|---|---|
| `2025-s2-p4` (passage) | 485 words, 4 paragraphs (by code) | 6 features | 4 (q18 to q21) | 12, three per question |
| `2025-s2-q17` (summary) | 7 sentences, about 155 words | 6 joins | — | 3 |
| `2025-s2-q23` (place a sentence) | 4 sentences, about 170 words | 5 joins | — | 3 |
| `2025-s2-q24` (order, typed) | 4 sentences, about 91 words | 4 joins | — | 2 |

**3. No brief has a `parent_doubt`.** All seven parent questions were solved "sure", and the key agrees with each one.

**4. The note's list of blocked parents is right, by the code.** Rule 2 blocks:
- the set `p2`, because of its q09 (not validated, on the list for a person, re-solved after the key);
- the set `p3`, because of its q15 (the same three reasons);
- `q07` and `q12` (the same three reasons; `q12` was solved "sure");
- `q05`, `q06` and `q22` (validated, but not solved "sure").

**5. One brief was written again after the check failed it: `2025-s2-p4`, once.** One field repeated the stem of q19 (2 runs of five words). I wrote that field again in other words. On my own, I also replaced a few short echoes and content hints that the check allows: two in `p4`, one in `q17` and one in `q23`.

**6. I opened nothing that rule 3 forbids.** I read only our own records: `passages/2025-slot2/p4/`, and in `questions/2025-slot2/` the folders of q17 to q24 (and the metadata, solution and question files of all 24 for the rule 2 check). I did not open `past_papers/raw/`, `past_papers/raw-keys/`, any explanation or any key page. I made no request to any site.

**7. Tests and checks:**
- **Tests:** 469 before and 469 after, all passing. No run failed, at the start or in the gate.
- **Start, before any change:** `npm ci`, `npm run types`, `check-made`, `check-notes`, `lists --check`, `check` and `check-copy` all ended with 0.
- **Gate, on the branch:** types 0; `npm test` 469 passing; `check-made` 0 with 15 briefs; `check-notes` 0; `lists --check` 0; `check` 0; `check-copy` 0.
- **The diff against `main`:** only the four briefs and `BANK_STATUS.md`.
- **Not run:** nothing the note names was skipped. I did not run `check-records` or `made-blind`; the note does not ask for them.
- **Scratch files** are in `scratch-0139/` and are not committed.

**Not done:** the made units. A later note makes them, in a fresh session.

**Needed:** nothing.
