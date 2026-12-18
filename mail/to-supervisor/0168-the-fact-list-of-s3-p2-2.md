# Report on 0168-the-fact-list-of-s3-p2-2.md

- started: 2026-12-18T11:06:06Z
- finished: 2026-12-18T11:11:01Z
- exit code: 0
- main before: e8ca26a · main after: a146263
- permission mode: auto

## The agent's report

# Report: note 0168, the fact list of `made-2025-s3-p2-2`

**1. Merged.** The list is merged to `main` and pushed. Commits:
- `a2ab2ef`: the fact list
- `6abd02a`: the `BANK_STATUS.md` line
- `a146263`: the merge commit

The branch `work/0168-facts-s3-p2-2` is pushed too. Before I started, 0167 was on `main` and the set had no `facts` list.

**2. Counts.**
- 22 claims: 22 true, 0 not sure, 0 false.
- 0 cut, 0 said less, 0 make again. `made_up` is false.
- 3 claims come only from choices: 2 from `q11-2`'s right choice, 1 from `q13-2` choice 4, and 0 from `q10-2`. 2 more passage claims are also said in choices (`q13-2` choice 3 and `q11-2` choice 3).
- The passage claims cover:
  - old quarrels over wine, and the sway of famous tasters
  - a score set beside a tasting note
  - wine as an experience in time
  - makers chasing a scorer's rules (marked as the writer's view)
  - trust in a verdict that sounds expert (a possibility, with "may")
  - scoring a wine by its faults, and cloudiness, sourness and mustiness as faults
  - a procedure working at scale
  - six calendar claims: lunar months drift against the seasons, solar months part from the moon, lunisolar calendars add a leap month, all share one structure, and calendars are set for harvests, feasts and fasts
  - the views that prize the vineyard and pleasure
  - the theories of tasting not converging

**`q10-2` and `q11-2` (looked at closely):**
- **`q10-2`:** All four choices speak only of the question's own made-up judge, club, writer and panel. Each label is the person's own ("says he tastes", "calls its method", "what she calls"), so none states a general claim and none is listed. The changed choice 1 no longer says anything about what tasters most often hold.
- **`q11-2`:** The right choice's two claims are listed and marked true: a fixed scheme would drain tasting of depth (judged as the writer's view), and the theories of tasting clash, as calendars do. The false claims in its wrong choices are the very reason each is wrong, so they are not listed.
- **`q12-2`:** Its choices are an assumption question's suppositions, so they are not listed.

**3. Claims not marked true:** none.

**4. Text changed:** none. Nothing a question rests on was touched. `word_count` and `version` are unchanged.

**5. Make-again claim:** the set holds none. `check-made.ts` prints 0 units without a list and 0 units holding a claim to be made again.

**6. What I opened.** I opened only:
- the set's passage and its four questions (question, solution, css, metadata)
- `made/RULES.md`
- the `facts` of `made-2025-s3-p1-1`, for the shape only
- `check-made.ts`, to see the shape it checks

I did not open the old set `made-2025-s3-p2-1` or its list, any past passage or question, `past_papers/`, a brief, `checks/`, `study/notes/`, or any report or scratch file of 0158, 0162 or 0167. I also did not open the design copy. Nothing was fetched, and I made no request to any site.

**7. Checks.**
- **Before:** `npm ci` 0, `npm run types` 0, `npm test` 500 of 500 passed. `check-made` 0, `check-notes` 0, `lists --check` 0, `check` 0, `check-copy` 0.
- **After:** `npm run types` 0, `npm test` 500 of 500 passed. `check-made` 0, `check-notes` 0, `lists --check` 0, `check` 0, `check-copy` 0. `made-blind.ts --draft` ran and exited 0; its sheet went to `scratch-0168/`, not the repo.
- **`git diff main --stat`:** only `BANK_STATUS.md` and the set's `passage.json`.
- No run failed.
- **Not checked:** each true mark rests on what I know, with nothing fetched, as the note asks.

**Not done:** the set's two blind readings, which are later notes.

**Need:** nothing.
