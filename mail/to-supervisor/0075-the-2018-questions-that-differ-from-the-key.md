# Report on 0075-the-2018-questions-that-differ-from-the-key.md

- started: 2026-12-17T19:39:55Z
- finished: 2026-12-17T19:49:56Z
- exit code: 0
- main before: 26a6906 · main after: 109b174
- permission mode: auto

## The agent's report

# Report on note 0075: the 8 questions of 2018 where our answer and the key differ

## 1. Merged
The branch `work/0075-differs-2018` is merged to `main` with a merge commit (109b174), and both are pushed. Note 0074 was on `main` when I started, and the compare files listed the same 8 questions the note gives.
- a6b6c70: the 8 records and the two order pairs files.
- e9a4671: the key.ts run and the two key-compare files.
- ed40a9b: `BANK_STATUS.md`.

## 2. Each question
- **2018-1 q01** (summary): ours 1, the key 3. **(b) not persuaded.** It was not sure and stays not sure. Ours rests on the first sentence, which ties how land and the body are seen; only choice 1 keeps that tie, though its "led to" says more than the text. The key's rests on the second and third sentences, the artists and landscape becoming its own subject. But the text says the artists helped people understand landscape's structure, not that they aided its study as a genre. The first site marks 3 as well; that settles nothing.
- **2018-1 q04** (sentence that does not belong): ours 1, the key 2. **(a) persuaded.** It was not sure and stays not sure. Missed: 1 is the opening claim. It sets up the likeness that 3 ("similar") and 4 (bees and translators together) carry out. 2 moves to the later fate of the bee claim (disproved, still repeated), and no other sentence takes that up. Without 1 the other four still read whole, so it stays not sure.
- **2018-1 q22** (sentence that does not belong): ours 1, the key 5. **(a) persuaded.** It was sure and is now not sure. Missed: the "thus" in 1 takes 4 as its premise. A loss spread over many years is small at any one time, so 1 does not clash with the rest. 5 is a "what would have happened" about the public that no sentence takes up. Without 1 the other four still read whole.
- **2018-1 q28** (order): ours 3241, the key 1324. **(a) persuaded.** It was sure and is now not sure. Missed: 2 puts transparency in quote marks as a word already in play, and only 1 puts it there first. Also, the "even if" in 1 needs nothing before it when 1 opens. The pairs are mended.
- **2018-2 q17** (order): ours 3214, the key 3241. **(b) not persuaded.** It was not sure and stays not sure. Ours rests on 1 then 4: 4's "real sacrifice" answers 1's condition that profits are not cut. The key's rests on 2 then 4: the "right thing" in 4 is the change of conduct 2 names last, and 4's pet projects lead into 1's side projects. Each order has a link that holds.
- **2018-2 q25** (sentence that does not belong): ours 1, the key 3. **(a) persuaded.** It was sure and stays sure. Missed: 4 already lists the old threats to rest that 5's "new" threat joins, and 4's "such apps" points to 1. Read 1-4-5-2, the apps meant to help become the harm. 3's inner worries are taken up by no sentence.
- **2018-2 q27** (sentence that does not belong): ours 1, the key 3. **(b) not persuaded.** It was not sure and stays not sure. Ours rests on 3 being the evidence for 4's claim, while 1 brings in a new topic (more cities). The key's rests on 1 and 2 being a pair: 2 spells out the plans 1 asks for. 4's "no denying" can also stand without the figure in 3. Each four reads whole.
- **2018-2 q28** (order): ours 2134, the key 4213. **(a) persuaded.** It was not sure and stays not sure. Missed: 4 is in the plain present and states a pattern, not a remedy. The laws and unions in 2 are cases of that pattern. The pairs are mended.

## 3. Counts
- Persuaded: 5. Of these, 3 had been marked sure (2018-1 q22, q28; 2018-2 q25).
- Not persuaded: 3. These three are listed for a person.

## 4. What kind of slip ours was (the persuaded)
- 2018-1 q04: link missed.
- 2018-1 q22: line misread.
- 2018-1 q28: order link missed.
- 2018-2 q25: link missed.
- 2018-2 q28: order link missed.

## 5. Explanations, key pages and tools
- No explanation was opened, and no kept key page was opened. No request was made to any site.
- No tool was run from outside the repo. Every `tsx` run was from the repo root.

## 6. Checks
- **At the start, all passed:** `npm ci`, `types`, `npm test` (227 tests), `check.ts`, `check-copy.ts`, and `check-records --solved` for all 23 solved papers.
- **The records check lives in another folder.** The note names `scripts/pastpapers/check-records.ts`, but the tool is at `scripts/bank/check-records.ts` (as are `key.ts` and `key-compare.ts`), and I ran it from there.
- **Between the two commits, the records check failed on purpose.** After the first commit it reported 5 problems ("agrees_with_ours is not what code finds") on the 5 persuaded questions. That field is set by `key.ts`, which ran in the next step, and the check passed after it.
- **The key program:** `key.ts --note 0075` set `agrees_with_ours` on the 5 persuaded questions and validated none of the 8 (0 now). It also raised `version` on those 5 to 3, as it did in 0074. All 8 stay `solved`.
- **The compare files:**
  - 2018 slot 1: 32 agree, 1 differs, 1 has no key.
  - 2018 slot 2: 32 agree, 2 differ.
  - Over all keyed papers: 570 agree, 31 differ, 7 have no key; 537 validated.
- **At the end, all passed:** `types`, `npm test`, `check.ts` (exit 0, all checks pass, 24 papers), `check-copy.ts` (exit 0), and `check-records --solved` for all 23 papers.
- **The diff:** against `main`, only the 8 question folders changed, and `passages/` is unchanged.
- **Not run:** no separate order check. I took the order pairs as covered by `check.ts` and the records check, which both pass, but I did not confirm which of them reads the pairs file.

## Not done, and what I need
Nothing in the note is left undone. A person should read the 3 not persuaded: 2018-1 q01, 2018-2 q17 and 2018-2 q27.
