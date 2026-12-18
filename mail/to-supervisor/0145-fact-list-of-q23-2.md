# Report on 0145-fact-list-of-q23-2.md

- started: 2026-12-18T08:26:11Z
- finished: 2026-12-18T08:29:39Z
- exit code: 0
- main before: 8babe23 · main after: 7eff152
- permission mode: auto

## The agent's report

# Report: note 0145, the fact list of `made-2025-s2-q23-2`

1. **Merged.** The work is on `main` and both branches are pushed. Note 0144 was on `main` before I started.
   - `254a8a0`: the fact list.
   - `51b9a9d`: the `BANK_STATUS.md` line.
   - `7eff152`: the merge commit.

2. **Counts.** 9 claims: 9 true, 0 not sure, 0 false. None was cut, said less or marked "make again". `made_up` is false. The list covers:
   - what a villein was, against a peasant;
   - that the wider word covers free and unfree alike;
   - the legal sense of the word in the 14th and 15th centuries;
   - that today's word for a scoundrel is the same word;
   - plague and the shortage of hands;
   - the slow loosening of the bond;
   - few bonds left by about 1500;
   - a word of law sinking into a word of blame;
   - the question the paragraph raises about other words for country people. The paragraph gives it as a matter to look into, and I judged it as that.

3. **Claims not marked true:** none.

4. **The text did not change.** No word of the paragraph, the given sentence, the choices, the solution or the css changed. `version` and `updated` are as they were. Only the `facts` field was added to `metadata.json`.

5. **The unit holds no "make again" claim.**

6. **What I opened.** Only the new unit's four files, `made/RULES.md`, `check-made.ts` (to read the shape of the list), `BANK_STATUS.md` and the output of the checks. I did not open `made-2025-s2-q23-1` or its list (git history included), any past passage, question or record, `past_papers/`, a brief, `checks/` or `study/notes/`. I fetched nothing and sent no web request.

7. **Tests and checks.**
   - **Before:** `npm ci`, `npm run types` and `npm test` (495 passed) all passed. `check-made.ts` ended with 0 and printed `made-2025-s2-q23-2` as the one unit without a list. `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` each ended with 0.
   - **After:**
     - `npm run types` passed, and `npm test` passed with 495 tests.
     - `check-made.ts` ended with 0. It printed no unit without a list, and no unit holding a claim to be made again.
     - `made-blind.ts --draft` ran (exit 0).
     - `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` each ended with 0.
     - `git diff main --stat` showed only `BANK_STATUS.md` and the unit's `metadata.json`.
   - **Failing runs:** none. Every check the note names was run.

**Not done:** nothing.

**Needed:** nothing. The unit is still `"draft"`. Its two blind readings come in a later note.
