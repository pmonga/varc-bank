# Report on 0200-the-three-order-questions-of-2025-made-again.md

- started: 2026-12-18T14:10:43Z
- finished: 2026-12-18T14:24:05Z
- exit code: 0
- main before: 5682c1b · main after: f4d6403
- permission mode: auto

## The agent's report

# Report on note 0200: the three made order questions of CAT 2025, made again

## 1. Merged
Merged to `main` with a merge commit (`f4d6403`), and both the branch and `main` are pushed. 0198 is on `main`: `grep -c` found 1. Branch `work/0200-order-questions-made-again`, with these commits:
- `490fc20`: `made-2025-s1-q19-5`
- `7d0992b`: `made-2025-s2-q24-2`
- `fc1bc88`: `made-2025-s3-q06-2`
- `b99167c`: `BANK_STATUS.md`, one line

## 2. The units
All three are `"draft"`, written by AI, version 1, with no facts list yet. The three old units were not touched.

| Unit | Subject | Field | Words (ours / brief) | Likeness | Shared five-word runs | How sure |
|---|---|---|---|---|---|---|
| `q19-5` | Left-handers' smeared pages and quick-drying pens | Everyday life, memoir | 122 / 113 (+8%) | 0.131 | 0 | Sure |
| `q24-2` | How a candle's light is made | Everyday science | 98 / 91 (+8%) | 0.173 | 0 | Sure |
| `q06-2` | A coined name for a made-up lake town's wind | Social science, first person | 124 / 120 (+3%) | 0.125 | 0 | Sure |

## 3. The joins
**`q19-5`: 0 joins on a pointing word alone; the brief allows 0.**
- Opener to the writer's case: a claim and its case. The pointer "those left-handers" could also land on the sentence of the new pens, so it does not settle the join.
- Case to the change: an order in time ("first years", then "however … within a month"). No pointing word.
- Change to the closer: a turn ("Yet") and a widening to anyone. No pointer back.

**`q24-2`: 1 join on a pointing word alone; the brief allows 1.**
- Opener to claim: "That glow" alone. The brief allows this one.
- Claim to process: a general point, then its narrowing.
- Process to list: earned by sense. "Of these" could also land on the opener's "light and warmth", but the list's members are only what the burning gas gives off.

**`q06-2`: 1 join on a pointing word alone; the brief allows 1.**
- Coining to objection: "That renaming" alone. The brief allows this one.
- Objection to witness: a claim and its case ("Sure enough" bears out the claim).
- Witness to figures: a claim and its proof. The poll names the boatman bare, as someone already met, and counts the new name.

**Rule 4's two tests** (my own reading; no blind reading yet):
- With every pointing word blanked, each unit still gives one order only.
- With pointing words alone, none can be solved:
  - `q19-5`: two sentences could open, and the middle pair is not fixed.
  - `q24-2`: the opener and the process both have no pointer back.
  - `q06-2`: three sentences could open.

## 4. The mark that rules out each trap
- **`q19-5`, closer put first:** it opens on "Yet", and "had not changed" needs a change already told.
- **`q19-5`, fixed pair broken:** the messy first years would be told after the mess ended, and "Yet our hands had not changed" would turn on smeared pages, not clean ones.
- **`q24-2`, fixed pair broken:** "Of these" would follow a line that gives off no carbon specks, water or gas.
- **`q24-2`, framing line put last:** the claim sets up as unseen a cause that has just been told step by step.
- **`q06-2`, closing line put first:** the figures count the new name before it is brought in as new, and they name the boatman before he is brought in.

## 5. The subject search
Searched by code over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only.

**Subjects dropped for real hits:**
- Goats and foxes: "predat" up to 8 in past passages.
- Autumn leaves: chlorophyll 6 and pigment 4 in `made-2025-s2-p1-5`; carot 8 in past 2025-slot2 p1.
- Sourdough: ferment 21 in `made-2024-s1-p4-1`; bread 2 in the parent itself.
- Pearls: "mollus" 6 in past 2022-slot2 p3.
- Caves: cave 30 in past 2025-slot2 p1.
- Petrified wood: mineral 8 in a past passage, and 1 in the old `q24-1`'s metadata.
- Sunshine: sun 16 in a made passage; fusion, hydrogen and helium in a past question.
- Honey: bees 10 in past 2018-slot1 q04.
- Left-handers kept, but moved out of a school setting: "pupil" has 42 hits in `made-2025-s1-p2-2`.
- Clerks and ledgers not used: ledger hits in `made-2025-s2-q17-1`.

**What I kept, all hits passing:**
- **`q19-5`:**
  - No hits: "left-hand", "handed", "smudg", "quick-dry".
  - Passing hits:
    - smear: 1 past question.
    - ink: 3 past questions, 1 note.
    - pens: 1 note.
    - handwriting: 1 made question, `s2-q17-1`, in its css and metadata only.
    - fountain: 1 past passage.
    - grandm: 3 past passages, 1 made question.
- **`q24-2`:**
  - candle: 1 past question, 1 made passage.
  - wax: 1 made passage, 1 note.
  - wick: 1 past passage.
  - flame: 1 made passage.
  - soot: 1 past passage.
  - "burn": a count of 2–4 in each file it hits.
- **`q06-2`:**
  - No hits: ferryman, boatman, hotel, Ostrevane, Dorrow.
  - Passing hits:
    - wind: a count of 1–2 in each file it hits.
    - gust: 1.
    - lake: 3.
    - widow: 1 made passage.

## 6. Rule 7
It bit 3 times:
- The `q24-2` claim was said less: the glow is now "fed not by the wick but by the wax".
- `q06-2`'s town, boatman, year and figures are all made up whole.
- The `q19-5` family and "I" are made up.

## 7. Brief lines I could not follow without the parent
None.

## 8. What I opened
I opened nothing rule 2 forbids. I read the three briefs, `made/RULES.md`, the code, and `made-2025-s1-q19-4` for its shape. I did not open `q24-1` or `q06-1`, any past record, `past_papers/`, `checks/` or `study/notes/`; the searches printed only ids and counts. No program printed a sentence of a past paper to me.

## 9. Tests and checks
- **Tests:** 500 before and 500 after, all passing.
- **Before and after:** `npm ci`, `npm run types`, `check-made` (ends with 0, the closeness check included), `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all end with 0.
- **`made-blind --draft`:** runs and its sheet holds all three. The sheet shows no ids, so I found them by their words. The sheet is kept in `scratch-0200/` only.
- **`made-active --dry`:** changed no file.
- **`git diff main --stat`:** only the 12 new files and `BANK_STATUS.md`.
- No failing run.

## Not done, and what is needed
- **Still to do:** fact lists, then two blind readings for each unit. Rule 4's tests were run by me, not by a blind reader.
- **To decide:** rule 5 asks for `source: "our own writing"`, but a made question's `source` is an object that names its brief. I added `"text": "our own writing"` inside that object. Should this be the form from now on?
- **To decide:** `q24-2`'s trap orders, mapped from the brief, came out as the same digits as the parent's wrong orders, 2143 and 2134. That is allowed, but whoever writes the next note should know.
