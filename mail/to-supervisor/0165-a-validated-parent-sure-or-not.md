# Report on 0165-a-validated-parent-sure-or-not.md

- started: 2026-12-18T10:46:24Z
- finished: 2026-12-18T10:52:52Z
- exit code: 0
- main before: 550ce81 · main after: 2968321
- permission mode: auto

## The agent's report

# Report: note 0165, a validated past question may be a parent, sure or not sure

## 1. Merged
Yes. `work/0165-parent-sure-or-not` is merged to `main` with a merge commit (`2968321`), and both are pushed. The commits:
- `e93c6ce`: the tests
- `dac7233`: the check
- `ee77c8d`: the two briefs and `made/RULES.md`
- `4f91199`: `BANK_STATUS.md`

## 2. The change
- **Rule 2 of `check-made.ts`:** the failure "stands alone and was not solved "sure"" is taken out. Everything else in rule 2 stays: the parent is "validated", not on the person list, not re-solved after its key, and a standing-alone unit's parent stands alone.
- **Rule 12:** a brief of a standing-alone question whose parent was solved "not sure" now fails if `parent_close` is missing, empty, or not text. It is already held to the brief's other rules (five words of the parent, a name of the parent, eight words of the bank), because those rules read every string of a brief. Set briefs are not asked for it.
- **The header comment** for rules 2 and 12, and the first rule of `made/RULES.md`, now say what the note asks, citing the planning chat, 18 Dec 2026, 4:01 pm.

**Tests:**
- **Changed, not taken out:** "a standing-alone parent not sure". With `parent_close` in its brief, the made unit now gets no fault.
- **Added:**
  - (a) A not-sure parent whose brief has `parent_close`: the whole check ends with 0.
  - (b) The brief with no `parent_close`, an empty one, or one of blanks: the brief fails.
  - (c) A not-sure parent on the person list: it still fails, and only for the list.
  - (d) A sure parent's brief without `parent_close`: it passes.
  - One more: a `parent_close` holding five words of its parent fails.
- **Run against the old check:** the changed test, (a), (b) and (c) failed.
  - (d) passed. It cannot fail on the old check, which knew no such field; it guards against the new rule asking too much.
  - The extra test also passed on the old check.
- No `.skip`, `.only` or `.todo`.

## 3. Briefs given `parent_close`
`2025-s1-q10` and `2025-s1-q17`. My count matches yours: they are the only two of the 13 standing-alone briefs whose parent was "not sure". Each got one field, written fresh from the parent's records. Nothing else in them changed. By code, each shares 0 runs of five words with its parent's solution (the doubt, the check and the reasons each wrong choice is wrong) and with the brief's own `parent_doubt`.

## 4. Standing-alone CAT 2025 questions that may now be a parent and have no made unit
All are solved "not sure", since every sure one already has a made unit.

| Paper | Count | Ids |
|---|---|---|
| Slot 1 | 2 | `2025-s1-q10`, `2025-s1-q17` |
| Slot 2 | 3 | `2025-s2-q05`, `2025-s2-q06`, `2025-s2-q22` |
| Slot 3 | 2 | `2025-s3-q06`, `2025-s3-q14` |
| **Total** | **7** | |

Still left out because they are on the person list: 6 standing-alone questions (`2025-s1-q01`, `s1-q24`, `s2-q07`, `s2-q12`, `s3-q01`, `s3-q16`). All 6 are "solved", not "validated", and 4 of them are not sure.

## 5. Checks
- **At the start:** `npm ci`, `npm run types`, `npm test` (495 pass), `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0.
- **At the end:**
  - `npm run types` ended with 0.
  - `npm test` ended with 0, with 500 tests passing in 16 files. I read its exit code directly, never through a pipe.
  - `check-made` ended with 0 and lists the same 21 made units and all 23 briefs as at the start.
  - `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` each ended with 0.
  - `git diff main --stat` showed only the six files the note allows.
- **Failing runs:** none in the gate. The only failures were the planned ones: the tests run against the old check, and one `check-made` run between my change and the two briefs, when exactly those two briefs failed for missing `parent_close`.
- **Not run:** nothing in the note was left out. No request went to any site, and scratch files are in `scratch-0165/`.

## Not done, and what I need
Nothing is left from this note, and I need nothing. The briefs and made units for the 7 newly allowed questions are for later notes, as the note says.
