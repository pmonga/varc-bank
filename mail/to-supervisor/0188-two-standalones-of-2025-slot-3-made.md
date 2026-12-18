# Report on 0188-two-standalones-of-2025-slot-3-made.md

- started: 2026-12-18T12:48:52Z
- finished: 2026-12-18T12:58:46Z
- exit code: 0
- main before: 67a9df4 · main after: 47684b2
- permission mode: auto

## The agent's report

I made both units and merged them to `main`. Both are `"draft"` with no facts list yet. Every check passed before and after.

**1. Merged:** yes, merge commit `47684b2`, pushed. The commits are:
- `f41275e`: `made-2025-s3-q06-1`
- `47a8c12`: `made-2025-s3-q14-1`
- `702534a`: `BANK_STATUS.md`, one line with counts only

**2. The units**

| | `made-2025-s3-q06-1` (order of 4, typed) | `made-2025-s3-q14-1` (odd one out of 5, typed) |
|---|---|---|
| Subject | a new name for pigeon fanciers, in an imagined town | where the foam on an imagined bog comes from |
| Field | social science, in the first person | natural science, as news |
| Words, by the check's count with labels | 116 (112 without) | 112 (107 without) |
| The brief's words | 120, so −7% | 103, so +4% |
| Likeness to parent | 0.125 | 0.147 |
| Shared five-word runs | 0 | 0 |
| How sure | sure | sure |

**3. The rule 4 line** (written in `scratch-0188/rule4.txt` before the units):
- **q06:** the figures line says "after her", which needs the witness before it. It also counts the new term before the coining line brings it in. And the coining line names the older terms itself, so nothing has to come before it.
- **q14:** the closer's "that common view" points back to the background line, the only line that gives a view. Without that line it points at nothing, and "The bog's" has no bog. So the method line cannot close in its place.

**4. q06, the other openers and the trap order**
- **Objection first:** fails on its pointer back ("That coinage"); nothing has been coined yet.
- **Witness first:** fails on two pointers back ("that doubt" and "the club's new name").
- **Figures first:** fails on "after her" and on counting the new term early.
- **Other orders that open on the coining line:** each fails on the same pointers.
- **The trap order** (figures first): fails because "after her" has no one before it, and because it counts the new term before that term is brought in as new.

**5. q14, the odd sentence tried in each place**
- **First, or after the background line:** "the team" and "the banks" are not yet named.
- **After the naming line:** "the team" comes before "a team now reports" brings one in. It also parts "two roles" from "They also".
- **After the finding:** "Such a finding" would then point at a method.
- **Last:** it opens with "To begin with", which starts a run of steps that no line continues.

Each trap is kept, and the sentence it falls on stays tied:
- **Background line:** the closer's "that common view" and the naming line's "The bog's" both point to it.
- **Finding line:** its "They also" fills the second of the "two roles".
- **Closer:** its "Such a finding" points to the finding.
- **Naming line:** it names what "They" points to and opens the "two roles".

**6. The searches** (by code, ids and counts only)
- **q06, kept:** pigeon 0, loft 0, fancier 0, racing 0. Passing hits only: club, in 3 files.
- **q14, kept:** foam 0, bog 0, pebble 0, froth 0, soap 0, mounds 0, flask 0. Passing hits only: streams, in 4 files.
- **Dropped:**
  - ferry and passengers: `study/notes/S-test-argument.json` (ferry 3, boat 9, passenger 12) and commuters in `2022-slot1/q11`
  - sheep and herding: `2023-slot1/p4` and others
  - bells: `made-2025-s2-q05-1`
  - moss, island and mats: `made-2025-s2-q22-1`
  - salt: `study/notes/S-locate-and-read.json`, 6
  - caves: `2025-slot2/p1`, 12
  - moons and planets: many files
  - storms, warmth and heat: many files
- I also avoided two words because they appear in the parent's own records (by path and count only): "chambers" in `questions/2025-slot3/q14/question.json` (2), and "sunlight" in that question's css and solution.

**7. Where rule 7 bit**
- Five places were made up: the town, the witness, the figures, the bog, and a team left unnamed.
- One claim was said less: q06's general objection is hedged with "I suspect" and narrowed to people who already have a name they like.
- No fact was left out for doubt.

**8. Brief lines I could not follow without the parent:** none.

**9.** I opened nothing that rule 2 forbids. I read only the two briefs, `made/RULES.md`, the two shape units, the code, and the 0187 line of `BANK_STATUS.md` (to place my line). The searches printed only paths and counts, and no program printed a sentence of a past paper to me.

**10. Tests and checks**
- **Tests:** 500 before, 500 after.
- **Checks:** all end with 0 before and after: `npm run types`, `check-made.ts` (with the closeness check and rule 12), `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts`.
- **The draft sheet** from `made-blind.ts --draft` holds 5 questions: the three earlier drafts (`2025-s2-q05-1`, `q06-1`, `q22-1`) and the two new ones. It is kept only in `scratch-0188/`, not in the repo.
- **Diff against `main`:** only the two new units and `BANK_STATUS.md`.
- There were no failing runs. Nothing was left unrun.

**Not done:** the two facts lists and the blind readings; those are for later notes. I need nothing.
