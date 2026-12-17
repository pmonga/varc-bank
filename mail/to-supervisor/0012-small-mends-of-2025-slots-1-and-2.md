# Report on 0012-small-mends-of-2025-slots-1-and-2.md

- started: 2026-12-17T12:11:34Z
- finished: 2026-12-17T12:16:35Z
- exit code: 0
- main before: b8972c2 · main after: b8972c2
- permission mode: auto

## The agent's report

# Report: note 0012, small mends of 2025 slots 1 and 2

**Not merged.** The work is on `work/0012-small-mends-2025` and the branch is pushed, but `main` is unchanged. One check the note names fails: it wants every `compare.json` unchanged, and the q12 mend changes the one for 2025 slot 2. CLAUDE.md does not allow a merge while a named check fails.

## 1. Commits (on the branch)
- `7c34728`: the q12 and q01 records, plus the `compare.json` of slot 2 as `compare.ts` now writes it.
- `316dd74`: the `keyed()` test helper now removes its temp folders.
- `7a2c3a1`: the `BANK_STATUS.md` line. It says the work is on the branch and not merged.

Before I started, 0009, 0010 and 0011 were all merged on `main`, and every start check passed.

## 2. 2025 slot 2 q12
- **Found:** it is as the note says. Both ways put 1 before 4 and 4 before 2, and leave 3 last, which is 1423. Yet `answer` is `1432`, marked sure. The reason given against `1423` says 3 needs 2 before it, and 1423 does have that.
- **Changed:**
  - `sure` is now `"not sure"`, and `doubt` names `1423` and the case for it, in two lines of our own.
  - One review entry by the agent (note 0012, dated 2026-12-17) sends it to a person.
  - Status stays `solved`. `answer`, the ways, `wrong` and `check` are unchanged.

## 3. 2025 slot 1 q01
Changed. Its `doubt` now also names `2143`, the second solve's order, with its case in one line of our own. Nothing else in that record changed.

## 4. Temp folders and tests
| | A full `npm test` run left | The note-0007 tests alone left |
|---|---|---|
| Before the mend | 80 | 16 |
| After the mend | 64 | 0 |

- The 64 still left come from other tests that the note did not ask me to mend.
- I deleted only the 160 folders my own runs made, all owned by this user. There were about 2,970 older `varc-` folders in `/tmp`; I did not touch them.
- 108 tests pass. None was loosened, removed or skipped.

## 5. A question I read otherwise
**2025 slot 2 q12:** I read it as 1423, the order its own steps give, not 1432. I did not change the answer. A person settles it.

## 6. Files changed (`git diff --stat main`)
- `BANK_STATUS.md` (+1)
- `checks/2025-slot2/compare.json` (3 lines changed)
- `questions/2025-slot1/q01/solution.json` (1 line changed)
- `questions/2025-slot2/q12/metadata.json` (+6)
- `questions/2025-slot2/q12/solution.json` (2 lines changed)
- `tests/bank.test.ts` (+6, −1)

## 7. Checks
**Passed:**
- `npm ci` and `npm run types`.
- `npm test`: 108 pass.
- `scripts/pastpapers/check.ts` ends with 0.
- `check-records --solved` ends with 0 for 2025-1, 2025-2 and 2025-3.
- `compare` ends with 0 for all three. Its disagreements are the same as before.
- The compare files of 2025-1 and 2025-3 are unchanged.

**Failed:**
- The `compare.json` of 2025 slot 2 changed. It now shows q12's first solve as not sure, and the not-sure counts went from 6 to 7 (first solve) and from 9 to 10 (either solve). The note's own rule 3 makes this happen, because `compare.ts` reads the sure field.
- For the same reason, `git diff main -- checks` is not empty.
- I did not put the old file back to make the check pass: that would leave a stale record and would be working around the check.

**Not run:** any fetch or request to a site.

## What I need
A decision from whoever reads this. Either:
- accept the new `compare.json` of slot 2, and I (or the next note) merge the branch as it is; or
- say how a compare file should be handled when a record's sure field changes.

Also, q12 still needs a person to settle the answer.
