# Report on 0113-briefs-of-the-rest-of-2025-slot-1.md

- started: 2026-12-18T05:07:05Z
- finished: 2026-12-18T05:15:05Z
- exit code: 0
- main before: a3ffec6 · main after: ab1cc59
- permission mode: auto

## The agent's report

# Report on note 0113: briefs of the rest of 2025 slot 1

**I wrote and merged five of the seven briefs. I did not write the briefs for 2025 slot 1 q01 and q24, because `check-made` forbids a brief of either parent.** The note's gate asked for thirteen briefs and passing checks. Thirteen was not possible without changing code or records, and the note forbids both. The checks pass with eleven briefs.

## 1. Merge and commits
Merged to `main` and pushed. `made/briefs/` held the six briefs of 0099 before I started.
- `87463b8`: the three passage briefs (p2, p3, p4).
- `2caf487`: a fix to those three briefs, so the note's "one commit" became two. Two things in the made-unit rules of `check-made` were met only after the first commit:
  - A reading question's trap fault must be one of the six in K-choice-faults. Four of my fault labels were not, so I changed them.
  - A made unit's steps must equal its parent's. Four questions (q07, q15, q21, q17) had the wrong step count, so I aligned them. The q17 change went into the next commit, before that file was committed.
- `3fa74c2`: the briefs for q10 and q17.
- `00a5d93` (status line) and merge `8e2d152`.
- Merge `ab1cc59`: my status line said "4 and 6 joins" for q10 and q17. The true counts are 6 and 5, so I fixed it on a second branch, `work/0113-status-fix`.

## 2. The briefs
| Brief | Lines | Features or joins | Traps | Words | Paragraphs or sentences |
|---|---|---|---|---|---|
| 2025-s1-p2 | 172 | 6 features | 12 | 509 | 2 paragraphs |
| 2025-s1-p3 | 169 | 5 features | 12 | 486 | 4 paragraphs |
| 2025-s1-p4 | 161 | 5 features | 12 | 531 | 5 paragraphs |
| 2025-s1-q10 | 51 | 6 joins | 3 | 154 | 8 sentences |
| 2025-s1-q17 | 57 | 5 joins | 4 | 134 | 5 sentences |

**Not written:**
- **q01:** its parent is on `checks/for-a-person.json`, is not validated, and was re-solved after its key.
- **q24:** the same three reasons.

Drafts of both, each with a `parent_doubt`, are in my scratch folder `scratch-0113/withheld/`. Nothing there is committed.

## 3. Parents with a doubt
- **2025 slot 1 q06** (inside the p2 brief): our solve was marked not sure; the key agrees with it.
- **2025 slot 1 q10:** not sure. The nearest wrong choice keeps more detail and drops only the closing point the text stresses.
- **2025 slot 1 q17:** not sure. Another sentence can be argued as the odd one.
- **2025 slot 1 q01 (not written):** on the list for a person. Our first solve gave another order.
- **2025 slot 1 q24 (not written):** on the list for a person to settle. The key gives choice 2 and our record gives choice 3.

**This will block the next note.** `check-made` rule 2 says a standing-alone parent must have been solved "sure", so it will refuse any unit made from the q10 or q17 brief. The briefs themselves pass the check.

## 4. Briefs written again after the check failed them
- **p3, once:** one line held five words in a row from a choice of the parent. I wrote the line again.
- **p4, once:** one line held a word the parent writes as a name. I wrote the line again.

I rewrote only the line that failed, not the whole brief. I also rewrote a few more lines on my own reading, because they named the parent's content or described what a choice says (against rule 5). The check had not failed those lines.

## 5. What I opened
I opened nothing that rule 3 forbids. I read only `passages/` and `questions/` (`passage.json`, `reading.json`, `question.json`, `solution.json`, `css.json`, `metadata.json`), `checks/for-a-person.json`, the earlier briefs, and the code. I never opened `past_papers/raw/`, `past_papers/raw-keys/`, any explanation or any key page, and I made no request to any site.

## 6. Tests and checks
- **Before:** `npm ci`, `npm run types` and `npm test` all passed (427 of 427). `check-made` (6 briefs), `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0.
- **After:** types passed and `npm test` passed 427 of 427, run twice. `check-made` ended with 0 over **11** briefs, not the 13 the note named. `check-notes`, `lists --check`, `check` and `check-copy` all ended with 0. `git diff main --stat` showed only the five briefs and `BANK_STATUS.md`.
- No run failed. I did not run `check-records`, since the note did not name it.

## What I need
A decision from the owner or the supervisor on:
1. **q01 and q24:** settle them first, or leave them without a made child.
2. **q10 and q17:** loosen the "solved sure" rule for standing-alone parents, or give these two no made child.

Until then, slot 1 can have at most five of its seven made units.
