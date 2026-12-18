# Report on 0158-four-reading-sets-of-2025-slot-3-made.md

- started: 2026-12-18T09:40:00Z
- finished: 2026-12-18T10:04:49Z
- exit code: 0
- main before: 67ff617 · main after: 65fd9bd
- permission mode: auto

## The agent's report

# Report on note 0158: the four reading sets of CAT 2025 slot 3, made from their briefs

## 1. What happened
The four sets are made, merged to `main` with a merge commit, and pushed. All 20 records are `draft`, with no facts list yet. 0152 is on `main`, so the note could go ahead.

The commits on `work/0158-made-2025-s3-sets`:
- `3284688`: p1 set
- `8692986`: p2 set
- `b3bae97`: p3 set
- `e8e6daf`: p4 set
- `3517afc`: `BANK_STATUS.md`
- `65fd9bd`: the merge

## 2. The sets

| Set | Subject (field) | Words / paragraphs (brief) | Likeness, shared 5-word runs | How sure |
|---|---|---|---|---|
| `made-2025-s3-p1-1` | two ways of walking: the stroll and the walk with somewhere to be (humanities) | 540/4 (504/4) | 0.182, 0 | sure |
| `made-2025-s3-p2-1` | judging wine by a fixed written scheme, with calendars set beside it (philosophy) | 545/5 (498/5) | 0.174, 0 | fairly sure; see q10-1 and q13-1 below |
| `made-2025-s3-p3-1` | who may name the streets of an invented city (history) | 526/4 (499/4) | 0.199, 0 | sure |
| `made-2025-s3-p4-1` | an invented republic's long drive of mountain expeditions (history) | 539/4 (492/4) | 0.173, 0 | sure |

- All four are within a tenth of the brief's words, with the brief's paragraphs.
- p3's first passage shared one five-word run with its parent (likeness 0.218). By rule 10 I wrote all of it again from the brief, not word by word.

## 3. The questions
"Right longest" means the right choice is the longest by words; a tie counts.

| Question | Kind | Right longest | Closest wrong choice's fault |
|---|---|---|---|
| q02-1 | inference | no | too strong: reads "no fixed order" as "no rules" |
| q03-1 | fact-stated | no | half right: a true pairing plus a claim not made |
| q04-1 | fact-stated | no | twist: the aim the walkers gave up |
| q05-1 | strengthen-weaken | no | twist: denies the stroll's place in daily life |
| q10-1 | meaning-in-context | no | half right: the classic opposite label, the school's test in its last clause |
| q11-1 | main-idea | no | twist: opens like the passage, then turns it round |
| q12-1 | assumption | no | too strong: no overlap between kinds of wine |
| q13-1 | inference | no | true but not what is asked: the passage's merits in new words |
| q17-1 | inference | no | twist: the old ordinance's aim pinned on the draft |
| q18-1 | strengthen-weaken | no | twist: makes the residents the cause of the loss |
| q19-1 | fact-stated | no | true but not what is asked: two debates far apart in the text |
| q20-1 | fact-stated | no | true but not what is asked: a change already begun |
| q21-1 | main-idea | yes | half right: two key phrases, then a passing cause |
| q22-1 | purpose-of-part | no | twist: an adjective moved from the expeditions to their leaders |
| q23-1 | meaning-in-context | not counted (all four choices tie) | half right: the first word is near the sense |
| q24-1 | inference | no | true but not what is asked: the slowing against the climbing that goes on |

Right longest by set: p1 0, p2 0, p3 0, p4 1.

## 4. The search
I searched `passages/`, `questions/`, `study/notes/` and `made/` by code, printing ids and counts only.

**p1 (walking):**
- No hits: stroll, saunter, flâneur, pedestrian, pavement, errand, loiter, desire path.
- Passing hits: walk (14 places, 43 hits, at most 5 in one place) and wander (5 places, 8 hits).
- Dropped first: clock time (clock: 14 places, 131 hits; `passages/2021-slot3/p1` 34, `2021-slot3` q02–q04, `questions/2019-slot2/q19` 13, `made-2025-s1-p1-3` 22).
- The commuter was dropped too (`questions/2022-slot1/q11`, 20 hits).

**p2 (wine and calendars):**
- No hits: vineyard, cork, taster, sommelier, calendar.
- Passing hits: wine (3 places, 5 hits), palate 1, tasting 1, grape (1 place, 2 hits), lunar (4 places, 10 hits), leap (5 places, 9 hits). Solar has 7 hits in each of `passages/2018-slot2/p1` and `questions/2023-slot3/q21`; I use the word once.
- I left out the word "moon" (`passages/2018-slot2/p1`, 21 hits).
- Dropped:
  - translation: `2018-slot1/q04` 18, `2017-slot1/q28` 14, `passages/2023-slot2/p3` 9
  - verse: poetry, `questions/2024-slot3/q18` 20
  - sport judging: sport, `2017-slot1/p5` 8 and `2018-slot2/q18` 11; referee, `2024-slot2/p1` 10
  - maps as the field set beside: cartograph, `questions/2024-slot1/q09` 5
