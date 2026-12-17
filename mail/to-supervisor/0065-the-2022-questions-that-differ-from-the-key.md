# Report on 0065-the-2022-questions-that-differ-from-the-key.md

- started: 2026-12-17T18:23:06Z
- finished: 2026-12-17T18:32:58Z
- exit code: 0
- main before: ed3ca42 · main after: 14256e4
- permission mode: auto

## The agent's report

# Report on note 0065: the 11 questions of 2022 where our answer and the key differed

## 1. Merged
Yes. `main` is at `14256e4` and pushed. Branch `work/0065-differs-2022`, pushed.
- `5f79540`: the 11 records and the two order-pairs files.
- `6e550da`: key.ts run and the key-compare files.
- `12138dd`: BANK_STATUS line.

The 11 differs in the files are the 11 the note lists.

## 2. Each question
(paragraph numbers are the passage's own)

- **2022-1 q01:** 3 → 2. **(a) persuaded.** Not sure, still not sure. What we missed: the line after gap 2 opens with "Plus". That marks the last, lightest reason in the list, so a main reason goes before it. The therapist's first words are about the trend, so they follow the celebrity fashion directly. Gap 3 broke that link.
- **2022-1 q06:** 2 → 4. **(b) not persuaded.** Sure → not sure.
  - Ours: paragraph 4 calls the cathedral copying the same as the Japanese rebuilding, so the craftsmen's work comes from erosion, not from the value of the original.
  - The key's: paragraph 5 ties the stand against cloning to Christian faith, while the value of the original is drawn in art.
- **2022-1 q09:** 2 → 4. **(b).** Sure → not sure.
  - Ours: the first and last sentences frame the point (limited sight gives a false picture), and 4 is only the middle example.
  - The key's: 4 says only what the text states. Choice 2 credits quantum physics alone, where the text names physics and metaphysics, and calls the sight distorted where the text calls it limited.
- **2022-1 q11 (order):** 1243 → 2143. **(a).** Not sure, still not sure. What we missed: 4 refers back to the link between long commutes and lost output, which 1 states in its last words. So 1 and 4 must sit side by side. Ours put 2 between them and broke that link.
- **2022-1 q20:** 2 → 4. **(a).** Not sure, still not sure. What we missed: choice 2 claims technology works "as effectively" as laws and customs. Paragraph 4 compares them only in kind and never says how well each works. Choice 4 is thin but claims nothing the paragraph doesn't say.
- **2022-1 q24 (place):** 3 → 4. **(b).** Sure → not sure.
  - Ours: the line after gap 3 opens with "it", and only the sentence names the Internet. The words just before gap 3 are the line on students drawn from serious study.
  - The key's: the sentence is a verdict on the whole paragraph. The last line (choosing sources that confirm one's views) is one more harm, so the verdict should come after it, at the end. That "it" can be read as the easily had knowledge of the line before gap 3.
- **2022-2 q13:** 3 → 4. **(b).** Not sure, still not sure.
  - Ours: paragraph 1's first sentence gives the two descriptions, the next sentence points back to them, and choice 3 holds one of them exactly.
  - The key's: the third sentence shows the overlap as academic disciplines being institutions.
  - No choice names both descriptions exactly.
- **2022-3 q01 (order):** 4321 → 4312. **(a).** Sure → not sure. What we missed: 1 lists the shop trade first, as new, and has no word that marks it as widening out from a shop. 2 shows in one shop the two uses 1 ends on, tracking customers and speaking to them. So 1 then 2. Our 3 → 2 link is real, which is why it stays not sure.
- **2022-3 q11 (place):** 3 → 2. **(a).** Not sure, still not sure. What we missed: before gap 2, social learning is named as a second line of inheritance. After gap 2, people pick whom to copy by success and by what most people do. That answers the sentence's problem: if you can't tell why a thing works, you choose whom to copy by such signs. Then "this process" after gap 3 points to that choosing, which is just before it.
- **2022-3 q20:** 1 → 2. **(b).** Not sure, still not sure.
  - Ours: paragraph 2 contrasts the better strategies and deeper aptitude of the simple-software group, and says the helpful software cut short the other group's learning.
  - The key's: paragraph 1 blames programs full of prompts and tips, and the aimless clicking can be read as looking to the software for help.
  - Neither motive is stated in the passage.
- **2022-3 q22 (order):** 3214 → 2314. **(b).** Sure → not sure.
  - Ours: 1's warning about the sun takes up 2's "in the sun" at once.
  - The key's: 2 opens on the mother's wish, and 3 gives the stories by which the wish was pressed.
  - Both orders end 1, 4. No word in the four sentences decides whether the stories come before the wish as background or after it as its means.

## 3. Counts
- 5 persuaded. 1 of them had been sure (2022-3 q01); all 5 are now not sure.
- 6 not persuaded: answer stays, all 6 not sure, both cases in `doubt`, listed for a person. 4 of them had been sure.
- 2022 now: 66 agree, 6 differ. Over the 21 keyed papers: 502 agree, 33 differ, 5 no key; 480 validated.
- Each of the 11 records has one new review entry (note 0065), its status is still `solved`, and none is validated.

## 4. Kind of slip, for the 5 persuaded
- 2022-1 q01: link missed.
- 2022-1 q11: order link missed.
- 2022-1 q20: scope missed. This one was a choice saying more than the passage, so it was a case to weigh rather than a plain slip.
- 2022-3 q01: order link missed.
- 2022-3 q11: link missed.

## 5. What was opened or run
- No explanation and no kept key page was opened. No request was made to any site.
- Every tool ran from the repo root.
- One helper script I wrote in this note was run, from `~/scratch/0065/` with `python3 -I`.

## 6. Checks
- **At the start, all passed:** `npm ci`, types, tests (227), `check.ts` 0, `check-copy.ts` 0, and `check-records --solved` for all 21 solved papers.
- **On the first draft**, the `--solved` check flagged:
  - an eight-word run in the new doubt of 2022-2 q13. I reworded it and it passes.
  - `agrees_with_ours` on the 5 persuaded. That is expected until key.ts runs, so the first commit holds that state, as 0059's did.
- **key.ts (note 0065)** for the three 2022 papers: 0 newly validated.
- **key-compare** run again for the three papers. `--all` gave the same bytes for every other paper.
- **At the end, all passed:** types, tests 227 of 227, `check.ts` 0, `check-copy.ts` 0, and `check-records --solved` for all 21 papers ("all checks pass").
- The order check passes with the two mended pairs (2022-1 q11, 2022-3 q01).
- `git diff main --stat -- questions` showed only the 11 question folders. `passages/` is unchanged.
- **Not run:** nothing the note asked for was skipped.

## What I need
A person to read the 6 not persuaded: 2022-1 q06, q09, q24; 2022-2 q13; 2022-3 q20, q22.
