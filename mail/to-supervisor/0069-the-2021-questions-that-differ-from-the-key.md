# Report on 0069-the-2021-questions-that-differ-from-the-key.md

- started: 2026-12-17T18:53:46Z
- finished: 2026-12-17T18:58:56Z
- exit code: 0
- main before: 2ce597c · main after: 4a6e327
- permission mode: auto

## The agent's report

# Report on note 0069: the three 2021 questions where our answer and the key differed

## 1. Merged

`work/0069-differs-2021` is merged to `main` with a merge commit (`4a6e327`), and both the branch and `main` are pushed. Note 0065 was on `main` at the start (`14256e4`).

The commits:
- `b51430e`: the 3 records.
- `9daca35`: the key run and the new compare files.
- `b96b205`: the `BANK_STATUS.md` line.

The list in the files matched the note: 2021 slot 1 q14 and q21, and 2021 slot 3 q03. Slot 2 has no differs.

## 2. Each question

- **2021 slot 1, q14:** ours was 4, the key says 1. **(a) Persuaded.** `sure` was not sure and stays not sure.
  - **What our first solve missed:** paragraph 3 only puts forward the "twins" idea as a starting guess. The author says it *might* be so, and only *insofar as it proves so*. Choice 1 states it as a settled fact, which goes further than the passage.
  - **Our old answer, 4:** we had read 4 as saying utopias exist *only* on paper. It does not say that. Paragraph 2 traces a written tradition of utopias from More, through Campanella, to the twentieth century, so 4 can be drawn from the passage.
  - The new `doubt` keeps 4's remaining case: the passage never uses the word "imaginary".
- **2021 slot 1, q21:** ours is 3, the key says 2. **(b) Not persuaded.** `sure` was sure and is now not sure.
  - **Ours:** paragraph 3 gives the experiment's result, waits stretched step by step to over two minutes. Choice 3 agrees with that, though it adds little that the passage has not already given.
  - **The key's:** paragraph 5 links self-control to social life, so a social cuttlefish would fit that pattern. But the same paragraph says cuttlefish live alone.
- **2021 slot 3, q03:** ours is 3, the key says 2. **(b) Not persuaded.** `sure` was sure and is now not sure.
  - **Ours:** paragraph 3 says only that the old clock is not *more* precise than an atomic clock, and paragraph 4 puts atomic clocks near the limit of accuracy. So the author never argues the two are equal.
  - **The key's:** in paragraph 1 the price of accuracy is ordered energy turned into entropy, and heat is only the way it spreads. Its accuracy is the clock's, not a measurement's. So choice 2 names the wrong thing as the price. This is a choice that says a little more than the passage, a case to weigh, not a slip.

Each of the 3 has the one review entry the note asks for, and its status is still "solved". None is validated. q21 and q03 are listed for a person.

`key.ts` raised q14's `version` by one more, to 3, when it set `agrees_with_ours`. Its own code does this for a re-solved answer, and note 0065 got the same result.

## 3. Counts

- 1 persuaded, 2 not persuaded.
- Of the persuaded one, 0 had been marked "sure".
- 2021 now stands at 70 agree, 2 differ. Over the 22 keyed papers: 533 agree, 36 differ, 5 no key; 510 validated.

## 4. Kind of slip

- 2021 slot 1, q14: scope.

## 5. What was opened or run

- No explanation was read, and no kept key page was opened.
- No request was made to any site.
- Every tool was run from the repo root, and `npx` installed nothing.
- My one scratch script is in `../scratch-0069`, next to the earlier notes' scratch folders.

## 6. Checks

All of these passed at the start and again at the end:
- `npm ci` (start only), `npm run types`, and `npm test` (227 of 227).
- `check.ts` and `check-copy.ts`, both ending with 0.
- `check-records --solved` for all 22 solved papers, each ending with 0.

Between the two commits, `check-records` for 2021-1 failed once, as expected: q14's `agrees_with_ours` was out of date until `key.ts` ran. `key.ts` then marked none of the 3 validated.

`git diff main --stat -- questions` showed only the 3 question folders, and `passages/` is unchanged.

Nothing the note asked for was skipped.

## Not done, and what I need

- Nothing in the note is left undone.
- **A person's ruling is needed on 2021 slot 1 q21 and 2021 slot 3 q03.**
