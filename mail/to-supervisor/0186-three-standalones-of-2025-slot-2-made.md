# Report on 0186-three-standalones-of-2025-slot-2-made.md

- started: 2026-12-18T12:30:25Z
- finished: 2026-12-18T12:43:19Z
- exit code: 0
- main before: 326469d · main after: 144397a
- permission mode: auto

## The agent's report

## Report for note 0186: three standing-alone units of 2025 slot 2

**1. Merged.** All three units are made, all `"draft"`, with no facts list yet. Branch `work/0186-made-2025-s2-q05-q06-q22`. Commits:
- `6f7239c`: unit q05-1
- `158ea68`: unit q06-1
- `1c9c183`: unit q22-1
- `1078652`: the one line in `BANK_STATUS.md`
- `144397a`: the merge commit

`main` is pushed and matches `origin/main`. Both preconditions held: there is 1 line for 0185, and none of the three unit folders existed before.

**2. The units**

| Unit | Subject, field | Words (brief) | Likeness by the check | Shared five-word runs | How sure |
|---|---|---|---|---|---|
| `made-2025-s2-q05-1` | a famed bell, imagined hill town; history, told warmly | 217 (210) | 0.150 | 0 | sure |
| `made-2025-s2-q06-1` | a bead counting frame, imagined country; history | 151 (140) | 0.207 | 0 | sure |
| `made-2025-s2-q22-1` | upland warm springs, imagined island; science as news | 129 (120) | 0.166 | 0 | sure |

q06's likeness is the highest of the three but under 0.23; its story has to follow the same steps as the parent's.

**3. The mark that settles what made each parent close (rule 4)**
- **q05:** the line after the right gap opens by denying the maker named in the sentence's tale ("Not by spirits, then, but by people"). It needs the tale just before it, so at the close the denial would come before the tale is told.
- **q06:** the paragraph ends on the maker's name and her lesson being hidden, and the right choice ends on both. The near wrong choice opens on a wish of the buyer's and ends on a gain of the buyer's; the text states neither.
- **q22:** the worth sentence says "that warmth". Only the background sentence says the springs' water is warm; the full name in the opener does not. So the background sentence is needed, and nothing points to the odd one.

**4. q05, each wrong gap**
- **Gap 2:** the denial comes before the tale it answers, and the sentence cuts a word that points back ("That bronze") from what it points to.
- **Gap 3:** the denial again comes before the tale, and the sentence breaks the run from the metal's source to the casting.
- **Gap 4:** the denial far back is left with nothing before it, and the list of admirers already closes the paragraph.

The sentence sums up no later part and does not work as a close.

**5. q06**
- The right choice is not its longest.
- The closest wrong choice gets the facts right but puts the buyer at the centre, adds a motive and a success the text never gives, and drops the lesson.
- Questions where the right choice is the longest, counted by code over all standing-alone questions with choices: 1 before, 1 after (`made-2025-s2-q17-1`).

**6. q22**
- **The odd sentence in each place:**
  - First: its pointer word has nothing before it, and the opener must open.
  - After the opener: it speaks of a pool before anything has said the springs are pools.
  - After the background sentence: it cuts "that warmth" from the warm water it points to.
  - After the worth sentence: it leaves "also" adding the team's plan to a list of names.
  - Last: its pointer word would land on the effects named just before it.
- **The ties that hold for each trap:**
  - The background sentence is pointed to by "that warmth".
  - The opener alone spells out the full name behind the short form.
  - The reach sentence's "also" carries the survey on, and it closes the paragraph.
  - The worth sentence's "The findings" points back to what the opener reports.

**7. Searches** (by code over `passages/`, `questions/`, `study/notes/` and `made/`; ids and counts only)
- **Bell:** bronze 5 hits in 2 files (one of them `made-2025-s1-p3-2`, welded sculpture, a different subject); bell 7 in 6 files, all in 2025-s1 p4; foundry 0; tin 0; hum 0; peal or chime 13 in 9 files. All passing hits. I left out harbour and sailor words, which have real hits.
- **Frame:** abacus 0; bead 0.
- **Springs:** springs 3 hits in 2 files, passing; moss 0; upland 0; beetle 0; pool 0; shepherd 0.
- **Subjects dropped for real hits:**
  - A mock vote (vote and election had many hits). "Publisher", "board", "inventor" and "credit" hit the q06 parent's own files, so I also avoided those words.
  - A planting garden (garden, soil, crop).
  - Bread (bread, loaf, bake: many hits in one learning note).

**8. Rule 7:** 3 places where a case is set as a supposition (each text is set in a made-up place, with made-up names). 2 claims cut from drafts because I was not sure of them: how long a large bell takes to cool, and a general claim about bell-lovers.

**9.** No brief line needed knowledge of the parent.

**10.** I opened nothing rule 2 forbids. No program printed a sentence of a past paper; the searches printed file ids and counts only.

**11. Tests and checks**
- **Before:** `npm ci`, `npm run types`, `npm test` (500 passed), `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all passed.
- **After:**
  - `npm run types` and `npm test` (500 passed) pass.
  - `check-made` ends with 0 and lists the 3 new units as having no facts list yet.
  - `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` each end with 0.
  - `made-blind --draft` holds 3 standing-alone questions and no sets; I matched them to the three new units by a name in each text. The sheet is kept only in `scratch-0186/`.
  - `git diff main --stat` showed only the 12 new files before the `BANK_STATUS.md` line.
- **Failing runs:** none. The mid-work `check-made` runs ended with 1 only because the folders of the units not yet written were empty.

**Not done:** the fact lists and the blind readings; later notes do those. **I need:** nothing.
