# Report on 0132-fact-list-of-s2-p1-5.md

- started: 2026-12-18T07:05:42Z
- finished: 2026-12-18T07:09:40Z
- exit code: 0
- main before: cbac424 · main after: 212c5d5
- permission mode: auto

## The agent's report

# Report on note 0132: the fact list of `made-2025-s2-p1-5`

1. **Merged.** The fact list is written and merged to `main` with a merge commit, and both the branch and `main` are pushed. Branch `work/0132-facts-s2p1-5`. Note 0131 was on `main`, so the work went ahead. Commits:
   - `0fa130d`: the fact list. No text changed.
   - `5861af3`: `BANK_STATUS.md`, one line of counts.
   - `212c5d5`: the merge.

2. **Counts.**
   - 35 claims: 35 true, 0 not sure, 0 false.
   - 35 kept; 0 cut, 0 said less, 0 "make again".
   - `made_up` is false. The plant is real; the cross and the chemists' test are given as suppositions.
   - No claim comes from a choice alone.
     - Four choice lines repeat claims already in the passage: three in q01 and one in q02. Each is listed once, as a passage claim.
     - The other choices are not listed, by the rules in `made/RULES.md`:
       - Some speak only of the passage's made-up cross or of the made-up compound, and state no general claim.
       - One is wrong because it states a false thing the passage itself puts right.
       - One repeats the passage's own claim.

3. **Claims not marked true:** none. Two came closest, and I marked both true after thought. Each has a line of why in the list:
   - **How a shoot is built.** The passage says a shoot is built joint by joint, each joint starting with a leaf. This holds for seed plants in general, and the passage says it only of the heath family, which is not wrong.
   - **The supposed cross.** Grandchildren that show one loss without the other mean the two losses are inherited apart. I judged "linked" in the passage's plain sense (going as one), not in the narrow genetic sense of genes that sit close together.

4. **Text unchanged.** `word_count`, `version` and `updated` were left as they were. Nothing a question rests on was touched.

5. **No "make again" claim** is in the set.

6. **Nothing forbidden was opened.** I opened only:
   - the set's passage, its questions and their solutions
   - `made/RULES.md`
   - `check-made.ts`, for the shape of the list
   - `BANK_STATUS.md`

   I did not open:
   - any older set of this passage (`-1` to `-4`) or its list, git history included
   - any past passage or question, or their records
   - `past_papers/`, any brief, `checks/` or `study/notes/`
   - the questions' `metadata.json` and `css.json`, the design copy, or any other made unit

   Nothing was fetched, by any tool.

7. **Checks.**
   - **Before** (all ended with 0): `npm ci`, `npm run types`, `npm test` (456 passed, 16 files), `check-made.ts` (it listed the set as having no list yet), `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts`, `check-copy.ts`.
   - **After** (all ended with 0):
     - `npm run types`
     - `npm test`: 456 passed. The exit code was read directly, not through a pipe.
     - `check-made.ts`: the set is no longer listed as having no list. Its likeness to the parent is 0.179, with 0 shared runs of five words.
     - `made-blind.ts`: it ran and left no file in the tree.
     - `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts`, `check-copy.ts`
     - `git diff main --stat`: only `passage.json` of the set and `BANK_STATUS.md` changed.
   - No run failed. Every check the note names was run.

**Not done:** nothing in this note. The set is still `"draft"`. It needs its two blind readings and the supervisor's read before it can be `"validated"`.

**Needed:** nothing.
