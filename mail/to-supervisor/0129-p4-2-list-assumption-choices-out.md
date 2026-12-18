# Report on 0129-p4-2-list-assumption-choices-out.md

- started: 2026-12-18T06:54:47Z
- finished: 2026-12-18T06:57:27Z
- exit code: 0
- main before: ad6f9ec · main after: a564ec4
- permission mode: auto

## The agent's report

# Report: note 0129, the fact list of `made-2025-s1-p4-2`

## 1. Merged
The note's work is merged to `main` with a merge commit, and both `main` and `work/0129-p4-2-list` are pushed.
- `1993c87`: the list change and the one line in `made/RULES.md`.
- `aab4b67`: the `BANK_STATUS.md` line, counts only.
- `a564ec4`: the merge.

Before starting I checked what the note asked: the 0128 line is in `BANK_STATUS.md`, and 0127's line is in `made/RULES.md`.

## 2. Claims taken out
- **How many:** 5, all from the choices of `made-2025-s1-q23-2` (choices 1, 2, 2, 3 and 4). Each begins "Supposed:". This matches what 0126 listed.
- **Their marks:** 2 true (kept), 2 not sure ("make again"), 1 false ("make again").
- **The list, before and after:** 28 claims before, 23 after.
- **Counts after:** 23 true, 1 not sure, 0 false. The not sure claim is the old wording of a claim that was said less; its new wording is one of the 23 true. No claim is now "make again".
- **Why not recorded in the list:** the list's shape has no place for a line saying why a claim was taken out. `facts.note` must be four digits, and `done` allows only kept, cut, said less or "make again". So I added nothing there. The commit message and `BANK_STATUS.md` hold the why.

## 3. Nothing else changed
I checked this by code: I compared the file on `main` with the new one, field by field.
- Only `version` changed (2 to 3), plus the five claims coming out.
- The other 23 claims are the same, in the same order, word for word, with the same marks and done.
- The passage, its questions, choices, solutions, `word_count` and `status` ("draft") are unchanged.
- `updated` was already 2026-12-18, today's date, so it stays the same.
- `git diff main --stat` before the merge showed only the passage file, `made/RULES.md` (1 line) and `BANK_STATUS.md`.

## 4. Checks
- **Before the change:** `npm ci`, `npm run types`, `npm test` (456 tests, all pass), check-made, check-notes, `lists --check`, `pastpapers/check` and check-copy all ended with 0.
- **After the change:** `npm run types` 0 and `npm test` (456 tests, all pass).
- **check-made:** ended with 0, and it no longer lists `made-2025-s1-p4-2` as holding a claim to make again. Only `made-2025-s2-p1-4` is still listed.
- **made-blind:** ran and ended with 0. It changed no tracked file.
- **Other checks:** check-notes, `lists --check`, `pastpapers/check` and check-copy all ended with 0.
- **Failing runs:** none.
- **Not run:** no fetch and no request to any site, as the note asked.

## What is not done, and what I need
- Nothing is left undone from this note.
- The owner may overrule the supervisor's ruling. The new line in `made/RULES.md` records it as "the owner's to overrule".
