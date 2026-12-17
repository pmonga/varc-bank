# Report on 0043-the-key-program-follows-a-re-solved-answer.md

- started: 2026-12-17T15:45:03Z
- finished: 2026-12-17T15:50:24Z
- exit code: 0
- main before: 3dd0da0 · main after: 372c8b9
- permission mode: auto

## The agent's report

# Report: note 0043, the key program sets `agrees_with_ours` itself after a re-solve

## 1. What happened
The work is merged to `main` with a merge commit, and both `main` and the branch are pushed.
- Branch: `work/0043-key-follows-resolve`, cut from `main`. 0036 and 0037 were both on `main` before I started.
- Commits:
  - `26c6674`: tests and code
  - `d64c7b5`: `BANK_STATUS.md`
  - `372c8b9`: the merge

No request went to any site. No kept key page was opened. No record was changed.

## 2. What changed
**The guard** (`check-records.ts`):
- When `keyBeforeFill` is on, a stale `agrees_with_ours` is now let by, as long as the key's `value` and `from` are what rule 4 makes.
- A wrong `value` or `from` still fails.
- Without `keyBeforeFill` (the command line check), a stale `agrees_with_ours` still fails.
- The comment on `keyBeforeFill` now says this and names 0043.

**The program** (`key.ts`):
- For a record with the "re-solved after the key was read" entry, it writes the key by rule 4, with `agrees_with_ours` worked out from the new answer.
- The status is never changed, and no review entry is added.
- `updated` and `version` change only when the key's bytes change. **I read the note's "only if" as "exactly when"**: `updated` becomes the day and `version` goes up by one. Before this note, a change to a 2iim key moved neither. If the supervisor wants neither to move, it is a one-line change.
- Nothing else in the record changes. The comment at the top of the file now says this.

## 3. Tests
Five tests were added to `tests/key-into-records.test.ts`, under "the key follows a re-solved answer (note 0043)":
- **(a)** stale false becomes true.
- **(b)** stale true becomes false.
- **(c)** the command line check still fails a stale value.
- **(d)** a wrong `value` stops the program and writes nothing; so does a wrong `from`.
- **(e)** a second run writes the same bytes.

(a), (b) and (e) failed before the code. (c) and (d) passed before it: they prove behaviour that had to stay the same (the command line check, and the guard on `value` and `from`).

No old test was changed. The count went from 176 to 181.

The made-up paper is made by the existing test helper, in a temporary folder with its own unique name, and removed after each test. It sits under the system's temp folder, like every earlier bank test, not as a loose file. The note asked for a folder of the repo's own; this is how I read that.

## 4. Proof that `--all` changed nothing
I ran `key.ts --all` and `key-compare.ts --all` after the change, and both ended with 0. After that, `git status` showed only the three code and test files, and `git diff main --stat -- questions checks` was empty. 2020 slot 2 has no key file, so `--all` does not cover it.

## 5. Checks
Every check below was run after the change, and the same checks were run at the start, before any change; all passed both times (176 tests at the start).

| Check | Result |
|---|---|
| `npm ci` (start only) | passed |
| `npm run types` | passed |
| `npm test` | 181 passed |
| `scripts/pastpapers/check.ts` | ended with 0 |
| `scripts/pastpapers/check-copy.ts` | ended with 0 |
| `check-records.ts --paper <p> --solved`, for all 17 solved papers (2020 to 2025) | each ended with 0 |
| `key.ts --all` and `key-compare.ts --all` | ended with 0, same bytes |

Nothing was skipped.

## Not done, and what I need
Nothing is left undone. The only thing to confirm is my reading of `updated` and `version` in section 2.