- Physics (6 hits) and "foundational" (4 hits) appear in `passages/2025-slot3/p2`, so I used neither.

**p3 (street names):**
- No hits: street name, toponym, plaque.
- Passing hits: postal 1, renam (2 places, 4 hits), naming (at most 2 in a place), street (at most 5 in a past place; 10 in `made-2025-s2-p4-1`).
- Dropped: street music (music: `passages/2022-slot2/p4` 52, `passages/2025-slot1/p3` 45; song: `questions/2018-slot2/q01` 27).

**p4 (expeditions):**
- No hits: expedition, mountaineer, porter, ascent, base camp, sledge.
- Passing hits: climb (7 places, 15 hits, at most 3 each), summit 1, peak (6 places, 12 hits), glacier 2, explorer (at most 6 in one place).

## 5. Where rule 6 bit
- **Set as a supposition (3 places):** the city in p3 and the republic in p4 are said in the text to be invented; the name of the wine school in p2 is offered as "what may be called".
- **Left out or said less (5 places):**
  - p2's opening line now claims less than "few quarrels are as old".
  - "By a fixed rule" is cut from the calendars, since some calendars go by sighting.
  - "In centuries of argument" is cut.
  - In p1, tracks are paved over "sometimes", not "often".
  - "Twenty steps" became "a few steps".

## 6. q10-1 and its `parent_doubt`
- The school's test, as the passage glosses it: a wine is good to the degree that it is free of faults.
- The right choice rates each bottle by what it offers and keeps only a note of plain faults. That turns plainly from the test, while keeping one part of the school's concern.
- The nearest wrong choice opens with the stance usually set against the school, as the brief's trap asks. But its last clause ranks wines by how few faults they show, which plainly fails.
- The other two wrong choices wear other labels but still apply the test.
- The right choice also carries a label of its own, from a school the passage names, so the answer turns on each choice's test, not on its label.
- **For the supervisor:** the trap's label is the classic opposite by design, since the brief's trap and its doubt pull against each other there. This is the question to watch in the blind readings.
- q13-1 is my second least sure: one wrong choice leans on "may be similar" to mean the theories share one structure.

## 7. Traps that were hard to keep from the brief alone (6)
- **q20-1:** "what the ruling body already holds" is not a reform at all. Under a "not yet made" stem it could pass as right, so the stem asks which reform the assembly still awaits.
- **q10-1:** the pull between the trap and the `parent_doubt`, as in section 6.
- **q05-1 and q18-1:** the briefs' steps name choices by the parent's places ("test the first"). I wrote them by content instead. My own first q05-1 named places; I fixed it before anything was pushed.
- **q19-1:** to keep the two debates far apart, I had to put the old one in the last paragraph.
- **q21-1:** each paragraph needed a striking phrase written in for the question to use.
- **q24-1:** the deaths could not be split by the size of a party, or the unsupported choice would look supported.

No brief line needed the parent. One brief was unclear: in `2025-s3-p2`, the features spread five steps over five paragraphs, but the q13 trap puts the warning in the second paragraph. I put the doubt and the warning together in the second.

## 8. What I opened
I opened nothing rule 2 forbids. I read:
- the four briefs, `made/RULES.md`, and section 6 of the design copy;
- the code: `made.ts`, the headers of `check-made.ts` and `made-blind.ts`, and the one `wordCount` line of `records.ts`;
- the shape unit `made-2025-s2-p4-1` with `q18-1`, and their first version in git.

Two things beyond the note's list of what I open:
- I printed the `subject` field of the six earlier made passages, to keep the subjects apart.
- I did not open `study/skills.md`, `knowledge.md` or `kinds.md`.

No program printed a sentence of a past paper.

## 9. Tests and checks
- **Tests:** 495 passed before and 495 after, with `npm test`'s own exit code 0 both times.
- **The gate, all ending with 0:**
  - `npm run types`
  - `check-made.ts`
  - `made-blind.ts --draft`: its sheet holds 17 items, the 16 new questions plus the standing-alone `made-2025-s2-q23-3`; not saved in the repo
  - `check-notes.ts`
  - `lists.ts --check`
  - `check.ts` and `check-copy.ts`
- The start gate (`npm ci` too) passed with no failing run.
- `git diff main --stat` showed 69 files: the 68 new made files and `BANK_STATUS.md`.
- **Failed while drafting, all mended before commit:**
  - three stems shared eight-word runs with past questions;
  - the right choice was longest too often in p1, p2 and p3;
  - p2 and p4 were over length;
  - p4's word count was off by one;
  - p3 shared one run with its parent.
- **Not run:** the per-paper loop of `check-records` (the note did not name it).

## Not done, and what is needed
- Nothing of the note is left undone.
- Next come the facts lists, by a fresh session; then the blind readings; then the four questions that stand alone.
- I need no decision from the owner. q10-1 needs a close look in the blind readings.
