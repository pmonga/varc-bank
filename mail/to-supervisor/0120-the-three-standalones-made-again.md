# Report on 0120-the-three-standalones-made-again.md

- started: 2026-12-18T06:02:41Z
- finished: 2026-12-18T06:12:11Z
- exit code: 0
- main before: 3ed11b6 · main after: 33f2b65
- permission mode: auto

## The agent's report

# Report on note 0120: the three standing-alone questions made again

## 1. What happened
The work is merged to `main` and pushed. The branch is `work/0120-standalones-again`. Before I started, both stop conditions were met: `made/RULES.md` names `"make again"`, and 0119's `made-2025-s1-p1-3` is on `main`.

The commits:
- `d29f709`: the three old units taken out (q11-3, q16-2, q19-3).
- `8c3c17a`: q11-4.
- `a1affac`: q16-3.
- `854e7ce`: q19-4.
- `e6acdf9`: `BANK_STATUS.md`, one line, counts only.
- `33f2b65`: the merge.

All three new units are `draft`, written by AI, note 0120, version 1, with no fact list yet.

## 2. The three new units

**q11-4 (gap question): subject kept, barn raising by neighbours.**
- **Old claim 1** (that a barn was seldom one family's work and every household took a share): said less. It is now "often the work of its neighbours together", in the 1800s.
- **Old claim 5** (the cause of the custom fading): left out. The text now says only that raisings are rare today and some Amish communities still hold them.
- **Old claim 7** (the doubted old saying): replaced by "Many hands make light work", a proverb that is surely old.
- Likeness to the parent is 0.132, with 0 shared runs of five words.
- How sure: sure of the answer and of every claim.

**q16-3 (summary question): subject kept, hearing lost to loud sound.**
- The note speaks of 2 doubted claims in the wrong choices. The old list marks 3 claims there as `"make again"` (claims 11, 12 and 13), so I treated all 3 as doubted.
  - **Claim 11** (hair cells are bristles that carry sound to the brain): gone.
  - **Claim 12** (dizziness for years): gone.
  - **Claim 13** (the brain learns to stop listening): gone.
- None comes back in any form: no choice speaks of the brain, of balance, or of bristles carrying sound.
- The new twist choice moves the dying cells to birds. As far as I know, that is true of the world; it is wrong because it moves the deaths away from the mammal ear the paragraph traces.
- The new "outside the text" choice puts hair cells in the ear canal. That is false, but it is the very reason the choice is wrong, and the paragraph says the true thing. Under 0119's ruling it is allowed. The fresh session should still weigh it.
- The paragraph is reworded, with the same claims the old list marked true.
- Likeness to the parent is 0.147, with 0 shared runs of five words.
- How sure: sure.

**q19-4 (order question): new subject, a choir's back row said to sing off the note.**
- **Old claims 1 to 4:** all gone with the old subject.
- The paragraph is a first-person account set in an unnamed town, with no real name. Its only general claim is that singers who cannot hear the note well are apt to drift off it.
- Likeness to the parent is 0.119, with 0 shared runs of five words.
- How sure: sure of the answer. I am fairly sure of the general claim, which is softened by "apt to".

Words, with the direction line set aside: 161, 157 and 126. The parents have 142, 157 and 113, so all three are within 15%.

## 3. q19-4: the orders
I tried all 24 orders, and only the answer survives. The other 23 each fail on at least one of these marks:
- **Wrong opener (18 orders):** the order opens on "Yet", on a pointer back ("those back-row singers"), or on "the choirmaster" with "that winter". Only the first sentence of the right order names the group in full.
- **The pointer before the group is named (12 orders):** "those back-row singers" comes before the singers are named.
- **"that winter" before the winter is told (14 orders).**
- **"that move" before the piano's move is told (11 orders).**

The nearest orders:
- Swapping the winter and the piano's move fails on "that winter". This is a `wrong` line, and it carries the parent's fixed-pair trap.
- Swapping the move and the closer fails on "that move". This one is weighed in `check`.
- Swapping the opener and the winter fails on the pointer. This one is also weighed in `check`.
- The closer put first is the other `wrong` line. It fails on "Yet" and "that move", and carries the parent's closer-first trap.

**One part of rule 5 could not be done as written.** The code allows exactly two `wrong` lines here, one for each parent trap. So the second-nearest order is weighed in `check`, not in `wrong`.

## 4. q11-4: the gaps
Every gap but the answer fails first on one mark: "that day" in the line after gap 1 is left with no day before it. Each also has a mark of its own:
- **Gap 2:** it comes after the day is already told and praised, and the sentence looks ahead to a test that is over.
- **Gap 3:** it parts "He" from the framer that "He" points back to.
- **Gap 4:** the lines on either side say nothing about working together.

The sentence brings in "a raising day" as new, so it cannot sum up any later part.

## 5. Where the right choice sits
- **q11-4:** the answer is choice 3, as `made.ts` sets it. The four choices tie at two words each, so it counts as the longest.
- **q16-3:** the answer is choice 2. It is not the longest: it has 27 words, against 31, 27 and 24.
- **q18-2:** a typed question, so it does not count.
- **Total:** the right choice is the longest in 1 of the standing-alone questions with choices, which is the most allowed.

## 6. The search for the new subject (q19-4)
I searched `passages/`, `questions/`, `study/notes/` and `made/` by code, printing ids and counts only:
- choir: 0
- piano: 0
- choirmaster: 0
- back row: 0
- hymn or verse: 1 hit, in a learning note
- sing: 21 hits in 6 past ids
- pitch or tune: 25 hits in 15 ids, 1 to 4 each, which look like passing words
- conductor: 7 hits in 4 ids
- music: 242 hits in 27 ids. My text never uses the word, but music is a past subject.

The core words of my subject have no hits, but a person may want to judge whether the choir sits too near music as a past subject.

Two subjects I drafted were dropped on search hits:
- **Night bakers:** a learning note uses baking, and a past standing-alone question is on sleep (21 hits).
- **Foundry and heat:** heat and temper are heavy in past items.

q11 and q16 kept their subjects, so I did not search for them.

## 7. What I opened
I opened nothing that rule 2 forbids. That means no past passage or question, nothing in `passages/` or `questions/`, nothing in `past_papers/`, and nothing in `study/notes/`, beyond the searches by code above, which printed counts only. No program printed a sentence of a past paper to me. `check-made` printed only likeness numbers, and `made-blind` printed only made text.

## 8. The checks
- **Tests:** 445 of 445 pass, before and after. No run failed.
- **Before I changed anything:** `npm ci`, types, `check-made`, `check-notes`, `lists --check`, `check` and `check-copy` all ended with 0.
- **After:**
  - Types, `check-notes`, `lists --check`, `check` (24 papers) and `check-copy` all end with 0.
  - `check-made` ends with 0 and lists none of the three new ids to be made again.
  - `made-blind` runs, and the sheet holds the three new questions. The sheet shows labels, not ids, so I matched the questions by their text. The sheet was not saved in the repo.
  - `git diff main --stat` shows only the three old units out, the three new units in, and `BANK_STATUS.md`.

## Not done
- **Fact lists and blind readings:** none yet for the three new units. A fresh session writes the lists in a later note, then two blind readings follow.

## What I need
- **The q11-4 tie:** gap labels always tie, so a gap question with choices always counts as the right choice being the longest. That uses the one allowed slot.
