# Report on 0207-s1-p4-made-again-afresh-as-p4-2.md

- started: 2026-12-18T15:19:39Z
- finished: 2026-12-18T15:32:37Z
- exit code: 0
- main before: d5448d3 · main after: 189065f
- permission mode: auto

## The agent's report

# Report on note 0207: `made-2024-s1-p4-1` made again afresh as `made-2024-s1-p4-2`

## 1. Merged
Yes. It is merged to `main` with a merge commit, and both `main` and the branch are pushed.
- `e7ace4b`: the old set taken out (its passage and its four questions; git keeps them).
- `73fed2c`: the new set added (`made-2024-s1-p4-2` and `made-2024-s1-q20-2` to `q23-2`).
- `e040924`: one line in `BANK_STATUS.md`, counts only.
- `189065f`: the merge.

All five new units are `"draft"`, `"written by AI"`, note 0207, version 1, `source: "our own writing"`. None has a level, a key or a `facts` list.

## 2. The subject
- **Subject:** an open notice-board website in an invented hill town. Its field is how the web works (computing).
- **Size:** 479 words against the brief's 467 (+2.6%), and 8 paragraphs, as the brief has.
- **Closeness:** likeness 0.151, and 0 shared runs of five words.
- **How sure:** sure. The town and its people are made up whole, and the text says so in its first line.

## 3. The questions
| Question | Kind | Right choice the longest? | Closest wrong choice's fault |
|---|---|---|---|
| q20-2 | fact-stated | no | turns cause and effect round: says the board brought the broadband |
| q21-2 | fact-stated | no | a fair, looser wording of stated traits that drops one word |
| q22-2 | meaning-in-context | no | puts the guard on the school's network, which was already closed |
| q23-2 | main-idea | no | has the right cause but makes the loss total |

"Right longest" in the set: 0 of 4.

## 4. The search
Done by code over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only.
- **Words with no hit:** spam, notice board, broadband, captcha, unwelcome/welcome mat, chalk, hopscotch, playground, abacus, and the invented names (Pellingrove, Varlow, Prask, fridge, hearth).
- **Words with passing hits only:** website (8 hits in 4 past records), forum (8 in 2), online (spread thin, mostly 1 to 3 a file).
- **Subjects dropped for real hits:**
  - A chalk street game lost to traffic: "play" has 37 hits in `made-2024-s1-p1-2`; "game" has 14 in 2017-slot1/p5 and 14 in `made-2025-s1-q18-2`; "car" has 35 in 2017-slot2/p3. "lane" also hits the old set itself (5 in its passage, 10 in its q22).
  - Coins: 38 hits in 2020-slot1/p2.
  - Lime mortar: 13 hits in `made-2025-s3-q08-1`.
  - "bot/robot": 31 hits in 2021-slot3/p3, so the passage says "automated programs" instead.

## 5. Rule 6: the causes of the story's turns
- **Near loss:** automated programs flood an open form that needs no sign-in with adverts, the real posts are buried, and people stop using it. Sure.
- **What kept it alive:** a copy on a closed school network, which nothing roaming the web can reach. Sure.
- **The revival:** each rebuilt page is cleared of adverts and guarded by a question about the town that a roaming program would not know. Sure for programs of that kind.
- **The rise in posts:** fast broadband reaches the farms and new households come online. Sure.

## 6. Where rule 7 bit
- 1 place set as a made-up case: the town and everything in it (its names, dates and quotations), in a frame the text states.
- 3 things left out or said less:
  - "No program could answer" became "a roaming program would not know".
  - Spam was no longer dated as starting in 2009: the text gives 2009 only as the year the made-up board was found.
  - The parenthesis calling the brief's real-world bit popular science was dropped.

## 7. Rule 8 for q21-2
- The text keeps the superlative inside one group: the board is the oldest of the town's websites. The same sentence says cards in the post office window did its job for a century before it.
- The right choice calls it the oldest notice board the town has ever had, so it stretches past that limit plainly.
- No wrong choice puts a trait in a different place, or on a wider area, than the text gives.

## 8. Brief lines read in a way
In q20, `steps` sends the reader to "the paragraph before" the name. But `features` puts the board's own work and its new name together in the closing paragraph. I followed `features`, and wrote the step by content: the sentences just before the name. I did this without knowing anything of the parent.

## 9. What I opened
I opened nothing rule 2 forbids: no old-set file, no past passage or question, nothing in `past_papers/`, `checks/` or `study/notes/`. I touched the old set only by its file names, with `git rm`. No program printed a sentence of a past paper. From `BANK_STATUS.md` I read only the `grep -c` count for 0202 and the line number of 0206.

## 10. Tests and checks
- **Before:** `npm ci`, `npm run types`, `npm test` (500 passed) and the five checks all passed. No run failed.
- **After:**
  - `npm run types`: 0.
  - `npm test`: 500 passed, exit 0.
  - `check-made.ts`: 0, with the closeness check. It no longer lists `made-2024-s1-p4-1`.
  - `made-blind.ts --draft`: ran. Its sheet holds the four new questions, found by their own words; it was kept in `scratch-0207/`, not in the repo.
  - `check-notes.ts`: 0.
  - `lists.ts --check`: 0.
  - `pastpapers/check.ts`: 0.
  - `check-copy.ts`: 0.
  - `made-active.ts --dry`: would write 0 files.
  - `git diff main --stat`: only the old set out, the new set in, and `BANK_STATUS.md`.
- **Not checked:** that the old set is absent from the blind sheet by its words, since reading those would mean opening it. Its files are deleted, so the sheet cannot hold it.
- **Not done (later notes):** the fact list and the two blind readings.

## What I need
Nothing.
