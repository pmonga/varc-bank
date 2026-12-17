# Report on 0025-the-solve-cat-2022-slot-2.md

- started: 2026-12-17T13:35:16Z
- finished: 2026-12-17T13:43:31Z
- exit code: 0
- main before: 84f7188 · main after: 84d5f4f
- permission mode: auto

## The agent's report

# Report: note 0025, CAT 2022 slot 2, solved blind

CAT 2022 slot 2 is built, solved blind and keyed. Every check passes, and the branch is merged to `main` and pushed. No request was made to any site.

**1. Merged.** Branch `work/0025-solve-2022-2`, merged by `84d5f4f`.
- The build: `0d31ae5` (the empty records alone)
- The solve: `6d4cfa8`
- The key: `d2089ec` (in a commit of its own, after the solve)
- BANK_STATUS: `cc4b638`

Notes 0016, 0023 and 0024 were all on `main` before I started.

**2. The paper.** 24 questions and 4 passages: 16 tied to a passage, 8 standing alone, 3 typed (all three are orders). The build and the check fitted the paper unchanged, and no code was changed. Each passage has one direction line, and the typed questions' sentences read 1 to n in a row.

**3. The count.** All 24 are `solved`, with one review entry each, and none is validated. 19 are sure and 5 not sure, which is under a quarter. All 24 have two ways.

**4. The key.** The kept page marks a key for 1 question, and it agrees with ours. None differs, and the other 23 have no key. No answer was changed.

**5. Not sure.**

| Question | Rival | The doubt |
|---|---|---|
| 2022 slot 2 q09 (summary) | 4 | Ours keeps the debate and its echo of the past; 4 keeps the threat itself but states it as fact. |
| q10 (typed order) | 1423 | 1 can open as a topic sentence, but its definite phrase about the self seems to need 3 before it. |
| q13 (two descriptions) | 1 | Neither choice names both descriptions exactly. 1 holds one of them; 3 holds the other and the field. |
| q19 (summary) | 2 | 2 keeps the turn against an old belief but widens "several cities" to all ancient cities; 4 keeps "some" but loses the general point. |
| q24 (weaken) | 1 | 1 lowers how much music matters; 4 moves the capacity from the species to culture, though the author also grants a social side. |

**6. The kinds.**

| Kind | Count |
|---|---|
| fact-stated | 4 |
| main-idea | 3 |
| summary | 3 |
| order-sentences | 3 |
| meaning-in-context | 3 |
| inference | 3 |
| place-sentence | 2 |
| strengthen-weaken | 2 |
| author-agrees | 1 |

No kind was added. Two are loose fits: q13, a question on what a phrase points back to, is filed as meaning-in-context; q21, a keywords question, is filed as main-idea.

**7. The lists.** Nothing was added: 15 skills and 14 knowledge entries, before and after. Questions of this paper using each skill:

| Skill | Questions |
|---|---|
| S-eliminate | 18 |
| S-locate-and-read | 9 |
| S-supported-or-not | 8 |
| S-main-point | 7 |
| S-untangle-stem | 7 |
| S-sentence-links | 6 |
| S-judge-summary | 4 |
| S-order-sentences | 3 |
| S-apply-idea | 2 |
| S-map-argument | 2 |
| S-place-sentence | 2 |
| S-test-argument | 2 |
| S-word-in-context | 1 |
| S-odd-sentence | 0 |
| S-read-tone | 0 |

**8. Answers by choice (21 choice questions).** Answer 1: 3; answer 2: 3; answer 3: 6; answer 4: 9.

**9. The order pairs.** 3 typed orders (q06, q08, q10), with 3 pairs each and the first sentence given for each. All fit on the first run, so rule 8 caught nothing and nothing was mended. q06 was looked at closely against the order 2341 and kept sure.

**10. The sample.**

| Question | Kind | Skills | Best wrong choice |
|---|---|---|---|
| q04 | main-idea | S-main-point, S-supported-or-not, S-eliminate | 1, near |
| q09 | summary | S-main-point, S-judge-summary, S-eliminate | 4, very near |
| q14 | main-idea | S-main-point, S-map-argument, S-eliminate, S-judge-summary | 2, near |
| q19 | summary | S-main-point, S-judge-summary, S-eliminate | 2, very near |
| q24 | strengthen-weaken | S-test-argument, S-main-point, S-eliminate | 1, near |

**11. The checks.**
- At the start: `npm ci`, `npm run types`, `npm test` (130 tests), `check.ts`, and `check-records --solved` for the ten papers already solved. All passed.
- `check-records --paper 2022-2` (without `--solved`) passed on the empty records.
- `check-records --paper 2022-2 --solved`, with the order pairs, first failed once: one sentence of ours in q13's css held 8 words in a row of a past paper. I reworded our own sentence, and it then passed before the solve was committed.
- After the key and on `main` after the merge: types, 130 tests, `check.ts`, and `--solved` for all eleven papers, 2022-2 included. All pass.

Nothing was left unrun. For the layout I opened the four files of one question only: 2025 slot 3 q05. I opened no key file, no kept page and nothing of the site's. Nothing in the shape failed to fit, and nothing falls under rule 14.

**Not done:** nothing.

**What I need:** a person to look at the 5 not-sure questions. Nothing else is needed.
