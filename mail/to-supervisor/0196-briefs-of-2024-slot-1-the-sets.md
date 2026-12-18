# Report on 0196-briefs-of-2024-slot-1-the-sets.md

- started: 2026-12-18T13:31:42Z
- finished: 2026-12-18T13:37:52Z
- exit code: 0
- main before: a73e3d3 · main after: ba1682e
- permission mode: auto

## The agent's report

# Report: note 0196, briefs of the three reading sets of CAT 2024 slot 1

**1. Merged.** Branch `work/0196-briefs-2024-s1-sets` is merged into `main` with a merge commit (`ba1682e`), and both are pushed. The commits:
- `7ff6b41`: brief of `2024-s1-p1`
- `18a1df7`: brief of `2024-s1-p3`
- `5964989`: brief of `2024-s1-p4`
- `a88b24c`: one line in `BANK_STATUS.md`

Before starting I checked that 0195 is on `main`: `grep -c` found 1 line.

**2. The briefs**

| Parent | Words | Paragraphs | Features | Traps | `kind_of_writing` words |
|---|---|---|---|---|---|
| `2024-s1-p1` | 505 | 7 | 5 | 12 | 20 |
| `2024-s1-p3` | 507 | 5 | 4 | 12 | 20 |
| `2024-s1-p4` | 467 | 8 | 4 | 12 | 20 |

Each brief takes the step count of each question from the first way in our solution.

**3. One `parent_doubt`:** `2024-s1-p4`, on 2024 slot 1 q21. Our first solve marked it not sure. The key gives the same answer. The rival choice puts a stated trait on a wider area than the text names. The traps follow our record's reading.

**4. The list of parents matches the note.** By rule 2 of `check-made.ts` (validated, not on `checks/for-a-person.json`, not re-solved after the key):
- Sets allowed: p1, p3, p4.
- Standing-alone questions allowed: q01, q02, q04, q09, q10, q19, q24.
- Blocked: q03 and q13. Both are on the list for a person and were re-solved after the key. q13 blocks p2.

**5. Written again, and loosened**
- **Written again once after the check failed it:** `2024-s1-p4`. The check found 5 runs of eight words in a row that also stand in a past text, a learning note or a kept key page. All 5 were in `features[0]`, in a phrase of my own about a stem asking for the one choice that does not fit. I wrote that whole feature again in other words, and the next run passed. The five-word rule and the name rule passed on the first run for all three briefs.
- **Loosened by rule 4, before any check:**
  - `2024-s1-p1`: one feature (the rival system), two features (the two groups of buyers, the reasons for doubt about jobs), `right_answer` of q07 and q08, and traps q05/4 and q08/4.
  - `2024-s1-p3`: feature 1 (a pronoun for the figure) and q17 step 2 (a word that pointed to the field).
- **Loosened by rule 5, reading the brief whole:** `2024-s1-p4`. Its features, steps, `right_answer` and traps for q20, q22 and q23 now speak of "set-apart areas", "harmful outsiders" and "a harm done to its setting", so that the lines together do not tell one real rescue story. p1 and p3 already said their history by role only (revivals, each a reaction to a rival system; a field once closed now open). I changed nothing further in them by rule 5.

**6. Nothing forbidden was opened.** I did not open `checks/made/`, `made/questions/`, `made/passages/`, `past_papers/raw/`, `past_papers/raw-keys/`, any explanation or any key page. I read only the parents' records in `passages/` and `questions/`, `made/RULES.md`, and the two example briefs.
- One thing to note: to find the failing field in p4, my scratch script (`scratch-0196/eight.ts`) called `forbiddenShingles` from `check-made.ts`. That function reads the kept key pages in code, the same way the check does. The script printed only runs of my own brief's words. I saw no key page text.

**7. Tests and checks**
- **Tests:** 500 before and 500 after, all passing.
- **Checks, before and after:** `npm run types`, `check-made.ts` (28 briefs before, 31 after), `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` all end with 0.
- **Diff:** `git diff main --stat` showed only the three briefs and `BANK_STATUS.md`.
- **Failing runs:** only the p4 run of `check-made.ts` described in point 5. Its rewrite then passed.
- **Not run:** nothing the note names was left unrun.

**Not done:** the briefs for the standing-alone questions, as the note says (a later note).

**Needed:** nothing.
