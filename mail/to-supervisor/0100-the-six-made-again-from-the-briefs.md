# Report on 0100-the-six-made-again-from-the-briefs.md

- started: 2026-12-18T03:21:28Z
- finished: 2026-12-18T03:42:20Z
- exit code: 0
- main before: f5aceb7 · main after: d4708c8
- permission mode: auto

## The agent's report

# Report on note 0100: the six units made again from the briefs only

## 1. Merged
Merged to `main` as `d4708c8`, and `main` is pushed. 0099 was on `main` before I started: 6 briefs, no units, and the closeness check in `check-made.ts`. The commits:
- `e8561c4`: the check of a typed question's `right_order`, with its tests.
- One commit for each unit: `f2ecb55`, `e74e813`, `165b7c2`, `25ad87a`, `0e53d06`, `cf6c439`.
- `8f4ae1f`: `BANK_STATUS.md`, counts only.

No answer of a made question is in `BANK_STATUS.md` or in any commit message.

## 2. The units
All six are `"draft"` and pass the closeness check: likeness below 0.23 and 0 shared runs of five words. "Longest" means the right choice is the longest choice (by words; a tie counts).

**made-2025-s1-p1-2**
- Subject: astronomers, clockmakers and longitude at sea (history of science).
- 560 words against the brief's 517. Likeness 0.197.

| Question | Kind | Place | Longest? | Sure |
|---|---|---|---|---|
| q02 | inference | 2 | no | sure |
| q03 | fact-stated | 3 | no | sure |
| q04 | main-idea | 2 | no | sure |
| q05 | meaning-in-context | 2 | no | sure |

- Closest wrong choice: in q02, "methods published for anyone to check". It sits next to the list of what the two sides share, but it is only the astronomers' boast.

**made-2025-s2-p1-2**
- Subject: the ghost plant living off fungi (botany).
- 525 words against 519. Likeness 0.179.

| Question | Kind | Place | Longest? | Sure |
|---|---|---|---|---|
| q01 | fact-stated (NOT stem) | 4 | no | sure |
| q02 | inference | 2 | no | sure |
| q03 | strengthen-weaken | 3 | no | sure |
| q04 | inference | 1 | no | sure |

- Closest wrong choice: in q02, "leaves cost too much where light is so scarce". It is the text's main reason for losing the leaves, not why the scales remain.

**The four standing alone**

| Unit | Subject (field) | Words (brief's) | Likeness | Kind | Place | Longest? | Sure |
|---|---|---|---|---|---|---|---|
| made-2025-s1-q11-2 | a roped party on a glacier (mountaineering) | 139 (142) | 0.148 | place-sentence | 1 | yes, by a tie: four labels of equal length | sure |
| made-2025-s1-q16-2 | loud sound and hair cells (hearing science) | 160 (157) | 0.145 | summary | 1 | no | sure |
| made-2025-s1-q18-2 | games as worlds apart, chess (study of play) | 115 with labels (128) | 0.112 | odd-one-out, typed | odd one is 3 | not applicable | sure |
| made-2025-s1-q19-2 | night-shift tempers (everyday essay) | 119 with labels (113) | 0.130 | order, typed | 3124 | not applicable | sure |

Closest wrong choice in each:
- **q11:** gap 2, where the praise of the drill seems to invite a saying.
- **q16:** the choice whose first half matches the text's contrast, then puts the change in the brain.
- **q18:** sentence 4, which brings in a second scholar's name.
- **q19:** 3214, which puts the change before the experience.

So the right choice is the longest in 0 of 4 questions in each set, and in 1 of the 2 standing-alone questions with choices.

## 3. Traps hard to keep from the brief alone: 2
- **s1-q05, trap of parent choice 3:** "an old idiom misread as a shortened form of another word". I had to find an idiom that a reader might misread that way. I used the sailors' "dead reckoning", read as short for "deduced".
- **s1-q11, the given sentence:** the brief wants a short quoted line. Rule 5 forbids an invented quotation, so I used a real, well-known line: the musketeers' "All for one, one for all".

## 4. Where rule 5 bit: 7 places
- **3 results set as suppositions:** the cross of two plants; the compound that darkens in air; the test with deer.
- **2 claims put in the writer's voice instead of an expert's:** "It cannot be helped" replaces "botanists hold"; in the order question, the experience is a general "spend a few months beside them", not an event told as real.
- **2 details dropped because I was not sure of them:** "within hours" for the plant turning black; a time limit on the temper passing.

Real people and facts are used only where widely known: Newton in 1714, Harrison, the almanac's computers, Huizinga, Caillois, Dumas.

## 5. What I searched, and what I did not open
- **Search:** a scratch script of mine searched `passages/`, `questions/` and `study/notes/` by code for my own key words, printing only ids and counts. The words were: longitude, chronometer, almanac, Maskelyne, Harrison, clockmaker, astronomer, navigation, reckoning, mystery, fungus, chlorophyll, ghost plant, Indian pipe, orchid, canopy, heath, parasite, forest floor, glacier, climber, musketeer, Dumas, crevasse, hearing, hair cell, cochlea, deaf, noise, chess, Huizinga, Caillois, dice, lighthouse, keeper, nurse, baker, farmer, insomnia and a few more.
- **Result:** no hit in any parent's records. One idea, a well-known saying about maps, hit a question in another 2025 paper, so I did not use it.
- **What I opened:** `made/briefs/`, the design copy, and the code and tests.
- **What I did not open:** I did not open any past passage or question or its records, `past_papers/`, `checks/`, `study/notes/`, the older scratch folders, or 0095's units in git. No program printed a sentence of a past paper to me.

## 6. Tests and checks
- **Tests:** 400 before, 405 after. New tests cover a missing `right_order`, each label of an order and of an odd-one-out, a wrong length or a label given twice, and an odd answer in the wrong place. The made-up bank gained an odd-one-out parent and a made odd-one-out question.
- **A failure to know about:** `npm test` failed in 2 of 3 full runs, on timeouts in two tests this note did not change: the check-notes command test and the for-a-person `--check` test. The box's load was near 14 on 4 cores, from another user's jobs. Run alone, both files passed (59 of 59). The third full run passed 405 of 405. Nothing was loosened.
- **The gate:** `npm run types` 0; `check-made` 0 (also 0 on `main` after the merge); `made-blind` runs; `check-notes` 0; `lists --check` 0; `check-records --solved` 0 on 24 of 24 papers; `check` 0; `check-copy` 0. `git diff main --stat` showed only `made/passages/`, `made/questions/`, `check-made.ts`, its test, its made-up bank and `BANK_STATUS.md`.
- **Not run:** no blind session; that is for the later notes.

## Not done, and what I need
- **Not done:** nothing in this note is left undone. Nothing in it went against `CLAUDE.md` or the design copy.
- **For the owner or supervisor:** please confirm or overrule these rule 5 choices:
  - the real, well-known people and lines used: Newton, Harrison, Huizinga, Caillois, the musketeers' motto;
  - the experience in the order question put as a general "spend a few months beside them".
