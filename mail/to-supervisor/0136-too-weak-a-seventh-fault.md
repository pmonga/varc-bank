# Report on 0136-too-weak-a-seventh-fault.md

- started: 2026-12-18T07:23:37Z
- finished: 2026-12-18T07:26:52Z
- exit code: 0
- main before: 06c9570 · main after: 750d9e0
- permission mode: auto

## The agent's report

# Report on note 0136: "too weak", the seventh fault

"Too weak" is now the seventh fault of a wrong choice. The work is merged to `main` with a merge commit (`750d9e0`), and `main` and `work/0136-too-weak` are pushed. 0135 was on `main` before I started.

## 1. Commits, in order
1. `14b0edb`: the tests, first.
2. `458de86`: the code and the two page lines.
3. `b7b2cfa`: `BANK_STATUS.md`, one line.

## 2. Tests
Four tests were added:
- **(a)** `check-notes (note 0136): too weak, the seventh fault > a wrong choice of a note with fault too weak passes`. It failed before the change.
- **(b)** `… > a mistake with fault too weak passes`. It failed before the change.
- **(c)** `check-made: each fault > a reading question's trap with fault too weak passes (note 0136)`. It failed before the change.
- **(d)** `check-notes (note 0092): the habit names each of the six faults > the habit naming the six and not too weak passes (note 0136)`. It passed before the change too, as expected: it guards that the habit is still asked for six only.

One existing test was mended, not loosened. `a reading question's fault not of the six` looked for the old message, so it is renamed `… not of the seven` and now looks for "not one of the seven". It failed before the change because the message still said six, and passes after. It still checks that a fault outside the list (`"too dull"`) fails.

The "careless" test still fails as it should; only its name now says "seven". No test was removed. The count went from 456 to 460.

## 3. Code and pages
- **The list:** `"too weak"` is added last to `FAULTS`. The first six are kept apart as `HABIT_FAULTS`, with a comment saying why (note 0136). Rule 12 now reads from that list; no other rule changed.
- **Messages:** in `check-notes.ts`, the header lines for rules 4 and 11 and the message of rule 11 say "seven". In `check-made.ts`, the header line for rule 4 and its message say "seven". Rule 12 still says "six".
- **`study/knowledge.md`, the `K-choice-faults` line:** "too weak" is placed right after "too strong", with the meaning the note gives, "the twin of too strong", and "note 0136".
- **`made/RULES.md` line 52:** now reads "one of the seven of `K-choice-faults` (the seventh, too weak, from note 0136)".
- **Lines that still say six, left as they are:** `study/lists-proposal.md` and `study/modules.md` never count the faults, so there was nothing to leave there. Some learning notes do say six: `S-eliminate.json` lines 11 and 22, and `S-main-point.json` line 34. As the note says, no learning note was touched.

## 4. Checks
All of these passed at the start and in the final run:
- `npm ci` (start only) and `npm run types`.
- `npm test`: 456 before, 460 after, exit 0 both times. I checked the exit code directly, not through a pipe.
- `check-made.ts`, `check-notes.ts` (all nine notes, `S-eliminate` among them), `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts`: each ended with 0.
- `made-blind.ts` ran (exit 0) and changed no tracked file.

`git diff main --stat` showed only the files rule 7 allows. No run failed apart from the expected failures before the change. Nothing in the gate was skipped, and no request was made to any site. Scratch files are in `scratch-0136/`.

## Not done, and what I need
Nothing is left undone, and I need no decision. A later note could add a "too weak" example to the `S-eliminate` note.
