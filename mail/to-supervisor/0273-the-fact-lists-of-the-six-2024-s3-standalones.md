# Report on 0273-the-fact-lists-of-the-six-2024-s3-standalones.md

- started: 2026-12-19T09:55:43Z
- finished: 2026-12-19T10:01:04Z
- exit code: 0
- main before: 0fa67b13 · main after: 59aed848
- permission mode: auto

## The agent's report

# Report on note 0273: the fact lists of the six standing-alone questions of CAT 2024 slot 3

## What happened

I wrote all six fact lists, and they are merged and pushed. Note 0272 is on `main` (`grep -c` gave 1). All six questions were `"draft"`, and none had a fact list before.

1. **Commits** on `work/0273-facts-2024-s3-alone`, merged into `main` by merge commit `59aed848`:
   - `1b901fab` q01-1
   - `3a604909` q06-1
   - `a3904ec8` q08-1
   - `a949a5a1` q18-1
   - `1cbf819c` q19-1
   - `18f88287` q20-1
   - then one `BANK_STATUS.md` line, counts only.

2. **Counts.** No question has a claim cut, said less or to be made again. Every case is made up.

| Question | Claims | True | Not sure | False | From choices | Made up, and is that plain? |
|---|---|---|---|---|---|---|
| q01-1 | 3 | 3 | 0 | 0 | 0 | yes; "made-up town" |
| q06-1 | 4 | 4 | 0 | 0 | 0 | yes; the firm is "invented" |
| q08-1 | 3 | 3 | 0 | 0 | 0 | yes; the town and the trial are both said to be made up |
| q18-1 | 2 | 2 | 0 | 0 | 0 | yes; a "picture drawn here" and an "imagined" school |
| q19-1 | 4 | 4 | 0 | 0 | 0 | yes; "made-up hill town" |
| q20-1 | 4 | 4 | 0 | 0 | 0 | yes; "made-up town" (its one juggler sits inside that town) |

   No text gives an invented figure, study or name as real. What is said only of an invented case is not listed. The general claims about the real world are listed:
   - how a marquee is held down;
   - how old pewter is dated;
   - what tiles cost against slate;
   - what a slump in one trade does to a town;
   - how buskers are paid.

3. **Claims not marked true:** none.

4. **Summary choices left off the list under rule 5:**
   - **q01-1:**
     - Choices 1, 2 and 4 speak only of the text's own made-up club, rulebook and toys, and state no general claim about the world.
     - Choice 3 speaks only of the made-up case too, and its overreach is the reason it is wrong.
   - **q18-1:**
     - Choices 1, 3 and 4 speak only of the imagined school of coaches and its strands.
     - Choice 2 speaks only of that case, and its value judgment is of the case, not a claim about the world.

   The gap questions' choices are gap numbers. For q06-1 and q08-1, all five sentences were listed as text.

5. **Text changes:** none, so no pointer word and nothing a question rests on was touched.

6. **Questions holding a `"make again"` claim:** none.

7. **Rule 7:** none of the six retells a real story.
   - **q01-1:** it puts a general policy debate (rules that cannot keep pace with things changed at their core) onto toys, with no real person, place or event.
   - **q06-1:** it follows a general pattern (build too much, then strip back) inside an invented trade practice. It is not a real case.
   - **q08-1:** it follows the general finding that averaged guesses can beat experts. Its trial is not a known real one retold.
   - **q18-1:** it is an imagined debate about one habit. There is no real school or event behind it.
   - **q19-1:** it follows a real general trend (slate losing ground to cheaper tiles), but no specific real event, date or figure I know of.
   - **q20-1:** a general cost squeeze in a made-up town. It is not a real case.

8. **What I opened:** only the six questions' `question.json`, their `metadata.json` (its keys and format only, never the `review` lines), `made/RULES.md`, the code of `check-made.ts`, and the `facts` of the two shape units. I did not open `css.json` or the solutions. I opened nothing that rule 2 forbids, and fetched nothing.

9. **Tests and checks:**
   - Before: `npm ci`, `types`, `npm test` (500 passed), `check-made.ts`, `check-notes.ts`, `lists.ts --check`, `check.ts` and `check-copy.ts` all exited 0.
   - After:
     - `types` exits 0, and `npm test` passed 500 of 500.
     - `check-made.ts` exits 0 and says "all checks pass". It no longer lists any of the six as without a list, and lists no unit as holding a claim to be made again.
     - `made-blind.ts --draft` runs and its sheet holds 6 items; it is kept in scratch only.
     - `check-notes.ts`, `lists.ts --check`, `check.ts` and `check-copy.ts` all exit 0.
     - `made-active.ts --dry` would write 0 files, and nothing changed.
     - `git diff main --stat` showed only the six `metadata.json` files and `BANK_STATUS.md`.
   - No run failed. Nothing named in the note was left unrun.

## Not done and needed

Nothing is left from this note, and I need no decision. The six questions are still `"draft"`: their two blind readings come next, in a later note.
