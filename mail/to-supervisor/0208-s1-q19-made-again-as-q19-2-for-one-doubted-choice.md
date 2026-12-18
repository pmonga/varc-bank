# Report on 0208-s1-q19-made-again-as-q19-2-for-one-doubted-choice.md

- started: 2026-12-18T15:32:41Z
- finished: 2026-12-18T15:35:54Z
- exit code: 0
- main before: 189065f · main after: 94d2687
- permission mode: auto

## The agent's report

# Report: note 0208. `made-2024-s1-q19-1` was made again as `made-2024-s1-q19-2`

## 1. Merged
Yes. `work/0208-s1q19-again` was merged to `main` with a merge commit, and both were pushed.
- `e170e9d`: the old unit taken out (git keeps it)
- `3108900`: the new unit `made-2024-s1-q19-2` added, `"draft"`, with no `facts` list
- `3dcadc8`: `BANK_STATUS.md`, one line, counts only
- `94d2687`: the merge

Before I started: the 0204 line was there (`grep -c` gave 1), and the old unit was on `main` and `"draft"`. No earlier run had left work behind.

## 2. The rewritten choice
- **Old line:** it said some systems of measure really are natural (this turns the paragraph round). It also added a claim of the real world: that a system seeming natural is kept up to hide whose interests it serves.
- **New line:** it keeps the first half, that some systems are natural and others only seem so through reach and habit. It ends on what the paragraph itself says, that this seeming hides the making. The interests clause is gone. The line claims nothing of the real world beyond its fault, true or doubtful.
- **Length:** the new line is 25 words. The other two wrong choices are 25 each and the right one is 23, so it is of like length. It still keeps the seeming, the reach and habit, and the hiding, so it is as likely to tempt a careless reader as before.
- **Its fault label is now "twist or reversal"** in `css.json` (it was "outside the text"). Without the interests clause, what is left only contradicts the paragraph. The brief still lists this trap (parent choice 2) as "outside the text", and with an aim given to the hiding. So the trap no longer carries the brief's whole wording. This follows the ruling. The brief was not changed, as rule 10 says.
- **In the solution,** only this choice's line of why was written again. Every other field is the old one word for word, but for the choices' new places.

## 3. Is the right choice the longest?
No. It has the fewest words (23, against 25, 25 and 25). I read all four choices as a doubting reader would. The answer stands, and I am sure of it. The rewritten choice is plainly wrong: the paragraph says such systems are made.

## 4. What I opened
I opened nothing that rule 2 forbids: only the brief, the old unit, `made/RULES.md`, the code and `BANK_STATUS.md`.

`BANK_STATUS.md` was opened past the `grep -c`, in a small way. I grepped it for the 0207 line, to know where to add the new line. One more thing: when I looked over the blind sheet's layout, the first 60 characters of some choice lines of other draft made units were printed to me. This was the gate's own output, and no past paper text was shown.

## 5. Checks
**Before any change, all passed:**
- `npm ci`, `npm run types`
- `npm test`: 500 passed
- `check-made.ts`: 0. It listed `made-2024-s1-q19-1` as the one unit holding a claim to be made again.
- `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts`, `check-copy.ts`: all 0

**After the change, all passed:**
- `npm run types`: 0
- `npm test`: 500 passed, run on its own, without a pipe
- `check-made.ts`: 0. No unit is now listed as holding a claim to be made again. The new unit's likeness to its parent is 0.224, with 0 shared runs of five words.
- `made-blind.ts --draft` ran. Its sheet holds the new question and not the old one, 22 items (3 sets of 4, and 10 alone). It is not saved in the repo.
- `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts`, `check-copy.ts`: all 0
- `made-active.ts --dry`: 0, and it wrote no file
- `git diff main --stat` showed only the old unit, the new unit and `BANK_STATUS.md`.
- Checked by code: the stem with its paragraph, and the three kept choices, are the old ones word for word but for their places.

No run failed.

**Not done, by the note's design:** the fact list and the two blind readings of the new unit. They are for later notes.

## What I need
A ruling on the trap's fault label: does "twist or reversal" stand for this trap, or should the brief's trap for parent choice 2 be updated in a later note?
