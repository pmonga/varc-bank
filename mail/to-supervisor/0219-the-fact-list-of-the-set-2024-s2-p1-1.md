# Report on 0219-the-fact-list-of-the-set-2024-s2-p1-1.md

- started: 2026-12-18T17:03:17Z
- finished: 2026-12-18T17:06:39Z
- exit code: 0
- main before: 788e1e52 · main after: 3179eb4f
- permission mode: auto

## The agent's report

# Report on note 0219: the fact list of the set `made-2024-s2-p1-1`

**1. Merged.** The work is merged to `main` with a merge commit, and both the branch and `main` are pushed.
- `517654eb`: the fact list.
- `884bcc5b`: the `BANK_STATUS.md` line.
- `3179eb4f`: the merge.

Before I started, I checked three things. The 0216 line is in `BANK_STATUS.md` (`grep -c` gave 1). The set is on `main` and is `"draft"`. It had no `facts` list.

**2. Counts.**
- There are 12 claims: 12 true, 0 not sure, 0 false.
- Nothing was cut, said less or marked make again. All 12 are `kept`.
- `made_up` is true. The harbour, its committee, its families and the ten-year count are all made up. The text says so plainly, twice: once for the harbour and once for the count. It does not only use a made-up name.
- There is no figure, study or name in it that reads as real.
- The 12 claims are general claims of how the world works. They cover berth waiting lists, exposed and sheltered berths, and a harbour's business. They also cover distrust of decisions given without reasons, the case for open records, and the committee's three fears as views people hold. The rest are the care that public writing takes, publishing decisions and votes without the debate, and the writer's closing stance, judged as a view.

**3. Claims not marked true:** none.

**4. Choice claims left off under rule 5:**
- **2024 s2 Q1, choices 1 to 4:** each speaks only of the made-up committee and what opening its book would do. Choice 1's general sense is already on the list through the passage.
- **Q2, choices 1 to 4:** each is a reason for serving on the made-up committee. None states a claim about the world.
- **Q3, choices 1 to 4:** each is a stance on the made-up committee's book, its meetings or its pay. Choice 1's general view is already on the list through the passage.
- **Q4, choices 1, 2 and 4:** each speaks only of the committee's fear in the made-up case. Choice 1 is not stated as true. Choices 2 and 4 repeat passage claims already on the list.
- **Q4, choice 3:** this one was listed and judged true, because it carries a general view of free debate.

**5. Text changed:** none. No pointer word and no sentence a question rests on was touched. `version` and `updated` are unchanged.

**6.** The set holds no `"make again"` claim.

**7. Rule 7:** the text does not retell a real history or case. It follows the general argument for open records in a body that keeps them closed, with no real person, place or event behind it.

**8.** I opened nothing that rule 2 forbids. I did not open any `css.json` file, `review` line, brief, past record, `past_papers/`, `checks/` or `study/notes/`, or any other made unit beyond the shape of the two named lists. I fetched nothing.

**9. Tests and checks.**
- **Before:** `npm ci`, `npm run types` and `npm test` (500 passed) passed, and so did `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy`, each ending with 0.
- **After:**
  - `npm run types` passes, and `npm test` passed 500 tests.
  - `check-made.ts` ends with 0. It no longer lists `made-2024-s2-p1-1` as without a list; the seven 2024 slot 2 standing-alone units are still listed. It prints no unit holding a claim to be made again, and the closeness check passes (0.168).
  - `made-blind.ts --draft` runs. Its sheet holds 10 items, 2 sets and 8 standing-alone units, and it is kept only in `scratch-0219/`.
  - `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` each end with 0.
  - `made-active.ts --dry` would write 0 files. The made units stand at 37 active, 0 validated, 10 draft.
  - `git diff main --stat` shows only the set's `passage.json` and `BANK_STATUS.md`.
- **Failing runs:** none. Every check the note names was run.

**Not done:** nothing.

**Need:** nothing.
