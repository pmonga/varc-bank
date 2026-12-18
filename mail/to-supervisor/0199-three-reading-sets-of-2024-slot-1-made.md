# Report on 0199-three-reading-sets-of-2024-slot-1-made.md

- started: 2026-12-18T13:49:37Z
- finished: 2026-12-18T14:10:37Z
- exit code: 0
- main before: 6db1a33 · main after: 5682c1b
- permission mode: auto

## The agent's report

# Report on note 0199: the three reading sets of CAT 2024 slot 1

## 1. Merged
The three sets are made and merged to `main` with a merge commit, and `main` is pushed. 0196 is on `main` (`grep -c` gives 1). Branch `work/0199-made-2024-s1-sets`. Commits:
- `3ff7d40`: set p1
- `3ae2b91`: set p3
- `2a4d6ff`: set p4
- `422ada7`: `BANK_STATUS.md`
- `5682c1b`: the merge

All 51 new files are `"draft"`, with no facts list yet.

## 2. The sets
| Set | Subject | Field | Words (brief) | Paragraphs (brief) | Likeness | Shared five-word runs |
|---|---|---|---|---|---|---|
| `made-2024-s1-p1-1` | small "company play" theatre against the crated "kit show", in an invented country | theatre | 545 (505) | 7 (7) | 0.172 | 0 |
| `made-2024-s1-p3-1` | demography at an invented university | social science | 542 (507) | 5 (5) | 0.180 | 0 |
| `made-2024-s1-p4-1` | an invented valley's old rye ferment, nearly lost to packet yeast | popular science of bread and ferments | 482 (467) | 8 (8) | 0.155 | 0 |

How sure I am:
- **p3 and p4:** sure.
- **p1:** sure, with one soft spot. In `q08-1`, two of the stated causes are given as "buyers who helped this revival along", not as causes in so many words. The brief's traps need it that way.

## 3. Each question
"Right longest" means the right choice is its question's longest. It is 1 of 4 in p1, 0 of 4 in p3 and 0 of 4 in p4.

| Question | Kind | Right longest | Closest wrong choice's fault |
|---|---|---|---|
| q05-1 | inference | no | half right: closed doors, said only of the old form |
| q06-1 | author-agrees | no | twist: fresh thinking made built-in, which the close denies |
| q07-1 | fact-stated | yes (a tie) | twist: "slow to retrain" turned into "unwilling" |
| q08-1 | fact-stated (EXCEPT) | no | true but not asked: a cause stated in a different paragraph |
| q15-1 | meaning-in-context | no | outside the text: adds no care for others |
| q16-1 | tone | no | twist: the writer set against the borrowing |
| q17-1 | fact-stated | no | twist: the right go-betweens, given small weight |
| q18-1 | purpose-of-part | no | twist: both directions, the wrong way round |
| q20-1 | fact-stated | no | twist: cause and effect turned round |
| q21-1 | fact-stated (NOT) | no | true but not asked: a superlative put as a fair comparison |
| q22-1 | meaning-in-context | no | twist: the measure placed where the remnant already was |
| q23-1 | main-idea | no | twist: lost for good, and the revival dropped |

## 4. Subject search
The search was by code over `passages/`, `questions/`, `study/notes/` and `made/`. It printed ids and counts only.

**Kept, with no hits or only passing ones:**
- **p1:** theatre 5 places, playwright 0, troupe 0, playhouse 0, touring 1, rehearsal 2, actors 10, drama 8. These are passing; I avoided the word "drama".
- **p3:** demograph 2, life table 0, death rate 0, cohort 1, census 1, fertility 2. "population" is in 41 places, but it is a general word and the passage does not use it.
- **p4:** yeast 0, ferment 0, sourdough 0, rye 0, starter 0, bread 6 (passing), dough 1, bakery 1.

**Dropped for real hits:**
- language (95 places, several heavy)
- law (61; one past passage is about law)
- politics (77)
- geography (21; one past passage holds the word 37 times)
- archaeology (16)
- military and war (29)
- crime (24)
- tourism (8; one past set)
- religion (24)
- sociology (10)

## 5. Where rule 6 bit (6 places)
- Each of the three sets is placed in an invented country, university or valley, so its dates, names, quotations and numbers are invented whole (3 places).
- p3: "demography has done better" became "the department has done better", so it claims nothing of the real field.
- p4: I took out "the science of its bread is not [invented]". It would have made the made-up spoiling of the old ferment by packet yeast a real-world claim I am not sure of.
- p4, q23-1: one wrong choice is kept inside the invented region, so it states nothing of real mountain valleys.

## 6. How rule 7 was met
- **q21-1:**
  - The text limits the superlative to "the nine ferments the valley's bakers kept". The right choice says "of all bread ferments anywhere", a plain stretch.
  - The loose wrong choice is now a fair comparison with "the valley's other ferments". It keeps the trait in the valley and the cellar, as the text gives it.
  - No wrong choice moves a trait to another place.
- **q16-1:**
  - The mocking is plain in the line itself ("without a shot", "cap in hand").
  - The sympathy choice and the contempt choice fail because the paragraph never speaks of foreseeing a decline or of a crisis.
  - The disapproval choice fails on "the borrowing has served them well" in the same paragraph, and on "such doubt is welcome" in the next.
- **Stated purpose:** p3's first paragraph states its point in its last sentence, and the right choice of q18-1 carries it.

## 7. Traps hard to keep from the brief alone (3)
- **p1, q08-1:** the buyers had to read as causes for the answer to be sure, yet be "not in so many words" causes. I used "helped this revival along".
- **p4, q22-1:** the coined word had to be the reverse of a familiar word by its first part. I used "outroads", against "inroads".
- **p4, q21-1:** the loose but fair wrong choice risked reading as unfaithful, so I reworded it to a plain comparison.

No brief line needed the parent to follow.

## 8. What I opened
I opened only the three briefs, `made/RULES.md`, `made-2025-s2-p4-1` with its questions, the code, and my earlier scratch scripts, which I read and did not run. I did not open `study/skills.md`, `study/knowledge.md`, `study/kinds.md` or the design copy; the skill and knowledge ids came from the briefs. I opened nothing that rule 2 forbids: no past passage or question, no `past_papers/`, no `checks/`, no `study/notes/`. No program printed a sentence of a past paper to me.

## 9. Tests and checks
**Before** (start gate):
- `npm ci`, `npm run types`: 0
- `npm test`: 500 passed
- check-made, check-notes, lists --check, check, check-copy: all 0

**After:**
- `npm run types`: 0
- `npm test`: 500 of 500, exit 0, no failing run
- `check-made.ts`: 0, after two stock stems were rewritten; one earlier run failed the eight-word rule on q05-1 and q06-1, and one on q23-1, before those stems were mended
- check-notes, lists --check, check, check-copy: all 0
- `made-blind.ts --draft`: runs; its sheet holds 3 sets and 12 items, kept in `scratch-0199/` and not in the repo
- `made-active.ts --dry`: nothing to write, no file changed
- `git diff main --stat`: 52 files, only the 51 new made files and `BANK_STATUS.md`

Not run: the past records' check, `check-records --solved`, which the note does not name.

**What I need:** nothing. Next comes the fact lists of the three sets by a fresh session, then two blind readings.
