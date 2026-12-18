# Report on 0201-seven-standalones-of-2024-slot-1-made.md

- started: 2026-12-18T14:24:09Z
- finished: 2026-12-18T14:44:58Z
- exit code: 0
- main before: f4d6403 · main after: 84f4c7d
- permission mode: auto

## The agent's report

## Report: note 0201, the seven standing-alone questions of CAT 2024 slot 1

**1. Merged.** All seven are made, merged to `main` with a merge commit (`84f4c7d`) and pushed. `main` matches `origin`. There are 9 commits on `work/0201-made-2024-s1-alone`: one per unit (`2835552` q01, `09a1a27` q02, `331a011` q04, `76c6dee` q09, `47fa751` q10, `8d9b94c` q19, `1e88660` q24), then `0421b44` for the `BANK_STATUS.md` line. All units are `"draft"`, our own writing, version 1, with no fact list.

Before starting: 0198 is on `main` (`grep -c` gave 1). 0199 is on `main` too, and the subject search covered all of `made/`, so the seven subjects also differ from 0199's.

**2. The units**

| Unit | Subject | Field | Words / brief | Likeness | Five-word runs | Sure |
|---|---|---|---|---|---|---|
| q01 | Rivets in the industrial age | History of engineering | 164/165 | 0.175 | 0 | Sure |
| q02 | Kites and their wing | Popular science | 105/100 | 0.142 | 0 | Sure |
| q04 | Fewer volunteers helping children cross the road, in an imagined town | Current affairs | 127/120 | 0.141 | 0 | Sure |
| q09 | Driving instructors in an imagined country | A field's practice | 108/105 | 0.150 | 0 | Sure |
| q10 | An invented town's rambling airport | Popular science of systems | 111/105 | 0.135 | 0 | Sure |
| q19 | Systems of measure made to seem natural | Theory, academic | 130/130 | 0.224 | 0 | Sure |
| q24 | A cheese style in an imagined valley | History of a craft | 159/150 | 0.185 | 0 | Sure |

- **q10:** the first version scored 0.240, over the 0.23 line. It was written again whole and came out at 0.135.
- **q19:** 0.224 passes, but it is close to the line.

**3. Summaries.** In none of the three is the right choice the longest.
- **q02:** the closest wrong choice keeps the moves the kite shares with the aeroplane but drops the cause the text ends on (half right).
- **q09:** the closest wrong choice echoes the three tests but adds a way of scoring that the text never gives (outside the text).
- **q19:** the closest wrong choice says some systems really are natural, and gives the hiding an aim (outside the text).
- "Right choice longest" over all standing-alone questions with choices: 1 before (of 6 counted), 1 after (of 9). Gap questions are not counted.

**4. Gaps and odd one out** (kinds of mark only, so no answer is given away)
- **q01:** every wrong gap leaves the closer's "Such a grasp" with no grasp before it. In addition:
  - one cuts "that age" off from the opener;
  - one splits the list of ties from the "harm too" line;
  - one leaves the image line standing between the sentence and the pointer.
- **q10:** every wrong gap leaves the first line's "Put simply", "there" and "locker" with nothing before them. They also bring the invented town in as new after its halls have already been described. One also cuts the sprawl off from "all this"; two would only repeat the closer's lockers.
- **q24:**
  - two wrong gaps speak of "the style" inside the account of the period, before the turn "As for the style itself";
  - one puts the general claim after its detail and cuts "Nor" off from the denials it continues.
- **q04:**
  - **Joins by a pointing word alone:** 1 (the brief allows 1). The other two joins work by sense: a turn that weighs the common blame and gives a deeper cause, and a further cause added ("a second deep change … as well").
  - **The odd sentence in each place:**
    - first: a rule about a rise would open a paragraph about a fall;
    - after the opener: it explains nothing, and it stands between the fall and "That decline";
    - after the blame: it splits the blame from the sentence that weighs it;
    - after the deeper cause: it is not a deep change, and it splits the first one from "a second";
    - last: nothing leads to it, and it ends on the opposite movement.
  - **Traps:** all four hold. The added cause counts on the deeper cause. The blame line's pointer needs the opener, and the next sentence answers it. The deeper-cause line weighs the blame. The opener states the puzzle the rest explain.

