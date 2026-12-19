# Report on 0285-briefs-of-2023-slot-1.md

- started: 2026-12-19T12:27:09Z
- finished: 2026-12-19T12:35:38Z
- exit code: 0
- main before: 68486620 · main after: 8649f334
- permission mode: auto

## The agent's report

# Report: note 0285, briefs of CAT 2023 slot 1

I wrote 7 of the 8 briefs and merged them to `main`. The brief of `2023-s1-p1` is written but not committed. The check cannot pass it, whatever its wording. It waits for a ruling.

## 1. Merge
Merged to `main` with a merge commit (8649f334), and pushed. The commits:
- b96da46e: the set briefs, p2 and p3.
- 5555f030: the five standing-alone briefs.
- 2d258584: `BANK_STATUS.md`, one line.

The note asked for one commit holding three set briefs. It holds two, because of p1.

**Why p1 is held back.** Rule 12 of `check-made.ts` reads a brief's field names as well as its values. The p1 passage writes the word "writing" only with a capital, as part of a title, so the check treats it as a name. Every set brief must have the field `kind_of_writing`, so no rewording can pass. I did not change code or loosen the check. The brief is kept in `scratch-0285/2023-s1-p1.json`.

## 2. Set briefs
| Brief | Words | Paragraphs | Features | Traps | `kind_of_writing` words | Three far kinds of world |
|---|---|---|---|---|---|---|
| `2023-s1-p2` | 495 | 5 | 4 | 12 | 20 | team coaching methods; slow cooking movement; car-free town planning |
| `2023-s1-p3` | 479 | 6 | 4 | 12 | 19 | sports results and venues; concert hall sound; software and hardware faults |
| `2023-s1-p1` (not committed) | 506 | 5 | 4 | 12 | 20 | touring music circuits; port-city cooking; club scouting networks |

## 3. Standing-alone briefs
- **`q06`:** summary, 5 sentences, 3 traps.
- **`q08`:** place a sentence, 8 sentences (7 plus the given one), 3 traps. The right gap is found by sense, not by a pointing word alone. The given sentence calls for a next line that steps up to something worse, and only the line after the right gap does that, in the same image. Its pointing word could also fit an earlier gap.
- **`q17`:** summary, 6 sentences, 3 traps.
- **`q18`:** odd one out, 5 sentences, 4 traps, `pointer_joins` 1.
  - The opener: by sense.
  - The line on why the ability matters: by sense (a general point given its weight).
  - The line on growth through one life: by a pointing word alone.
  - The closer: by sense (time widened from one life to the whole kind).
  - The odd sentence is found by sense: it repeats, more loosely, the weight another line gives in full.
- **`q23`:** place a sentence, 6 sentences (5 plus the given one), 3 traps. The right gap is found by sense: a general claim followed by its case. The next line's plural pointer backs the place but does not settle it alone.

## 4. Parents solved "not sure"
The note expected all of them sure. By our records, three are not:
- **`2023-s1-q16`** (`parent_doubt` in the p3 brief): the rival choice reads the cases as showing paths that diverge, and two of the cases do diverge.
- **`2023-s1-q17`** (`parent_close`): the rival keeps both halves but plays down the present turn, and does not tie the practice to gaining power.
- **`2023-s1-q18`** (`parent_close`): two sentences do the same job, so either could be the spare one.

For q16 and q17, the second site's key agrees with our answer. For q18 the record notes the same, and it is not on the list for a person.

## 5. Parent list
It matches the note, by the code of rule 2.
- **Allowed:** sets p1, p2, p3; standing alone q06, q08, q17, q18, q23.
- **Blocked:** p4 (its q21) and q05, q07, q24. Each is not validated, is on the list for a person, and was re-solved after the key was read.

## 6. Rewrites and faults
- **Rewritten after a failed check:** only p1, once, for the reason above. That failure was not about its wording.
- **Rule 7 (brief read whole):** four lines too close to a real story were loosened.
  - `q06`: its joins, steps, right answer and trap 4 named one real history; now said by role.
  - `q17`: the early case and its result; now said by role.
  - `q18`: the ability, the stages of growth, and the odd sentence's labels.
  - `q23`: the kinds of finding and of old objects.
- **Rule 4:** `kind_of_writing` was cut to 20 words or fewer in p2, p3 and q06.
- **Fault labels:**
  - **Reading and summary questions:** every trap's fault is an exact label of `K-choice-faults`, checked by script.
  - **Place and odd-one-out questions (q08, q18, q23):** these use fault words like those of the earlier briefs `2024-s3-q19` and `2024-s3-q06`. The note's rule 10 asks the exact labels for every trap. `made/RULES.md` and the code (rule 4) ask them only of reading and summary questions, and the parent records give no fault for these kinds. I followed the code and the rules page.

## 7. What I opened
I opened nothing that rule 2 or rule 8 forbids: no kept page, key page or explanation. I read only our own records in `passages/` and `questions/`, `made/RULES.md`, the five example briefs, the code, and the last three lines of `BANK_STATUS.md`. No slips.

## 8. Tests and checks
- **Tests:** 507 before and 507 after, all pass. `npm run types` passes.
- **Checks before the change:** all eight start runs ended 0; `check-made.ts` counted 54 briefs.
- **Checks after the change:**
  - `check-made.ts` ends 0 and counts 61 briefs (7 more, not 8).
  - `check-notes.ts`, `lists.ts --check`, `check.ts` and `check-copy.ts` all end 0.
  - `made-active.ts --dry` writes 0 files: 54 active, 0 validated, 0 draft.
  - `git diff main --stat` shows only the 7 briefs and `BANK_STATUS.md`.
- No run failed.

## Not done
- The brief of `2023-s1-p1`.

## What I need
A ruling on the p1 brief. Two possible fixes:
- Change `check-made.ts` so the name check reads only a brief's values, not its field names, then commit the brief kept in scratch.
- Or accept a field name in that brief other than `kind_of_writing`.

Either needs a later note.
