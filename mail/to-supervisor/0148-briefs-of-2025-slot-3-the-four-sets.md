# Report on 0148-briefs-of-2025-slot-3-the-four-sets.md

- started: 2026-12-18T08:36:24Z
- finished: 2026-12-18T08:43:32Z
- exit code: 0
- main before: 7eff152 · main after: 7d61dc0
- permission mode: auto

## The agent's report

# Report: note 0148, briefs of the four CAT 2025 slot 3 reading sets

## 1. What happened
0145 was on `main`, so I went ahead. The four briefs are written. They are merged to `main` with a merge commit, and `main` is pushed.

- `ab61a5c`: brief of 2025-s3-p1
- `8d290d5`: brief of 2025-s3-p2
- `55ffd9a`: brief of 2025-s3-p3
- `107356e`: brief of 2025-s3-p4
- `fac8795`: `BANK_STATUS.md`, one line
- `7d61dc0`: merge to `main`

I made the first commits of p1, p2 and p3, then changed some wording in all four briefs. I then redid the branch's commits so each brief has one commit. The branch had not been pushed at that point, and `main` was not touched.

## 2. The briefs

| Brief | Words | Paragraphs | Features | Traps |
|---|---|---|---|---|
| 2025-s3-p1 | 504 | 4 | 4 | 12 |
| 2025-s3-p2 | 498 | 5 | 4 | 12 |
| 2025-s3-p3 | 499 | 4 | 4 | 12 |
| 2025-s3-p4 | 492 | 4 | 4 | 12 |

Words and paragraphs are the parent's own counts, and `check-made.ts` confirms them.

## 3. Parents with a doubt
Only 2025-s3-q10, in brief 2025-s3-p2. Our first solve marked it not sure; the key gives the same answer. The nearest wrong choice looks like the opposite by its label but still uses the parent's test, and our answer is only a partial opposite. No other question in the four sets is marked not sure, and none was solved again after its key.

## 4. Slot 3 parents allowed by rule 2
The code agrees with the note's list.
- **Allowed:** p1 (q02 to q05), p2 (q10 to q13), p3 (q17 to q20) and p4 (q21 to q24); and the standing-alone q07, q08, q09 and q15.
- **Blocked:**
  - q01 and q16: not validated, on the list for a person, and solved again after the key.
  - q06 and q14: they stand alone but were solved not sure.

## 5. Briefs written again
None. Each brief passed the brief check the first time.

After that I changed a few words on my own judgment, not because of a check: I replaced wording that hinted at a parent's subject with more general words. The briefs passed the check again afterwards.

## 6. What I opened
I opened nothing in `checks/made/`. I opened no page in `past_papers/raw/` or `past_papers/raw-keys/`, no explanation and no key page, and I did not open `past_papers/keys/`. I read only the parents' passages and questions and our own records (`passages/`, `questions/`), plus `checks/for-a-person.json` for the rule 2 list. No request went to any site.

## 7. Tests and checks
- **Tests:** 495 passed before and 495 passed after. No run failed at any point.
- **`npm run types`:** passed before and after.
- **Checks at the start:** `check-made.ts`, `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` all ended with 0.
- **Checks at the gate:**
  - `check-made.ts` ended with 0 and looked at 19 briefs.
  - `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` all ended with 0.
  - `git diff main --stat` shows only the four briefs and `BANK_STATUS.md`.
- **`npm ci`:** ended with 0.
- **Not run:** none of the checks named in the note was left out.

## Not done
Nothing. The four standing-alone briefs are for note 0149, as the note says.

## What I need
Nothing.
