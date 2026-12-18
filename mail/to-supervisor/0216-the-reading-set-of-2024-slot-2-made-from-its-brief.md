# Report on 0216-the-reading-set-of-2024-slot-2-made-from-its-brief.md

- started: 2026-12-18T16:27:54Z
- finished: 2026-12-18T16:39:41Z
- exit code: 0
- main before: 558e9a0 · main after: 45fb07f
- permission mode: auto

## The agent's report

I made set `made-2024-s2-p1-1` and its four questions from the brief, blind to the parent, and merged them to `main`. The set is a draft with no fact list yet. Every check passed, before and after.

**1. Merged:** yes, and `main` is pushed.
- `47b6784`: the set (one passage, four questions, 17 files).
- `274ae46`: the one `BANK_STATUS.md` line.
- `45fb07f`: the merge commit, pushed. The branch `work/0216-made-2024-s2-set` is pushed too.
- 0212's line was on `main` (`grep -c` gave 1). I read no other line of `BANK_STATUS.md` except the 0215 line, to copy the format of the new line.

**2. The passage**
- **Subject:** how a made-up harbour shares out its moorings. Field: how a community's own institutions are run.
- **Size:** 524 words against the brief's 491 (6.7% over, inside the one-tenth limit). 6 paragraphs, as the brief has.
- **Closeness:** likeness 0.168 (the line is 0.23), and 0 shared five-word runs.
- **How sure:** sure on all four answers.

**3. The questions**

| Question | Kind | Right choice longest? | Closest wrong choice |
|---|---|---|---|
| q01-1 | fact-stated | no | Names the unfair choice of members under another label; true but not what is asked |
| q02-1 | fact-stated | no | The third reason for serving, given openly in paragraph 2; true but not what is asked; far from the answer |
| q03-1 | author-agrees | no | The lesser sharing, with the book kept locked for good; half right |
| q04-1 | fact-stated | no | The fear that fewer owners would serve, in odd wording; true but not what is asked |

The right choice is the longest in 0 of the 4 questions.

**4. The subject search** (by code, ids and counts only)
- **Dropped:**
  - irrigation, water and river: 4, 10 and 8 hits in the one past passage `2025-slot3/p4`.
  - farmer and grazing: 14 and 4 hits in `2023-slot1/p4`.
  - snow and winter: 39 and 15 hits in `2017-slot2/p5`.
  - street and renaming: 32 and 6 hits in `made-2025-s3-p3-1`.
  - referee: hit only the parent's own paper, so it was out at once.
- **Avoided as a word:** ledger, which made units use.
- **Chosen:** mooring, berth and marina have 0 hits.
- **Passing hits on the chosen subject:**
  - harbour: 4 in `made-2025-s2-p4-1` (a night-history set), 4 in the note `S-test-argument`, and 2 in `made-2025-s2-q20-1`.
  - boat: 9 in `S-test-argument`, 10 in `made-2025-s3-q06-2`, and a few elsewhere.
  - quay: 3 in `made-2025-s2-p4-1`.
  - No made unit is on this subject.

**5. Rule 6**
- **Invented:** the harbour, said in the text to be made up. Its owners' count, said to be made up "like the harbour". Every figure in it (200 boats, 12 members, 26 of 31, a quarter, one in five, ten years).
- **Set as made up in so many words:** 2 places.
- **Left out:** 2 things: the brief's two names, and a claim that many real harbours work this way, which I was not sure of.
- **What is left:** the passage makes no claim about the real world. No choice states a fact of the world.

**6. Rule 7 for q02-1**
- The three wrong choices are each a reason the text gives, in so many words, for serving on the committee: two in paragraph 1, and a third in paragraph 2 ("they serve so that…").
- The right choice (standing and influence) has no line behind it. No word of credit, thanks, respect or influence is anywhere in the passage.
- No choice is a reason for some other act. The few who post their notes are given no reason for doing it.

**7. Brief lines I did not follow.** None of these needed knowing the parent:
- **`features`, first line ("to win credit"):** dropped, because note rule 7 asks for no reason given for another act.
- **`reading_weight`, "cuts marked in the text":** not done. Our own writing has no cuts, and marking some would pass it off as an excerpt.
- **`reading_weight`, "two names":** left out, as rule 6 allows.

**8. What I opened.** I opened nothing rule 2 forbids. No past passage or question, no record under `passages/` or `questions/`, nothing in `past_papers/`, `checks/` or `study/notes/`, no other brief and no other made unit except `made-2025-s2-p4-1` and its question q18-1, for shape. No program printed a sentence of a past paper to me. The searches and my scratch run-finder printed ids, field paths and counts only.

**9. Tests and checks**
- **Tests:** 500 passed before, and 500 after.
- **Before any change:** `npm ci`, types, `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all gave 0.
- **After:**
  - types and every check above: 0.
  - `made-active --dry`: 0, wrote no file; now 37 active, 0 validated, 3 draft.
  - `git diff main --stat`: only the 17 new files before `BANK_STATUS.md`.
- **Blind sheet:** `made-blind --draft` ran, and the sheet holds all four new questions. It is in `scratch-0216/` only.
- **Failures on the way:** my first draft failed `check-made` with 5 problems:
  - three questions held eight-word runs (stock stems and one solution step);
  - the passage was 599 words;
  - the right choice was longest in 2 questions.
  
  I wrote the stems and that step afresh, then cut the passage. The checks were not touched.
- **Not run:** blind readings, the fact list and the supervisor's read. Later notes do these.

**What I need:** nothing.
