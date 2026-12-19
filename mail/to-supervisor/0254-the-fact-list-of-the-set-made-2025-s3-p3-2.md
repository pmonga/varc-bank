# Report on 0254-the-fact-list-of-the-set-made-2025-s3-p3-2.md

- started: 2026-12-19T06:10:12Z
- finished: 2026-12-19T06:13:55Z
- exit code: 0
- main before: 0289f67b · main after: 479a4c87
- permission mode: auto

## The agent's report

# Report: note 0254, the fact list of the set `made-2025-s3-p3-2`

1. **Merged.** The work is merged to `main` with a merge commit (`479a4c87`), and both the branch and `main` are pushed. There are two commits:
   - `2f5041de` adds the fact list.
   - `49388574` adds the one-line `BANK_STATUS.md` entry.

   Before I started, 0253 was on `main` (1 matching line by `grep -c`). The set was `"draft"` and had no `facts` list.

2. **Counts.** The list has 12 claims: 12 true, 0 not sure and 0 false. All 12 are kept; none was cut, said less or marked "make again". `made_up` is true. The hall, town, firm, people, rules, dates and counts are all made up. The text says so plainly in its first sentence, so it is not only using made-up names. No figure, study or name reads as real without being said to be made up. The 12 claims are general claims of how the world works, set inside the made-up case:
   - traders sharing a pool of crates
   - pooled crates kept in a depot, marked and hired out by the day
   - an owner controlling a hall's stalls, rents and rules
   - traders' own bodies
   - wooden produce crates in use by the 1890s
   - crates lost to buyers who keep them
   - owners marking crates
   - owners raising income through fees
   - carters walking out
   - a users' body putting its case in a pamphlet
   - a claim to a thing by long use, given as the users' argument
   - workers leaving for steadier work elsewhere, such as a cold store

3. **Claims not marked true:** none.

4. **Choice claims left off the list under rule 5:**
   - Q17 (2025 slot 3, made question 17-2), choices 1–4: each speaks only of the made-up case and states no general claim of the world.
   - Q18, choices 1–4: these are findings offered to be weighed, about the made-up yard (note 0129). The general idea behind choice 1 is true in any case.
   - Q19, choices 1–4: each speaks only of the two made-up rules.
   - Q20, choices 1–4: each speaks only of the made-up firm and hall.

5. **Text:** none changed. No `version`, `updated` or `word_count` changed, and no pointer word or sentence a question rests on was touched.

6. **"Make again":** the set holds no claim marked "make again".

7. **Rule 7 (a real story retold):** no. On a second whole reading I found no real history or case I know retold with the names changed. It follows only a general pattern: an owner taking a shared stock into its control, and users claiming an older right. No real person, place or event stands behind it.

8. **What I opened:** nothing rule 2 forbids. I opened only:
   - the set's passage, its four questions and solutions, and the keys of its records
   - `made/RULES.md`
   - the facts of `made-2024-s2-p1-1` and `made-2025-s2-q23-3`, for the shape of the list only
   - the git diff of note 0219's commit to `made-2024-s2-p1-1`, only to see whether `version` and `updated` change when only a list is added (they do not)

   I looked at the `review` lines and the keys of `css.json` only after the list was written. Nothing was fetched.

9. **Checks.**
   - **Before:** `npm ci`, `npm run types` and `npm test` (500 passed) all passed. `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0. `check-made` listed this set as without a list.
   - **After:**
     - `npm run types` passed, and `npm test` passed with 500 tests.
     - `check-made` ended with 0. It no longer prints this set as without a list, and prints no unit as holding a claim to be made again.
     - `made-blind.ts --draft` ran and holds 4 items (1 set, 4 questions). The sheet was kept in `scratch-0254/` only.
     - `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0.
     - `made-active --dry` would write 0 files.
     - `git diff main --stat` showed only the set's `passage.json` before the `BANK_STATUS.md` commit.
   - No run failed.
   - **Not run:** I did not re-run the gate after the one-line `BANK_STATUS.md` commit, which changed only that file.

**Not done:** the set's two blind readings, which are for later notes.

**Needed:** nothing.
