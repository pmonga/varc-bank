# Report on 0191-the-summary-of-2025-s2-q06-made-again.md

- started: 2026-12-18T13:07:48Z
- finished: 2026-12-18T13:15:13Z
- exit code: 0
- main before: 6d277ae · main after: 4c0eeda
- permission mode: auto

## The agent's report

# Report: note 0191, `made-2025-s2-q06-2`

**1. Merged.** The new unit is on `main` and pushed.
- `2f50775`: the unit
- `8bb5dee`: `BANK_STATUS.md`, one line with counts only
- `4c0eeda`: the merge commit

Before I started, 0190 was on `main` (its line counted by `grep -c` only), and neither `made-2025-s2-q06-1` nor `-2` was there. I created the unit with `status: "draft"` and no facts list.

**2. The unit.**
- Subject and field: a potter's irrigation water clock, in a made-up hill village. History.
- Length: 148 words in 7 sentences, against the brief's 140 and 7.
- Likeness by `check-made.ts`: 0.189, with 0 shared five-word runs.
- How sure: sure. The answer was fixed first, and each wrong choice has a fault a student can point to in the text.

**3. Rule 4 line.** The mark is the closing sentence, which names the potter and her aim as what was forgotten, read with the second sentence, which states the aim in so many words. The near wrong choice keeps neither. Its motive and its success have no sentence behind them. The text also says plainly who paid whom, so no detail of what changed hands can be pinned on the wrong party.

**4. Rule 6.** I asked. I found none. Sinking-bowl water clocks for sharing water are a real old device, but no account I know has a maker, a merchant or stolen credit.

**5. Choice lengths.**
- The right choice is not the longest. It has 43 words; the others have 41, 41 and 44.
- The closest wrong choice puts the brass-workers at the centre. It adds a motive and a success the text never gives, and drops the aim and the maker's loss.
- Right choice longest, over the standing-alone questions with choices: 1 of 9 before, 1 of 10 after.

**6. Search** (ids and counts only).
- **Dropped, river chart:** "river" hit 26 files, including `passages/2025-slot3/p4` ×8. "chart" hit 5 made units.
- **Dropped, dialect word list:** "dialect" hit `passages/2020-slot1/p4` ×10. "teacher" hit `made-2025-s1-p2-2` ×7 and `passages/2018-slot2/p5` ×16. "publisher" hit the parent `questions/2025-slot2/q06`.
- **Dropped, stove:** it had few hits, but I dropped it for rule 6, because it echoes a known real story of a stove copied and sold for profit.
- **Chosen, water clock:** "water clock", "bowl", "potter" and "brass" have 0 hits. "pottery/glaze" has 3 passing hits in past records. "merchant" has 2 files, none of them made units. "irrigat" has 1 hit (`passages/2025-slot3/p4` ×4); the text does not use that word.
- **Words I left out:** "valley", "spring", "mould", "stream" and "clerk" all hit made units, so I wrote around them.

**7. Rule 8.** There are 2 places:
- 1 case set as made up: the direction line says the history is made up, with an invented place and person.
- 1 fact left out: no real history of water clocks is named.

The only claim about the real world is that bowls made alike, with a fine hole in the base, sink in the same time. I am sure that is true.

**8. Brief lines needing the parent:** none. I could follow every field without knowing the parent.

**9. Rule 2.** I opened nothing that rule 2 forbids. I opened only the brief, `made/RULES.md`, the code, and the shape unit `made-2025-s1-q10-2`. Other units' text was not printed. The draft sheet went to `scratch-0191/`, not to the screen. No program printed a sentence of a past paper.

**10. Checks.**
- Tests: 500 passed before and 500 after.
- `npm ci` and `npm run types` passed, before and after.
- `check-made.ts` ended with 0, at the start, at the gate and on `main` after the merge.
- `made-blind.ts --draft` ran and holds 5 items. The sheet was not saved in the repo.
- `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` all ended with 0, at the start and at the gate.
- `git diff main --stat` showed only the unit's 4 files and `BANK_STATUS.md`.
- No run failed. The fact list and the blind readings were not done, since later notes do them.

**Not done:** nothing that this note asked for.

**Need:** nothing.
