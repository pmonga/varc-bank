# Report on 0125-made-units-validated-by-rule.md

- started: 2026-12-18T06:33:41Z
- finished: 2026-12-18T06:39:53Z
- exit code: 0
- main before: 2ed2b76 · main after: 14cbb2a
- permission mode: auto

## The agent's report

# Report: note 0125, made units validated by a rule

Merged to `main` with a merge commit and pushed. The branch `work/0125-made-validated` is pushed too. `check-made.ts` now accepts `"validated"` on a made unit only by the supervisor's rule. The check found the five units the supervisor expected, and they are now `"validated"`.

## 1. Commits
- `0db9482`: the new tests, failing.
- `b6fbcf5`: the code change; the tests pass.
- `79ef62c`: the five units set `"validated"`.
- `4e15b7a`: `made/RULES.md` and `docs/For_the_reader.md`.
- `5b6c4e0`: `BANK_STATUS.md`, one line, counts only.
- `14cbb2a`: the merge.

0124 was on `main` before I started (`made-2025-s1-p2-2` and `made-2025-s1-p4-2` were there).

## 2. Tests
11 tests added in `tests/check-made.test.ts`, under "check-made: a made unit "validated" by the rule (note 0125)":
- a set and a standing-alone question that meet the rule pass, with draft units beside them
- (a) no fact list
- (b) a claim "not sure" or "false" that is "kept" or "make again" (all four cases); one cut or said less passes
- (c) only one blind session
- (d) one blind gave another answer
- (e) one blind not sure
- (f) a compare that no longer matches its blind file or its record. Six cases: blind file changed but compare not run again; compare's sure edited; two ids swapped; made answer edited; compare names the wrong blind number; blind file missing
- (g) a set validated in part, both ways
- (h) a validated unit that fails another rule of the check
- `"active"` still fails, and `made` must still be `"written by AI"`
- messages name ids and numbers only, never an answer

**Each test failed before the code change.** Each one first builds a bank that meets the rule and expects it to pass. The old rule 8 failed that bank, so all 11 failed. No existing test was loosened or mended.

Tests: 445 before, 456 after, all pass.

## 3. Units
Set `"validated"` (version +1, and one review entry by `"supervisor"` with note `"0125"` on each question):
- the set `made-2025-s1-p1-3` (`made-2025-s1-q02-3` to `made-2025-s1-q05-3`): blinds 5 and 6
- `made-2025-s1-q11-4`: blinds 5 and 6
- `made-2025-s1-q16-3`: blinds 5 and 6
- `made-2025-s1-q19-4`: blinds 5 and 6
- `made-2025-s1-q18-2`: blinds 1 to 6

The values of `by` are not a closed list in the code or the reader page, so nothing was added for `"supervisor"`.

Left `"draft"`, as the check found them:
- `made-2025-s1-p3-1`: rule part 3. Blind 5 was not sure on `made-2025-s1-q13-1`.
- `made-2025-s2-p1-3`: rule part 3. Blinds 5 and 6 were both not sure on `made-2025-s2-q01-3`.
- `made-2025-s1-p2-2` and `made-2025-s1-p4-2`: rule parts 2 and 3. No fact list, and no blind session has answered them.

## 4. Different from what the supervisor expected
Nothing. To let the check find the units, a scratch script set every unit `"validated"` and ran the check. The tree was then restored, and only the five units that passed were set.

**One reading of the rule for you to confirm:** "the compare's id must still match". The old sheets cannot be built again, so the check cannot re-derive each label's id. It does this instead:
- The label must fit the question's place: question j of a set at "question j", a standing-alone question at "alone k".
- The compare must name its own blind number and hold each id once.
- Its blind answer and sure must equal the blind file's, and its made answer must equal the record's.

## 5. Checks
- **At the start:** `npm ci`, types, `npm test` (445), and the five check scripts the note names all passed. No run failed.
- **The gate:** all pass.
  - `npm run types`: 0
  - `npm test`: 0, 456 tests
  - `check-made.ts`: 0
  - `made-blind.ts`: ran, 0
  - `check-notes.ts`: 0
  - `lists.ts --check`: 0
  - `pastpapers/check.ts`: 0
  - `pastpapers/check-copy.ts`: 0
- **The diff:** `git diff main --stat` showed only the files the note allows: `check-made.ts`, its tests, the 10 records, `made/RULES.md`, `docs/For_the_reader.md`, and then `BANK_STATUS.md`.
- **Not run:** anything that sends a request (no fetch).
- **Scratch files:** in `scratch-0125/`, left untracked.

## What is not done
Nothing the note asked for.

## What I need
- Confirm or overrule the reading of "the compare's id must still match" in point 4.
- The supervisor's rule is the owner's to overrule. It is written in `made/RULES.md` as the supervisor's rule, not as the owner's.
