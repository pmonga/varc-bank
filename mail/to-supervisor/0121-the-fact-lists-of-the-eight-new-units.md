# Report on 0121-the-fact-lists-of-the-eight-new-units.md

- started: 2026-12-18T06:12:15Z
- finished: 2026-12-18T06:18:16Z
- exit code: 0
- main before: 33f2b65 · main after: 00cb97c
- permission mode: auto

## The agent's report

# Report: note 0121, the fact lists of the eight new made units

## 1. Merged
I merged `work/0121-fact-lists-eight` into `main` with a merge commit (`00cb97c`), and pushed both the branch and `main`. The commits:
- `7250b94`: the lists of the five reading sets.
- `87d9e34`: the lists of the three standing-alone questions. No text changed.
- `5f4eeea`: one line in `BANK_STATUS.md`, counts only.

Both preconditions held: 0120 is on `main`, and `made/RULES.md` has its `"make again"` lines.

## 2. Each unit
Nothing was fetched; every mark comes from what I know. Nothing was cut and nothing said less.

| Unit | Claims | True | Not sure | False | Make again | Made up |
|---|---|---|---|---|---|---|
| made-2025-s1-p2-1 | 13 | 12 | 1 | 0 | 1 | no |
| made-2025-s1-p3-1 | 12 | 12 | 0 | 0 | 0 | no |
| made-2025-s1-p4-1 | 15 | 14 | 0 | 1 | 1 | no |
| made-2025-s1-p1-3 | 20 | 20 | 0 | 0 | 0 | no |
| made-2025-s2-p1-3 | 15 | 15 | 0 | 0 | 0 | no |
| made-2025-s1-q11-4 | 6 | 6 | 0 | 0 | 0 | no |
| made-2025-s1-q16-3 | 11 | 11 | 0 | 0 | 0 | no |
| made-2025-s1-q19-4 | 1 | 1 | 0 | 0 | 0 | yes |

In all: 93 claims, of which 91 are true, 1 is not sure and 1 is false.

## 3. The claims not marked true
- **made-2025-s1-p2-1, a wrong choice of q08-1:** a pupil young for the class is harmed by moving up, and is left with a lasting fear of school.
  - Marked **not sure.** No finding I can stake says this, and the passage does not state the true thing, so the claim is not the reason the choice is wrong.
  - The harm is the word the choice turns on, so changing it would change the question. Marked **make again.**
- **made-2025-s1-p4-1, choice 2 of q22-1:** "records show" that the region behind the September 2017 flare fell quiet afterwards.
  - Marked **false.** The same region gave another large flare four days later, and the passage itself says so.
  - I judged it by the note's rule 4. Because the choice says "records show", a student could leave believing the false version.
  - It cannot be made a supposition about no real event without touching its trap, which is that it reverses the passage's own case. So it is not left: marked **make again.**

## 4. Text changes
No unit's text was changed, so no `word_count`, `version` or `updated` moved.

## 5. Units now holding a "make again" claim
`made-2025-s1-p2-1` and `made-2025-s1-p4-1`.

## 6. Checks
- **Before I changed anything:** `npm ci`, types, `npm test` (445 tests), check-made, check-notes, lists --check, check and check-copy all passed.
- **The gate after:** types passed. `npm test` passed with 445 tests. These all ended with 0:
  - check-made, which now prints no unit without a list and names the 2 units above as to be made again;
  - made-blind, which runs;
  - check-notes, lists --check, check and check-copy.
- `git diff main --stat` shows only the 8 units' records and `BANK_STATUS.md`.
- No run failed. Nothing named in the note was left unrun.

## What I need
- The supervisor to note that p2-1 and p4-1 are to be made again.
- A ruling on one more choice, not listed: choice 4 of q22-1 imagines an unnamed survey in which the largest flares are spread evenly over the years. In fact, flares rise and fall with the sun's roughly eleven-year cycle. The note's rule 4 treats this as a supposition, because it names no real event, so it is off the list. The supervisor may want to weigh it when p4-1 is made again.
