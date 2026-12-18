# Report on 0217-seven-standalones-of-2024-slot-2-made.md

- started: 2026-12-18T16:39:46Z
- finished: 2026-12-18T16:59:18Z
- exit code: 0
- main before: 45fb07f · main after: 1f90c56
- permission mode: auto

## The agent's report

# Report: note 0217, the seven standing-alone units of CAT 2024 slot 2

All seven units are made and merged to `main`. Each is `"draft"`, with no fact list yet. The 0212 line is on `main` (`grep -c` gave 1).

## 1. Merge and commits
- Merged with merge commit `1f90c56`, and `main` is pushed.
- Branch `work/0217-made-2024-s2-alone`: one commit for each unit (`abbb74e` q05, `ae8ac53` q15, `7762500` q16, `0b3e97d` q17, `03a8ac7` q22, `28f6c35` q23, `9594a16` q24), then `db93f7b` for `BANK_STATUS.md`.

## 2. The units
All are kind 1, our own writing. Words are measured the way the check measures them.

| Unit | Subject (field) | Words vs brief | Likeness | Shared 5-word runs | How sure |
|---|---|---|---|---|---|
| q05-1 | an imagined city's mosquito board (public affairs) | 174 / 168 | 0.138 | 0 | sure |
| q15-1 | firework makers and designers (popular science, made-up town) | 100 / 93 | 0.204 | 0 | sure |
| q22-1 | an invented milliner on hat-making (the arts) | 138 / 147 | 0.166 | 0 | sure |
| q16-1 | puppet shows spreading through an imagined country (history) | 159 / 151 | 0.180 | 0 | sure |
| q17-1 | a waterfall basin grinding boulders to grit (science told as a story) | 138 / 134 | 0.208 | 0 | sure |
| q23-1 | people who talk to themselves (light comment) | 172 / 166 | 0.158 | 0 | sure |
| q24-1 | forest fires of an imagined country (science and public debate) | 100 / 91 | 0.164 | 0 | fairly sure |

- **q24** is "fairly sure", not "sure": the odd sentence could tempt a reader as a closing moral line.
- **First drafts failed the closeness check:** q22 had likeness 0.297 and one shared five-word run; q23 had 0.233. Both were written again whole from the brief, with new sentence shapes.

## 3. Summaries
- **Right choice longest:** in none of q05, q15 or q22. The count over all standing-alone questions with choices was 1 before and is 1 after.
- **Closest wrong choice:**
  - q05: keeps the model, the routine and the hired workers, but moves their work to the wrong time against the main crews (twist).
  - q15: true in every part, but narrows the partners to one group and drops the clash (half right).
  - q22: turns the milliner's account into orders and drops the fear (half right).

## 4. Gaps and odd one out
- **q16:**
  - The "too early" gap breaks a pointer ("those first journeys") from the journeys it means.
  - The "shared theme" gap leaves a bare "They" falling on a group that cannot fit it (they travel on roads that did not exist yet).
  - The "too late" gap comes after the line that needs the group named.
- **q17:**
  - The first gap comes before anything is named.
  - The near gap (right after the boulders go in) fails on a mark a student can point to: the given sentence speaks of a dry summer and a drained basin that only the next line names.
  - The last gap comes after the answer line, whose "that grit" needs the grit named first.
- **q23:**
  - The "too early" gap comes before a label the given sentence points back to.
  - The "shared theme" gap is followed by a line that doubts the study, not a verdict.
  - The "breaks a run" gap parts "the numbers hold up" from the numbers.
  - In all three, the hedge's "that verdict" is left with nothing to soften.
- **q24:**
  - One join rests on a pointing word alone, the brief's limit of 1.
  - The other joins are earned by sense: a cause given for the unease, and a turn against the wish ("Yet").
  - I tried the odd sentence in all five places:
    - first: nothing is set up for it;
    - second: it parts the unease from its cause;
    - third: it parts the wish from the turn against it;
    - fourth: it parts the fact from the pointer that needs it;
    - last: no sentence leads to it.
  - All four traps are kept; each tempting sentence is held in by a tie (the fact the pointer needs, the opener, the link to the resistance, the cause of the unease).

## 5. Subject search
- **Searches:** four rounds by code over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only.
- **Words used:** at least five per subject, for example: mosquito, larva, spray, stagnant, gutter; firework, pyrotechnic, rocket, fuse, sparkle; puppet, marionette, carver, troupe, touring; boulder, gravel, grit, quarry, flint; milliner, hat, bonnet, brim, felt; talk to oneself, aloud, mutter, murmur, self-talk; wildfire, blaze, firebreak, forester, quench.
- **Final subjects:** no hits, or passing ones only (for example "wildfire" once in 2023-slot3/p4; "kettle" twice in study notes).
- **Dropped for real hits:**
  - dogs: 2024-slot2/p2, the parent's own paper, 12 hits; also 2018-slot1/p4, 11
  - calendar: a made set, 24
  - sand and pebbles: made units, 20 and 8
  - cooking: the 2024-slot2 paper, and study notes 30
  - glass: a made set, 9
  - doodling: a past question, 3
  - damp and mould: made units
  - rats: 2024-slot1/p4 and q21
  - post and letters: made units
  - wine: a made set, 52
  - tea: 2021-slot1/p2, 45
  - earthquakes: 2019-slot2/p2
- **Passing words swapped:** "spice", in a rewrite, hit the 2024-slot2 paper (p4, 31), so I took it out. I also swapped "department store", a passing hit.

## 6. Where rule 6 bit
- **Invented, and said to be:** the city, its board and the board's survey (q05); the town (q15); the milliner (q22); the country (q16); the valley and the keeper (q17); the town, the institute and its study with its 400 people (q23); the country (q24).
- **Count:** 7 cases set as made up, each said to be in the text. 4 claims left out or said less: "every summer's" was dropped; the q15 clashes stay inside the made-up town; the foresters' resistance stays inside the made-up country; "whenever they speak in public" was cut from q24.
- **Real-world claims kept:** that mosquitoes lay eggs in still water, that some fish eat their young, that drained ponds lose frogs, that swirling water grinds stone, and that neither weather alone nor fuel alone makes a great fire. I am sure of each. A fresh session should still check them.

## 7. Hard traps
- 0 traps were hard to keep from the brief alone.
- 1 brief line I could not fully follow: brief q16, field `joins`, "the line trails off where the text was cut". I closed the opener with "…" and did not guess the parent.

## 8. Blindness
I opened nothing rule 2 forbids: no past passage or question, no `passages/` or `questions/` record, nothing in `past_papers/`, `checks/` or `study/notes/`, and no other brief. My search script read those folders by code and printed ids and counts only. No program printed a sentence of a past paper.

## 9. Checks
- **Tests:** 500 passed before, 500 after.
- **At the start and at the end, all passed:** `npm ci`, `npm run types`, `check-made.ts` (exit 0), `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts`, `check-copy.ts`.
- **`made-blind.ts --draft`:** ran, and its sheet holds all seven new questions (found by their own words). The sheet is in scratch, not in the repo.
- **`made-active.ts --dry`:** changes no file.
- **`git diff main`:** shows only the seven unit folders and `BANK_STATUS.md`.
- **Failing runs:** only the two first drafts that failed `check-made.ts` closeness (q22, q23), named in section 2. No test failed.
- **Not run:** blind readings and fact lists; later notes do those.

## Not done, and what I need
Nothing is left undone from this note. Next, each of the seven units needs a fact list from a fresh session, then two blind readings.
