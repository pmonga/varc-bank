# Report on 0118-three-reading-sets-of-2025-slot-1-made.md

- started: 2026-12-18T05:36:37Z
- finished: 2026-12-18T05:52:58Z
- exit code: 0
- main before: 1b600ec · main after: 3346ed8
- permission mode: auto

## The agent's report

## Report: note 0118, three reading sets of 2025 slot 1

**1. Merged.** All three sets are on `main` and pushed, with a merge commit (`3346ed8`). Branch `work/0118-made-2025-s1-p2-p4`, four commits:
- `dcba826` set p2-1
- `9d61d65` set p3-1
- `601cf45` set p4-1
- `3496d6c` `BANK_STATUS.md` (one line, counts only)

Before I started, I confirmed `made/RULES.md` has the "make again" line and that the briefs of p2, p3 and p4 are in `made/briefs/`.

**2. The sets.** All three are `"draft"` and have no fact list yet. Every question is "sure". Answer places were set by `made.ts`.

**`made-2025-s1-p2-1`**: whether pupils who fall behind should repeat a school year (education research, a social science). 505 words against the brief's 509. Likeness 0.167, 0 shared five-word runs.
- q06-1, main-idea: place 2, not the longest. Closest wrong choice: 4, which puts the first half exactly and then wrongly says friendships are left out. Following the `parent_doubt`, the right summary covers both halves.
- q07-1, meaning-in-context: place 4, not the longest. Closest: 3, whose stated aim is the reverse word for word but whose acts are not.
- q08-1, purpose-of-part: place 2, **the longest**. Closest: 3, the same claim with its limits dropped.
- q09-1, inference: place 4, not the longest. Closest: 2, true to the passage but it is the next channel.

**`made-2025-s1-p3-1`**: a defence of welded metal sculpture (visual art). 513 words against 486. Likeness 0.177, 0 shared runs.
- q12-1, main-idea: place 4, not the longest. Closest: 3, which names only the first paragraph's contrast.
- q13-1, purpose-of-part: place 2, not the longest. Closest: 3, the same link but with the barrier made permanent.
- q14-1, purpose-of-part (asks for the exception): place 2, not the longest. Closest: 1; the passage implies it rather than saying it.
- q15-1, meaning-in-context: place 1, **the longest by a tie** (all four choices are single words). Closest: 4, which looks like part of the French phrase.

**`made-2025-s1-p4-1`**: storms on the sun and power grids (space science). 570 words against 531, which is 7.3% over. Likeness 0.146, 0 shared runs.
- q20-1, inference (asks for the exception): place 3, not the longest. Closest: 2, a remedy the passage never names but which follows from it.
- q21-1, main-idea: place 1, **the longest** (64 words against the next at 57). Closest: 2, which holds the passage's term and case but confines the idea to one field.
- q22-1, strengthen-weaken: place 1, not the longest. Closest: 3, set in an active region, but it weakens the claim.
- q23-1, assumption: place 4, not the longest. Closest: 2, which starts on neighbours and then denies the link.

**3. Search words.** All searches were by code over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only.
- **Set p2.** No hits: repeat a year, repeated year, social promotion, grade retention, classmate, dropout, leaving school, early school, readiness. Passing hits:
  - held back: 4 hits in 3 records
  - hold…back: 9 in 9
  - retention: 2 in 1
  - retain: 11 in 8
  - pupil: 3 in 2
  - school year: 1 in 1

  One heavier hit: "teacher" has 32 hits in 9 records, 19 of them in `passages/2018-slot2/p5`. That word is general, and the subject's own words have no hits.
- **Set p3.** No hits: sculpt, weld, kinetic, Calder, Tolstoy, Gabo, Moore, David Smith, torch, truth to material, plinth, hors s, choreograph. Passing hit: steel, 8 hits in 2 records. I dropped architecture as the subject because "architectur" has 5 hits in 3 records, 3 of them in `passages/2025-slot2/p4`.
- **Set p4.** No hits: flare, sunspot, geomagnetic, power grid, blackout, aurora, outage, Quebec, generator, transformer, space weather, Halloween, active region, flood insurance. Passing hits:
  - magnetic: 12 hits in 5 records
  - storm: 52 in 10 (21 of them in `questions/2017-slot1/q07`, which is weather)
  - solar: 33 in 9 (I did not use the word)

  I dropped earthquakes as the subject: "earthquake" and "aftershock" hit the parent's own records, `passages/2025-slot1/p4` and `questions/2025-slot1/q22`.

**4. Where rule 5 bit.**
- **Suppositions: 2.** In p4, the phone alert and the town are plainly supposed. The four cases in q07-1 are generic and made up.
- **Facts left out or said less: 8.** No named studies, years or figures in p2. The early-leaving link in p2 is given with its cause "disputed". The 1920 manifesto in p3 is paraphrased, not quoted. The sculptor's training is left out of p3. In p4, the Quebec figures become "millions" and "hours", the 2003 effects on flight routes are left out, the flood-insurance studies have no figures, and one choice of q22-1 now says "one long stretch of years".
- **For the fact session:** choice 2 of q22-1 reports the reverse of the real 2017 event. Saying the reverse is the very reason it is wrong, and the stem says "if it were found". I kept it under the rule's exception, but whoever writes the fact list should judge it.

**5. Traps hard to keep from the brief alone: 4.**
- **q22-1, choice 2.** The brief wants a choice that turns round one of the passage's own cases. Its cases are real, so the choice must state something false of the world (see point 4).
- **q14-1, choice 1.** The brief's trap is that the text speaks of coming closer, not of classing. My first paragraph comes near to classing the work outright, so this trap is weaker than the parent's.
- **q23-1, right choice.** The brief's right choice includes "and to others", so mine includes neighbours. A strict reader might call that part not needed.
- **q15-1.** With single-word choices the right one ties as longest, which uses up the set's one allowance.

**6.** I opened nothing that rule 2 forbids: no past passage or question, nothing in `passages/` or `questions/`, `past_papers/`, `checks/` or `study/notes/`. I read only the three briefs, `made/RULES.md`, the code, and the records of `made-2025-s1-p1-2` and q02-2 for their shape. My search script read those folders but printed counts only. The eight-word fix printed only my own phrases: four stems had matched stock stems and were reworded. No program printed a past sentence to me.

**7. Checks.**
- **Tests:** 445 passed before and 445 after. No failing run at any point.
- **Before:** `npm ci`, `npm run types`, check-made, check-notes, lists --check, check and check-copy all ended with 0.
- **After:**
  - types: 0
  - check-made: 0, with the closeness check
  - made-blind: runs, and its sheet holds the 12 new questions (5 sets, 4 standing alone)
  - check-notes: 0
  - lists --check: 0
  - check: 0
  - check-copy: 0
- **Diff:** `git diff main --stat` shows 52 files: the 51 made files and `BANK_STATUS.md`.
- **Not run:** `check-records`, because the note did not name it.

**Not done, as the note says:** the fact lists (a fresh session) and the two blind readings, both in later notes.

**What I need:** nothing to go on. The fact session should look at q22-1 choice 2 (point 4).
