# Report on 0073-the-2020-questions-that-differ-from-the-key.md

- started: 2026-12-17T19:25:52Z
- finished: 2026-12-17T19:32:58Z
- exit code: 0
- main before: 3b13fb8 · main after: 11c51b5
- permission mode: auto

## The agent's report

# Report: note 0073, the 2020 questions where our answer and the key differ

**1. Merged.** Note 0069 was already on `main`. Branch `work/0073-differs-2020` was merged to `main` with a merge commit (11c51b5), and both were pushed.
- 4767428: the 5 records
- fd8a877: the key program run and the three compare files
- 5fb0282: `BANK_STATUS.md`

The compare files listed the same 5 questions the note names.

**2. The 5 questions**
- **2020 slot 1, q01:** ours 1 → key 4. **(a) persuaded.** `sure` was sure, still sure. What our first solve missed: the paragraph's turn. In its middle, Europe gives up the political ways it had used for centuries to take part in a world with several centres of power. So the union is a break, not the end of steady change. The history before it is only the setup, and Europe is shown inventing ideas of world order, not following them. Choice 1's word for the end point echoes a phrase about an era, not Europe's own path.
- **2020 slot 1, q12:** ours 3, key 4. **(b) not persuaded.** `sure` was not sure, still not sure.
  - Ours: paragraph 3 gives changing value only to Tang coins, and paragraph 5's list of what today shares with the Tang gives only the forms of money and their uses.
  - The key's: paragraph 5 sets the change now going on against the likenesses, and nothing tells of the Tang system changing.
  - Each case rests only on the passage saying nothing on one side.
- **2020 slot 2, q09** (the sentence that does not belong): ours 5, key 4. **(b) not persuaded.** `sure` was not sure, still not sure.
  - Ours: 2-4-1-3 is one line on whose past or future gets looked at, and the "genre" sentence adds nothing it needs.
  - The key's: 5 can open, with 2 taking up what we do with such stories. Then 1 carries the victims' past into 3, and 4 only repeats that half.
  - Both sets of four read whole, so the links do not decide.
- **2020 slot 2, q15** (an "if true … EXCEPT" question): ours 1, key 4. **(b) not persuaded.** `sure` was **sure**, now not sure.
  - Ours: paragraph 4 cites farm finance as a caution that control gathers in few hands, and choice 1 turns that into advice.
  - The key's: paragraph 1 asks for scrutiny before renewables are hailed as the way to cut carbon, and choice 4 moves that to a condition before they may be offered as an investment.
  - Each choice says a little more than its paragraph, so this is a case to weigh, not a slip.
  - Choices 2 and 3 are borne out by paragraphs 3 and 2.
- **2020 slot 3, q23** (the sentence that does not belong): ours 1 → key 3. **(a) persuaded.** `sure` was not sure, still not sure. What our first solve missed: two links.
  - Sentence 1's "these algorithms" points back to the algorithms named in sentence 4.
  - Sentence 5's stated cause, the training data, is sentence 1's claim.
  - So 2-4-1-5 reads whole, and sentence 3 has nothing tying it to the others.
  - A case for 1 is left (5 can also read as an example of missing context), so it stays not sure.

**3. Counts.** 2 persuaded and 3 not. Of the 2 persuaded, 1 had been marked "sure" (2020 slot 1, q01).

**4. Kind of slip, for the persuaded ones.** 2020 slot 1, q01: a line misread. 2020 slot 3, q23: a link missed.

**5.** No explanation was read, no kept key page was opened, and no request was made to any site. Every tool ran from the repo root. One scratch script of my own, which only writes the record fields, sits in `../scratch-0073/`.

**6. Checks**
- **At the start, all passed:** `npm ci`, `npm run types`, `npm test` (227 passed), `check.ts` (0), `check-copy.ts` (0), and `check-records --solved` for all 23 solved papers.
- **A note on paths:** the note gives `check-records.ts` without a folder, and it is not in `scripts/pastpapers/`. It, `key.ts` and `key-compare.ts` are in `scripts/bank/`, and I ran them from there.
- **After the record commit, before the key program:** `check-records` failed on 2020 slot 1 q01 and 2020 slot 3 q23 because "agrees_with_ours" was out of date. This was expected: the key program sets that field. After the key program ran, the check passed.
- **The key program** (`key.ts`, note 0073) marked none of the 5 "validated". All 5 stay `solved`.
- **The compare program** (`key-compare.ts`), run again: 2020 slot 1 has 24 agree and 1 differ, slot 2 has 23 agree and 2 differ, slot 3 has 24 agree and 0 differ.
- **The final gate passed:** types, tests (227), `check.ts` 0, `check-copy.ts` 0, `check-records --solved` 0 on all 23 papers. Only these 5 question folders changed, and `passages/` is unchanged.
- **Not run:** `check-copy` only catches long runs copied from the kept key pages. Whether `doubt`, `wrong`, the ways or the css repeat 8 words in a row of a passage, question or choice was checked by my own reading only, and the `--solved` check.

**What I need:** a person to read the 3 questions listed for a person: 2020 slot 1 q12, 2020 slot 2 q09 and 2020 slot 2 q15. Each record's `doubt` gives both cases.
