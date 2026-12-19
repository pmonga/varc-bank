# Report on 0272-six-standalones-of-2024-slot-3-made.md

- started: 2026-12-19T09:33:32Z
- finished: 2026-12-19T09:49:34Z
- exit code: 0
- main before: df7121f6 · main after: 0fa67b13
- permission mode: auto

## The agent's report

# Report on note 0272: the six standing-alone questions of CAT 2024 slot 3, made from their briefs

## 1. Merged
All six units are made and merged to `main` with a merge commit (`0fa67b13`), and pushed. The branch `work/0272-made-2024-s3-alone` is pushed too. The commits:
- `aca4b1b4` q01-1
- `3077cd1c` q06-1
- `1724353c` q08-1
- `df97d178` q18-1
- `f502936f` q19-1
- `029c8015` q20-1
- `dca4637b` `BANK_STATUS.md`, one line with counts only

All six are `"draft"`, with no fact list yet.

Before starting I checked what the note asked: 0271 is on `main` (`grep -c` gives 1), all six briefs have note 0259, and none of the six ids existed before.

## 2. The units
| Unit | Subject; walk of life | Words, against the brief | Likeness | Shared five-word runs | How sure |
|---|---|---|---|---|---|
| q01-1 | a yo-yo club's rulebook in a made-up town; a toy hobby club | 95 against 91 (+4.4%) | 0.148 | 0 | sure |
| q06-1 | guy lines of an invented marquee-hire firm; an events trade | 155 against 151 (+2.6%) | 0.164 | 0 | sure |
| q08-1 | dating old pewter by eye in a made-up town; a collectors' hobby | 140 against 137 (+2.2%) | 0.204 | 0 | sure |
| q18-1 | running alone without a watch, with an imagined school of coaches; a sport | 127 against 118 (+7.6%) | 0.204 | 0 | sure |
| q19-1 | a slump in a made-up slate town; a trade | 161 against 151 (+6.6%) | 0.205 | 0 | sure |
| q20-1 | buskers on a made-up town's reopened pier; street performing | 133 against 125 (+6.4%) | 0.177 | 0 | sure |

Two units failed the closeness check at first and were written again from the brief, not patched:
- **q08:** its likeness was 0.297.
- **q18:** one shared five-word run.

q06 was also rewritten, because it ran 27% over the brief's words.

## 3. The summaries
- **Right choice longest:** in neither q01 nor q18.
- **Closest wrong choice, q01:** "half right". It keeps the old, stiff rulebook but drops the open doubt.
- **Closest wrong choice, q18:** "twist or reversal". It says the coaches overlook the habit's worth, where the text says a strand of them finds it.
- **"Right longest" over all standing-alone questions with choices:** 1 of 12 before, 1 of 14 after. It was already 1 when I started.

## 4. The gap and odd-one-out questions
**q19, each gap other than the answer:**
- One gap would put a result before its cause.
- Two gaps come before the two trades that the sentence's "both trades" points to.
- One of those also splits a general line from the narrowing that follows it.

**q20, each gap other than the answer:**
- One gap has a pointer with nothing before it.
- One gap has no shortfall told yet, and it would part the fees from the "though" that turns against them.
- One gap is too late: the line before it already needs the sentence's list of costs and its idle years.

**Joins by a pointing word alone:**
- **q06:** 1, against the brief's `pointer_joins` 2 and the rule's limit of 1. The other joins are a restatement of the opener and a reason sought for the stripping.
- **q08:** 1, against the brief's 1. The other joins are a claim with its backing, and a claim with its case.

**The odd sentence, tried in all five places of each paragraph:** each place is ruled out by sense.
- First: it would come before the whole is set out.
- In three middle places: it would part a pair that must stand together.
- Last: nothing leads to it, and it answers no question the paragraph raised.

**The traps:** each sentence that belongs keeps its trap as the brief gives it, and the tie that holds each one is written in its `why_wrong`.

## 5. Subject searches (ids and counts only)
The searches ran over `passages/`, `questions/`, `study/notes/` and `made/`.

**Subjects dropped for real hits:**
- magic or conjuring (2022-slot1, 4)
- fireworks (`made-2024-s2-q15-1`, 4)
- pottery (`made-2025-s2-q06-2`, 15)
- candles (2025-slot1 questions, 4)
- antique furniture (2019-slot1)
- spinning tops (uncertain hits)
- an island with quarries and carters (made units)

**Search words and hits for the subjects used:**
- **q01:** yo-yo, yoyo, toymaker and rulebook had 0 hits; toy had passing hits only.
- **q06:** marquee, guy line, peg, tent peg, hire firm and dry pitch had 0 hits. Rigger had 3 hits in one made unit, and I did not use that word.
- **q08:** pewter, valuer, tankard, assay and "by eye" had 0 hits. Auction had 7 hits in 2023-slot3, and I did not use it.
- **q18:** runner, jog, stopwatch and racing had 0 hits; running had passing hits only.
- **q19:** slate, splitter, haulier and lorry had 0 hits.
- **q20:** busk, pier, juggler and amplifier had 0 hits. Performer and takings had 1 passing hit each.

**Draft words I swapped:**
- "amateur" and "toll" also appear in the 2024-slot3 questions.
- "locker" is a made unit's subject.

## 6. Rule 6 (what a text may say)
**Invented:** the towns of Pellam, Lanmore, Callow Edge and Saltby; the firm Brennock and Daw; the Lanmore Assay House and its trial, with its numbers; the school of coaches; the town's slump figures; one juggler.

**Count:** 7 places where I set a case as made up or as a picture, and 3 where I left out or toned down a claim:
- q18's opener had a sweeping "nobody runs…" claim.
- q19 had a "thousands" figure.
- q01's right choice had words the paragraph lacks.

**Real-world claims kept:**
- marquees are held by guy lines pegged into the ground
- a guy line is a cord with a loop, a slider and a peg
- roof tiles are cheaper than slate

## 7. Hard traps and brief lines
- One trap was hard to keep: q18's "too strong" choice was nearly supported by an early wording, which I changed.
- I could follow every brief line without knowing the parent. The only exception is q06's `pointer_joins` 2: I used 1, as the rule asks.

## 8. What I opened
I opened nothing that rule 2 forbids. I read only:
- the six briefs
- `made/RULES.md`
- `study/skills.md` and `study/knowledge.md`
- the three shape units
- the code
- the last three lines of `BANK_STATUS.md`

I did not open `study/kinds.md` or the design copy. No program printed any sentence of a past paper to me.

## 9. Tests and checks
**Tests:** 500 before and 500 after; types pass.

**The gate (all run on the branch before merging):**
- `check-made` ends with 0, and again with 0 on `main` after the merge.
- `made-blind --draft` printed 6 items, exactly the six new questions; the sheet was not saved in the repo.
- `check-notes` 0, `lists --check` 0, `pastpapers/check` 0, `check-copy` 0.
- `made-active --dry` writes 0 files: 48 active, 0 validated, 6 draft.
- `git diff main --stat` showed only the 24 new files and `BANK_STATUS.md`.

**Start checks:** all passed. No run failed except the two `check-made` closeness failures and the q06 word-count failure, all mended by writing those units again.

## Not done, and what I need
Nothing in this note is left undone. Next, as the note says: the fact lists from a fresh session, then two blind readings. I need nothing from the owner.