**5. Subject search** (ids and counts only, over `passages/`, `questions/`, `study/notes/`, `made/`)

| Unit | No hits | Passing hits |
|---|---|---|
| q01 | rivet, boiler, girder, Eiffel | hull (1 record), deaf (2 records, one a made unit), skyscraper (2) |
| q02 | kite, kites, glider, aeroplane, aloft | airplane (1), wing (2), stall (4) |
| q04 | lollipop, roster, brigade | volunteer (2), warden (1, notes), patrol (2), crossing (9, a common word) |
| q09 | instructor, driving instructor, learner driver | driving (4), learner (3), gear (4), parking (2); I avoided "pupil" (9 records) |
| q10 | airport, concourse | terminal (1), runway (1), pier (3); I avoided "cinema" (3) and "architect" (11) |
| q19 | kilogram, metric system, the metre, weights and measures, decimal, pound, ounce, litre | metre (3), metric (7), centimetre (3), yard (3) |
| q24 | cheese, dairy, rind, curd, goat, farmhouse, creamy | milk (3), cow (4); I avoided "herder" (3) |

Subjects dropped for real hits: asteroids, fasteners ("bolt" 12 times in one passage), lichens (moss in a made unit), glue, rope, mud and clay, grasses, carbon and silicon, soap (a made unit), magnetism, lightning (19 times in a past question), glaciers, cotton, telescopes, a volunteer fire brigade, mountain guides, weather forecasting, funerals, hairdressing, software, railways, pipes, bus routes, house wiring, perfume.

**6. Where rule 6 bit:**
- **4 cases set up as made up** (an imagined town in q04, an imagined country in q09, an invented town in q10, an imagined valley in q24). None has dates or real names.
- **4 claims said less or left out:**
  - q02's "research shows" became "Engineers know".
  - q02's "greater than an aeroplane's" became "beyond an ordinary aeroplane's", because some jets can hover.
  - q01 says "from its early years" rather than claiming the very first steam boilers were iron.
  - q04's odd sentence no longer says turns of duty get "shorter".
- **For the fact-list session:** one wrong choice in q19 says measures "come from nature". The metre was first fixed from the size of the Earth. The text says such systems are made, so the answer holds, but the claim is worth a look.

**7. Brief lines that were hard to follow: 3.**
- **q24:** the brief's form is "from abroad", but this note forbids a style from abroad. The revival's source is the valley's own older mountain cheese. The role "the local form differs from its source" is kept.
- **q09:** the brief ties learners' higher hopes to "devices in their hands", which this note forbids. The cars' own features (changing gear, braking, parking) carry that role.
- **Choice order:** the q01 and q10 briefs say the choices list the gaps out of order, and the q24 brief says "a mixed order". But `made.ts` fixes the places. In q01 that puts each choice on its own gap (choice 1 is gap 1, and so on). I did not change any place.

No brief line needed knowing the parent.

**8. What I opened.** I opened nothing that rule 2 forbids: no past passage, question, record, `past_papers/`, `checks/` or `study/notes/`, and no program printed a past sentence. Outside rule 2's list, though:
- a search for "our own writing" printed one-line `source` and `review` fields from five other made units (to copy the shape);
- a calibration script printed word counts only for the other standing-alone made units and their briefs;
- I printed the 0200 line of `BANK_STATUS.md` to copy its form.

I did not open `study/*.md` or the design copy.

**9. Tests and checks.**
- **Tests:** 500 passed before and 500 after (`npm test` exit 0).
- **Start checks:** `npm ci`, types and all five checks gave 0.
- **Gate:**
  - types 0;
  - `check-made` 0 (all checks pass);
  - `check-notes`, `lists --check`, `pastpapers/check`, `check-copy` all 0;
  - `made-blind --draft` ran and its sheet holds all seven (found by their words); it is kept in scratch only;
  - `made-active --dry` would write 0 files;
  - `git diff main` shows only the 28 unit files and `BANK_STATUS.md`.
- **Failing runs:** only `check-made` during the work, on q10's first likeness (0.240). That version was written again whole and passed.
- **Not run:** fact lists and blind readings. Those belong to later notes.

**Need:** nothing from the owner. The next notes are the fact lists, then two blind readings for each unit.
