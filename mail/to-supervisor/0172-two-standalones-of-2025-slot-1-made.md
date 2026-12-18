# Report on 0172-two-standalones-of-2025-slot-1-made.md

- started: 2026-12-18T11:22:31Z
- finished: 2026-12-18T11:31:43Z
- exit code: 0
- main before: 02afb75 · main after: 63e0842
- permission mode: auto

## The agent's report

# Report on note 0172: two standing-alone questions of 2025 slot 1 made from their briefs

## 1. Merged
Both units were made and merged to `main` with a merge commit (`63e0842`), and `main` is pushed. The branch `work/0172-made-2025-s1-q10-q17` is pushed too.
- `3247e65`: unit `made-2025-s1-q10-1`
- `c3e90f7`: unit `made-2025-s1-q17-1`
- `3b09d0e`: `BANK_STATUS.md`, one line with counts only

Both units are `"draft"` and have no `facts` list yet.

Before I began, both stop conditions were clear: 0171 is on `main` (`grep -c` gives 1), and neither unit existed.

## 2. Each unit
| | q10-1 (summary) | q17-1 (odd one out, typed) |
|---|---|---|
| Subject | knitters copying patterns | street hawkers' freedom to sell, in an imagined town |
| Field | a craft hobby | how a town is run |
| Words against the brief | 157 against 154 | 144 against 134 with the labels counted, 139 without |
| Likeness to the parent (check) | 0.162 | 0.165 |
| Shared five-word runs | 0 | 0 |
| How sure | sure | sure |

`check-made.ts` passed both units on its first run.

## 3. The mark that settles each (rule 4)
The lines are also in `scratch-0172/marks.md`.
- **q10-1:** the last sentence opens "Most important of all". It is the only sentence that goes beyond knitting, to the wider public and trust between strangers. The right choice carries that point. The near wrong choice ends at beginners, still inside knitting.
- **q17-1:** the odd sentence uses the coined name and the town's name before either is brought in. The sentence with the turn word needs the broad opener twice: its "But" turns from it, and its "one part of it" points back to it.

## 4. q10-1: lengths and the near choice
- The right choice is **not** the longest.
- The closest wrong choice is the part-for-the-whole trap: it is longer and fuller on the middle, but drops the closing point the writer marks as most important.
- Count of "right choice is the longest" over standing-alone questions with choices: 1 of 7 before, 1 of 8 after.

## 5. q17-1: where the odd sentence was tried, and the traps
**Each place, and what rules it out:**
- First, or between the opener and the "But" sentence: it uses the name before it is coined. Between those two, it also cuts "But one part of it" off from what "it" points to.
- Between the "But" sentence and the widening sentence: it parts "that freedom" from the dash aside it takes up, and it names the town before the town is brought in.
- Between the widening sentence and the closer: it parts "a third step" from the two widenings it counts.
- Last: the "But" sentence promises to trace how the freedom grows, and the closer is the third step of that growth. A poll is no step of it, and no link needs it.

**Each trap, and the tie that holds:**
- The long widening sentence: the closer's "third step" counts its two widenings.
- The sentence that reads like a thesis: it coins the name the other sentences rest on.
- The narrow closer: it is the third step the run builds to.
- The general opener: it is what "But" and "it" need.

## 6. The searches for each subject
All searches were by code, printing ids and counts only.
- **Knitting:** knit 0, quilt 0, cuttings 0; yarn, stitch and sew are passing hits (2 ids each). "Craft" has a real hit in one 2024 slot 1 passage and its questions, so I kept that word out of the text.
- **Hawkers:** hawker, pedlar and vendor 0; stall, licence, square and trader are passing hits.
- **Subjects dropped for real hits:**
  - sport (coach, team)
  - bees
  - maps
  - gardens and plants
  - angling (fish)
  - sea bathing (beach and sea hit made units)
  - town noise
  - bells (a made unit)
  - bicycles
  - walking paths (a made unit)
  - windows and housing (mixed hits)

## 7. Where rule 7 bit
- 2 cases set as a supposition: the imagined town, and the street poll inside it.
- 1 claim said less: designers "have less reason to publish" rather than "stop publishing".

## 8. Brief lines I could not follow
None. One small point: the q10 brief gives 6 roles for 8 sentences, so I split the opener and the harms each into two sentences.

## 9. What I opened
I opened nothing that rule 2 forbids. I read the two briefs, `made/RULES.md`, the code, and the two shape units. The searches printed ids and counts only, though one count did show an id of the parent itself (`questions/2025-slot1/q10`, under "bridge"), with no text. No program printed a sentence of a past paper.

## 10. Tests and checks
- **Tests:** 500 before and 500 after, all passing.
- **Start gate:** `npm ci`, `npm run types` and `npm test` passed. On the first try, `check-made`, `check-notes` and `pastpapers/check` ended with 1, but that was my own script's fault: it passed each of them a stray argument. Run properly, all three ended with 0. `lists --check` and `check-copy` ended with 0 the first time.
- **End gate:** these all end with 0: `npm run types`, `check-made.ts`, `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts`.
- **Draft sheet:** `made-blind.ts --draft` runs (not saved in the repo). Its sheet holds the two new questions **plus** the set `made-2025-s3-p2-2`, which is still draft. As the note says, that is not a fault of this note.
- **Diff:** `git diff main --stat` showed only the 8 unit files and `BANK_STATUS.md`.
- **Not run:** the per-paper `check-records` loop, which this note did not ask for.

## Not done, and what I need
Next are the fact lists of both units, written by a fresh session, then two blind readings; both are for later notes. I need nothing from the owner.
