# Report on 0119-the-two-made-sets-made-again.md

- started: 2026-12-18T05:53:02Z
- finished: 2026-12-18T06:02:37Z
- exit code: 0
- main before: 3346ed8 · main after: 3ed11b6
- permission mode: auto

## The agent's report

# Report on note 0119: the two made reading sets made again as `-3`

## 1. What happened
The work is merged into `main` with a merge commit (3ed11b6), and both `main` and `work/0119-made-sets-again` are pushed. Before starting I checked that `made/RULES.md` on `main` has a `"make again"` line. It does, so I went ahead. The commits:
- 0c51ccb: takes out the two `-2` sets (2 passages and 8 questions, 34 files).
- 6049ae4: adds `made-2025-s1-p1-3` with `q02-3` to `q05-3`.
- 8c22dc0: adds `made-2025-s2-p1-3` with `q01-3` to `q04-3`.
- 7a73e89: changes `made/RULES.md`.
- a8e3f79: adds one counts-only line to `BANK_STATUS.md`.

All eight questions are `"draft"`, made `"written by AI"`, note `0119`, version 1, with no `facts` list yet.

## 2. The two sets

**Set 1 (`made-2025-s1-p1-3`)**
- **Subject:** kept (eighteenth-century longitude: astronomers against clockmakers).
- **Size and closeness:** 555 words in 4 paragraphs (the brief says 517). Likeness to the parent is 0.194, with 0 shared five-word runs.
- **The doubted claims of the `-2` list:**
  - **Claim 17** (the coffee-house lecturers and the public's taste for scandal) is left out. It is replaced by a side theme I am sure of: the problem as a byword for the impossible, and the people who promised to solve it as a stock target of satire. The wrong choices of questions 1 and 3 that leaned on the onlookers are written afresh.
  - **Claim 23** ("dead" short for "deduced") is left out. That wrong choice of question 4 is written afresh, plain and of like length.
  - **Claim 24** (dead reckoning "kept hidden") is left out with it.
- **The questions** (all four of them, I am sure of the answer; the right choice is the longest in none):

| Question | Right choice in place | Longest? |
|---|---|---|
| q02-3 | 2 | no |
| q03-3 | 3 | no |
| q04-3 | 2 | no |
| q05-3 | 2 | no |

**Set 2 (`made-2025-s2-p1-3`)**
- **Subject:** kept (the ghost plant, a plant with no green).
- **Size and closeness:** 544 words in 5 paragraphs (the brief says 519). Likeness to the parent is 0.178, with 0 shared five-word runs.
- **The doubted claim of the `-2` list:**
  - **Claim 21** (the plant lives "in the arms of the forest's rotters") is left out. The text now says that fungi of other kinds, with bacteria, do the rotting in the litter where the plant stands.
  - Question 4 rested on that claim, so it is written afresh. Its right choice is now a guard against rotting in the damp litter.
- **The questions** (all four of them, I am sure of the answer; the right choice is the longest in none):

| Question | Right choice in place | Longest? |
|---|---|---|
| q01-3 | 1 | no |
| q02-3 | 4 | no |
| q03-3 | 1 | no |
| q04-3 | 2 | no |

In each set the brief's features and traps are kept, and each wrong choice keeps the place and fault of its parent's trap. One part of one trap was dropped: the brief's trap for the old idiom in set 1, question 4 (parent choice 3) is "read it as a shortened form of another word". Any such choice would state the origin of a word as fact, which is the kind of claim the old list doubted. The new choice misreads the idiom from the text alone instead.

## 3. Further claims left out or said less
Beyond the doubted ones, 12 claims were left out or said less: 8 in set 1 and 4 in set 2. The remaining wrong choices that state something false are false only for the reason they are wrong, and the passage states the true thing. By the supervisor's ruling, those are not listed.

## 4. `made/RULES.md`
The file now has 82 lines, 47 of them rules.
- **Line edited:** the `done` values are now "`kept`, `cut`, `said less` or `"make again"`".
- **Line edited:** what `check-made.ts` fails now includes a true claim marked `"make again"`, and a validated or active unit holding a `"make again"` claim. It also prints the draft units that hold one.
- **Line added:** a wrong choice whose false claim is the very reason it is wrong (the passage saying the true thing) is allowed and not listed. Any other false or doubtful claim in a choice is listed. (the supervisor, note 0119, the owner's to overrule)
- **Line added:** a unit made again gets a new id, a new fact list and two new blind readings. It may keep its subject and any part that rested on no doubted claim. (the supervisor, note 0119, the owner's to overrule)

## 5. What I opened
I opened nothing that rule 2 forbids. That means no past passage or question, nothing in `passages/` or `questions/`, nothing in `past_papers/`, and nothing in `study/notes/`. No program printed a sentence of a past paper to me. From `checks/made/` I read only the agree and sure fields of the two readers' files, not the readers' whys.

## 6. Tests and checks
- **Tests:** 445 passed before and 445 after. There was no failing run.
- **Checks, before and after**, all ended with 0:
  - `npm run types`
  - `check-made.ts`, which runs the closeness check. It names no `-3` id among the units to be made again; it names only `q11-3`, `q16-2` and `q19-3`.
  - `check-notes.ts`
  - `lists.ts --check`
  - `pastpapers/check.ts`
  - `check-copy.ts`
- **`made-blind.ts`:** runs, and its sheet holds 24 items, including all eight `-3` questions (checked by code).
- **Files changed:** `git diff main --stat` shows only rule 9's files.
- **Not run:** `check-records.ts`, which this note does not name.

## Not done, and what I need
- **Not done (by design):** no fact list and no blind readings for the two `-3` sets yet. Later notes do those.
- **Needed:** nothing. No decision is waiting on the owner.
