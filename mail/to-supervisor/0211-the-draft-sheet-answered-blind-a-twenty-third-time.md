# Report on 0211-the-draft-sheet-answered-blind-a-twenty-third-time.md

- started: 2026-12-18T15:47:29Z
- finished: 2026-12-18T15:52:50Z
- exit code: 0
- main before: eb88944 · main after: bd07307
- permission mode: auto

## The agent's report

# Report: note 0211, blind session 23 on the draft sheet, and readings 22 and 23 side by side

## 1. What happened
The work is merged to `main` and pushed (merge commit `bd07307`). The branch is `work/0211-draft-blind-23`.

The commits:
- `778000c`: the blind answers, committed alone and first.
- `ff0c8c6`: two whys reworded (see below).
- `507bc55`: compare-23.
- `6210524`: readers-22-23 and the one line in `BANK_STATUS.md`.

**The compare failed on its first run.** It found two runs of eight words in my whys (in set 1 question 2 and alone 6). It exited 1. I did not loosen the check. I used a scratch script that calls the code's own helpers to find which whys held the runs, then reworded those two whys in a commit of their own. No answer and no "sure" changed: a script asserted this, and the word diff touches neither field. The compare then passed.

## 2. Blindness
- Before the blind answers were committed, I saw only:
  - the draft sheet, written to `scratch-0211/` and read there;
  - the code of `made-blind.ts`, for the shape of the file;
  - the output of `check-made.ts`, which printed unit ids and numbers only;
  - names only from `git ls-tree`;
  - a count by `grep -c` for the 0210 line;
  - the subject lines of the `94d2687..main` log.
- Nothing of `made/`, `checks/made/`, `BANK_STATUS.md`, the briefs, the tests, any `scratch-0*` folder, any `work/` branch or the mailbox was opened. Nothing was opened by mistake.
- `CLAUDE.md` says to read `BANK_STATUS.md` first. Rule 2 of the note forbids it, so I did not read it until the answers were committed.
- The scratch script that found the two runs read the made texts and briefs through code. It ran after the answers were committed, and it printed only the matched runs, which were from my own whys.
- The preconditions held:
  - 0210 is on `main`;
  - none of the three new files was there before;
  - every change to made text since `94d2687` is 0209's.
- The sheet held exactly the 22 named items: 3 sets of 4 and 10 alone. It showed only passages, questions, choices and "typed answer".

## 3. The compare (blind 23 against the record)
22 items: agree 21, differ 1, not sure 1. The one that differs and the one not sure are the same item, `made-2025-s2-q24-2`.

## 4. Readings 22 and 23 side by side
- **20 of 22:** the record, blind 22 and blind 23 all agree, and both blinds are sure.
- **`made-2025-s2-q24-2` (2025 slot 2, the order question for q24):** the two readings part from the record.
  - Both blinds, working apart, chose the same other order, and both marked it "not sure".
  - Where they part: which sentence the closing claim about the hidden cause follows. The record puts the claim second, as a set-up before the process. Both readers put it last, because its pointer repeats the word for the glow that first appears in the sentence just before it.
  - The record's solution answers this, but two blind readers both reading it the other way suggests the question is not clear enough.
  - **It should go to a person.**
- **`made-2024-s1-q16-2` (2024 slot 1, set 2 question 2, a tone question):** all three agree, but blind 22 was "not sure" and blind 23 was sure. Blind 22's doubt was that the tone word in the keyed choice may be stronger than the writer's gentle irony.

## 5. Checks
- **Before any change:** all of these ended with 0: `npm ci`, `npm run types`, `npm test` (500 passed), `check-made`, `check-notes`, `lists --check`, `pastpapers/check`, `check-copy`. `check-made` printed no unit to be made again and none without facts.
- **After:**
  - `npm run types`, `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0.
  - `npm test` passed 500 of 500, exit code 0.
  - The compare ended with 0, after the one failing run named above. The side by side ended with 0.
- **What changed:** `git diff main -- checks/made/` shows only the three new files. `git diff main --stat` shows only those three files and `BANK_STATUS.md`.
- No failing test run. Nothing was skipped.

## Not done, and what I need
- Nothing was validated and no made unit was changed, as the note asked.
- **I need:** a person to decide on 2025 slot 2, q24 (`made-2025-s2-q24-2`): keep the record's order, or rework the question so it has one clear order.
