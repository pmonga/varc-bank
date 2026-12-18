# Report on 0218-the-fact-list-of-2025-s2-q24-3.md

- started: 2026-12-18T16:59:22Z
- finished: 2026-12-18T17:03:13Z
- exit code: 0
- main before: 1f90c56 · main after: 788e1e5
- permission mode: auto

## The agent's report

# Report on note 0218: the fact list of `made-2025-s2-q24-3`

**1. Merged.** The fact list for `made-2025-s2-q24-3` is written and merged to `main`, and both the branch and `main` are pushed.
- Commits: `485c4ef` (the fact list), `d727842` (`BANK_STATUS.md`, one line), `788e1e5` (the merge commit).
- Before starting: 0214 is on `main` (`grep -c` gave 1). The unit had no `facts` list, and no earlier run had left work behind.

**2. Counts.**
- 13 claims: 13 true, 0 not sure, 0 false.
- None cut, none said less, none to make again. All 13 are `kept`.
- `made_up` is false: the text has no made-up case, person, place or figure. It tells how pearls form in nature.

**3. Claims not marked true:** none. I took most care over the words the note names:
- "seldom" (a pearl begins with sand): true. Sand is rarely the start; parasites or displaced tissue mostly are.
- "for years": true. The sentence tells the natural start, and a natural pearl takes years. Cultured pearls can grow in a year or two, but the sentence is not about them.
- "far tougher": true. Nacre resists cracking hundreds to thousands of times better than plain aragonite.
- What the mantle cells give off: true. Aragonite in a conchiolin matrix.
- "a protein called conchiolin": true. Dictionaries call it a scleroprotein; that it is a mix of proteins with some chitin is a finer point the text does not deny.
- "a hard mineral", for aragonite: true. It is hard beside the softer conchiolin, which is how the sentence sets it.

**4. Text changes:** none. `version` stays 1 and no pointer word was touched.

**5. "Make again":** the question holds no such claim.

**6. Rule 6 (a real story with the names changed):** no. The text tells how a thing in nature works, with no person, place or event behind it.

**7. What I opened.** Only these:
- the question's `question.json` and `solution.json`;
- its `metadata.json`, apart from the `review` lines;
- `made/RULES.md`;
- the `facts` blocks of `made-2025-s1-q19-5` and `made-2025-s2-q23-3`, for their shape.

I did not open the question's `css.json`, its `review` lines, any past paper or record, a brief, `checks/`, `study/notes/`, any other made unit (the old q24-1 and q24-2 included), or 0214's report or scratch files. Nothing was fetched.

One slip: to match the line format, I printed the last three lines of `BANK_STATUS.md` (the 0215 to 0217 lines). The note said to read no line of it but the `grep -c`.

**8. Tests and checks.** Before and after the change, all of these passed:
- `npm ci` (before only), `npm run types` and `npm test`: 500 of 500 tests both times, with the exit code read directly.
- `check-made.ts` ends with 0. After the change it no longer lists `made-2025-s2-q24-3` as without a list (8 draft units still have none), and it names no unit as holding a claim to make again.
- `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `pastpapers/check-copy.ts` all end with 0.

After the change only:
- `made-blind.ts --draft` runs and gives 10 items (2 sets, 8 standing alone). The sheet was saved in `scratch-0218/` only, not in the repo.
- `made-active.ts --dry` would write 0 files. Counts are 37 active, 0 validated, 10 draft.
- `git diff main --stat` shows only the question's `metadata.json` and `BANK_STATUS.md`.

No run failed. Everything the note asks for was run.

**Not done:** nothing.
**What I need:** nothing.
