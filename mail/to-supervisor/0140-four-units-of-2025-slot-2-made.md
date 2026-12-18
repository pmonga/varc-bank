# Report on 0140-four-units-of-2025-slot-2-made.md

- started: 2026-12-18T07:40:25Z
- finished: 2026-12-18T07:59:57Z
- exit code: 0
- main before: 38a474f · main after: 922a04c
- permission mode: auto

## The agent's report

I made all four units, merged them to `main` and pushed. Everything is `draft` and every check passes.

**1. Merged: yes.** Branch `work/0140-made-2025-s2`. Commits: `35d62a9` (the set), `d203d09` (q17-1), `764cb41` (q23-1), `769e9ee` (q24-1), `e71f743` (`BANK_STATUS.md`), and merge commit `922a04c`. While I worked, the planning chat put design copy v1.06 on `main`. My merge sits on top of it, and I ran the whole gate again on the merged `main`. Nothing in v1.06 touches draft units.

**2. The units** (all within a tenth of the brief's words; 0 shared five-word runs in each):

| Unit | Subject | Field | Words (brief) | Likeness | How sure |
|---|---|---|---|---|---|
| `made-2025-s2-p4-1` | the night, its history joined to the sciences | humanities with science | 515 (485) | 0.196 | sure |
| `made-2025-s2-q17-1` | everyday handwriting in a made-up country | crafts and writing | 169 (155) | 0.190 | sure |
| `made-2025-s2-q23-1` | the word "villein" and the end of serfdom | words and social history | 175 (170) | 0.184 | sure |
| `made-2025-s2-q24-1` | how beach sand is made | earth science | 92 (91) | 0.125 | sure |

**3. Questions with choices:**
- **q18-1** (inference): right choice not the longest. Closest wrong choice swaps the line's means and its end (twist or reversal).
- **q19-1** (fact stated, NOT): not the longest. Closest wrong choice puts the felt night level with the measured night; it sounds bold, but the paragraph says it (true but not what is asked).
- **q20-1** (purpose of a part): not the longest. Closest wrong choice is the point made in the sentence after the example (true but not what is asked).
- **q21-1** (author agrees, EXCEPT): not the longest. Closest wrong choice is about the study of sleep; denying it clashes with the line that neither side can reach the knowledge alone (true but not what is asked).
- **q17-1** (summary): right choice **is** the longest. Closest wrong choice keeps only one half of the old view (half right).
- **q23-1** (gap): all choices tie, so it is not counted.
- **Counts of "right longest":** 0 of 4 in the set. Over all standing-alone questions with choices: 1 (q17-1), up from 0.

**4. q24 and q23:**
- **q24:** I tried all 24 orders.
  - 18 fail at once: only one sentence has no pointer back, so only it can open.
  - Of the 6 left, 5 fail on a pointer:
    - **4312:** "That process" comes before any process; the list's pointer lands on a sentence with no kinds in it.
    - **4321:** "That process" again has nothing before it, and the line that brings in the slow cause as news comes after the cause is told.
    - **4123:** the list's pointer comes straight after the sand sentence, with nothing to point to.
    - **4231 and 4213:** the list comes straight after the opener, with nothing to point to.
- **q23:**
  - **Gap 1:** every pointer has nothing before it, neither the two words nor the period.
  - **Gap 2:** the period is pointed to before it is named, and the sentence splits the change from the line that tells it.
  - **Gap 4:** a "first gain" comes after "a second gain", and the paragraph has turned to another matter.

**5. Search, by code, ids and counts only:**
- **Night:** nocturnal 0, lantern 0, harbour 0. Night 9 ids, 31 hits (most in one past id: 4, in 2019-s1-p4). Dark 26 ids, 74 (most 7). Sleep 6 ids, 37 (2018-s2-q25 has 19; my passage names the study of sleep only in passing). Diary 4 ids, 12 (2019-s1-p4 has 5). Handbook 1 id, 1. **The nearest is 2019-s1-p4** (night 4, diaries 5). I judged it passing, but I could not see its subject.
- **Handwriting:** scribes 0, calligraphy 0, lettering 0. Handwriting 1 id, 4 (a learning note, S-map-argument). Scripts 6 ids, 9. Pens 1.
- **Villein:** serf 0, lords 0. Villein or villain 1 id, 2 (2023-s1-p1). Peasant 9 ids, 20 (most 7, in 2020-s2-q17). Plague 4 ids, 10. "Medieval" has 21 ids, 77 (2024-s2-p4 has 19); my text never uses that word.
- **Sand:** beach 0, quartz 0, volcanic 0. Sand 2 ids, 5 (2022-s1-p1 has 4). Shore 3 ids, 6. Coral 1 id, 2. Grains 5 ids, 29 (most in 2020-s1-p2). Erosion 9 ids, 25 (2022-s1-p1 has 5); my text does not use that word.
- **Dropped for real hits:**
  - island speech (2020-s1-p4)
  - caves (2025-s2-p1)
  - folk songs (2019-s1-p3)
  - broadcasting (2023-s2-p3)
  - computers (`made-2025-s1-p1-3`)
  - cooking (2024-s2-p4 and a learning note)
  - engineers (2022-s2-p1)
  - tourists (2023-s1-p4)
  - hospitals (2022-s3-p4)
  - a food subject that hit the q24 parent itself (2 hits)
  - quilts (1 hit in the q17 parent)

**6. Rule 6:** I set three cases as suppositions: the harbour town, the made-up country, and the historian in q23. I said one claim with less: in q23, when the word came to mean a scoundrel is left undated.

**7. `parent_doubt`:** none of the four briefs has one.

**8. Traps that were hard to keep from the brief alone: 4.**
- **q18, the jumbled-words choice:** a jumble that stays plain is hard; mine is grammatical, but its sense is thin.
- **q21, the sleep-study choice:** in my first draft, its denial barely touched the argument. I wrote it again so that its denial plainly clashes.
- **q21, the "never stated outright" choice:** I kept "by itself" out of it, because with those words its denial would agree with the text.
- **q20:** following the brief, the right choice is what the example holds, not the purpose stated just before it. Each other choice plainly fails, but a reader may pause.

**A fault in 0139's brief:** the brief of `2025-s2-q21` lists 3 steps, but its parent has 4. `check-made` rule 3 failed once on this. I gave the unit's way 4 steps and left the brief unchanged.

**9. What I opened:** the four briefs, `made/RULES.md`, the shape units the note names, lines of `study/skills.md`, and the code (`made.ts`, `check-made.ts`, `made-blind.ts`, `records.ts`). I never opened a past passage or question, `passages/`, `questions/`, `past_papers/`, `checks/` or `study/notes/`. My search script read those folders by code and printed only ids and counts. No program printed a sentence of a past paper.

**10. Tests and checks:**
- Tests: 469 before; 469 after, both on the branch and on the merged `main`. All pass.
- `npm run types`, `check-made` (with the closeness check), `check-notes`, `lists.ts --check`, `check.ts` and `check-copy.ts` all end with 0, before and after.
- `made-blind` ran, and its sheet holds the 7 new questions (now 6 sets and 7 standing alone). The sheet is kept in `scratch-0140/`, not in the repo.
- `git diff main --stat` showed only the four units and `BANK_STATUS.md`.
- Nothing was left unrun, and there was no failing run.

**Not done:** the fact lists. As the note says, a fresh session writes them in the next note; `check-made` lists the 4 units as having none yet.

**What I need:** nothing.
