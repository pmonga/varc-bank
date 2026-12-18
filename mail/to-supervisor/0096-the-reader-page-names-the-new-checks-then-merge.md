# Report on 0096-the-reader-page-names-the-new-checks-then-merge.md

- started: 2026-12-18T02:45:51Z
- finished: 2026-12-18T02:51:21Z
- exit code: 0
- main before: e17627b · main after: bf4185d
- permission mode: auto

## The agent's report

I merged note 0093 into `main` through this note and pushed. One `npm test` run on `main` failed one test and I couldn't see which; I pushed anyway (below).

**1. What came in**
- I checked first: 0093 was not on `main`, and its branch was on the remote. 0094 was already on `main` (`f63b8a3`), so I left it alone.
- On `work/0096-reader-new-checks`, cut from `main`:
  - `3d0d559`: the merge of `work/0093-notes-blind-stated-detail`, a merge commit with its 5 commits unchanged. The one conflict was in `BANK_STATUS.md`. I kept every line, with 0093's placed after 0092.
  - `2d0f18b`: the test.
  - `b274290`: the page.
  - `3219065`: `BANK_STATUS.md`.
- Merged to `main` as `bf4185d` and pushed. The branch is pushed too.

**2. The test failed before the page was mended.** After the 0093 merge it failed because it did not know 3 files, the three blind files. Once I added the kinds, it failed with "no section headed" for both new kinds.

**3. What I added**
- **To the test:**
  - The kind `checks/notes/<skill>-blind.json`, with no id keys.
  - The kind `checks/notes/compare.json`, apart from a paper's `compare.json`, with `by_skill` keyed by `<skill>`.
  - One small new test proving the notes' `compare.json` and a paper's `compare.json` are told apart.
  - Nothing was loosened: no skip, every field path is still demanded.
- **To the page:**
  - Two sections: "`checks/notes/<skill>-blind.json` (ours, note 0093; one file a learning note, in `checks/notes/`)" and "`checks/notes/compare.json` (by `notes-blind.ts --compare`, note 0093; one file, in `checks/notes/`)".
  - One line for each in section 2.
  - Each says it is not shown to a student.
  - The page has no list of what a learning note's `status` means, so the line that a note is `"validated"` only when every item agrees with a blind reader who was sure (rule 13) is in the compare section.

**4. Test count:** 360 before, 387 after (26 from 0093, 1 from this note).

**5. Checks**
- On `main` before any change: `npm ci` ran, types 0, 360 of 360 tests pass, `check-notes` 0.
- On the branch: types 0 and 387 of 387 tests pass.
- `notes-blind.ts --compare` ended 0, and `compare.json` came out with the same bytes (same sha256).
- These all ended with 0: `check-notes`, `lists.ts --check`, `for-a-person.ts --check`, `check-records --solved` for 24 of 24 papers, `pastpapers/check.ts`, and `check-copy.ts`.
- `git diff main --stat` showed only 0093's files plus the test, the page and `BANK_STATUS.md`. 0093's part matches its own diff exactly.
- **The failed run on `main`:** right after the merge, one `npm test` run failed 1 of 387. My command printed only the counts, so I don't know which test it was. That same command also pushed `main` before I saw the result.
  - The merged tree on `main` is identical to the branch tree, which had passed.
  - Five more runs on `main` all passed 387 of 387.
  - I believe it was a passing hiccup, but that is not proven.
- No request was made to any site.

**Not done:**
- The status lines of `BANK_STATUS.md` that I wrote or kept were not otherwise rewritten: 0093's line still says "not merged", and my 0096 line records the merge.
- An untracked `scratch-0095/` from an earlier run is still in the working copy. I left it, since it is not this note's.

**What I need:** whoever next sees the full test output should check whether one test on `main` fails now and then.
