# Report on 0084-the-2017-slot-1-questions-that-differ-from-the-key.md

- started: 2026-12-17T20:33:45Z
- finished: 2026-12-17T20:41:01Z
- exit code: 0
- main before: ee50ed3 · main after: caf4585
- permission mode: auto

## The agent's report

# Report on note 0084: the 5 questions of CAT 2017 slot 1 where our answer and the key differ

**Merged** to `main` with a merge commit (`caf4585`) and pushed. I read all 5 again. The key persuaded me on 2 of them; the other 3 keep our answer and are listed for a person. Before starting I checked that 0082 and 0075 are both on `main`. The list in `key-compare.json` matched the note: 5 questions differ.

**Commits on `work/0084-differs-2017-1`:**
- `86d5fa6`: the 5 records.
- `f27798d`: the key run and the compare files.
- `1b701ca`: `BANK_STATUS.md`.

**The 5 questions:**
- **2017 slot 1, q07:** ours 2, key 3. **(b) Not persuaded.** `sure`: not sure → not sure.
  - Ours rests on the paragraph's turn: warming does not cause the storm but strengthens it. Choice 2's first half says this; its second half adds a limit the paragraph never states.
  - The key's rests on the paragraph's closing chain of causes (melt, a higher sea, a stronger storm). But choice 3 makes the sea's expansion the cause of the extra water vapour, and it drops the not-the-cause turn.
  - Each choice has one fault, so the paragraph bears both.
- **2017 slot 1, q08 (the sentence that does not belong):** ours 5, key 1. **(a) Persuaded.** `sure`: not sure → not sure.
  - What our first solve missed: sentence 5 is the only one that makes the story of the lost air an account of the lost water. Its two halves are answered by 4 and 2 (how the water was lost) and by 3 (the water left).
  - Without 5, nothing ties 2 to 1. Sentence 1 only repeats what 5 already says.
- **2017 slot 1, q19 (order):** ours 23145, key 32145. **(b) Not persuaded.** `sure`: not sure → not sure.
  - The deciding link: does 1's "this visual turn" need 2's social-media page right before it, or does 3's mention of digital pictures serve it?
  - Ours keeps both of 1's pointing words next to 3. The key keeps 1 next to 2's page but opens on 3, whose "reconfirm" then leans on nothing said before it.
- **2017 slot 1, q20 (main idea):** ours 1, key 2. **(a) Persuaded.** `sure`: not sure → not sure.
  - What our first solve missed: paragraphs 2 and 4 question no explanation. They show the north-on-top belief is wrong (paragraph 2: it is recent; paragraph 4: each culture chose its own top).
  - Choice 1 ("an explanation", one) covers only paragraph 5 and part of paragraph 3. Choice 2 covers paragraphs 2 to 5.
- **2017 slot 1, q30 (order):** ours 51423, key 54123. **(b) Not persuaded.** `sure`: **sure → not sure.**
  - Ours keeps two tight links: 1's "such intensity" points to 5's epidemic just before it, and 2's "oldest sample" picks from 4's positives just before it.
  - The key's case: 4's test follows 5's finding at once, and 1 then draws its inference from the few positives just given. But that stretches 1's "such" back past 4, and puts 2's "oldest sample" after the inference.
  - Each order keeps one link tight and stretches another, so the passage bears both.

**Counts:**
- Persuaded: 2 (q08, q20). Neither had been marked sure.
- Not persuaded: 3 (q07, q19, q30), all listed for a person. q30 had been marked sure.

**Kind of slip in the persuaded ones:**
- q08: link (sentence 5's link to 4 and 3 was missed).
- q20: scope (we did not see that choice 1 fits only the close of the passage).

**What was opened and run:**
- No request to any site.
- No explanation and no kept key page was opened.
- No tool was run from outside the repo. My scratch files are in `~/scratch/0084`.

**Checks:**
- At the start, before any change, all passed: `npm ci`, types, tests (227 of 227), `check.ts` 0, `check-copy.ts` 0, and `check-records --solved` 0 on all 24 papers.
- After the records commit, `check-records --paper 2017-1 --solved` failed on 2 problems: `agrees_with_ours` on q08 and q20. `key.ts` sets that field, as in 0075, and after its run the check passed.
- `key.ts --paper 2017-1 --note 0084`: none of the 5 validated, all 5 still `solved`.
- `key-compare.ts` for 2017 slot 1: 29 agree, 3 differ (all not sure), 2 no key.
- Final gate, all passed: types, tests 227 of 227, `check.ts` 0, `check-copy.ts` 0, and `check-records --solved` 0 on all 24 papers.
- `git diff main --stat -- questions` shows only these 5 folders; `passages/` is unchanged.
- No order was persuaded, so `order-pairs.json` is unchanged.

**Not done:** on q30 (not persuaded), the traps and best wrong choice in `css.json` still name the first solve's rivals, not the key's order. The note asks for the css to be mended only where persuaded, so I left it.

**What I need:** a person to settle the 3 listed questions: 2017 slot 1, q07, q19 and q30.
