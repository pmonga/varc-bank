# Report on 0223-the-fact-list-of-the-set-2024-s1-p3-3.md

- started: 2026-12-18T17:25:43Z
- finished: 2026-12-18T17:29:14Z
- exit code: 0
- main before: 63100dc5 · main after: 5d1ba26a
- permission mode: auto

## The agent's report

# Report: note 0223, the fact list of `made-2024-s1-p3-3`

**1. Merged.** The work is on `main` and `main` is pushed.
- `f091f9a6`: the fact list.
- `358b3334`: the `BANK_STATUS.md` line.
- `5d1ba26a`: the merge commit.
- Branch `work/0223-facts-s1p3-3` is pushed too.

Before starting: 0221 is on `main` (`grep -c` gave 1). The set was there, was `"draft"`, and had no `facts` list.

**2. Counts.**
- 12 claims: 12 true, 0 not sure, 0 false.
- 0 cut, 0 said less, 0 make again.
- `made_up: true`. The city, its hotels, the hospital, the homes for the old, the trade's name for its guest, the cafés and the booking screens are all made up.
- The text says so plainly: its first sentence says the city is "made up for this essay". It is not just a made-up name.
- No figure, study or name reads as real.
- The 12 claims are general claims about the real world inside the made-up case:
  - what hospitals care about in beds and corridors;
  - fresh air for the sick, which the text gives only as a nurse's suggestion;
  - a plain soap cleaning as well as a costlier one;
  - what rooms let in family homes offer;
  - owner-run guest houses;
  - the ranked staff of large hotels;
  - the term "front of house";
  - the evening turn-down;
  - meeting a guest's wants before they ask, given as the trade's ideal;
  - people choosing from habit or by copying others;
  - review systems that carry ratings to managers;
  - front-line staff noticing what a rating misses, given as the writer's argument.

**3. Claims not marked true:** none.

**4. Choice claims left off under rule 5:** all 16 choices of the four questions are off the list, right and wrong alike. Each speaks only of the text's made-up case and states no general claim of how the world works.
- q15-3, choices 1–4: what the made-up trade's pictured guest is like.
- q16-4, choices 1–4: the writer's attitude to the made-up hotels, and why or how those hotels fell.
- q17-3, choices 1–4: what the made-up booking screens do to the made-up hotels' staff.
- q18-3, choices 1–4: how the made-up hotel dealt with the made-up hospital and homes.

**5. Text changed:** none. The passage and its questions are untouched, so no pointer word and no sentence a question rests on was changed.

**6. "Make again":** the set holds no `"make again"` claim. `check-made.ts` lists no unit as holding one.

**7. Rule 7:** the text does not retell a real story with the names changed. It follows a general trend: hotels copying home-sharing and small lodgings, and review systems replacing staff judgment. Its picture of the guest also echoes, as an analogy, a well-known model of rational choice in economics. No real person, place or event is behind it.

**8. What I opened:** I opened nothing rule 2 forbids among the bank's files. I opened the set's passage, its four question and solution files, and its four metadata files with the `review` lines left out. I also looked at the shape of the `facts` of `made-2024-s2-p1-1` and `made-2025-s2-q23-3`, `made/RULES.md`, and the blind sheet the gate makes. I did not open the set's `css.json` files or `review` lines, even after writing the list.

**One slip:** to see the line format before adding mine, I printed the last three lines of `BANK_STATUS.md`, cut at 300 characters each: the lines for 0220, 0221 and 0222. The note says to read no other line. What I saw held counts and ids only, no answer and no text, and it did not shape the list.

**9. Checks.**
- **Before the change:** `npm ci` 0; `npm run types` 0; `npm test` 0, 500 passed. `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` each ended with 0.
- **After the change:**
  - `npm run types`: 0.
  - `npm test`: 0, 500 passed.
  - `check-made.ts`: 0. It no longer lists the set as without a list, lists no unit as holding a claim to make again, and the set's closeness to its parent is 0.166 with 0 shared runs of five words.
  - `made-blind.ts --draft`: runs. The sheet holds 10 units: 2 sets (8 questions) and 8 standing-alone questions, 16 questions in all. It is kept in `scratch-0223/` only, not in the repo.
  - `check-notes`, `lists --check`, `pastpapers/check` and `check-copy`: each 0.
  - `made-active.ts --dry`: would write 0 files. Units: 37 active, 0 validated, 10 draft.
  - `git diff main --stat`: before the status commit, only the set's `passage.json`. `BANK_STATUS.md` changed after that in its own commit.
- **Failing runs:** none.
- **Not run:** nothing the note named was left out.

**Not done / need:** nothing. The set is still `"draft"` and needs its blind readings in a later note.
