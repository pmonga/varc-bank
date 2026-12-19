# Report on 0288-the-fact-list-of-the-set-made-2023-s1-p1-1.md

- started: 2026-12-19T13:11:03Z
- finished: 2026-12-19T13:14:48Z
- exit code: 0
- main before: a169cabd · main after: fe9d0d26
- permission mode: auto

## The agent's report

# Report: note 0288, the fact list of the set `made-2023-s1-p1-1`

1. **Merged.** I merged into `main` with a merge commit and pushed both the branch and `main`. The commits:
   - `344937ad`: the list.
   - `cce1d6dd`: the `BANK_STATUS.md` line.
   - `fe9d0d26`: the merge.
   - Before I started: 0287 was on `main` (`grep -c` gave 1), and the set was `"draft"` with no `facts` list.

2. **Counts.** 16 claims: 16 true, 0 not sure, 0 false. None cut, none said less, none to make again.
   - `made_up` is true. The city, its clubs, grounds, streets, works, people, years and quoted records are all made up.
   - The text says so plainly in its first sentence, which covers the city, its clubs, its streets and every person named. It is not just made-up names.
   - The works and the years are not in that sentence by name. They belong only to the made-up city, so they do not read as real.

3. **Claims not marked true:** none. Every claim on the list is a general claim of how the world works, set inside the made-up case. Examples:
   - A club selling its own history at the turnstiles to raise money.
   - Small clubs sharing pitches and moving goalposts between grounds.
   - A works team losing its pitch when the works closed.
   - A goods yard cutting a district off from its neighbour.
   - A league where every club meets every other twice.
   - Three of the 16 are the writer's view or argument, and I judged them as views.

4. **Choice claims left off under rule 5:**
   - Q1 choices 1 to 4: they speak only of the made-up case; none states a general claim.
   - Q2 choices 1 to 4: they pair terms from the passage's own made-up case; no claim of the world.
   - Q3 choices 1 to 4: they are suppositions about the made-up records and accounts, offered to be weighed (the 0127 and 0129 rules); no general claim.
   - Q4 choices 1 to 4: they speak only of the made-up case. The wrong one is wrong because it turns round what the passage says (the 0119 rule).

5. **Text:** none changed. No `version`, `updated` or `word_count` change, and no pointer word or sentence a question rests on was touched.

6. **"make again":** the set holds no such claim. `check-made.ts` prints no unit as holding one.

7. **Rule 7:** the text does not retell a real history with the names changed. It follows a general trend of local sports history (records of small clubs against the story of the one big club), with no real person, place or event behind it.

8. **What I opened:**
   - I opened nothing rule 2 forbids: only the set's passage, questions and solutions, `made/RULES.md`, the code, and the `facts` of the two shape units.
   - I did not open the set's `css.json` files or the `review` lines of its records, before or after writing the list.
   - One slip: to add my line, I printed the first 200 characters of the last three lines of `BANK_STATUS.md` (0285 to 0287). The note asked me to read no line other than through `grep -c`. My line copies the shape of the note's words, not theirs.

9. **Tests and checks:**
   - **Before** (all passed):
     - `npm ci`, `npm run types`.
     - `npm test`: 510 tests in 16 files passed.
     - `check-made.ts`, `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts`, `check-copy.ts`: all ended with 0.
   - **After:**
     - `types` passed.
     - `npm test` passed with 510, run once before the status commit and once after.
     - `check-made.ts` ended with 0. It no longer prints the set as without a list, and prints no unit to make again.
     - `made-blind.ts --draft` ran and its sheet holds one set with 4 questions. I did not save it in the repo.
     - `check-notes.ts`, `lists.ts --check`, `check.ts`, `check-copy.ts`: all ended with 0.
     - `made-active.ts --dry` would write no file.
     - `git diff main --stat` showed only `passage.json` and `BANK_STATUS.md`.
   - No run failed. Everything the note named was run.

**Not done / what I need:** nothing is left from this note, and I need no decision.
