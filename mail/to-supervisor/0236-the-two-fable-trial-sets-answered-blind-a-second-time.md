# Report on 0236-the-two-fable-trial-sets-answered-blind-a-second-time.md

- started: 2026-12-19T03:02:14Z
- finished: 2026-12-19T03:06:50Z
- exit code: 0
- main before: f436431d · main after: 44309168
- permission mode: auto

## The agent's report

# Report: note 0236, trial blind 92 and the readers file

**1. Merged.** Branch `work/0236-trial-blind-92` is merged to `main` with a merge commit (`44309168`), and both the branch and `main` are pushed.
- `44cf6da5`: the blind answers, committed first and alone.
- `ac210a87`: the compare and the readers file, together.
- `2ee53564`: `BANK_STATUS.md`, one line with counts only.

**2. Blind.** Nothing listed in rule 3 was opened before the blind answers were committed.
- The three start checks were done by code only: a `grep -c` for 0235 in `BANK_STATUS.md`, `git ls-tree` for the two check files, and the subject lines since `545ef2be`. All three passed: both subjects name 0234.
- The trial folders were copied into the scratch root by `cp -r` and listed by name only.
- For my answers I read only the draft sheet and the code of `made-blind.ts`. The sheet held only the passages, the questions and their choices, with no ids and no answers.
- After the commit I read three lines of `BANK_STATUS.md` (0233 to 0235) so I could place the new line.
- Nothing was opened by mistake.
- **One step differs from rule 8.** The readers run reads the blind file of each reader as well as its compare, so I copied `blind-91.json` into the scratch root too, without opening it.

**3. Results.** The sheet held 2 sets and 8 questions.
- **Compare:** 8 agree with the makers, 0 differ, 0 "not sure".
- **Readers 91 and 92:** both readers agree and are sure on all 8 items. They part on none, and neither marked any item "not sure", so there was no trial question to open and no line on where we part.

**4. Checks.** Everything named in the note passed, before and after my changes.
- **Tests:** 500 passed before and 500 after. The final run came after `scratch-0236/root/` was deleted. No run failed.
- **Types:** `npm run types` ended with 0, before and after.
- **Bank checks:** `check-made.ts` ended with 0 on the same 46 units, and its output was the same as before. It printed only unit ids and brief names. `check-notes.ts` and `lists.ts --check` ended with 0.
- **Past paper checks:** `pastpapers/check.ts` and `check-copy.ts` ended with 0.
- **Compare and readers runs:** both ended with 0, and the compare was written with `"sheet": "draft"`.
- **`made-active.ts --dry`:** it would write 0 files; the bank stays at 46 active, 0 validated, 0 draft.
- **Our words only:** a scratch script I wrote found no run of eight words shared between the whys and the sheet. It first found one such run, and I reworded that why before the commit.
- **Diff:** `git diff main --stat` shows only the 4 files rule 11 allows.
- **Not run:** nothing. No request went to any site.

**Not done:** nothing. This was the trial sets' second and last blind reading, so no further blind reading is due.

**Need:** nothing.
