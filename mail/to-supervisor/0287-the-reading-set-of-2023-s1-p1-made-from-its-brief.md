# Report on 0287-the-reading-set-of-2023-s1-p1-made-from-its-brief.md

- started: 2026-12-19T12:53:18Z
- finished: 2026-12-19T13:02:53Z
- exit code: 0
- main before: 01ba0410 · main after: a169cabd
- permission mode: auto

## The agent's report

# Report on note 0287: the reading set `made-2023-s1-p1-1`

The set is made and merged as a `draft`. Every gate check passes.

**1. Merged.** The branch `work/0287-made-2023-s1-p1` is merged into `main` with merge commit `a169cabd`, and both are pushed.
- `9868da14`: the set (one passage and its four questions).
- `5b1062b2`: one line in `BANK_STATUS.md`, counts only.
- Before starting, the 0286 line was in `BANK_STATUS.md`, the brief had `"note": "0286"`, and none of the five new ids existed yet.

**2. The subject.** Amateur football clubs in a made-up city. Its walk of life is a sport.
- **Length:** 537 words (by the code's count) in 5 paragraphs, against the brief's 506 words in 5 paragraphs. That is about 6% over.
- **Closeness:** likeness to the parent is 0.163, with 0 shared five-word runs.
- **How sure I am:** sure about the answers and the traps.

**3. Who fills the brief's moves.**
- **Old view:** the histories of the one big club, written from its ground. They served a building fund and gave a poor district pride.
- **New view:** the writer's. It looks out at eleven small clubs along a ring road, with players crossing between them, shared pitches and lent kit.
- **The odd layout:** a far club easy to reach and a near one cut off behind goods yards.
- **What marks the space:** a shared rule book, a yearly trophy and the habit of lending boots.
- **Movement:** players choosing their clubs (lively), and a works team scattered when the works closed (hard).
- **The two sets of accounts:** the usual ones, written from the big club's boardroom, against the small clubs' minute books, team sheets and a goalkeeper's diary. These records show quarrels and debts, so the picture is not rosy.
- **The word:** "unseat", with three grounds: going past the story told from one ground, the trading of players not the big club's alone, and the city's first league begun at a small club.
- **Names:** 5 persons or bodies (3 people, 2 club names) and 9 places (the city, a park, a ring road, five streets or districts, and a works). All are made up, and the passage says so.

**4. The questions.** Right choice longest in 0 of 4.

| Question | Kind | Right choice longest? | Closest wrong choice's fault |
|---|---|---|---|
| q01 | fact-stated, turned stem | no | true but not what is asked |
| q02 | fact-stated, odd pair | no | true but not what is asked |
| q03 | strengthen-weaken, turned stem | no | twist or reversal |
| q04 | inference, turned stem quoting "unseat" | no | true but not what is asked |

**5. The search.** Ids and counts only.
- **No hits:** football, goalposts, fixtures, pavilion, minute book, goods yard, soccer, secretary.
- **Stadium:** one past passage and question (2017 slot 1 p5 with 5, q32 with 3). So I did not use the word.
- **Referee:** a 2024 slot 2 set (p1 with 10, q01 to q04) and 4 in study/notes. Not used.
- **Tram:** 14 in made-2025-s3-q09-1 and 2 in made-2025-s3-p3-2. So I dropped the tram line for a road.
- **Passing hits only:** league (1 made question, 4 in notes) and sport (several past units, 2 in made-2024-s3-p4-1).
- **Names:** "Sallow" was already a name in made-2025-s3-p3-2, so the goalkeeper was renamed. Every other name now has hits only in the new set.

**6. Rule 6 (claims of the real world).** The city, its clubs, its people, the dates and the quotations are all invented, and the text says so. I said less or left a fact out in 4 places:
- no currency named;
- no claim that the small clubs fed the big one;
- two names renamed because they might be real places;
- one other place name renamed for the same reason.

**7. How rule 7 was met.** Each wrong choice has a line in the text that a student can point to.
- **q01:** the three true claims each sit plainly in paragraph 3. The right choice links the small clubs to the big club, which no line of the text does.
- **q02:** every term is the text's own word. Three pairs give a view or a place a mark the text gives it. The fourth gives the old view "crossing", which paragraph 2 gives only to the new view.
- **q03:** the three wrong choices would each undo the contrast in paragraph 4: a fond longing, the big club's scornful eye, and few histories written at its ground. The right choice repeats what paragraph 4 says of most accounts.
- **q04:** the three serving claims stand in paragraph 5. The right choice has the shared rule book start at the big club and spread outward, while paragraph 3 calls the rule book the small clubs' own.

**8. Brief lines I could not follow without knowing the parent:** none.

**9. What I opened.** Only the brief, `made/RULES.md`, the shape unit `made-2024-s3-p4-1` with its four questions, and the code (`made.ts`, `check-made.ts`, `records.ts`). I did not open any past passage or question, `passages/`, `questions/`, `past_papers/`, `checks/`, `trial/`, `study/notes/` or any other brief. My searches printed only ids and counts. No program showed me a sentence of a past paper.

**10. Tests and checks.**
- `npm ci` and `npm run types` pass.
- `npm test`: 510 before and 510 after, all pass. No failing run.
- `check-made`: 0. Its first run on my first draft failed on the new set, which is what rule 10 is for:
  - eight-word runs in two stems;
  - a word count off by 2;
  - 1 five-word run shared with the parent.

  I wrote the passage and those stems and steps afresh rather than hunting for the matching run, and it then passed.
- `check-notes`, `lists --check`, `check` and `check-copy`: all 0.
- `made-blind --draft`: one set of the four new questions only. The sheet was not saved in the repo.
- `made-active --dry`: 0 files it would write.
- `git diff main --stat` showed only the new set and `BANK_STATUS.md`.
- **Made units after:** 54 active, 0 validated, 1 draft.

**Not done:** the fact list and the two blind readings, which are for later notes. I need nothing from the owner.
