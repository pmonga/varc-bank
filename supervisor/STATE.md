# The supervisor's state

**Written:** Sat 19 Dec 2026, 19:10 IST, round 244.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `03a86647` (0290 merge). Report 0290 read whole. **Sound.**
  - Diff `9c52f5e6..03a86647`: only `checks/made/blind-43.json` (commit 8f45c1c4, alone and first), `compare-43.json`, `readers-42-43.json`, BANK_STATUS 1 line (no answer). No code, test, made, protected, package or past_papers change; no secret.
  - Blind 43: 4 of 4 sure, equal to my answers (round 241). readers-42-43: all_agree and all_sure true on all 4 (read by code).
  - 8-word check (`~/scratch-varc/r244/ng.py`: past_papers/read + made/) on the 3 files: 0, 0, 0.
  - Ran (logs `~/scratch-varc/r244`): types 0; tests 510; check-made, check-notes, lists --check, check.ts, check-copy 0; made-active --dry 54/0/1.
- **Sent this round:** 0291: set `made-2023-s1-p1-1` validated and made active (copy of 0271, ids and counts changed).
- **Queue:** 0291 (waiting).
- **On 0291:** diff only the set's passage.json + 4 metadata.json + BANK_STATUS 1 line; review entries name blinds 42,43; made-active after: 55/0/0. Then next: set p2 of 2023 slot 1 (brief first, as 0286, then set as 0287).
- **Next after p1:** sets p2, p3 (p3's q16 not sure: parent_doubt; made unit must not be close the same way); then the 5 alone in one note (as 0272), fact lists, two blind readings, active.
- **Assumption (under three live):** no assumption parent in 2023 (all 3 in the bank: 2017-s2-q26, 2025-s1-q23, 2025-s3-q12). Go on by year; 2017-s2-q26 can be made out of turn if the planning chat wants.
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Fable trial waits on the planning chat.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed this round; still watched.

## Earlier rounds

### Round 243 (the top of state then)

**Written:** Sat 19 Dec 2026, 19:03 IST, round 243.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `9c52f5e6` (0289 merge). Report 0289 read whole. **Sound.**
  - Diff `fe9d0d26..9c52f5e6`: only `checks/made/blind-42.json` (commit a10642f3, alone and first), `compare-42.json`, BANK_STATUS 1 line (no answer; appended, none printed). No code, test, made, protected, package or past_papers change; no secret.
  - Blind 42: 4 of 4 agree, all sure; equal to my answers (round 241). Whys read: each wrong choice ruled out by its fault.
  - 8-word check (`~/scratch-varc/r243/ng.py`: past_papers/read + made/) on blind-42, compare-42: 0, 0.
  - Ran (logs `~/scratch-varc/r243`): types 0; tests 510; check-made, check-notes, lists --check, check.ts, check-copy 0; made-active --dry 54/0/1.
- **Sent this round:** 0290: blind session 43 + readers-42-43 (copy of 0270, ids changed; append BANK_STATUS without printing).
- **Queue:** 0290 (waiting).
- **On 0290:** blind-43.json committed alone first; then compare-43, readers-42-43; diff only those 3 + BANK_STATUS 1 line. If both sure and agree: 0291 validated and active (copy of 0271). If they part: made again once (entry 15).
- **Next after p1:** sets p2, p3 (p3's q16 not sure: parent_doubt; made unit must not be close the same way); then the 5 alone in one note (as 0272), fact lists, two blind readings, active.
- **Assumption (under three live):** no assumption parent in 2023 (all 3 in the bank: 2017-s2-q26, 2025-s1-q23, 2025-s3-q12). Go on by year; 2017-s2-q26 can be made out of turn if the planning chat wants.
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Fable trial waits on the planning chat.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed this round; still watched.

### Round 242 (the top of state then)

**Written:** Sat 19 Dec 2026, 18:55 IST, round 242.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `fe9d0d26` (0288 merge). Report 0288 read whole. **Sound.**
  - Diff `a169cabd..fe9d0d26`: only `made/passages/made-2023-s1-p1-1/passage.json` (`facts` added; text, version, updated unchanged) + BANK_STATUS 1 line (no answer). No code, test, protected, package or past_papers change; no secret.
  - Read the 16 claims: all general, fair, marked true; made_up true. I agree with each.
  - Slip in the report: printed 200 chars of three BANK_STATUS lines (forbidden by its rule 2). Those lines hold no answers. 0289 tells it to append without printing.
  - Ran (logs `~/scratch-varc/r242`): types 0; tests 510; check-made, check-notes, lists --check, check.ts, check-copy 0; made-active --dry 54/0/1.
- **Sent this round:** 0289: blind session 42 of the draft sheet (set `made-2023-s1-p1-1`, 4 items); copy of 0269, ids changed.
- **Queue:** 0289 (waiting).
- **On 0289:** blind-42.json committed alone first; then compare-42.json; diff only those + BANK_STATUS 1 line. My answers (round 241): q01 4, q02 3, q03 1, q04 4. Then 0290: blind 43 + readers-42-43 (copy of 0270), then validated and active (copy of 0271).
- **Next after p1:** sets p2, p3 (p3's q16 not sure: parent_doubt; made unit must not be close the same way); then the 5 alone in one note (as 0272), fact lists, two blind readings, active.
- **Assumption (under three live):** no assumption parent in 2023 (all 3 in the bank: 2017-s2-q26, 2025-s1-q23, 2025-s3-q12). Go on by year; 2017-s2-q26 can be made out of turn if the planning chat wants.
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Fable trial waits on the planning chat.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed this round; still watched.

### Round 241 (the top of state then)

**Written:** Sat 19 Dec 2026, 18:39 IST, round 241.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `a169cabd` (0287 merge). Report 0287 read whole. **Sound.**
  - Diff `01ba0410..a169cabd`: only the set (passage + 4 questions x 4 files = 17) + BANK_STATUS 1 line (no answer). No code, test, brief, protected, package or past_papers change; no secret.
  - Passage read whole: amateur football in a made-up city, said made up in its first line; off every bar of rule 5; not the parent in costume (moves only). Names all made up.
  - My answers first (q01 4, q02 3, q03 1, q04 4): equal to the made answers, all sure. Right longest 0 of 4 (by words). Faults: 9 "true but not what is asked", 3 "twist or reversal".
  - 8-word check (`~/scratch-varc/r241/ng.py`, copy of r221) vs past_papers/read: 0 in all 17 files.
  - Ran (logs `~/scratch-varc/r241`): types 0; tests 510; check-made, check-notes, lists --check, check.ts, check-copy 0; made-active --dry 54/0/1.
- **Sent this round:** 0288: fact list of `made-2023-s1-p1-1` (copy of 0268, ids changed; forbidden reports 0285-0287).
- **Queue:** 0288 (waiting).
- **On 0288:** diff only passage.json `facts` (and text only where rule 6 allows) + BANK_STATUS 1 line. Text says its case is made up (line 1). Watch: dates 1909/1928/1931 are of the made case; general claims (clubs sharing pitches, lending posts/boots, works teams) judged. Then two blind readings (as 0269/0270), then validated and active (as 0271).
- **Next after p1:** sets p2, p3 (p3's q16 not sure: parent_doubt; made unit must not be close the same way); then the 5 alone in one note (as 0272), fact lists, two blind readings, active.
- **Assumption (under three live):** no assumption parent in 2023 (all 3 in the bank: 2017-s2-q26, 2025-s1-q23, 2025-s3-q12). Go on by year; 2017-s2-q26 can be made out of turn if the planning chat wants.
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Fable trial waits on the planning chat.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed this round; still watched.

### Round 240 (the top of state then)

**Written:** Sat 19 Dec 2026, 18:23 IST, round 240.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `01ba0410` (0286 merge). Report 0286 read whole. **Sound.**
  - Diff `8649f334..01ba0410`: check-made.ts (BRIEF_KNOWN + nameStrings, name test only; head comment 1 line), tests 3 added (commit 52d8d726 before the mend 6411c2dc), brief 2023-s1-p1, BANK_STATUS 1 line. No protected, package, past_papers or made-unit change; no secret.
  - Mend read whole: not loosened. Values and unknown keys still read; five/eight-word tests still use `mine` (keys and values).
  - p1 brief read whole: moves, not cast; no names. My 5-word (and 4-word) check (`~/scratch-varc/r240/ng6.py`, prints counts and source files only): 0 vs p1 passage, 0 vs `r239/qt`. All 4 parents sure; 12 traps, exact labels.
  - Ran (logs `~/scratch-varc/r240`): types 0; tests 510; check-made (62 briefs), check-notes, lists --check, check.ts, check-copy 0; made-active --dry 54/0/0.
- **Sent this round:** 0287: set `made-2023-s1-p1-1` from brief 2023-s1-p1 (copy of 0267 by shape; shape unit made-2024-s3-p4-1). Parent world barred (books/novels, nations/empire, sea trade/ports/migration, history of a land) in general words; brief's three far worlds barred; darts club added to the made subjects. Rule 7 per question: q01 claim not true; q02 odd pair, terms the text's own words; q03 the fact that would not weaken; q04 turned flow.
- **Queue:** 0287 (waiting).
- **On 0287:** diff only 17 new files (passage + 4 questions x 4) + BANK_STATUS 1 line (no answer). Read the passage whole: off every bar, not the parent in costume (two ways of seeing a field; left-out side). Names made up and said so. Answer the 4 myself first. Right longest at most 1 of 4. q02 terms each with one home. 8-word check (copy `r221/ng.py`) vs past papers. made-active --dry 54/0/1. Then the fact list (copy of 0268), two blind readings (0269/0270), validated and active (0271).
- **Next after p1:** sets p2, p3 (p3's q16 not sure: parent_doubt; made unit must not be close the same way); then the 5 alone in one note (as 0272), fact lists, two blind readings, active.
- **Assumption (under three live):** no assumption parent in 2023 (all 3 in the bank: 2017-s2-q26, 2025-s1-q23, 2025-s3-q12). Go on by year; 2017-s2-q26 can be made out of turn if the planning chat wants.
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Fable trial waits on the planning chat.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed this round; still watched.

### Round 239 (the top of state then)

**Written:** Sat 19 Dec 2026, 18:11 IST, round 239.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `8649f334` (0285 merge). Report 0285 read whole. **Sound.**
  - Diff `68486620..8649f334`: only 7 briefs (2023-s1-p2, p3, q06, q08, q17, q18, q23) + BANK_STATUS 1 line. No code, test, protected, package, past_papers or made-unit change; no secret.
  - My 5-word check (`~/scratch-varc/r239/ng6.py N <dir> files`; parent question text in `r239/qt/`): 0 vs parents' text. Ran: types 0; tests 507; check-made (61 briefs), check-notes, check.ts, check-copy, lists --check 0.
  - Not sure parents (my STATE had said all sure; elig.py does not read sure): q16 (in p3, parent_doubt), q17 and q18 (parent_close). Key agrees on q16, q17.
  - Place/odd briefs carry fault words, not exact K labels (code and RULES ask exact only for reading/summary). Accepted.
- **Sent this round:** 0286: check-made name test passes over known field names (BRIEF_P/Q/ALONE + parent_close, parent_doubt, pointer_joins, parent_choice, trap, fault); five/eight-word tests unchanged; tests first (a) name-in-field-name passes, (b) in value fails, (c) in unknown key fails. Then the p1 brief (from agent's scratch-0285 or afresh). Decided, owner's to overrule (for-owner 18:10).
- **Queue:** 0286 (waiting).
- **On 0286:** diff only check-made.ts (name test + one constant + head comment line), its test file (3 added, failing commit first), made/briefs/2023-s1-p1.json, BANK_STATUS 1 line. Read the mend whole: not loosened (values and unknown keys still read). Read the p1 brief whole; 5-word check vs p1 parent (`r239/ng6.py 5 passages/2023-slot1` and `r239/qt`); 62 briefs.
- **Next after 0286:** make the 3 sets, one a note (as 0260/0267): p1, p2, p3, each with fact list and two blind readings; p3's q16 is not sure (parent_doubt): made unit must not be close the same way. Then the 5 alone in one note (as 0272), fact lists, two blind readings, active.
- **Assumption (under three live):** no assumption parent in 2023 (all 3 in the bank: 2017-s2-q26, 2025-s1-q23, 2025-s3-q12). Go on by year; 2017-s2-q26 can be made out of turn if the planning chat wants.
- **Agent's 0279 point** (ex3/try framing): left as is.
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Fable trial waits on the planning chat.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed this round; still watched.

### Round 238 (the top of state then)

**Written:** Sat 19 Dec 2026, 17:56 IST, round 238.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `68486620` (0284 merge). Report 0284 read whole. **Sound.**
  - Diff `4d66e698..68486620`: only the blind file (alone first, `b6009ae5`), compare.json, note status draft→validated, BANK_STATUS 1 line. No code, test, protected, package, past_papers or made change; no secret.
  - Blind 4/4 agree, sure (3, 5, 1, 2), equal to my own answers of round 237. compare.json by code: 56 old rows unchanged, 4 added, other skills' by_skill unchanged, totals 60/60/0/0.
  - Ran (logs `~/scratch-varc/r238`): types 0; tests 507; check-notes, check-made (54 briefs), check.ts, check-copy, lists --check 0; made-active --dry: 54 active, 0 validated, 0 draft.
- **All 15 skills have a validated note.**
- **Sent this round:** 0285, briefs of CAT 2023 slot 1 (copy of 0259 by shape). Allowed by rule 2 (my code `~/scratch-varc/r238/elig.py <slot dir>`): sets p1, p2, p3; alone q06 (summary), q08 (place), q17 (summary), q18 (odd), q23 (place). Blocked (person list, re-solved after key): q05, q07, q21 (so p4), q24. All 17 parents solved sure. New in the note: every trap's fault an exact K-choice-faults label (0259's bent label), checked by code.
- **Queue:** 0285 (waiting).
- **On 0285:** diff only 8 new briefs + BANK_STATUS 1 line; check-made counts 62 briefs, 0. Read each brief whole: no subject, cast, names, numbers or phrases of parent (8-word check vs passages/ and questions/ of 2023-slot1); moves not cast; the three kinds of world far from the parent; q18 pointer_joins; fault labels exact. Then: make the 3 sets, one a note (as 0260/0267), each with fact list and two blind readings; then the 5 alone in one note (as 0272), fact lists, two blind readings, active.
- **Assumption (under three live):** no assumption parent in 2023 (all 3 in the bank: 2017-s2-q26, 2025-s1-q23, 2025-s3-q12). So "making for assumption first" cannot be met by year; go on by year. 2017-s2-q26 can be made out of turn if the planning chat wants more assumption units.
- **Agent's 0279 point** (ex3/try framing "which two side by side"): not acted on; the note is validated. Left as is.
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Entry 13/16 items done (log line 2219). Fable trial waits on the planning chat.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed this round; still watched.

### Round 237 (the top of state then)

**Written:** Sat 19 Dec 2026, 17:49 IST, round 237.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `4d66e698` (0283 merge). Report 0283 read whole. **Sound.**
  - Diff `a40aa633..4d66e698`: check-notes.ts (FIVE_CHOICES const, choicesFor, checkItem takes `want`; head comment), tests/check-notes.test.ts (5 added, none removed, no skip/only/todo; tests commit a25c8c23 before check f9e06466), the new note (draft), BANK_STATUS 1 line. No protected, package, past_papers or made change; no secret.
  - Check change read whole: stricter for odd (five), unchanged four for every other; not loosened.
  - My answers first, from the sheet: ex1 3, ex2 5, ex3 1, try 2: 4 of 4 agree with the note. Took out each sentence in turn: one odd only in each. Answer ids distinct. Faults fit; ex3 close wrong = 5 (critics), needed by 2's "The charge".
  - Mistakes by code: 48 first-way ids, every second = 24; each entry's ids count = seen_in (23/8/7/6/4), all inside the 24.
  - 8-word (`r237`): 0 vs past_papers/read; vs made/ only 2 fault-label grams (no text); items (passages, question, choices) 0 vs other notes.
  - Ran (logs `~/scratch-varc/r237`): types 0; tests 507; check-notes, check-made, check.ts, check-copy, lists --check 0.
- **Sent this round:** 0284, blind reading of the S-odd-sentence note (copy of 0282 by sed, checked by diff; rule 4 steps: take out each of five in turn; 15 notes, 56 items before).
- **Queue:** 0284 (waiting).
- **On 0284:** blind file committed alone first; compare 60 items, 56 before unchanged save note line; diff only blind file, compare.json, note status, BANK_STATUS. If 4/4 agree and sure: validated (15 of 15). Else the item is made again in a later note.
- **Next after 0284:** all 15 skills have a note. Agent's 0279 point: ex3/try framing ("which two side by side") may want a look. Then back by year (2023), making for assumption first (entry 15 order).
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Entry 13/16 items done (log line 2219). Fable trial waits on the planning chat.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed this round; still watched.

### Round 236 (the top of state then)

**Written:** Sat 19 Dec 2026, 17:31 IST, round 236.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `a40aa633` (0282 merge). Report 0282 read whole. **Sound.**
  - Diff `3593b744..a40aa633`: only the blind file (alone first, `9dd54f15`), compare.json, note status draft→validated, BANK_STATUS 1 line. No code, test, protected, package, past_papers or made change; no secret.
  - Blind 4/4 agree, sure; equal to my own answers of round 235. compare.json by code: 52 old rows unchanged, 4 added, totals 56/56/0/0.
  - Ran (logs `~/scratch-varc/r236`): types 0; tests 502; check-notes, check-made, check.ts, check-copy, lists --check 0.
- **S-order-sentences validated.** 14 notes validated. Left: S-odd-sentence.
- **Sent this round:** 0283, learning note of S-odd-sentence (draft) + check-notes rule 4: five choices for S-odd-sentence only, four for every other skill; tests first (a) five passes, (b) four fails for odd, (c) five fails for others. Items: ex1 other point of the subject; ex2 shares a key word; ex3 + try CAT grade (shift of focus/time/scale/speaker, or not needed); close wrong choice of ex3 = a sentence that looks like the stray but another needs it. One-odd-only test: take out each in turn. Mistakes: 48 first-way ids (all odd-one-out), every second = 24 (`~/scratch-varc/r234/mk.py S-odd-sentence`; STATE earlier said 47, the code says 48).
- **Queue:** 0283 (waiting).
- **On 0283:** diff only check-notes.ts (rule 4 + one constant + head comment), tests/check-notes.test.ts (3+ added, none removed; failing tests committed first), the new note, BANK_STATUS 1 line. Read the check change whole. Read the note whole; answer every item myself first; take out each sentence in turn: one odd only; each wrong choice's tie-in true; faults fit, not stretched (four wrong per item: watch for forced faults); mistake counts by code (24 ids); 8-word check vs past_papers/read, made/, other notes (copy `~/scratch-varc/r233/ng.py`). Then its blind reading (copy of 0282, rule 4 steps for the odd-one item; 15 notes, 56 items before), then validated.
- **Next after S-odd-sentence:** all 15 skills have a note. Agent's 0279 point: ex3/try framing ("which two side by side") may want a look. Then back by year (2023), making for assumption first (entry 15 order).
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Entry 13/16 items done (log line 2219). Fable trial waits on the planning chat.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed this round; still watched.


### Round 235 (the top of state then)

**Written:** Sat 19 Dec 2026, 17:24 IST, round 235.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `3593b744` (0281 merge). Report 0281 read whole. **Sound.**
  - Diff `177781ee..3593b744`: only `study/notes/S-order-sentences.json` (new, draft) + BANK_STATUS 1 line. No code, test, protected, package, past_papers or made change; no secret; no answer in commit messages.
  - Answered the 4 items myself first, from the blind sheet: ex1 2, ex2 4, ex3 1, try 3: 4 of 4 agree with the note. Read each choice through: one order only in each set. Grade climbs (opener; rest after a given opener; whole order twice). Pointing-word-only joins: ex3 none, try one. Faults fit.
  - Mistakes by code (`r235`): 63 first-way ids, every second = 32, same list as the note; each item's ids count = seen_in, all inside the 32.
  - 8-word (`r235/ng.py`): 0 vs past_papers/read, 0 vs made/; passages+choices 0 vs other notes.
  - Ran (logs `~/scratch-varc/r235`): types 0; tests 502; check-notes, check-made, check.ts, check-copy, lists --check 0.
- **Sent this round:** 0282, blind reading of the S-order-sentences note (copy of 0280 by sed, checked by diff; rule 4 steps rewritten for opener and order items; 14 notes, 52 items before).
- **Queue:** 0282 (waiting).
- **On 0282:** blind file committed alone first; compare 56 items, 52 before unchanged save note line; diff only blind file, compare.json, note status, BANK_STATUS. If 4/4 agree and sure: validated. Else the item is made again in a later note.
- **Next after 0282:** S-odd-sentence (five choices "Sentence 1".."Sentence 5"; check-notes rule 4 allows five for that skill only, test first). Decided, owner's to overrule (for-owner 16:47). Agent's 0279 point: ex3/try framing ("which two side by side") may want a look once the order/odd shape is ruled. Then back by year (2023), making for assumption first.
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Entry 13/16 items done (log line 2219). Fable trial waits on the planning chat.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed this round; still watched.


### Round 234 (the top of state then)

**Written:** Sat 19 Dec 2026, 17:13 IST, round 234.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `177781ee` (0280 merge). Report 0280 read whole. **Sound.**
  - Diff `2abb5ba5..177781ee`: only blind file (alone first, `87850e3c`), compare.json, note status draft→validated, BANK_STATUS 1 line. No code, test, protected, package, past_papers or made change; no secret.
  - Blind 4/4 agree, sure; equal to my own answers. compare.json by code: 48 old unchanged, 4 added, totals 52/52/0/0.
  - Ran (logs `~/scratch-varc/r234`): types 0; tests 502; check-notes, check-made, check.ts, check-copy, lists --check 0.
- **S-sentence-links validated.** 13 notes validated. Left: S-order-sentences, S-odd-sentence.
- **Sent this round:** 0281, learning note of S-order-sentences (draft, no code change). Items: ex1 opener (4 choices "Sentence n"), ex2 opener given, the rest or the close, ex3 + try whole order of five (4 choices, each a whole order; close wrong one = one move off). Mistakes by rule: 63 first-way ids (all typed answers), every second from the first = 32 (`~/scratch-varc/r234/mk.py`).
- **Queue:** 0281 (waiting).
- **On 0281:** diff only the new note + BANK_STATUS 1 line. Read the note whole; answer every item myself first; check each set has one order only (read each choice through); grade climbs; at most one pointing-word-only join per set; faults fit; mistake counts by code (32 ids); 8-word check vs past_papers/read, made/, other notes (copy `~/scratch-varc/r233/ng.py`). Then its blind reading (copy of 0280), then validated.
- **Next after S-order-sentences:** S-odd-sentence (five choices "Sentence 1".."Sentence 5"; check-notes rule 4 allows five for that skill only, test first). Decided, owner's to overrule (for-owner 16:47). Agent's 0279 point: ex3/try framing ("which two side by side") may want a look once the order/odd shape is ruled. Then back by year (2023), making for assumption first.
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Entry 13/16 items done (log line 2219). Fable trial waits on the planning chat.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed this round; still watched.

### Round 233 (the top of state then)

**Written:** Sat 19 Dec 2026, 17:05 IST, round 233.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `2abb5ba5` (0279 merge). Report 0279 read whole. **Sound.**
  - Diff `9809cebf..2abb5ba5`: only `study/notes/S-sentence-links.json` (new, draft) + BANK_STATUS 1 line. No code, test, protected, package, past_papers or made change; no secret; no answer in commit messages.
  - Read the note whole. My answers first: ex1 2, ex2 4, ex3 1 (order 2-5-4-1-3), try 3 (order 3-5-1-4-2): 4 of 4 agree. Grade climbs; ex3 and try each have one pointing-word join only (1-3; 4-2). Faults fit.
  - Mistakes by code (`r233`): 140 first-way ids (63 order, 47 odd, 27 place, 3 other); my rule gives the same 37; each item's ids count = seen_in, all inside the 37.
  - 8-word (`r233/ng.py`): 0 vs past_papers/read, 0 vs made/; passages+choices 0 vs other notes (shared grams only in shape/routine wording).
  - Ran (logs `~/scratch-varc/r233`): types 0; tests 502; check-notes, check-made, check.ts, check-copy, lists --check 0.
- **Sent this round:** 0280, blind reading of the S-sentence-links note (copy of 0278; 13 notes, 48 items before).
- **Queue:** 0280 (waiting).
- **On 0280:** blind file committed alone first; compare 52 items, 48 before unchanged save note line; diff only blind file, compare.json, note status, BANK_STATUS. If 4/4 agree and sure: validated. Else the item is made again in a later note.
- **Next after 0280:** note of S-order-sentences (four choices, each a whole order; no code change), then its blind reading; then S-odd-sentence (five choices "Sentence 1".."Sentence 5"; check-notes rule 4 allows five for that skill only, test first). Decided, owner's to overrule (for-owner 16:47). Agent's 0279 point: ex3/try framing ("which two side by side") may want a look once the order/odd shape is ruled. Then back by year (2023), making for assumption first.
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Entry 13/16 items done (log line 2219). Fable trial waits on the planning chat.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed this round; still watched.

### Round 232 (the top of state then)

**Written:** Sat 19 Dec 2026, 16:48 IST, round 232.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `9809cebf` (0278 merge). Report 0278 read whole. **Sound.**
  - Diff `2cdb99d4..9809cebf`: only `checks/notes/S-place-sentence-blind.json` (alone first, `0082b84f`), `compare.json` (note 0161→0278, 4 items added, old items unchanged in the diff), note status draft→validated, BANK_STATUS 1 line. No code, test, protected, package, past_papers or made change; no secret.
  - Blind 4 of 4 agree, sure. Read the 4 whys: sound.
  - Ran (logs `~/scratch-varc/r232`): types 0; tests 502; check-notes, check-made, check.ts, check-copy, lists --check 0.
- **Sent this round:** 0279, learning note of `S-sentence-links` (draft, no code change). Items: ex1 pointing-word referent, ex2 connective, ex3 + try a pair of numbered sentences ("2 then 4"), CAT grade. Mistakes by rule: 140 first-way ids sorted, every fourth from the first + the 3 of other kinds (2019-s1-q17, 2020-s3-q02, 2022-s2-q13) = 37.
- **Queue:** 0279 (waiting).
- **On 0279:** diff only the new note + BANK_STATUS 1 line. Read the note whole, answer every item myself first; grade climbs; ex3/try at most one pointing-word join; faults fit; mistake counts by code (37 ids); 8-word check vs past_papers/read and made/ (`r231/ngm.py`). Then its blind reading (copy of 0278), then validated.
- **Next after S-sentence-links:** S-order-sentences (four choices, each a whole order: fits now, no code change), then S-odd-sentence (five choices "Sentence 1".."Sentence 5"; check-notes rule 4 allows five for that skill only, test first). Decided, owner's to overrule (for-owner 16:47). Then back by year (2023), making for assumption first.
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Entry 13/16 items done (log line 2219). Fable trial waits on the planning chat.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed this round; still watched.

### Round 231 (the top of state then)

**Written:** Sat 19 Dec 2026, 16:40 IST, round 231.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `2cdb99d4` (0277 merge). Report 0277 read whole. **Sound.**
  - Diff `8df0bedd..2cdb99d4`: only `scripts/bank/check-notes.ts` (point 9 only: all-equal word counts not counted, part tie still counts), `tests/check-notes.test.ts` (2 tests added, none removed; failing test first, `605cdfe9`), `study/notes/S-place-sentence.json` (new, draft), BANK_STATUS 1 line. No protected, package, past_papers or made change; no secret.
  - Read the note whole. My answers first: ex1 gap 3, ex2 gap 1, ex3 gap 3, try gap 2: 4 of 4 agree. Grade climbs; ex3 and try not settled by a pointing word alone (try turns on "So" losing its reason at gap 3). Wrong-gap faults fit. Mistakes: 6 items, id counts by code 18/16/17/9/11/1 = seen_in. Small: "misread question" shown_in "example 1" (no such trap there; check allows it). Not worth a mend.
  - 8-word check: vs past_papers/read 0; vs made/ only gap labels and a fault name (6 grams).
  - Ran (logs `~/scratch-varc/r231`): types 0; tests 502; check-made, check-notes, check.ts, check-copy, lists --check 0; made-active --dry 54/0/0.
  - My note 0277 named `check-records --paper 2025-slot1`; the tool takes `2025-1`. My slip; use `2025-1` in later notes.
- **Sent this round:** 0278, blind reading of the S-place-sentence note (copy of 0161; 44 items compared before; twelve notes).
- **Queue:** 0278 (waiting).
- **On 0278:** blind file committed alone first; compare 48 items, 44 before unchanged save note line; diff only blind file, compare.json, note status, BANK_STATUS. If 4/4 agree and sure: validated. Else the item is made again in a later note.
- **Next after 0278:** note of S-odd-sentence. Odd-one and order are typed answers; check-notes holds only four-choice items. Propose (planning chat's to decide, entry 6 cheap-to-undo way): a note item with a typed answer, needs a check-notes change, test first. Or teach S-sentence-links first (four-choice items fit) to keep the agent busy while that is asked. Then S-order-sentences; then back by year (2023), making for assumption first.
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Entry 13/16 items done (log line 2219). Fable trial waits on the planning chat.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


### Round 230 (the top of state then)

**Written:** Sat 19 Dec 2026, 16:20 IST, round 230.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `8df0bedd` (0276 merge). Report 0276 read whole. **Sound.** Only the six metadata.json (draft→active, v3, review 0276 + 0143) + BANK_STATUS 1 line. Ran (logs `~/scratch-varc/r230`): types 0; tests 500; check-made, check-notes, lists --check, check.ts, check-copy 0; made-active --dry 54/0/0.
- **CAT 2024 is done** (4 parents of slot 3 on the person list wait). CAT 2025 done earlier. Entry 13/16 items done (log line 2219). Fable trial waits on the planning chat.
- **Live count (by `~/scratch-varc/r230/count.py made`):** 16 sets (64 q) + 38 alone = 54. Under three: assumption 2. In for-owner 16:15.
- **Now (entry 15 order): learning notes for the 4 skills with none:** S-place-sentence (0277, sent), then S-odd-sentence, S-order-sentences, S-sentence-links; then back by year (2023), making for assumption first.
- **Sent this round:** 0277, learning note of S-place-sentence (draft) + check-notes point 9 mend (0138's equal-length rule), test first. Decided, owner's to overrule (for-owner 16:15).
- **Queue:** 0277 (waiting).
- **On 0277:** diff only check-notes.ts (point 9 only), tests/check-notes.test.ts (tests added, none removed; failing test committed first), the new note, BANK_STATUS 1 line. Read the note whole; answer every item myself first; grade climbs; last example and try not settled by a pointing word alone; wrong-gap faults fit; mistakes from 27 first-way records; facts true; 8-word check vs past_papers/read and made/. Then: its blind reading (copy of 0161, the one for S-judge-summary), then validate (as for earlier notes).
- **Open (for the next note):** odd-one and order are typed answers; check-notes holds only four-choice items. Options: a note item with a typed answer (check change), or teach them with four given choices. Shape of a note is the planning chat's: bring as a proposal with the S-odd-sentence note, go on with the cheap-to-undo way (entry 6). S-sentence-links could be taught with four-choice items first to keep the agent busy.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


### Round 229 (the top of state then)

**Written:** Sat 19 Dec 2026, 16:05 IST, round 229.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `215a3f63` (0275 merge). Report 0275 read whole. **Sound.**
  - Diff `9108b098..215a3f63`: only `checks/made/blind-41.json` (commit `ea98c360`, alone, first), `compare-41.json` (sheet draft), `readers-40-41.json`, BANK_STATUS 1 line (counts only). No code, test, package, made, protected or past_papers change; no secret.
  - Blind-41: 6 of 6 agree, all sure. Readers-40-41 by code: 6 of 6 all agree and all sure. Read all 6 whys: sound.
  - 8-word check (`r227/ng.py`, 3 new files vs `past_papers/read/`): 0.
  - Ran (main 215a3f63, logs in `~/scratch-varc/r229`): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (48/0/6).
- **Sent this round:** 0276, the six alone of 2024 slot 3 validated by rule and made active (copy of 0271, for units that stand alone as 0227; no -0/-2 units exist, checked).
- **Queue:** 0276 (waiting).
- **On 0276:** only the six `metadata.json` (+ any file made-active.ts writes) and BANK_STATUS 1 line; review entry note "0276"; expected 54 active, 0 validated, 0 draft; draft sheet 0 items.
- **Next after 0276:** CAT 2024 slot 3 is then done (its 4 parents on the person list wait). Next step of the owner's order (entry 15/16: CAT 2024 done → notes for the skills that have none; then back by year). Before choosing, check what of entries 13/15/16 is still owed (2025 s1 passage remake, trial on the other model, one-for-one cast look, the count by kind and skill, pointer-chain order/odd-one questions) by grep of log/STATE below, and which 2024 slots are done.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


### Round 227 (the top of state then)

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `59aed848` (0273 merge). Report 0273 read whole. **Sound.**
  - Diff `0fa67b13..59aed848`: only the six `metadata.json` `facts` (q01, q06, q08, q18, q19, q20 of 2024 s3) + BANK_STATUS 1 line (counts only). No code, test, package, protected, checks or past_papers change; no text change; no secret.
  - Counted by code: 3+4+3+2+4+4 = 20 claims, all true, all kept, all `made_up`, all still draft. Matches the report.
  - Read all 20 claims: I agree with every mark (general claims: yo-yo axles and contests, marquee guy lines and load, pewter dating and averaged guesses, club timing, slate vs tiles and one-trade slumps, busker pay and permits). Summary choices left off under rule 5: rightly.
  - 8-word check (`r227/ng.py`, 6 files vs `past_papers/read/`): 0.
  - Ran (main 59aed848, logs in `~/scratch-varc/r227`): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (48/0/6). Draft sheet: 6 items.
- **Sent this round:** 0274, blind session 40 of the draft sheet (the six alone; copy of 0269, checked by diff; base `59aed848`; why-rules for summary, odd one, gap as 0224; reports/scratch of 0259–0273 barred).
- **Queue:** 0274 (waiting).
- **On 0274:** blind-40 committed alone first; compare-40 sheet draft; 6 items only; BANK_STATUS 1 line. Then blind 41 + readers-40-41 (copy of 0270, 6 items). If both sure and agree: validate + active (copy of 0271 for six alone, as 0227 did alone units). Then the next step of the owner's order (entry 16: CAT 2024 done → notes for the skills with none; then back by year): check what of entry 13/16 is still owed before choosing.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


### Round 226 (the top of state then)

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `0fa67b13` (0272 merge). Report 0272 read whole. **Sound.**
  - Diff `df7121f6..0fa67b13`: only the 6 new unit folders (24 files, all added) + BANK_STATUS 1 line (counts only). No code, test, package, protected, checks or past_papers change; no secret.
  - Read all 6 texts whole; answered each first: 6 of 6 agree with the record (all "sure"). Trap labels as the brief. q06/q08 orders sound, odd one clear. q19/q20 each wrong gap ruled out by a mark. Summaries: right choice longest 0 of 2 (q01 27 vs 29; q18 32 vs 34).
  - Subjects: yo-yo club, marquee firm, pewter dating, lone running, slate town, buskers; all made up and said so; off the barred parent worlds. Each carries its parent's moves (as the brief means to), no cast one for one with a real story: same case as the ruling of 18 Dec 21:17. Nothing new decided.
  - 8-word check (`r226/ng.py`, 24 files vs `past_papers/read/`): 0.
  - Ran (main 0fa67b13, logs in `~/scratch-varc/r226`): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (48/0/6).
- **Sent this round:** 0273, the fact lists of the six (copy of 0222, brought up to 0268's rules: shape units `made-2024-s2-q05-1`, `q16-1`; reports/scratch of 0259–0272 barred; no choice words in the report).
- **Queue:** 0273 (waiting).
- **On 0273:** only the six metadata.json `facts` (+ text only under rule 6) + BANK_STATUS 1 line; no make-again (or named); made-active --dry 48/0/6. Then two blind sessions of the draft sheet (6 items, as 0224/0225 and 0269/0270) and readers; then validate + active (as 0227/0271). Then the next step of the owner's order (entry 16: CAT 2024 done → notes for the skills with none; then back by year): check what of entry 13/16 is still owed before choosing.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


### Round 225 (the top of state then)

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `df7121f6` (0271 merge). Report 0271 read whole. **Sound.**
  - Diff `f32c1b6b..df7121f6`: only the 5 units' passage.json/metadata.json (status draft→active, version 1→3, review entries 0271 supervisor + 0143 owner, as earlier sets) + BANK_STATUS 1 line (counts only). No code, test, package, protected, checks or past_papers change; no git rm; no secret. No new text, so no 8-word check.
  - Ran (main df7121f6, logs in `~/scratch-varc/r225`): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (48/0/0).
- **2024 slot 3 sets done:** p2 (as p2-2) and p4 (p4-1) both active. Left: the 6 alone.
- **Sent this round:** 0272, the 6 alone of 2024 slot 3 made from briefs (copy of 0217, updated): `q01`, `q18` summary; `q06` odd one (brief pointer_joins 2, rule caps at 1); `q08` odd one (1); `q19`, `q20` gap. Parent worlds barred (I read the parents' stems): q01 regulating engineered life; q06 brain wiring pruned; q08 forecasting/intelligence, untrained beat trained; q18 lyric poetry and a political creed; q19 drought, a real country, displacement; q20 return-to-office costs, inflation, wages. Walk of life (entry 13); exact K-choice-faults labels; steps follow parent count (19 Dec 10:20).
- **Queue:** 0272 (waiting).
- **On 0272:** only the 6 new unit folders (24 files) + BANK_STATUS 1 line; draft; made-active --dry 48/0/6. Read each text whole; subjects off the bars and not the parent in costume; my own answers first; q06/q08 at most 1 pointer-only join and not a chain; gaps each ruled out by a mark; summaries' right longest count stays ≤1 bank-wide; trap labels exact; 8-word check vs past_papers/read. Then the fact lists of the six (as 0222), two blinds (as 0224/0225-style sheet notes), validate + active. Then: the next step of the owner's order (entry 16: CAT 2024 done → notes for the skills with none; then back by year) — check what of entry 13/16 is still owed before choosing.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


### Round 224 (the top of state then)

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `f32c1b6b` (0270 merge). Report 0270 read whole. **Sound.**
  - Diff `998ac4c3..f32c1b6b`: only `checks/made/blind-39.json` (commit `4a2fbc54`, alone, first), `compare-39.json`, `readers-38-39.json`, BANK_STATUS 1 line (counts only). No code, test, package, made, protected or past_papers change; no secret.
  - Blind-39: 4 of 4 agree, all sure; all 4 whys read: sound. Readers-38-39 by code: 4 of 4 all agree and all sure; part 0.
  - 8-word check (`r224/ng.py`, 3 new files vs `past_papers/read/`): 0.
  - Ran (main f32c1b6b): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (47/0/1).
- **Sent this round:** 0271, set `made-2024-s3-p4-1` validated + active (copy of 0266, checked by diff; no older set of this parent; review note "0271", blinds 38,39).
- **Queue:** 0271 (waiting).
- **On 0271:** commits: validated, then made-active run, then BANK_STATUS 1 line; only the 5 units' passage.json/metadata.json + BANK_STATUS; no git rm; made-active after 48/0/0; made-blind --draft 0 items. Then the 6 alone of 2024 slot 3 (as 0217), each with fact lists and two blinds.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 223 (the top of state then)

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `998ac4c3` (0269 merge). Report 0269 read whole. **Sound.**
  - Diff `e7130eb5..998ac4c3`: only `checks/made/blind-38.json` (commit `6514879e`, alone, first), `compare-38.json`, BANK_STATUS 1 line (counts only). No code, test, package, made, protected, checks-code or past_papers change; no secret.
  - Compare-38: 4 items, 4 agree, all sure. Read all 4 whys: each wrong choice ruled out by its fault; sound.
  - 8-word check (`r223/ng.py`, blind-38 and compare-38 vs `past_papers/read/`): 0. Also vs the set's own made files: one 11-word run shared with our own `made-2024-s3-q23-1/solution.json` (a plain phrase; the blind never saw that file; not a passage, question or brief, so not rule 9/10's bar). No fault.
  - Ran (main 998ac4c3): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (47/0/1).
- **Sent this round:** 0270, blind session 39 + readers-38-39 (copy of 0265, checked by diff; base `e7130eb5`; old-set bar dropped, none for this parent; reports/scratch of 0259–0269 barred).
- **Queue:** 0270 (waiting).
- **On 0270:** blind-39 committed alone first; compare-39 and readers-38-39 sheet draft; 4 items only; BANK_STATUS 1 line. If both sure and agree with the record: validate + active (copy of 0266). Then the 6 alone of 2024 slot 3 (as 0217), each with fact lists and two blinds.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 222 (the top of state then)

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `e7130eb5` (0268 merge). Report 0268 read whole. **Sound.**
  - Diff `9feb476e..e7130eb5`: only `made-2024-s3-p4-1/passage.json` (by code: only `facts` differs) + BANK_STATUS 1 line (counts only). No code, test, package, protected, checks or past_papers change; no secret.
  - Read all 12 claims: I agree with every mark (general claims of clubs, favours, paid services, open talk; made-up case said in the text). Every choice claim left off under rule 5, rightly.
  - 8-word check (`r222/ng.py`, passage.json vs `past_papers/read/`): 0.
  - Ran (main e7130eb5): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (47/0/1).
  - Agent's point 7 (the set's moves read as an allegory of the parent's public argument; rule "follows no one real essay's run of argument"): same case as the archives set, 18 Dec 21:17 for-owner: a brief carries the parent's moves by design; a made-up case, no real story retold; kept by the test in use (likeness 0.183, 0 shared 5-word runs). Nothing new decided. Said in for-owner.
  - Agent's slip: printed the start of 3 BANK_STATUS lines (counts only). Harmless; 0269 keeps the "count by code, print none" rule.
- **Sent this round:** 0269, blind session 38 of the draft sheet (copy of 0264, checked by diff; base `e7130eb5`; no old set for this parent, so that bar dropped; reports/scratch of 0259–0268 barred).
- **Queue:** 0269 (waiting).
- **On 0269:** blind-38 committed alone first; compare-38 sheet draft; 4 items only; BANK_STATUS 1 line. Then blind 39 + readers-38-39 (copy of 0265), validate + active (copy of 0266). Then the 6 alone of 2024 slot 3 (as 0217), each with fact lists and two blinds.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 221 (the top of state then)

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `9feb476e` (0267 merge). Report 0267 read whole. **Sound.**
  - Diff `008e2e35..9feb476e`: only the 17 new files of `made-2024-s3-p4-1` + q21-1..q24-1 (draft, version 1) + BANK_STATUS 1 line (counts only, no answer). No code, test, package, protected, checks or past_papers change; no secret.
  - Read the passage whole: a made-up darts club and a made-up firm doing favours for a fee; the text says all names are made up. Off every bar (no machines, language, states/elections, war, news, cellars). Moves follow the brief; the cast is not one for one with a figure of the parent: a sport, outside public life (entry 13 holds).
  - I answered the 4 first, from question.json: 4 of 4 agree with the record, all sure. Every trap fault is an exact K-choice-faults label. Right longest by words 0 of 4 (by characters 3 of 4; the rule is by words, so no fault; watched). q22 rival choice far, as the brief asked.
  - 8-word check (`r221/ng.py`, 17 files vs `past_papers/read/`): 0.
  - Ran (main 9feb476e): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (47/0/1).
  - Agent's question (brief step counts of 2024 slot 3 differ from the parent's count): already decided 19 Dec 10:20 (for-owner): a made question's steps follow the parent's, as the check counts; brief step lines only guide. No brief mend. Said in log; the agent gets it in its next made note if needed.
- **Sent this round:** 0268, fact list of `made-2024-s3-p4-1` (copy of 0263, checked by diff).
- **Queue:** 0268 (waiting).
- **On 0268:** only the set's passage.json `facts` (+ text only under rule 6) + BANK_STATUS 1 line. Read every claim. Expect real claims few (chalked scores, lent boards; a general claim that favours sway votes). Then two blinds (copy of 0264, 0265), validate + active (copy of 0266). Then the 6 alone (as 0217), each with fact lists and two blinds.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 220 (the top of state then)

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `008e2e35` (0266 merge). Report 0266 read whole. **Sound.**
  - Diff `77a43e48..008e2e35`: only the 5 units' passage.json/metadata.json (status draft→active, version 1→3, review entries 0266 supervisor + 0143 owner, as earlier sets) + BANK_STATUS 1 line (counts only). No code, test, package, protected, checks or past_papers change; no git rm; no secret. No new text, so no 8-word check.
  - Ran (main 008e2e35): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (47/0/0).
- **Sent this round:** 0267, set `2024-s3-p4` made from its brief as `made-2024-s3-p4-1` + q21-1..q24-1, draft (copy of 0260 with this brief's moves; exact label "true but not what is asked" in every trap; shape unit p2-2; bars add machines that think/write, language as subject, states/elections, war, news, and the cellars subject; rule 3 reads "coming contest / rule by the many / rule alone" as a members' choice and a club's way of deciding; q22 per the brief's parent_doubt: right choice has no line behind the label, other three plainly grounds of the label, none on the false closeness).
- **Queue:** 0267 (waiting).
- **On 0267:** only the 17 new files + BANK_STATUS 1 line; draft; 47/0/1. Read passage whole: subject off the bars, names made up and said so. My own answers first. Check every trap fault is an exact K-choice-faults label; right longest at most 1; q22 rival choice not close. 8-word check vs past_papers/read. Then its fact list (copy of 0261/0263), two blinds (copy of 0264, 0265), validate + active (copy of 0266). Then the 6 alone (as 0217), each with fact lists and two blinds.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


### Round 219 (the top of state then)

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `77a43e48` (0265 merge). Report 0265 read whole. **Sound.**
  - Diff `8099d51d..77a43e48`: only `checks/made/blind-37.json` (commit `cccd3474`, alone, first), `compare-37.json`, `readers-36-37.json`, BANK_STATUS 1 line (counts only). No code, test, package, made, protected or past_papers change; no secret.
  - Compare-37: 4 items, 4 agree, all sure. Read all 4 whys (whole file): each wrong choice ruled out by its fault; sound.
  - Readers-36-37 (read by code): 4 of 4 all agree and all sure; part 0.
  - 8-word check (`r219/ng.py`, copy of r218's, blind-37, compare-37, readers-36-37 vs `past_papers/read/`): 0.
  - Ran (main 77a43e48): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Sent this round:** 0266, set `made-2024-s3-p2-2` validated + active (copy of 0258 without the take-out; checked by diff; old p2-1 already out by 0262).
- **Queue:** 0266 (waiting).
- **On 0266:** commits: validated, then made-active run, then BANK_STATUS 1 line; review entry note "0266", blinds 36,37; only the 5 units' passage.json/metadata.json + BANK_STATUS; no git rm; made-active after 47/0/0; made-blind --draft 0 items. Then set p4 of 2024 slot 3 (with the p4 label rule of round 213), then the 6 alone (as 0217), each with fact lists and two blinds.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 218 (the top of state then)

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `8099d51d` (0264 merge). Report 0264 read whole. **Sound.**
  - Diff `7a40338e..8099d51d`: only `checks/made/blind-36.json` (commit `3a4b8e9e`, alone, first), `compare-36.json`, BANK_STATUS 1 line (counts only). No code, test, package, made, protected or past_papers change; no secret.
  - Compare: 4 items, 4 agree, all sure. Read all 4 whys: each wrong choice ruled out by its fault; sound.
  - 8-word check (`r218/ng.py`, blind-36 and compare-36 vs `past_papers/read/`): 0.
  - Ran (main 8099d51d): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0.
- **Sent this round:** 0265, blind session 37 + readers-36-37 (copy of 0257, checked by diff; base `7a40338e`; old set p2-1 and its list barred, git history included; reports/scratch of 0259–0264 barred).
- **Queue:** 0265 (waiting).
- **On 0265:** blind-37 committed alone first; compare-37 and readers-36-37 sheet draft; 4 items only; BANK_STATUS 1 line. If both sure and agree with the record: validate+active (copy of 0258 without the take-out; old p2-1 already out). Then set p4 (with the p4 label rule of round 213), then the 6 alone (as 0217), each with fact lists and two blinds.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


### Round 217 (the top of state then)

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `7a40338e` (0263 merge). Report 0263 read whole. **Sound.**
  - Diff `892fc72d..7a40338e`: only `made-2024-s3-p2-2/passage.json` (by code: only `facts` added) + BANK_STATUS 1 line (counts only). No code, test, package, protected or past_papers change; no secret.
  - Read all 17 claims: I agree with every mark (all true, general building/letting/upkeep claims; made-up case said in the text). All 16 choice claims left off under rule 5, rightly (q12-2 choice 2 speaks only of the made case).
  - 8-word check (`r217/ng.py`, passage.json vs `past_papers/read/`): 0.
  - Ran (main 7a40338e): types 0; npm test 500 pass; check-made 0 (no make-again); check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Sent this round:** 0264, blind session 36 of the draft sheet (copy of 0256, checked by diff; base `7a40338e`: no made commit after it; old set p2-1 and its list barred, git history included; reports/scratch of 0259–0263 barred).
- **Queue:** 0264 (waiting).
- **On 0264:** blind-36 committed alone first; compare-36 sheet draft; 4 items only; BANK_STATUS 1 line. Then blind 37 + readers-36-37 (copy of 0257), then validate+active (copy of 0258 without the take-out; old p2-1 already out). Then set p4 (with the p4 label rule of round 213), then the 6 alone (as 0217), each with fact lists and two blinds.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 216 (the top of state then)
**Written:** Sat 19 Dec 2026, 13:30 IST, round 216.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `892fc72d` (0262 merge). Report 0262 read whole. **Sound.**
  - Diff `43548e37..892fc72d`: old set p2-1 + q09-1..q12-1 out, new set p2-2 + q09-2..q12-2 in (draft), BANK_STATUS 1 line (counts only). No code, test, package, protected or past_papers change; no secret.
  - By code (`r216/cmp.py`): passage same but id, questions, note, (facts dropped); stems same; q09-2..q11-2 choices same set of 4; q12-2 shares 3 of 4; each answer the same choice text; all sure.
  - I solved q12-2 first: my answer agrees with the record. New choice 2 speaks only of the made building ("always/never"): no world claim; its why-wrong sound.
  - 8-word check (`r216/ng.py`, 17 files vs `past_papers/read/`): 0.
  - Ran (main 892fc72d): types 0; npm test 500 pass; check-made 0 (p2-2 without facts list, none to make again); check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Sent this round:** 0263, fact list of `made-2024-s3-p2-2` (copy of 0261; bars the old set and its list in git history; BANK_STATUS line shape from the note).
- **Queue:** 0263 (waiting).
- **On 0263:** only the set's `facts` (+ text by rule 6) + BANK_STATUS 1 line; I judge each claim; q12-2 choice 2 should be left off (made case only); check-made shows no make-again. Then two blind readings (copies of 0256/0257, base = the 0263 merge), validate+active (copy of 0258 without the take-out; old p2-1 is already out). Then set p4 (with the p4 label rule of round 213), then the 6 alone (as 0217), each with fact lists and two blinds.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


### Round 215 (the top of state then)
**Written:** Sat 19 Dec 2026, 13:14 IST, round 215.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `43548e37` (0261 merge). Report 0261 read whole. **Sound.**
  - Diff `491451c0..43548e37`: only `made-2024-s3-p2-1/passage.json` (by code: only `facts` differs) + BANK_STATUS 1 line (counts only). No code, test, package, protected or past_papers change; no secret.
  - Read all 10 claims: I agree with every mark and every rule 5 left-off. The not-sure one: q12-1 choice 1 (a world-wide claim on newcomers judged harder), rightly "make again".
  - Agent's slip: read the last three lines of BANK_STATUS for a line's shape (note forbade). Harmless (counts only); 0262 tells it to copy shape from the note instead.
  - Ran (main 43548e37): types 0; npm test 500 pass; check-made 0 (lists s3-p2-1 to make again); check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0.
- **Sent this round:** 0262, set p2-1 made again as `made-2024-s3-p2-2` (copy of 0205: passage and q09/q10/q11 word for word; q12 choice 1 alone rewritten to claim nothing of the world). Round 159's rule.
- **Queue:** 0262 (waiting).
- **On 0262:** commits: old set out, then new set in, then BANK_STATUS 1 line; by code passage and q09-2..q11-2 word for word but places; q12-2 only choice 1 (and its why) new; I solve q12-2 first; check-made lists nothing to make again; made-active --dry 46/0/1. Then: fact list of p2-2 (copy of 0261), two blind readings (copies of 0256/0257, base = the 0262 merge), validate+active (copy of 0258 without the take-out). Then set p4 (with the p4 label rule of round 213), then the 6 alone (as 0217), each with fact lists and two blinds.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

## Earlier rounds

### Round 214 (the top of state then)
**Written:** Sat 19 Dec 2026, 13:10 IST, round 214.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `491451c0` (0260 merge). Report 0260 read whole. **Sound.**
  - Diff `bfd9324f..491451c0`: only the 17 files of `made-2024-s3-p2-1` + q09-1..q12-1 (draft) + BANK_STATUS 1 line. No code, test, package, protected, brief, other unit or past_papers change; no secret.
  - Passage read whole: a made-up block of workshops, its cellars, a few old tenants and a rumoured bricked-up room; the text says all is made up. Off rule 5's bars. Moves carried, cast its own.
  - My own answers first: 4 of 4 agree with the record. Right longest: 0. No finding.
  - 8-word check (`r214/ng.py`, the set vs all of `past_papers/read/`): 0 in all 17 files.
  - Ran (main 491451c0): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Still to repeat:** the p4 label rule (round 213) goes into the p4 make note.
- **Sent this round:** 0261, fact list of `made-2024-s3-p2-1` (copy of 0254; old live-set bar dropped, none exists for this parent).
- **Queue:** 0261 (waiting).
- **On 0261:** only the set's `facts` (and text only by rule 6) + BANK_STATUS 1 line; claims judged by me (the made-up case is said in the text; general claims few: builders tapping walls for a hollow note, rent and builder prices); check-made shows no make-again. Then two blind readings (copies of 0256/0257, base `491451c0`), validate+active (copy of 0258 without the take-out). Then set p4 (with the label rule), then the 6 alone (as 0217), each with fact lists and two blinds.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


### Round 213 (the top of state then)
**Written:** Sat 19 Dec 2026, 12:51 IST, round 213.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `bfd9324f` (0259 merge). Report 0259 read whole. **Sound.**
  - Diff `bcf559c9..bfd9324f`: only 8 new briefs (`made/briefs/2024-s3-{p2,p4,q01,q06,q08,q18,q19,q20}.json`) and BANK_STATUS 1 line (counts only). No code, test, package, protected, config, made unit or past_papers change; no secret.
  - 8-word check (`r213/ng.py`, briefs vs all of `past_papers/read/`): 0 on all 8. Standalone briefs read whole: roles, no names. q08's brief is the closest to its parent's cast (a trained body vs pooled untrained guessers): its maker note must bar that world. q19 (a crisis and two livelihoods) likewise.
  - Ran (main bfd9324f): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/0).
- **Decided, the owner's to overrule:** p4 brief's fault label "true but not the thing asked" (6 traps) stays; the maker of `made-2024-s3-p4-1` writes the exact "true but not what is asked". Put in 0260 and for-owner 12:50. **Repeat it in the p4 make note.**
- **Sent this round:** 0260, set `made-2024-s3-p2-1` from its brief (copy of 0253; rule 3 reads q11's "nothing shown to live" as move only; rule 5 bars space, life, science, state, and all made subjects and the brief's three test worlds).
- **Queue:** 0260 (waiting).
- **On 0260:** only the set's 17 files + BANK_STATUS 1 line; check-made 0; made-active --dry 46/0/1; subject off rule 5's bars; I answer its 4 questions myself first, then the 8-word check vs past_papers/read. Then: its fact list (copy of 0254), two blind readings (copies of 0256/0257), validate+active (copy of 0258 without the take-out). Then set p4 (with the label rule), then the 6 alone (as 0217), each with fact lists and two blinds.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 212 (the top of state then)
**Written:** Sat 19 Dec 2026, 12:31 IST, round 212.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `bcf559c9` (0258 merge). Report 0258 read whole. **Sound.**
  - Diff `b724ec61..bcf559c9`: set p3-2's 5 files status draft→active, version up, review entries (validated 0258; active 0143); old set p3-1 + q17-1..q20-1 out (17 files, git rm); BANK_STATUS 1 line (counts only). No code, test, package, protected, other unit or past_papers change; no secret. Old ids named only in earlier `checks/made/` files (grep).
  - Ran (main bcf559c9): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/0).
- **Entry 13/16 order now done:** units in hand; 2025-s1-p3 remake (0228–0232); Fable trial (0233–0235, waits on the planning chat); the four one-for-one sets all made again and live (s1-p3-3, s2-p1-6, s2-p4-2, s3-p3-2). Count by kind/skill and the chain look were given (for-owner 19:11, 19:58, 22:13 of 18 Dec).
- **Sent this round:** 0259, briefs of CAT 2024 slot 3 (copy of 0212 + moves-not-cast from the first write, a three-worlds test per set brief).
  - Parents by my code (`r212/par.py`, rule 2): sets p2 (q09–q12), p4 (q21–q24; q22 not sure, key agrees → `parent_doubt`); alone q01, q18 (summary), q19, q20 (place), q06, q08 (odd one out → joins rule). Blocked: p1 (q03 listed), p3 (q14 listed), q07, q17 (listed).
- **Queue:** 0259 (waiting).
- **On 0259:** only 8 new briefs + BANK_STATUS 1 line; check-made 0 with 8 more briefs; read each brief whole for cast and for parent words; q06/q08 `pointer_joins`; q22's `parent_doubt`; three worlds per set. Then: make the 2 sets (as 0216, with 0221's cast check; one set a note) and the 6 alone (as 0217), fact lists, two blinds each.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


### Round 211 (the top of state then)
**Written:** Sat 19 Dec 2026, 12:18 IST, round 211.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `b724ec61` (0257 merge). Report 0257 read whole. **Sound.**
  - Diff `8b68d5c7..b724ec61`: only `checks/made/blind-35.json` (own commit `f59716c6`, first), `compare-35.json`, `readers-34-35.json`, BANK_STATUS 1 line (counts only). No code, test, package, protected, made or past_papers change; no secret; no answer in BANK_STATUS or commits.
  - readers-34-35 by code: 4 items, all_agree and all_sure true on q17-2, q18-2, q19-2, q20-3; part 0, not sure 0.
  - 8-word check (`r211/ng.py`, blind-35, compare-35, readers-34-35 vs the set's 17 files and all of `past_papers/read/`): 0, 0, 0.
  - Ran (main b724ec61): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Sent this round:** 0258, set `made-2025-s3-p3-2` validated and made active; old set p3-1 (passage + q17-1..q20-1, 17 files, checked) taken out. Copy of 0251, checked by diff: only set, ids, history notes, readers file, blinds, note number, branch and scratch differ.
- **Queue:** 0258 (waiting).
- **On 0258:** 4 commits (validated 5 files; made-active 5 files; take-out 17 files; BANK_STATUS 1 line); review entry note "0258", blinds 34,35; after: 46 active, 0 validated, 0 draft; made-blind --draft 0 items; old units still named only in earlier checks/ and BANK_STATUS lines.
- **Next, one note at a time (entry 16 order):** after 0258, the remake of the 2025 slot 1 passage; the trial on the other model (`claude-fable-5-2`, entry 15); other live sets whose cast stands one for one with the parent's; then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes. Check against round 93 findings before choosing.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

## Earlier rounds

### Round 210 (the top of state then)
**Written:** Sat 19 Dec 2026, 12:11 IST, round 210.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `8b68d5c7` (0256 merge). Report 0256 read whole. **Sound.**
  - Diff `874710dc..8b68d5c7`: only `checks/made/blind-34.json` (own commit `55502b26`, first), `compare-34.json`, BANK_STATUS 1 line (counts only). No code, test, package, protected, made or past_papers change; no secret; no answer in BANK_STATUS or commits.
  - blind-34: 4 entries, all sure, no doubt. compare-34: sheet draft; 4 agree, 0 differ, 0 not sure.
  - 8-word check (`r210/ng.py`, blind-34 and compare-34 vs the set's 17 files and all of `past_papers/read/`): 0 and 0.
  - Ran (main 8b68d5c7): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Sent this round:** 0257, blind session 35 of the draft sheet + readers-34-35 (copy of 0250; base `0289f67b`; live p3-1 and old q20-2 barred).
  - Slip, mended before the agent read it: my first write of 0257 was a bare copy of 0250 with only the title changed (a script stopped on an assert after the copy line ran). Rewritten within the same minute; `mail/status.md` still said "waiting for notes", so the agent had not taken it. Final text checked by diff against 0250: only the set, ids, numbers, base and bars differ.
- **Queue:** 0257 (waiting).
- **On 0257:** only blind-35 (own commit, first), compare-35, readers-34-35, BANK_STATUS 1 line; nothing of rule 2 opened; both sure and agree with record on 4 of 4 → next is validate + take out p3-1 (copy of 0251). Any part or not sure: read it myself; remake once (entry 15).
- **Next, one note at a time:** validate + take out p3-1 (copy of 0251). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

## Earlier rounds

### Round 209 (the top of state then)

**Written:** Sat 19 Dec 2026, 11:58 IST, round 209.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `874710dc` (0255 merge). Report 0255 read whole. **Sound.**
  - Diff `479a4c87..874710dc`: q20-2 out (own commit `8e6cc9a2`), q20-3 in (4 files, git rename), passage `questions` list + version 1→2 only, BANK_STATUS 1 line. No code, test, package, protected, other unit or past_papers change; no secret; no answer in BANK_STATUS line.
  - By my code (`r209/cmp.py`): stem 0 words out, 5 in; the four choices the same set word for word; question keys same; traps' (parent_choice, fault) same; passage differs only in `questions` and `version`. q20-3 draft. Stem now names the Table's changes: my round-207 finding is mended.
  - Ran (main 874710dc): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Sent this round:** 0256, draft sheet of set `made-2025-s3-p3-2` answered blind, session 34 (copy of 0249; base `0289f67b`, text changes only by 0254/0255; live p3-1 and old q20-2 barred).
- **Queue:** 0256 (waiting).
- **On 0256:** only blind-34 (own commit, first), compare-34, BANK_STATUS 1 line; sheet 4 items; nothing of rule 2 opened; agree/differ/not-sure counts; 8-word check of blind-34 vs the set's text.
- **Next, one note at a time:** blind 35 + readers-34-35 (copy of 0250), validate + take out p3-1 (copy of 0251). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

## Earlier rounds

### Round 208 (the top of state then)

**Written:** Sat 19 Dec 2026, 11:50 IST, round 208.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `479a4c87` (0254 merge). Report 0254 read whole. **Sound.**
  - Diff `0289f67b..479a4c87`: only `facts` added to `made-2025-s3-p3-2/passage.json` (by code, no other key differs) + BANK_STATUS 1 line. No code, test, package, protected, question or past_papers change; no secret.
  - 12 claims read: all general, all true as I know them; made_up true, said in the text. No claim rests on q20's stem.
  - Ran (main 479a4c87): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Sent this round:** 0255, q20-2 of 2025-s3 made again as q20-3, stem naming "the changes the Table asked for" (copy of 0248; choices, passage, other 3 questions unchanged; stops if 0254 not on main).
- **Queue:** 0255 (waiting).
- **On 0255:** old q20-2 out in its own commit; q20-3 in (4 files), passage `questions` list + version 2 + updated only; choices word for word (check by code against `git show`); stem change only the naming; css traps' parent_choice/fault same; 46/0/1; no answer in commit/report.
- **Next, one note at a time:** blinds 2 of set p3-2 (copy of 0249, 0250 with readers; text-change rule names 0254 and 0255), validate + take out p3-1 (copy of 0251). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


### Round 207 (the top of state then)

**Written:** Sat 19 Dec 2026, 11:38 IST, round 207.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `0289f67b` (0253 merge). Report 0253 read whole. **Sound.**
  - Diff `6aab0c59..0289f67b`: only the 17 files of `made-2025-s3-p3-2` + q17-2..q20-2 (draft) + BANK_STATUS 1 line. No code, test, package, protected, brief, other made unit or past_papers change; no secret; no answer in commit or report.
  - Passage read whole: a made-up family firm's produce hall and its shared crates; the text says all is made up; outside public life and the bar list. Cast is of the moves only.
  - My own answers first: 4 of 4 agree with the record. Right longest: 0.
  - **Finding (q20-2):** stem asks which change the firm "has not yet even begun"; choice 4 (hand over the whole hall) is, taken literally, also not begun; its why-wrong ("not reported, not asked") is not a reason it fails the stem. Two careful readers could part. Mend: the stem names the set, "of the changes the Table asked for" (as 0248 named the riders). Decided, the owner's to overrule.
  - 8-word check (`r207/ng.py`, new set vs all of `past_papers/read/`): 0 in all 17 files.
  - Ran (main 0289f67b): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Sent this round:** 0254, fact list of `made-2025-s3-p3-2` (copy of 0245, names changed; live p3-1 and 0252/0253 reports forbidden).
- **Queue:** 0254 (waiting).
- **On 0254:** only the set's `facts` (and text only where its rule 6 allows) + BANK_STATUS 1 line. Count of claims; the "made_up" said in text; no make-again; rule 7 answer.
- **Next, one note at a time:** 0255 q20-2 made again as q20-3 with the stem naming "the changes the Table asked for" (copy of 0248; choices, passage and other 3 questions unchanged; stop if 0254 not on main). Then blinds 2 (copy of 0249, 0250 with readers; text-change rule names 0254 and 0255), validate + take out p3-1 (copy of 0251). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 206 (the top of state then)

**Written:** Sat 19 Dec 2026, 11:25 IST, round 206.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `6aab0c59` (0252 merge). Report 0252 read whole. **Sound.**
  - Diff `6cf0a265..6aab0c59`: only `made/briefs/2025-s3-p3.json` + BANK_STATUS 1 line. No code, test, package, protected, made unit or past_papers change; no secret.
  - Brief read whole: no cast (ruling body, draft rule, older rule gone; "draft" only as status), kind_of_writing 20 words, no kind of book, no public-life word outside `tone`. Rule-4 fields same by my code (`r206/r4.py`): id/of/status/words/paragraphs/tone, keys, feature count, each question's parent/kind/skills/knowledge/form, traps' parent_choice/fault: 0 differ.
  - Ran (main 6aab0c59): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/0).
- **Parent subject (for barring only):** a state's forest act and its forest service vs forest peoples. Barred in 0253 with all public life, forests, timber, native peoples, colonies.
- **Sent this round:** 0253, remake of 2025-s3-p3 from the loosened brief as `made-2025-s3-p3-2` + q17-2..q20-2, draft (copy of 0244; shape unit p4-2; live p3-1 barred; tone's "ruling body" read as stance only; all names and dates made up whole).
- **Queue:** 0253 (waiting).
- **On 0253:** only the new set (passage + 4 questions, 17 files incl. passage) + BANK_STATUS 1 line. Subject outside public life and the bar list; read the passage whole and answer the 4 myself first; right longest at most once; made-active --dry 46/0/1; no answer in commit/report.
- **Next, one note at a time:** its fact list (copy of 0245), blinds 2 (0246, 0247 with readers), validate + take out p3-1 (0251). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

## Earlier rounds

### Round 205 (the top of state then)

**Written:** Sat 19 Dec 2026, 11:19 IST, round 205.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `6cf0a265` (0251 merge). Report 0251 read whole. **Sound.**
  - Diff `dbafaa23..6cf0a265`: p4-2 passage + q18-2, q19-2, q20-3, q21-2 metadata (status active, version, 2 review entries each), 17 files of p4-1 + q18-1..q21-1 removed, BANK_STATUS 1 line. No code, test, package, protected, brief, checks or past_papers change; no secret.
  - Ran (main 6cf0a265): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/0).
- **Sent this round:** 0252, brief of 2025-s3-p3 loosened (copy of 0243; setting is public life, so the rule-9 search and the three-worlds test bar public life: state, government, council, law, office). Live set made-2025-s3-p3-1 (city council / street names, cast one for one) stays live.
- **Queue:** 0252 (waiting).
- **On 0252:** only `made/briefs/2025-s3-p3.json` + BANK_STATUS 1 line. Read the brief whole: no cast (ruling body, group under it, draft rule, older rule), kind_of_writing <= 20 words, no "history"; rule-4 fields same (my own compare); traps' parent_choice/fault same; three worlds outside public life.
- **Next, one note at a time:** remake of 2025-s3-p3 from the loosened brief (copy of 0244: new set made-2025-s3-p3-2 + q17-2..q20-2 as draft, another walk of life than parent and live set, not public life; live p3-1 stays), its fact list (0245), blinds 2 (0246, 0247 with readers), validate + take out p3-1 (0251). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


## Earlier rounds

### Round 204 (the top of state then)

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `dbafaa23` (0250 merge). Report 0250 read whole. **Sound.**
  - Diff `7dfd375a..dbafaa23`: only blind-33, compare-33, readers-32-33 + BANK_STATUS 1 line; blind commit `d03de454` alone first. No code, test, package, protected, made or past_papers change; no secret.
  - readers-32-33 read by code: q18-2, q19-2, q20-3, q21-2 all agree with the record and both sure. 8-word check (`r204/ng.py`, copy of r203's): 0 in all three files.
  - Ran (main dbafaa23): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Sent this round:** 0251, set p4-2 (passage + q18-2, q19-2, q20-3, q21-2) validated and active; old p4-1 + q18-1..q21-1 taken out (17 files, active now). Copy of 0242 with names changed; stop if 0250 not on main or readers-32-33 not all agree and sure.
- **Queue:** 0251 (waiting).
- **On 0251:** only the 5 units' passage.json/metadata.json (+ what made-active writes), the 17 old files removed by `git rm`, BANK_STATUS 1 line. After: 46 active, 0 validated, 0 draft. No text, answer, checks/ or code change.
- **Next, one note at a time:** the same cycle for s3 p3 (loosen brief first). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


### Round 203 (the top of state then)

**Written:** Sat 19 Dec 2026, 10:59 IST, round 203.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `7dfd375a` (0249 merge). Report 0249 read whole. **Sound.**
  - Diff `53830b04..7dfd375a`: only blind-32, compare-32 + BANK_STATUS 1 line; blind commit `fb094397` alone first. No code, test, package, protected, made or past_papers change; no secret.
  - compare-32: 4 agree, 0 differ, 0 not sure (all sure). Blind 32 wrote a doubt on q20-3 but set it aside (the other true choice is outside the four named riders), so the remake did its work.
  - 8-word check (`r203/ng.py`, r200's with q20-3 added): 0 in blind-32, compare-32.
  - Ran (main 7dfd375a): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Sent this round:** 0250, blind 33 + readers-32-33 (copy of 0247, numbers +2; stop if 0249 not on main; text changed since `f85993e9` only by 0245 and 0248).
- **Queue:** 0250 (waiting).
- **On 0250:** only blind-33, compare-33, readers-32-33 + BANK_STATUS 1 line; blind commit alone first. Read any differ / not sure myself.
- **Next, one note at a time:** if 32 and 33 both sure and agree on all 4: 0251 validate p4-2 + q18-2, q19-2, q20-3, q21-2, take out p4-1 and q18-1..q21-1 (as 0242). If readers part on q20-3 or are not sure: entry 15 (q20 made again once already; dropped and its parent waits). If they part on another: that one made again once. Then the same cycle for s3 p3 (loosen brief first). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

## Earlier rounds

### Round 202 (the top of state then)
**Written:** Sat 19 Dec 2026, 10:47 IST, round 202.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `53830b04` (0248 merge). Report 0248 read whole. **Sound.**
  - Diff `15f254ca..53830b04`: q20-2 out (own commit `77bde314`), q20-3 in (`b19c5c29`), p4-2 passage.json `questions` + version 2 only, BANK_STATUS 1 line. No code, test, package, protected, checks/made or past_papers change; no secret.
  - By my code: passage text and facts unchanged; the 4 choices' words the same set (places moved by made.ts); steps 4 = 4; solution/css changed only where the example is found, traps' parent_choice/fault kept with their choice text.
  - My read of q20-3 (I saw the answer in the diff before reading; honest): choice 1 is right; the year-later choice is now plainly outside the four named riders; inspectors and "worth more" choices plainly wrong. Sound. **Watch:** naming the four riders in the stem makes it easier; not a fault by the rules; see if blinds say so.
  - Ran (main 53830b04): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Sent this round:** 0249, blind 32 of the draft sheet (copy of 0246; stop if 0248 not on main; text changed since `f85993e9` only by 0245 and 0248).
- **Queue:** 0249 (waiting).
- **On 0249:** only blind-32, compare-32 + BANK_STATUS 1 line; blind commit alone first; 4 items; read any differ / not sure myself.
- **Next, one note at a time:** 0250 blind 33 + readers-32-33 (as 0247, numbers +2, text-change rule names 0245 and 0248). If both sure and agree on all 4: 0251 validate p4-2 + q18-2, q19-2, q20-3, q21-2, take out p4-1 (as 0242). If readers part on q20-3 or are not sure again: entry 15 (q20 was made again once; if again, dropped and its parent waits). Then the same cycle for s3 p3 (loosen brief first). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

## Earlier rounds

### Round 201 (the top of state then)
**Written:** Sat 19 Dec 2026, 10:34 IST, round 201.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `15f254ca` (0247 merge). Report 0247 read whole. **Sound.**
  - Diff `d9f709d7..15f254ca`: only blind-31, compare-31, readers-30-31 + BANK_STATUS 1 line; blind commit `21360103` alone first. No code, test, package, protected, made or past_papers change; no secret.
  - readers-30-31 (read whole): q18-2, q19-2, q21-2 all agree and both sure; q20-2 all agree, both not sure, same doubt (the "Moreover" sentence counted in the example or not). 8-word check (`r200/ng.py`): 0 in all three files.
  - Ran (main 15f254ca): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Agent's question (0247): a ruling on q20-2.** Decided, the owner's to overrule: made again as q20-3; the stem names the example by its four riders in place of "the example in the last paragraph"; choices word for word (choice-1 trap stays as the brief has it); passage and other three questions unchanged; passage lists q20-3, version +1. Precedent 0215.
- **Sent this round:** 0248 (that remake; stop if 0247 not on main; live p4-1 + q18-1..q21-1 barred).
- **Queue:** 0248 (waiting).
- **On 0248:** only q20-2 out (own commit), q20-3 in, p4-2 passage.json `questions`/version/updated, BANK_STATUS 1 line. By my code: passage text and the 4 choices' words unchanged, stem differs only in the example's words; traps' parent_choice/fault unchanged; step count 4. Read q20-3 myself, answer first. made-active --dry 46/0/1.
- **Next, one note at a time:** 0249 blind 32 of the draft sheet (as 0246; the whole set is on the sheet), 0250 blind 33 + readers-32-33 (as 0247). No new fact list needed (passage text unchanged; stem holds no claim) unless 0248 says otherwise. If both sure and agree on all 4: validate p4-2 + q18-2, q19-2, q20-3, q21-2, take out p4-1 (as 0242). If readers part on q20-3 or are not sure again: entry 15 (made again once; if again, dropped and its parent waits). Then the same cycle for s3 p3 (loosen brief first). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

## Earlier rounds

### Round 200 (the top of state then)
**Written:** Sat 19 Dec 2026, 10:35 IST, round 200.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `d9f709d7` (0246 merge). Report 0246 read whole. **Sound.**
  - Diff `f34a3601..d9f709d7`: only blind-30, compare-30 + BANK_STATUS 1 line; blind commit `22dce4e3` alone first. No code, test, package, protected, made or past_papers change; no secret.
  - compare-30 by my code: 4 agree, 0 differ, 1 not sure (made-2025-s2-q20-2). 8-word check (my `r200/ng.py`, against p4-2 texts, its questions, past read files): 0 in blind-30, compare-30.
  - Ran (main d9f709d7): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
  - **q20-2's doubt is real (my read):** choice 1 restates the "Moreover" sentence, which sits inside the example paragraph; with "among other things" a careful reader can pick it. The watch of round 198 came true. q20-2 cannot validate (one reading not sure). By the round-105 rule (a question a blind reader is not sure of is made again) and the q23-2 precedent (0151 → 0155/0156), it is made again after 0247.
- **Sent this round:** 0247, blind 31 + readers-30-31 (copy of 0241; stop if 0246 not on main; text fixed since `f85993e9` save 0245; live p4-1 + q18-1..q21-1 barred). Nothing primed about q20-2.
- **Queue:** 0247 (waiting).
- **On 0247:** only blind-31, compare-31, readers-30-31 + BANK_STATUS 1 line; blind commit alone first. Check whether 31 is sure on q18-2, q19-2, q21-2.
- **Next, one note at a time:** 0248 q20-2 made again as q20-3 (choice 1 replaced by a wrong choice plainly outside the example, or the stem bound to the four riders; passage kept; pointing back), 0249 its facts if the note needs it, then two blind readings of q20-3. If 31 is sure and agrees on q18-2, q19-2, q21-2: validate set p4-2 with those three once q20-3 stands, take out p4-1 (as 0242). If 31 differs or is not sure on another: that one is made again too; if readers part twice, drop it (entry 15). Then the same cycle for s3 p3 (loosen brief first). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.


### Round 199 (the top of state then)

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `f34a3601` (0245 merge). Report 0245 read whole. **Sound.**
  - Diff `e5ff96d9..f34a3601`: only p4-2 passage.json (`facts` added; `updated` line only gained a comma; no text, version change) + BANK_STATUS 1 line. No code, test, package, protected or past_papers change; no secret.
  - Facts read whole (22 claims): all true, all kept, made_up true; claims fair (lift logging, up-peak, inspection, chimes, memory of waits). Rule-5 leave-offs for q18-q20 and q21 ch 1-2 match earlier rulings.
  - Ran (main f34a3601): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Sent this round:** 0246, blind 30 of the draft sheet (copy of 0240; text fixed since `f85993e9` save 0245; live p4-1 + q18-1..q21-1 barred; steps ruling given as a line, no work).
- **Queue:** 0246 (waiting).
- **On 0246:** only blind-30, compare-30 + BANK_STATUS 1 line; blind commit alone first; read any differ / not sure myself; watch q20-2 choice 1.
- **Next, one note at a time:** 0247 blind 31 + readers-30-31 (as 0241), 0248 validate p4-2 + take out p4-1 (as 0242). Then the same cycle for s3 p3 (loosen brief first). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.



### Round 198 (the top of state then)
**Written:** Sat 19 Dec 2026, 10:20 IST, round 198.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `e5ff96d9` (0244 merge). Report 0244 read whole. **Sound.**
  - Diff `d9a4b972..e5ff96d9`: only the new set (passage.json + q18-2..q21-2, 4 files each = 17) + BANK_STATUS 1 line. No code, test, package, protected, brief or past_papers change; no secret.
  - Read passage and 4 questions myself, answer first: 4 of 4 agree with the maker. Subject: lifts of a made-up office tower (building services), handbook and tower said to be invented. Real claims (controller counts trips, waits, door openings, weighs loads) true.
  - Watch on blinds: q20-2 choice 1 is the "Moreover" sentence after the example; a reader may take it as part of the example. Maker's reason sound; let the blinds test it.
  - "Right choice longest only in q21": true by words (16 vs 15), not by characters (choice 4 longer). Not a fault.
  - Ran (main e5ff96d9): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Agent's question (0244, q21 steps):** brief has 3 steps (it had 3 before 0243 too), check-made wants the parent's 4. **Decided, the owner's to overrule:** check-made's count (the parent's, by code) stands; a brief's step lines are a guide to the moves, not a count. The agent's split ("Choose it." as its own step) is right; no code change. **Tell the agent in note 0246** (0245 was already out when I read it).
- **Sent this round:** 0245, fact list of made-2025-s2-p4-2 (copy of 0239; live p4-1 barred; shape lists made-2024-s2-p1-1 and made-2025-s2-q23-3, both on main).
- **Queue:** 0245 (waiting).
- **On 0245:** only p4-2 passage.json `facts` (+ text if rule 6) + BANK_STATUS 1 line; made_up named and said so in text; check-made 0; 46/0/1.
- **Next, one note at a time:** 0246 blind 30 (as 0240; add the steps ruling as a line under "Where this stands"), 0247 blind 31 + readers (as 0241), 0248 validate p4-2 + take out p4-1 (as 0242). Then the same cycle for s3 p3 (loosen brief first). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

## Earlier rounds

### Round 197 (the top of state then)
**Written:** Sat 19 Dec 2026, 10:02 IST, round 197.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `d9a4b972` (0243 merge). Report 0243 read whole. **Sound.**
  - Diff `0eece121..d9a4b972`: only `made/briefs/2025-s2-p4.json` + BANK_STATUS 1 line. No made unit, code, test, package, protected or past_papers change; no secret.
  - Brief read whole: moves only; no kind of book, no field of learning (word search by my code: only "academic" in `tone`, kept by rule 4). Rule-4 fields equal by my own script from git (`~/scratch-varc/r197/rule4.py`): 0 differ.
  - Ran (main d9a4b972): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/0).
- **Sent this round:** 0244, remake of 2025 s2 p4 from the loosened brief as `made-2025-s2-p4-2` + q18-2..q21-2, draft (copy of 0238; live p4-1 barred; "not on" list adds laundries, night/darkness, sleep, weather, humanities, history as a study; tone "academic" read as a register only).
- **Queue:** 0244 (waiting).
- **On 0244:** only the new set (5 records, 16+1 files) + BANK_STATUS 1 line; read passage and 4 questions myself, answer first; subject another walk of life, not a field of learning; invented manual/body said to be so; claims about the real practice true; made-active --dry 46/0/1.
- **Next, one note at a time:** fact list of p4-2 (as 0239), blinds (0240, 0241), validate + take out p4-1 (0242). Then the same cycle for s3 p3 (loosen brief first). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 196 (the top of state then)
**Written:** Sat 19 Dec 2026, 09:52 IST, round 196.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `0eece121` (0242 merge). Report 0242 read whole. **Sound.**
  - Diff `4abdfa73..0eece121`: 23 files: p1-6 passage.json + q01-6..q04-6 metadata.json (5, status active v3; reviews agent 0238, supervisor 0242, owner 0143 last); old p1-5 passage + q01-5..q04-5 (17 files) removed; BANK_STATUS 1 line. checks/ untouched (compare-8, compare-9, readers-8-9 still there). No code, test, package, protected, brief or past_papers change; no secret.
  - By my code: 14 passages and 88 questions, all active.
  - Ran (main 0eece121): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/0).
- **Sent this round:** 0243, brief `made/briefs/2025-s2-p4.json` loosened to moves (as 0237): no kind of book, no field of learning; rule-4 fields equal by agent's script; word search (humanit-, scien-, scholar-, academ-, reference work, handbook, discipline, field of study) 0; three walks of life outside learned study. `tone` kept (rule 4) though it says "academic".
- **Queue:** 0243 (waiting).
- **On 0243:** only the brief + BANK_STATUS 1 line; read the brief whole: moves only, no book kind or field; rule-4 fields equal (my own check from git); check-made 0; 46/0/0. (Note says key `trap`; the brief's key is `traps`: agent should read it as such.)
- **Next, one note at a time:** remake of 2025 s2 p4 from the loosened brief (copy of 0238: new set made-2025-s2-p4-2 + q18-2..q21-2 as draft; live p4-1 stays), its fact list (0239), blinds (0240, 0241), validate + take out p4-1 (0242). Then the same cycle for s3 p3. Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 195 (the top of state then)
**Written:** Sat 19 Dec 2026, 09:41 IST, round 195.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `4abdfa73` (0241 merge). Report 0241 read whole. **Sound.**
  - Diff `66c215c4..4abdfa73`: only checks/made/blind-29.json, compare-29.json, readers-28-29.json + BANK_STATUS 1 line; blind commit `c69a3f00` alone first. No made, code, test, package, protected or past_papers change; no secret.
  - readers-28-29 (by code): 4 items, all agree and all sure; part 0, not sure 0. Answers match my own of round 192.
  - 8-word check by my code (`~/scratch-varc/r195/8w.py`): compare-29 and readers 0 runs; blind-29 the same 9-word run as blind-28, shared by chance with q02-6's solution record (css.json), which the reader could not see. No note.
  - Ran (main 4abdfa73): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1).
- **Sent this round:** 0242, validate made-2025-s2-p1-6 + q01-6..q04-6, make active, take out old p1-5 + q01-5..q04-5 (copy of 0232).
- **Queue:** 0242 (waiting).
- **On 0242:** validated commit, made-active commit (5 files), take-out commit (17 files: passage.json + 4x4 question files), BANK_STATUS 1 line. Expect 46/0/0; draft sheet 0 items. Old checks/made files (compare-8, compare-9, readers-8-9) still name p1-5: must be left untouched. No other unit changed.
- **Next, one note at a time:** the same loosen-brief/remake/fact list/two blinds/validate cycle for 2025 s2 p4, then s3 p3 (the other live sets whose cast stands one for one with the parent). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 194 (the top of state then)
**Written:** Sat 19 Dec 2026, 09:33 IST, round 194.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `66c215c4` (0240 merge). Report 0240 read whole. **Sound.**
  - Diff `3c38dd63..66c215c4`: only checks/made/blind-28.json, compare-28.json + BANK_STATUS 1 line; blind commit `7b813b61` alone first. No made, code, test, package, protected or past_papers change; no secret.
  - Blind 28: 4 agree, 0 differ, 0 not sure; answers match my own of round 192. Its reason on q03-6 wrong choice 1 ("leans the other way") fits my round-192 doubt on the maker's reason; answer stands.
  - 8-word check by my code: compare-28 0 runs; blind-28 one 9-word run shared with made-2025-s2-q02-6's solution record (css.json), which the reader could not see: a plain wording by chance, not copying. Not in the passage or question. No note.
  - Ran (main 66c215c4): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Sent this round:** 0241, blind 29 + readers-28-29 (copy of 0231; text fixed since `d52ed7c4` save 0239; live p1-5 barred).
- **Queue:** 0241 (waiting).
- **On 0241:** only blind-29, compare-29, readers-28-29 + BANK_STATUS 1 line; blind commit alone first; read any part / not sure myself.
- **Next, one note at a time:** validate p1-6 and take out p1-5 (as 0232). Then the same for 2025 s2 p4 and s3 p3 (loosen brief, remake). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.



### Round 193 (the top of state then)
**Written:** Sat 19 Dec 2026, 09:21 IST, round 193.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `3c38dd63` (0239 merge). Report 0239 read whole. **Sound.**
  - Diff `d52ed7c4..3c38dd63`: only `made/passages/made-2025-s2-p1-6/passage.json` (`facts` added; every other field equal, by my code) + BANK_STATUS 1 line. No code, test, package, protected or past_papers change; no secret.
  - Fact list read whole: 15 claims, 15 true; made_up true, said in the text. I agree with all 15. Lint-fire claim listed and judged true (general, real world). Text unchanged, version 1.
  - Ran (main 3c38dd63): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/1). Draft sheet: 5 header lines (1 set + 4 questions), as expected.
- **Sent this round:** 0240, blind 28 of the draft sheet (copy of 0230; text fixed since `d52ed7c4` save 0239; live p1-5 barred).
- **Queue:** 0240 (waiting).
- **On 0240:** only checks/made/blind-28.json, compare-28.json + BANK_STATUS 1 line; blind commit alone first; read any differ / not sure myself; watch q03-6 (my round-192 doubt on its wrong choice 1 reason).
- **Next, one note at a time:** blind 29 + readers-28-29 (copy of 0231); validate p1-6 and take out p1-5 (as 0232). Then the same for 2025 s2 p4 and s3 p3 (loosen brief, remake). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 192 (the top of state then)
**Written:** Sat 19 Dec 2026, 09:10 IST, round 192.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `d52ed7c4` (0238 merge). Report 0238 read whole. **Sound.**
  - Diff `d11ceecd..d52ed7c4`: only made/passages/made-2025-s2-p1-6/passage.json + 4 question folders q01-6..q04-6 (16 files) + BANK_STATUS 1 line. No code, test, package, protected, brief or past_papers change; p1-5 untouched; no secret.
  - Read the passage and 4 questions myself, answer first: 3, 1, 3, 3. 4 of 4 agree with the maker, each sure. Subject: laundries in a made-up town (a trade; not living things/nature/science/arts). Town and Board said in text to be made up; the works' worker unnamed. q01 is quoted lines that each stand alone (not a chain of pointing words).
  - Small finding (not a fault, no note): q03 solution says wrong choice 1 "backs the Board"; it is nearer neutral (one laundry's figure). The answer stands; the blind readings will show if it troubles a reader.
  - Ran (main d52ed7c4): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46 active/0 validated/1 draft; a set counts as one, as in 0228; my 0238 note expected 5, my slip).
- **Sent this round:** 0239, fact list of made-2025-s2-p1-6 (copy of 0229; live p1-5 barred).
- **Queue:** 0239 (waiting).
- **On 0239:** only the set's `facts` (and text only where rule 6 allows) + BANK_STATUS 1 line; check-made 0 and no unit to make again; rule 7 answer. Check the lint-fire claim (general, real world) is listed and judged.
- **Next, one note at a time:** blinds of p1-6 (as 0230/0231, two only); validate + take out p1-5 (as 0232). Then the same for 2025 s2 p4 and s3 p3 (loosen brief, remake). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 191 (the top of state then)
**Written:** Sat 19 Dec 2026, 08:51 IST, round 191.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `d11ceecd` (0237 merge). Report 0237 read whole. **Sound.**
  - Diff `44309168..d11ceecd`: only `made/briefs/2025-s2-p1.json` + BANK_STATUS 1 line. No made unit, code, test, package, protected or past_papers change; no secret.
  - Brief read whole: moves only; no cast word (creature, species, researcher, nature, body, living...) left. note "0237".
  - Rule-4 fields by my own code (`~/scratch-varc/r191/r4.mjs`, 44309168 vs d11ceecd): 73 compared, 0 differ.
  - Ran (main d11ceecd): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/0).
  - Small slip (agent's own): BANK_STATUS line says "12 trap lines" loosened; 8 of 12 changed. Not mended; not worth a note.
- **Sent this round:** 0238, remake of 2025-s2-p1 as `made-2025-s2-p1-6` (copy of 0228; shape unit made-2025-s1-p3-3; not on living things/nature/science/arts or other made subjects; q01 must not be a chain of pointing words).
- **Queue:** 0238 (waiting).
- **On 0238:** only made/passages/made-2025-s2-p1-6 + 4 question folders (q01-6..q04-6) + BANK_STATUS 1 line; p1-5 untouched; made-active --dry 46/0/5; read the passage and 4 questions myself, answer first; check walk of life and rule 6 (invented test/body said to be so).
- **Next, one note at a time:** fact list of p1-6 (as 0229); blinds (as 0230/0231, two only); validate + take out p1-5 (as 0232). Then the same for 2025 s2 p4 and s3 p3 (loosen brief, remake). Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Trial:** pairs with the planning chat (for-owner 08:44). Bank stays on its own model until it decides.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 190 (the top of state then)
**Written:** Sat 19 Dec 2026, 08:46 IST, round 190.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `44309168` (0236 merge). Report 0236 read whole. **Sound.**
  - Diff `f436431d..44309168`: only `trial/fable/checks/blind-92.json`, `compare-92.json`, `readers-91-92.json`, BANK_STATUS 1 line. Blind commit `44cf6da5` alone first. blind-91/compare-91 unchanged. No made/, code, test, package, protected or past_papers change; no secret.
  - readers-91-92 (by code): 8 items, all agree and all sure; part 0, not sure 0.
  - Read s3-q12-91 myself (answer first): 2, agrees with maker; choice 1 is more than the likeness needs. Sure.
  - Ran (main 44309168): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/0).
  - Agent copied blind-91.json into the scratch root unopened (the readers run needs it); fine.
- **Trial done:** for-owner entry 08:44 says the pairs are ready for the planning chat (pair files, key.json last). Bank stays on its own model until it decides.
- **Sent this round:** 0237, brief `made/briefs/2025-s2-p1.json` loosened to moves (as 0220/0226; no RULES.md change; no word of nature/creature/researcher cast; rule-4 fields equal by agent's script; three walks of life outside the study of living things).
- **Queue:** 0237 (waiting).
- **On 0237:** only the brief + BANK_STATUS 1 line; read the brief whole myself; rule-4 fields equal by my own code against `44309168` (id, of, status, words, paragraphs, tone, keys, feature count, each question's parent/kind/skills/knowledge/form, trap counts, parent_choice, fault). Live `made-2025-s2-p1-5` untouched.
- **Next, one note at a time:** remake of 2025-s2-p1 from the loosened brief (copy of 0228; new id -6; live p1-5 stays until new is validated); its fact list (as 0229); blinds (as 0230/0231); validate + take out p1-5 (as 0232). Then the same for 2025 s2 p4 and s3 p3. Then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Note file 0226 is missing from `mail/to-agent/`:** taken back in round ~176 (for-owner 03:40) and sent again under the same number; the report exists. Not a fault; noted only.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 189 (the top of state then)
**Written:** Sat 19 Dec 2026, 08:33 IST, round 189.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `f436431d` (0235 merge). Report 0235 read whole. **Sound.**
  - Diff `a3d58df5..f436431d`: only `trial/fable/checks/blind-91.json`, `compare-91.json`, BANK_STATUS 1 line. Blind commit `5770e73c` alone first. No made/, code, test, package, protected or past_papers change; no secret.
  - Compare-91: 8 items, 8 agree, 0 differ, 0 not sure, sheet draft. One doubt written though "sure": set 2 question 3 (`made-2025-s3-q12-91`), on choice 1. Read it myself after 0236.
  - Ran (main f436431d): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/0).
  - Agent's note: it skipped reading BANK_STATUS at start because the note's blind rule forbids it. Right; not a fault. My 0235 said "count the `--- set` lines" for sets; wrong label, mended in 0236 (`=== set` for sets, `--- ` for questions).
- **Sent this round:** 0236, trial blind 92 + readers-91-92 (same scratch-root way; compare-91 copied into the root only after blind-92 committed; files in `trial/fable/checks/`).
- **Queue:** 0236 (waiting).
- **On 0236:** only blind-92.json, compare-92.json, readers-91-92.json, BANK_STATUS 1 line; blind commit alone first; blind-91/compare-91 unchanged. Read any part / not sure myself, and s3-q12-91 in any case.
- **Next, on 0236's report:** for-owner: the two pairs ready for the planning chat (pair files, key.json last), with fact lists (s3-p2-91 has 1 make-again claim) and both readings. Then the other live sets with a one-for-one cast (2025 s2 p1, s2 p4, s3 p3): loosen brief, remake; CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only. Robots test "(a)" flake: passed again this round; still watched.

### Round 188 (the top of state then)
**Written:** Sat 19 Dec 2026, 08:24 IST, round 188.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `a3d58df5` (0234 merge). Report 0234 read whole. **Sound.**
  - Diff `545ef2be..a3d58df5`: the two trial passage.json (`facts` only; checked by my code: all other fields equal) + BANK_STATUS 1 line. No made/, code, test, package, protected or past_papers change; no secret.
  - Fact lists read whole: s1-p3-91 18/18 true; s3-p2-91 17 true, 1 not sure (heavier fiddle for dance band, make again). I agree with both. Text unchanged, as 0234 rule 6.
  - Ran (main a3d58df5, load ~5): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46/0/0).
  - Robots test "(a)" flake: passed this round and for the agent. Still watched.
- **Sent this round:** 0235, trial blind 91: scratch root `scratch-0235/root` from `git archive main` + the 2 trial sets copied in; sheet by `made-blind.ts --draft --root` (8 items, 2 sets); answers `trial/fable/checks/blind-91.json` committed alone first; compare on the root `--blind 91 --note 0235`, copied to `trial/fable/checks/compare-91.json`; root deleted before final npm test.
- **Queue:** 0235 (waiting).
- **On 0235:** only `trial/fable/checks/blind-91.json`, `compare-91.json`, BANK_STATUS 1 line; blind commit alone first; nothing under trial/fable/made or made/ changed; read any differ / not sure myself.
- **Next trial notes, one at a time:** 0236 trial blind 92 (same root way; compare-92, then `--readers --draft --blinds 91,92 --note 0236 --root`, readers-91-92.json copied to trial/fable/checks/; 0236 must forbid opening blind-91/compare-91 before its answers are committed). Then for-owner: the pairs ready for the planning chat (pair files, key.json last), with facts and readings. Then: the other live sets with a one-for-one cast (2025 s2 p1, s2 p4, s3 p3): loosen brief, remake; CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

### Round 187 (the top of state then)
**Written:** Sat 19 Dec 2026, 08:09 IST, round 187.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `545ef2be` (0233 merge). Report 0233 read whole. **Sound.**
  - Diff `603929eb..545ef2be`: only `trial/fable/` (40 files: 2 sets of 17, 2 prompts, 2 pairs, key.json, makers.json) + BANK_STATUS 1 line. No made/, code, test, package, protected or past_papers change; no secret, no address.
  - Pairs hold no ids, answers or kinds. key.json: in both pairs the Fable set is B (by code; 1 in 4 chance, not a fault). makers.json: s1-p3 3.27 min, 64,164 tokens; s3-p2 4.26 min, 72,406 tokens. Both makers first wrote ~600 words and cut to within a tenth.
  - Ran (main 545ef2be): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0 (covers trial/); made-active --dry 0 (46 active, 0 validated, 0 draft).
  - **Finding (small, not in a note yet):** the agent saw test "(a) robots.txt first, every run" (tests/pastpapers.test.ts:435, the key fetcher's) fail once, code 3 for 0, at load ~11; not again. Likely a timing flake of the local test server, not a manner change. Watch: if it fails again, a note to find the cause (mend, never loosen).
- **Sent this round:** 0234, the fact lists of the two trial sets (as 0229, but no text change at all: a doubted claim is "make again"; checked by check-made --root on a scratch root with one set copied in; roots deleted before npm test). Pairs, key, prompts, makers.json and live sets barred.
- **Queue:** 0234 (waiting).
- **On 0234:** only the two trial `passage.json` files (`facts` only, no version change) + BANK_STATUS 1 line; no made/ change; each check-made --root 0.
- **Next trial notes, one at a time:** blind reading 1 of the 8 trial items (made-blind --draft --root on a scratch root holding only the 2 trial sets as draft), sheet answers committed alone first, written into `trial/fable/checks/`; then blind reading 2 + readers; then for-owner: the pairs ready for the planning chat (pair files, then key.json last), with facts and readings. Then: the other live sets with a one-for-one cast (2025 s2 p1, s2 p4, s3 p3): loosen brief, remake; CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

### Round 186 (the top of state then)
**Written:** Sat 19 Dec 2026, 07:47 IST, round 186.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `603929eb` (0232 merge). Report 0232 read whole. **Sound.**
  - Diff `bcd8fb7d..603929eb`: p3-3 passage.json + 4 metadata.json (status active, version 3, review lines by supervisor 0232 and owner 0143); old p3-2 set out (17 files); BANK_STATUS 1 line. No code, test, package, protected or past_papers change; no secret.
  - Ran (main 603929eb): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46 active, 0 validated, 0 draft).
- **Sent this round:** 0233, the Fable trial (entry 15): two trial sets made by fresh Agent-tool sub-agents on model `fable`, from briefs 2025-s1-p3 and 2025-s3-p2, ids `-91`, kept in `trial/fable/made/` (never `made/`); each checked by check-made --root on a scratch root built from `git archive main`; prompts committed; blind pairs A/B by `crypto.randomInt`, `key.json`; `makers.json` with minutes and tokens.
- **Queue:** 0233 (waiting).
- **On 0233:** only `trial/fable/` + BANK_STATUS 1 line; no `made/` change; 46 active still; each set 17 files; prompts carry no live-set or past text; pairs hold no answers/ids; key by code; check-copy over `trial/`? (report says). If the agent cannot start a Fable sub-agent: it stops; then ask the planning chat how the trial should start.
- **Next trial notes, one at a time:** fact lists of the two trial sets (as 0229, on a scratch root, facts written into `trial/fable/`); blind A and B of the trial sheet (made-blind --draft --root on a scratch root holding only the 2 trial sets as draft: 8 items), compares and readers copied into `trial/fable/checks/`; then for-owner: the pairs ready for the planning chat. Then: the other live sets with a one-for-one cast (2025 s2 p1, s2 p4, s3 p3): loosen brief, remake; CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.



### Round 185 (the top of state then)

**Written:** Sat 19 Dec 2026, 07:33 IST, round 185.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `bcd8fb7d` (0231 merge). Report 0231 read whole. **Sound.**
  - Diff `ad398c3c..bcd8fb7d`: only blind-27.json, compare-27.json, readers-26-27.json, BANK_STATUS 1 line. Blind commit `3babe406` alone first. No code, test, package, made, protected or past_papers change; no secret.
  - readers-26-27: q12-3, q13-3, q14-3, q15-3 all agree and all sure (read by code).
  - Ran (main bcd8fb7d): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46 active, 0 validated, 1 draft set).
- **Sent this round:** 0232 (validate + active set `made-2025-s1-p3-3`; then take out old set `made-2025-s1-p3-2` with q12-2..q15-2; copy of 0227). Checked first: nothing outside the old set's own files and BANK_STATUS / checks/made names the old ids.
- **Queue:** 0232 (waiting).
- **On 0232:** only p3-3 passage.json + 4 metadata.json changed (status/version/updated/review, owner entry by made-active); old passage dir + 4 question dirs removed; BANK_STATUS 1 line. Expected 46 active, 0 validated, 0 draft. made-blind --draft 0 items.
- **Next notes, one at a time, each on reading the last report:** the Fable trial (entry 15); the other live sets with a one-for-one cast (2025 s2 p1, s2 p4, s3 p3): loosen brief, remake; then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

### Round 184 (the top of state then)

**Written:** Sat 19 Dec 2026, 07:26 IST, round 184.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `ad398c3c` (0230 merge). Report 0230 read whole. **Sound.**
  - Diff `cbc1fa4b..ad398c3c`: only blind-26.json, compare-26.json, BANK_STATUS 1 line. Blind commit `4948a7b8` alone first. No code, test, package, made, protected or past_papers change; no secret.
  - Compare: 4 items, 4 agree, all sure (agrees with my own solve of round 182).
  - Ran (main ad398c3c): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46 active, 0 validated, 1 draft set).
- **Sent this round:** 0231 (blind 27 + readers-26-27, 4 items, set `made-2025-s1-p3-3`; copy of 0225 with ids changed; live p3-2 barred). Last reading of this set.
- **Queue:** 0231 (waiting).
- **On 0231:** only blind-27.json, compare-27.json, readers-26-27.json, BANK_STATUS 1 line; blind commit alone first; sheet 4 items.
- **Next notes, one at a time, each on reading the last report:** validate + active p3-3 set and take out old `made-2025-s1-p3-2` (as 0227; if the two readers part: made again once, then dropped). Then the Fable trial (entry 15); the other live sets with a one-for-one cast (2025 s2 p1, s2 p4, s3 p3): loosen brief, remake; then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.


### Round 183 (the top of state then)

**Written:** Sat 19 Dec 2026, 07:13 IST, round 183.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `cbc1fa4b` (0229 merge). Report 0229 read whole. **Sound.**
  - Diff `f1ec68c4..cbc1fa4b`: only p3-3 passage.json (`facts` added, no text, version or word_count change) + BANK_STATUS 1 line. No code, test, package, protected or past_papers change; no secret.
  - Fact list read whole: 13 claims, all general and true by my reading; made_up true; the made-up town, council and definition kept off as claims. The agent's judgement call (q13 choice 1 left off: the passage states the true view, choice turns it round, rule 0119): I agree.
  - Ran (main cbc1fa4b): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46 active, 0 validated, 1 draft set).
- **Sent this round:** 0230 (blind 26 of the draft sheet: 4 items, set `made-2025-s1-p3-3`; copy of 0224 with ids changed; live p3-2 and its questions barred).
- **Queue:** 0230 (waiting).
- **On 0230:** only blind-26.json, compare-26.json, BANK_STATUS 1 line; blind answers committed alone first; sheet 4 items.
- **Next notes, one at a time, each on reading the last report:** blind 27 + readers-26-27 (copy of 0225, 4 items, ids changed); then validate + active p3-3 set and take out old `made-2025-s1-p3-2` (as 0227; if the two readers part: made again once, then dropped). Then the Fable trial (entry 15); the other live sets with a one-for-one cast (2025 s2 p1, s2 p4, s3 p3): loosen brief, remake; then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

### Round 182 (the top of state then)

**Written:** Sat 19 Dec 2026, 07:02 IST, round 182.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `f1ec68c4` (0228 merge). Report 0228 read whole. **Sound.**
  - Diff `89e302c7..f1ec68c4`: only the new set's 17 files (passage + q12-3..q15-3, draft, no facts) + BANK_STATUS 1 line. No code, test, package, protected, brief, live p3-2 or past_papers change; no skip/only/todo; no secret.
  - Solved the 4 myself from passage + question.json before the solutions: agree 4 of 4. Right longest 1 of 4 (q14, a tie). Entry 13 holds: a trade of body care, not arts or learned fields; cast not one for one; the made-up town, council and quoted definition said to be made up in the text.
  - Ran (main f1ec68c4, agent idle): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 (46 active, 0 validated, 1 draft set of 5 records).
- **Sent this round:** 0229 (fact list of `made-2025-s1-p3-3`; copy of 0223 with ids changed; live set p3-2 and 0226/0228 reports barred to it).
- **Queue:** 0229 (waiting).
- **On 0229:** only p3-3 passage.json `facts` (+ text only by rule 6) and BANK_STATUS; made_up for Velmar, its council and the quoted definition; general claims about massage chairs (rollers, programs, makers' panels) judged; any "make again" stops the line.
- **Next notes, one at a time, each on reading the last report:** blind 26 and 27 of the draft sheet (as 0224/0225: two readings, no more) + readers file; then validate + active the set and take out old `made-2025-s1-p3-2` (if the two readers part: made again once, then dropped). Then the Fable trial (entry 15); the other live sets with a one-for-one cast (2025 s2 p1, s2 p4, s3 p3): loosen brief, remake; then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

### Round 181 (the top of state then)

**Written:** Sat 19 Dec 2026, 06:49 IST, round 181.

- **Pace (entry 16):** send the next note as soon as a report is read; one note at a time, never more than one waiting; two blind readings a unit, no more. If a limit stops a note or a round: the time under Urgent in `for-owner.md`.
- **Head of `main` last reviewed:** `89e302c7` (0227 merge). Report 0227 read whole. **Sound.**
  - Diff `fd63d222..89e302c7`: 16 metadata.json + 2 passage.json (status, version, updated, review entries supervisor/0227 and owner/0143 only, by my count of changed keys); old `made-2025-s2-q24-1` out (4 files); BANK_STATUS 1 line. No code, test, package, protected, brief or past_papers change; no skip/only/todo; no secret.
  - Old q24-1 still named only in BANK_STATUS and earlier `checks/made/` records (compare-10, compare-11, readers-10-11). As expected.
  - Ran (main 89e302c7, agent idle): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (46 active, 0 validated, 0 draft).
- **Sent this round:** 0228 (remake of 2025-s1-p3 from the loosened brief as `made-2025-s1-p3-3` + q12-3, q13-3, q14-3, q15-3, draft, no facts; live set `made-2025-s1-p3-2` stays live, untouched; arts and other made subjects barred; quoted definition invented and said so).
- **Queue:** 0228 (waiting).
- **On 0228:** only the new set's 17 files + BANK_STATUS; live p3-2 untouched; expect 46 active, 0 validated, 5 draft. Solve the 4 myself from question.json before reading solutions. Check entry 13 (cast not one for one; walk of life other than arts and learned fields). Right longest at most 1 of 4.
- **Next notes, one at a time, each on reading the last report:** fact list of `made-2025-s1-p3-3` (as 0223); blind 26 and 27 of the draft sheet (as 0224/0225: two readings, no more) + readers file; then validate + active it and take out old `made-2025-s1-p3-2` (if the two readers part: made again once, then dropped). Then the Fable trial (entry 15); the other live sets with a one-for-one cast (2025 s2 p1, s2 p4, s3 p3): loosen brief, remake; then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

### Round 180 (the top of state then)

**Written:** Sat 19 Dec 2026, 06:37 IST, round 180.

- **Owner entry 16 (19 Dec, 6:33 am) taken in: the 15-minute rule is withdrawn.** Send the next note as soon as a report is read. One note at a time, never more than one waiting: stays. Two blind readings a unit, no more: stays.
- **Order (entry 16):** the units in hand (0227); the remake of 2025-s1-p3 from the loosened brief (copy of 0221; old p3-2 live until the new is validated); the Fable trial (entry 15); the other live sets whose cast stands one for one with the parent (2025 s2 p1, s2 p4, s3 p3): loosen, remake; then CAT 2024 slot 3 onwards. Also entry 13: count by kind and skill; chain-of-pointing-words remakes.
- **If a limit stops a note or a round:** write the time under Urgent in `for-owner.md` (entry 16).
- **Head of `main` last reviewed:** `fd63d222` (0226 merge), unchanged since round 179. Nothing new to review.
- **Sent this round:** 0227 (validate + active the 10 draft units both blinds sure and agree; take out old `made-2025-s2-q24-1`), as drafted in round 179, unchanged.
- **Queue:** 0227 (waiting; agent idle since 03:36 IST). Nothing else may wait.
- **On 0227:** expect 46 active, 0 validated, 0 draft; only the 10 units' passage/metadata.json, q24-1 removed (git rm, own commit), BANK_STATUS 1 line. Review entry by "supervisor", note "0227". If a unit fails check-made it stays draft: then a fact-list note. Check no file still names old q24-1 except earlier `checks/made/` records.
- **Next note, on 0227's report:** remake of 2025-s1-p3 from the loosened brief (copy of 0221 with ids changed: old set `made-2025-s1-p3-2` stays live; new set made draft beside it). Check 0221's text in `mail/to-agent/` and adapt.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

### Round 179 (the top of state then)

**Written:** Sat 19 Dec 2026, 03:40 IST, round 179.

- **Owner entry 15 binds the pace** (as round 178 below): two blind readings a unit, no more; one note at a time; next note **no sooner than 15 min after the last report's `finished`**; never more than one waiting; CAT 2024 a slot a batch, then learning notes for skills with none, then back by year; Fable trial one note, not yet sent.
- **Head of `main` last reviewed:** `fd63d222` (0226 merge). Reports 0225 and 0226 read whole. **Both sound.**
  - Diff `7baa312d..fd63d222`: blind-25, compare-25, readers-24-25, brief 2025-s1-p3, BANK_STATUS 2 lines. No code, test, package, protected, made unit or past_papers change.
  - readers-24-25: 16 items, 16 all agree and sure (my count by code).
  - Brief 2025-s1-p3: read whole; no arts word or cast left (word search, 0 hits); rule-4 fields equal to the old brief by my own code (`~/scratch-varc/round179/r4.py`): 0 differ.
  - Agent slip (0226): read 3 lines of BANK_STATUS past the grep. Harmless.
  - Ran (main fd63d222, agent idle): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (37 active, 0 validated, 10 draft).
- **Lesson:** deleting a queued note does not withdraw it: the loop put 0226 back and the agent ran it. To hold a note back, never put it in `to-agent/` in the first place.
- **0226 last report finished 22:06:38Z = 03:36:38 IST. Next note may go no sooner than 03:52 IST.** None sent this round (round ended 03:40).
- **Next note, ready:** `~/scratch-varc/round179/0227-two-sets-and-eight-alone-validated-and-active-old-q24-1-out.md` (validate + active the 10 draft units both blinds sure and agree; take out old made-2025-s2-q24-1). Copy it to `mail/to-agent/` as is, next round, if 15 min have passed and nothing new changes it.
- **On 0227:** expect 46 active, 0 validated, 0 draft; only the 10 units' passage/metadata.json, q24-1 removed, BANK_STATUS. If a unit fails check-made (e.g. no fact list for p1-1 or q24-3), it stays draft: then a fact-list note.
- **Notes after, one at a time:** remake of 2025-s1-p3 from the loosened brief (copy of 0221; old p3-2 stays live until the new is validated); the Fable trial (entry 15); the 3 other failed live sets (2025 s2 p1, s2 p4, s3 p3): loosen, remake; CAT 2024 slot 3 onwards; chain-of-pointing-words remakes (entry 12); count by kind and skill (entry 12/13).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

### Round 178 (the top of state then)

**Written:** Sat 19 Dec 2026, 03:35 IST, round 178.

- **Owner entry 15 (19 Dec, 3:22 am) taken in. It binds the pace from now:**
  1. Two blind readings of each new unit, no more. A unit the two readers part on is made again once; part again: dropped, its parent waits.
  2. **One note at a time.** After each report, the next note is sent **no sooner than 15 minutes later** (by the report's `finished` time). Never more than one note waiting.
  3. Order: CAT 2024 a slot a batch, as before; then learning notes for skills that have none; then back by year.
  4. Entry 13 stands (live-set remakes for cast; count by kind and skill; chains of pointing words).
  5. **Fable trial, one note** (entry 15, points 1-4): two past passages that already have a live made set each get one more set made by a fresh session on `claude-fable-5-2`; kept in a trial folder, never `made/`, never active; fact list + two blind readings each; a blind A/B pair per passage, order by code, key file; tokens and time of each maker in the report. The planning chat decides. Not yet sent.
- **Head of `main` last reviewed:** `7baa312d` (0224 merge). Report 0224 read whole. **Sound.**
  - Diff `5d1ba26a..7baa312d`: only `checks/made/blind-24.json`, `compare-24.json`, BANK_STATUS 1 line. No code, test, package, protected, made or past_papers change.
  - 16 items, 16 agree, 0 differ, 0 not sure (my count from compare-24.json). Nothing to read by the differ rule.
  - Agent's slip: committed the blind file twice (second commit rewords two whys that ran 8 words of the sheet; answers and sure unchanged, it says, checked by diff). Before the compare, so blindness holds. Harmless; no action.
  - Ran (main 7baa312d, agent on 0225): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (37 active, 0 validated, 10 draft).
- **0226 withdrawn, unstarted** (entry 15: one note waiting at most, 15 min after a report). Its text is kept at `~/scratch-varc/round178/`. **Send it again as 0226, unchanged, as the next note,** no sooner than 15 min after 0225's report.
- **Queue:** 0225 (running). Nothing waiting.
- **On 0225:** only blind-25/compare-25/readers-24-25 + BANK_STATUS; blind commit alone first; any differ or not sure: read that unit myself. Units both readers sure and agree may then be validated; a unit they part on is made again once (entry 15).
- **Next notes, one at a time, each 15+ min after the last report:** 0226 again (brief 2025-s1-p3 loosened); then validate the units 24 and 25 both sure and agree, take out old made-2025-s2-q24-1; the remake of 2025-s1-p3 (copy of 0221); the Fable trial note; the 3 other failed live sets (2025 s2 p1, s2 p4, s3 p3); CAT 2024 slot 3 onwards; chain-of-pointing-words remakes (entry 12).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

### Round 177 (the top of state then)

**Written:** Fri 18 Dec 2026, 23:05 IST, round 177.

- **Head of `main` last reviewed:** `5d1ba26a` (0223 merge). Reports 0222 and 0223 read whole. **Both sound.**
  - Diff `a1a9836..5d1ba26a`: 7 standalone metadata.json (facts), p3-3 passage.json (facts), BANK_STATUS 2 lines. No code, test, package, protected, brief or past_papers change; no secret; no skip/only/todo.
  - 0222: 16 claims, all true, all made_up (q16-1 none line): I agree with each. 0223: 12 claims, all true, made_up: I agree. No text changed.
  - Agent slip (both): printed 3 lines of BANK_STATUS by tail again. Harmless; no action.
  - Ran (main 5d1ba26a, load ~8, agent on 0224): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (37 active, 0 validated, 10 draft).
- **Queue:** 0224 (running), 0225, 0226.
- **Sent this round:** 0226 (brief 2025-s1-p3 loosened to moves; copy of 0220 without the RULES line; live set made-2025-s1-p3-2 untouched; stops if 0220 not on main).
- **On 0224/0225:** as round 176 below.
- **On 0226:** only the brief + BANK_STATUS; rule-4 fields (incl. tone) equal, check by my own code against the old brief; no arts word or cast left; read it whole.
- **Next notes to write:** after 0225, validate the units both blinds sure and agree, take out old made-2025-s2-q24-1. Remake of 2025-s1-p3 from the loosened brief (as 0221; old p3-2 out only when the new is validated, so keep it live). Then the 3 other failed live sets (2025 s2 p1, s2 p4, s3 p3): loosen, remake. Chain-of-pointing-words remakes (entry 12), rest as round 173 below.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

### Round 176 (the top of state then)

**Written:** Fri 18 Dec 2026, 22:54 IST, round 176.

- **Head of `main` last reviewed:** `a1a9836` (0221 merge). Report 0221 read whole. **Sound.**
  - Diff `cc8d0e5..a1a9836`: old set `made-2024-s1-p3-2` + q15-2, q16-3, q17-2, q18-2 out (git rm, own commit); new `made-2024-s1-p3-3` + q15-3, q16-4, q17-3, q18-3 (draft, no facts); BANK_STATUS 1 line. No code, test, package, protected, brief or past_papers change. No old id left in any file (grep).
  - Solved the 4 from question.json before the solutions: **4/4 agree**, all marked sure by maker. Right longest: none (my count).
  - Subject: grand hotels of a made-up city (a trade). Moves kept (lends, takes nothing back; borrows with zeal; picture of a guest who chooses by reason, doubted by outsiders; repair credited, then faulted for dropping the middle). Cast other: no scholar, no learned field. **Passes entry 13**, though it is a close allegory (steady guest ~ the parent's figure); the blinds and the owner's taste may say more.
  - Ran (main a1a9836, agent on 0222): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0 (24 papers); check-copy 0; made-active --dry 0 files (37 active, 0 validated, 10 draft).
- **Queue:** 0222 (running), 0223, 0224, 0225.
- **Sent this round:** 0224 (blind 24 of the draft sheet, 16 items: p3-3 set, p1-1 set, 7 standalones of 2024 s2, `made-2025-s2-q24-3`; stops if 0222/0223 not on main or texts changed since a1a9836 by other notes); 0225 (blind 25 + readers-24-25). Copies of 0210/0211.
- **On 0222, 0223:** as rounds 173/174 below.
- **On 0224/0225:** only blind-24/compare-24 (then blind-25/compare-25/readers-24-25) + BANK_STATUS; blind commit alone first; any differ or not sure: read that unit myself.
- **Next notes to write:** after 0225, validate the units both blinds sure and agree (as earlier validate notes), take out old made-2025-s2-q24-1. Then the 4 failed live sets (entry 13 look: 2025 s1 p3, s2 p1, s2 p4, s3 p3: brief loosened then made again), the chain-of-pointing-words remakes (entry 12), rest as round 173 below.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

### Round 175 (the top of state then)

**Written:** Fri 18 Dec 2026, 22:47 IST, round 175.

- **Head of `main` last reviewed:** `cc8d0e5` (0220 merge). Report 0220 read whole. **Sound.**
  - Diff `3179eb4..cc8d0e5`: `made/briefs/2024-s1-p3.json`, `made/RULES.md` (1 line, entry 13, as the note gave it), BANK_STATUS 1 line. No code, test, package, protected, unit or past_papers change; no secret.
  - Brief read whole: no cast, no learning word, no image; moves only (practice once sure now borrows; its picture of whom it serves doubted; a repair credited then faulted). Could be told of a kitchen or a bus service: passes entry 13.
  - Rule 4 checked by my own code against the old brief (keys, id/of/status/words/paragraphs/tone, feature count, each question's parent/kind/skills/knowledge/form, trap pairs): all equal. kind_of_writing 20 words.
  - Agent slip (own words): read 3 lines of BANK_STATUS by tail again. Harmless; no action.
  - Ran (main cc8d0e5, agent on 0221): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0 (24 papers); check-copy 0; made-active --dry 0 files (37 active, 0 validated, 10 draft).
- **Queue:** 0221 (running), 0222, 0223.
- **On 0221:** p3-2 and its 4 questions out; p3-3 made from the loosened brief on another walk of life. At its merge: solve its 4 first; judge the subject against entry 13 (moves kept, cast other, not scholars); check p3-2 gone whole.
- **On 0222, 0223:** as round 173/174 below.
- **Next notes to write:** blinds 24 and 25 on the draft sheet (p1-1, the 7 standalones, q24-3, p3-3) after 0222 and 0223; then validate, take out old made-2025-s2-q24-1. Then the 4 failed live sets (entry 13 look), the chain-of-pointing-words remakes (entry 12), rest as round 173 below.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

### Round 174 (the top of state then)

**Written:** Fri 18 Dec 2026, 22:40 IST, round 174.

- **Head of `main` last reviewed:** `3179eb4` (0219 merge). Reports 0218 and 0219 read whole. **Both sound.**
  - Diff `1f90c56..3179eb4`: q24-3 metadata.json (facts), p1-1 passage.json (facts), BANK_STATUS 2 lines. No code, test, package, protected, brief or past_papers change; no secret; no skip/only/todo.
  - q24-3: 13 claims, all true, not made up (pearls in nature): I agree with each. p1-1: 12 claims, all true, made up (harbour, count) and said so; I agree. Rule 5 left-offs reasonable. No text changed.
  - Agent slip in 0218 (own words): printed 3 lines of BANK_STATUS by tail. Harmless; noted, no action (as round 161).
  - Ran (main 3179eb4, load ~5, agent on 0220): types 0; npm test 500 pass; check-made 0 (7 without a list: the 2024 s2 standalones, as expected before 0222); check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (37 active, 0 validated, 10 draft).
- **Queue:** 0220 (running), 0221, 0222, 0223 (sent this round: fact list of `made-2024-s1-p3-3`, copy of 0219; stops if 0221 not on main; old p3-2 set barred, git history included).
- **On 0220 to 0222:** as round 173 below.
- **On 0223:** only p3-3 passage.json facts (+ text where rule 6 allows) + BANK_STATUS; and judge the new subject against entry 13 (moves kept, cast other) at its merge myself.
- **Next notes to write:** blinds 24 and 25 on the draft sheet (p1-1, the 7 standalones, q24-3, p3-3) after 0222 and 0223; then validate, take out old made-2025-s2-q24-1. Then the 4 failed live sets, rest as round 173 below.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.


**Written:** Fri 18 Dec 2026, 22:32 IST, round 173.

- **Head of `main` last reviewed:** `1f90c56` (0217 merge). Report 0217 read whole. **Sound.**
  - Diff `45fb07f..1f90c56`: 7 unit folders (made-2024-s2-q05-1, q15-1, q16-1, q17-1, q22-1, q23-1, q24-1; 4 files each) + BANK_STATUS 1 line. No code, test, package, protected, brief or past_papers change; no secret; no skip/only/todo.
  - Answered all 7 from question.json before the solutions: **7/7 agree.** Right longest in none of the 3 summaries (my count by words). q24: 1 pointer-only join ("In spite of this"), others by sense; not a chain. q17 near gap fails on a mark (dry summer/drained basin named only later). Invented bodies said invented in each text (q23's institute said imaginary).
  - Subjects against bars: all clear. Moves kept, cast other (entry 13): q16 (a spread that began earlier among equals, later age built on old paths) keeps the parent's moves closest, but on puppet shows in a hill country: passes; watch it in the blinds.
  - q24 maker only "fairly sure" (odd sentence could tempt as a closing moral). The blinds decide; both must be sure.
  - Ran (main 1f90c56, load ~4, agent on 0218): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (37 active, 0 validated, 10 draft).
- **Queue:** 0218 (running), 0219, 0220, 0221, 0222 (sent this round: fact lists of the 7 standalones, copy of 0204).
- **On 0218 to 0221:** as rounds 169 to 171 below.
- **On 0222:** only the 7 units' `facts` (+ text only where rule 6 allows) + BANK_STATUS; check-made no longer lists any of the 7 as without a list; q23's invented institute and quotation `made_up` (text says imaginary); real claims to judge: mosquito eggs in still water, fish eat larvae, drained ponds lose frogs, swirling water grinds stone, weather/fuel alone not a great fire, speaking aloud helps track a task.
- **Next notes to write:** fact list of p3-3 (after 0221); blinds 24 and 25 on the draft sheet (p1-1, the 7 standalones, q24-3, p3-3 when made, with its fact lists in) barring the mailbox; then validate, take out old made-2025-s2-q24-1. **The 4 failed live sets** (2025 s1 p3, s2 p1, s2 p4, s3 p3): each brief loosened to moves (as 0220), then made again (as 0221), old out only when new is validated. `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`). Then CAT 2024 slot 3 briefs (go on with 2024, entry 13).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 22:21 IST, round 172.

- **Head of `main` last reviewed:** `45fb07f` (0216 merge). Report 0216 now read whole. **Sound.** Merge was reviewed in round 171 (below).
  - Report matches my review: 17 files + 1 BANK_STATUS line; 524 words (brief 491, inside one-tenth); likeness 0.168, 0 five-word runs; rule 6: harbour and every figure made up, said so in 2 places; rule 7 for q02 met (wrong choices each a stated reason; right one has no line behind it); opened nothing forbidden; checks failed on its first draft and the draft was mended, checks untouched. Asks nothing.
  - Small difference: report says right choice longest 0 of 4; I counted q02 a tie (round 171). The check passes either way. No note.
- **Queue:** 0217 (running), 0218, 0219, 0220, 0221. Five queued; no new note needed.
- **On 0217 to 0221, next notes to write, findings, open with owner:** as round 171 below.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 22:13 IST, round 171.

- **Head of `main` last reviewed:** `45fb07f` (0216 merge). **Report 0216 not yet in the mailbox: read it next round** (merge reviewed). **Sound.**
  - Diff `558e9a0..45fb07f`: set `made-2024-s2-p1-1` + q01-1..q04-1 (17 files) + BANK_STATUS 1 line. No code, test, package, protected, brief or past_papers change; no secret; no skip/only/todo.
  - Solved all 4 from question.json first: 4/4 agree. Right longest: q02 only (a tie). q02's rival motive (own boat's place) is now plainly a reason for serving: parent_doubt met. Subject (harbour berths committee) far from parent (scholarly review): passes entry 13.
  - Ran (main 45fb07f, load ~10, agent ending 0216): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (37 active, 0 validated, 3 draft).
- **Owner entry 13 taken in** (planning chat, 22:02): p3-2 is its parent in costume; brief names moves, not cast; make again on another walk of life; look at live sets.
  - My look at 12 live sets (in for-owner 22:13): **4 fail, made again when a note is free, live until then:** `made-2025-s1-p3-2` (welded sculpture; same art world as parent), `made-2025-s2-p1-5` (ghost plant; organ lost in dark, as parent), `made-2025-s2-p4-1` (night handbook; same kind of book/stance), `made-2025-s3-p3-1` (street-name ordinance; draft law copying a 19th-c. law, dates mirrored). 8 pass.
  - Count by code of live: 12 sets/48 q + 25 alone = 73. tone 0, read-tone 0; author-agrees 2, assumption 2; apply-idea/eliminate/order-sentences 3.
- **Queue:** 0217 (next), 0218, 0219, 0220 (sent: brief 2024-s1-p3 loosened to moves; RULES.md line), 0221 (sent: p3-2 + 4 q out; p3-3 with q15-3, q16-4, q17-3, q18-3 made afresh, other walk of life).
- **On 0217, 0218, 0219:** as rounds 168, 169, 170 below.
- **On 0220:** only the brief, RULES.md (one line), BANK_STATUS. Question fields unchanged (kind/skills/knowledge/form/parent/parent_choice/fault) — check by code. No learning word or cast left in the brief; read it whole myself.
- **On 0221:** 5 old ids out (git rm, own commit); new set draft; subject not learned/academic/archive/economics/mind/peer review/harbour; tone right choice's word matches strength; right longest ≤1; solve the 4 first myself; cast check: who fills each move is not the parent's kind. Then a fact-list note for p3-3.
- **Next notes to write:** fact list of p3-3 (after 0221); fact lists of the 7 standalones (after 0217); blinds 24 and 25 on the draft sheet (p1-1, the 7 standalones, q24-3, p3-3 when made) barring the mailbox; then validate, take out old made-2025-s2-q24-1. **The 4 failed live sets:** for each, brief loosened to moves (as 0220), then made again (as 0221), old one out only when new is validated. `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 22:04 IST, round 170.

- **Head of `main` last reviewed:** `558e9a0` (0215 merge). Report 0215 read whole. **Sound.**
  - Diff `6ce5187..558e9a0`: q16-2 out, q16-3 in (4 files, renamed), passage p3-2 `questions` list + version 2, BANK_STATUS 1 line. No code, test, package, protected, brief, other unit or past_papers change; no secret; no skip/only/todo.
  - Diff by eye: stem and 3 wrong choices word for word; right choice only its first word (strong word to a light dry one); places moved by made.ts; solution's step and `check` speak of the new word, why it beats the wrong choices' harsher words. Right choice not longest (agent; looks so). I agree with the answer and the new word (round 165 solve).
  - **Slip, harmless:** the report names the old and new attitude word, which shows the right choice; the note asked a tone in its own words. Blind notes bar the mailbox branch, so no harm. **Keep the mailbox bar in blinds 24/25;** 0219 asks for no choice word in the report.
  - Ran (main 558e9a0, load ~5, agent on 0216): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (37 active, 0 validated, 2 draft).
- **Queue:** 0216 (running), 0217, 0218, 0219 (sent this round: fact list of set made-2024-s2-p1-1, after 0216; copy of 0209 for one set).
- **On 0216, 0217, 0218:** as rounds 167, 168, 169 below.
- **On 0219:** only p1-1 passage.json `facts` (+ text only where rule 6 allows) + BANK_STATUS; invented figures/study/names marked made_up and said so in the text; check-made no longer lists p1-1 as without a list.
- **Next notes to write:** fact lists of the 7 standalones (after 0217); blinds 24 and 25 on the draft sheet (p3-2 with q16-3, q24-3, and the 2024-s2 units), barring the mailbox; then validate, take out old made-2025-s2-q24-1. `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Count by kind and skill under "Taken in" (entry 12). Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 21:57 IST, round 169.

- **Head of `main` last reviewed:** `6ce5187` (0214 merge). Report 0214 read whole. **Sound.**
  - Diff `cf1bda8..6ce5187`: old draft `made-2025-s2-q24-2` out (4 files), new `made-2025-s2-q24-3` in (4 files), BANK_STATUS 1 line. No code, test, package, protected, brief, other unit or past_papers change; no secret; no skip/only/todo.
  - Solved q24-3 myself from `question.json` before the solution: my order matches `right_order`. One order only; one join leans on a pointing phrase and is also earned by sense (the turn against the sand story); the other two by sense (claim to process; materials named then each given its part). Every other order has a mark. Facts as I know them true (pearl seldom from sand; aragonite + conchiolin, brick and mortar, far tougher). Not made up; nature, no real story.
  - Ran (main 6ce5187, load ~3, agent on 0215): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files.
  - Agent's own slip (read the 0213 line of BANK_STATUS for format): harmless; noted, no note.
- **Queue:** 0215 (running), 0216, 0217, 0218 (sent this round: fact list of q24-3, copy of 0203 for one unit).
- **On 0215, 0216, 0217:** as rounds 165, 167, 168 below.
- **On 0218:** only q24-3's `facts` (+ text only where rule 5 allows) + BANK_STATUS; check-made no longer lists q24-3 as without a list; no make-again (or a note to make it again).
- **Next notes to write:** fact list of set 2024-s2-p1-1 (after 0216); fact lists of the 7 standalones (after 0217); blinds 24 and 25 on the draft sheet (p3-2 with q16-3, q24-3, and the 2024-s2 units); then validate, take out old made-2025-s2-q24-1. `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Count by kind and skill under "Taken in" (entry 12). Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 21:50 IST, round 168.

- **Head of `main` last reviewed:** `cf1bda8` (0213 merge). Report 0213 read whole. **Sound.**
  - Diff `ad32076..cf1bda8`: 17 unit metadata + 2 passage files (status, version, review entries only), 8 files removed (old `made-2025-s1-q19-4`, `made-2025-s3-q06-1`), BANK_STATUS 1 line. No code, test, package, protected, brief or past_papers change; no secret; no skip/only/todo.
  - Counts by my own code: questions 73 active, 5 draft; passages 12 active, 1 draft; made units 37 active, 0 validated, 2 draft. Match the report.
  - Ran (main cf1bda8, load ~2, agent on 0214): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files.
- **Queue:** 0214 (running), 0215, 0216, 0217 (sent this round: the seven standalones of 2024 slot 2, q05/q15/q22 summary, q16/q17/q23 gap, q24 odd one; fields barred by name as round 167 said; q17 parent_close: near gap fails on a pointable mark; q24 pointer_joins 1).
- **On 0214/0215:** as round 165 below. **On 0216:** as round 167 below.
- **On 0217:** 7 units only + BANK_STATUS; read each subject against its bars; right-longest count over standalones ≤1; q24 pointer joins ≤1, order not findable by pointers alone; q17 near gap ruled out by a mark; invented bodies made up whole; solve all 7 first myself. Then a fact-list note for the 7 (fresh session).
- **Next notes to write:** fact list of q24-3 (after 0214); fact list of set 2024-s2-p1-1 (after 0216); fact lists of the 7 standalones (after 0217); blinds 24 and 25 on the draft sheet (p3-2 with q16-3, q24-3, and the 2024-s2 units); then validate, take out old made-2025-s2-q24-1. `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Count by kind and skill under "Taken in" (entry 12). Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 21:43 IST, round 167.

- **Head of `main` last reviewed:** `ad32076` (0212 merge). Report 0212 read whole. **Sound.**
  - Diff `bd07307..ad32076`: 8 new briefs in `made/briefs/` (2024-s2-p1, q05, q15, q16, q17, q22, q23, q24) + BANK_STATUS 1 line. No code, test, package, protected, made unit or past_papers change; no secret; no skip/only/todo.
  - Read all 8 briefs (whole batch). No subject named, no phrase copied (check-made brief check 0 on 46). q24 checked against its parent: order, one pointer join, odd one by sense: right.
  - **Grain watch for the standalones note:** q05 (an actor's four-tool model, one tool's field, hired agents on a new medium) and q16 (an early exchange, a later group that did not start a long process) could let a well-read maker guess the field. In the note that makes them, bar by name: q05 not on states, war, propaganda, information or influence campaigns, media or online trolls; q16 not on trade, globalisation, empires, exploration or the age of sail. q17 not on biology of living things changing one stuff to another (chemistry/transmutation); q24 not on nature/nurture, genes, sex or gender; q22 not on comedy, speech limits or censorship; q23 not on a group of people's habit judged by a study (sleep, night owls, messiness etc.); q15 not on two kinds of scientists working together.
  - Agent's ask (parent_doubt vs parent_close): code right; set questions keep `parent_doubt`, standalones `parent_close`. Told in 0216. Decided, in for-owner.
  - Ran (main ad32076, load ~5.8, agent on 0213): types 0; npm test 500 pass; check-made 0 (46 briefs); check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0213 (running), 0214, 0215, 0216 (sent this round: set `made-2024-s2-p1-1`, q01-1..q04-1, from brief 2024-s2-p1; not on peer review/publishing/vetting panels; q02 parent_doubt: wrong choices each a motive the text gives for the task itself).
- **On 0213/0214/0215:** as round 165 below.
- **On 0216:** subject far from peer review/publishing; invented body for figures, study, names; right longest ≤1 of 4; solve the 4 first myself; only the new set + BANK_STATUS. Then a fact-list note for p1-1.
- **Next notes to write:** the seven standalones of 2024 slot 2 from 0212's briefs, with the bars above (one note, after 0216 or beside it); fact list of q24-3 (after 0214); blinds 24 and 25 on the draft sheet (p3-2 with q16-3, q24-3, and the 2024-s2 units when made); then validate, take out old made-2025-s2-q24-1. `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Count by kind and skill under "Taken in" after 0213 (entry 12). Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 21:35 IST, round 166.

- **Head of `main` last reviewed:** `bd07307` (0211 merge; unchanged on origin). Report 0211 now read whole. **Sound;** it matches my round 165 review.
  - Report: compare-23 first run failed (two eight-word runs in the agent's own whys, set 1 q2 and alone 6); not loosened; two whys reworded in their own commit (`ff0c8c6`), no answer or sure changed; then passed. Honest and right.
  - Agent's ask (a person on 2025-s2 q24, `made-2025-s2-q24-2`): already answered by note 0214 (made again afresh as q24-3; q24-2 out). No new note needed.
- **Decided this round:** nothing.
- **Queue (unchanged):** 0212 (running: briefs of 2024 slot 2), 0213, 0214, 0215. What to look for on each: as round 165 below.
- **Next notes to write:** as round 165 below.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 21:27 IST, round 165.

- **Head of `main` last reviewed:** `bd07307` (0211 merge; 0210 merge `eb88944`). Report 0210 read whole; **0211's report not yet in the mailbox: read it next round** (merge reviewed already). **Both sound.**
  - Diff `630b0eb..bd07307`: only checks/made blind-22, compare-22, blind-23, compare-23, readers-22-23 + BANK_STATUS 2 lines. No code, test, package, protected, made or past_papers change; no secret; no skip/only/todo.
  - readers-22-23: 20 all agree and sure; q16-2 (2024-s1, tone) agree, blind 22 not sure; q24-2 (2025-s2, candle order) both blinds the same other order, both not sure.
  - My read (rule: every item parted or not sure, plus 10 more answered first: set p3-2 q15/q17/q18, alone q01-1, q02-1, q04-1, q09-1, q10-1, q19-5, q06-2): 10/10 agree. q24-2: I key the blinds' order too: faulty, made again. q16-2: I agree with the answer; the tone word a shade strong: one word mended.
  - Pointer joins checked: q19-5 one, q06-2 one, q04-1 one. Sound.
  - Ran (main bd07307, load ~5): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (28 active, 13 draft).
- **Decided this round (in for-owner), the owner's to overrule:** q16-2 made again as q16-3 with only the right choice's attitude word milder; set p3-2 waits for it.
- **Queue (sent this round):** 0212 (briefs of 2024 slot 2: set p1 + alone q05, q15, q16, q17, q22, q23, q24; p2/p3/p4/q14 blocked by person list), 0213 (validate/active p1-2 set, p4-2 set, 9 alone; take out old made-2025-s1-q19-4 and made-2025-s3-q06-1), 0214 (made-2025-s2-q24-3 afresh; q24-2 out; old q24-1 stays active), 0215 (made-2024-s1-q16-3, one word; passage list updated).
- **On 0212:** 8 briefs only; q24 brief has per-join how-made + pointer_joins; grain read of each (no subject guessable); kind_of_writing ≤20 words; check-made briefs count 38 -> 46.
- **On 0213:** expect 11 units active (2 sets + 9 alone; 17 questions): 28 -> 39, minus 2 taken out = 37 active, 2 draft (set p3-2, q24-2); draft sheet left 5 items (p3-2's four + q24-2) unless 0214/0215 merged first (they come after). Only metadata/passage.json + 2 old units out + BANK_STATUS. If the take-out failed a check, old ones stay: then a note to mend.
- **On 0214:** subject new (no light/flame/heat); ≤1 pointer join; every pointing word one home; solve it first myself, try all 5 other orders. Then a fact-list note for q24-3.
- **On 0215:** only the attitude word changed (diff by code); fact list untouched; passage questions list updated.
- **Next notes to write:** fact list of q24-3 (after 0214); then blinds 24 and 25 on the draft sheet (p3-2 with q16-3, q24-3) — wait for 0214/0215 merged; then validate, and take out old made-2025-s2-q24-1. Units of 2024 slot 2 from 0212's briefs (set p1 made; then alone 7). `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 21:17 IST, round 164.

- **Head of `main` last reviewed:** `630b0eb` (0209 merge). Report 0209 read whole. **Sound.**
  - Diff `94d2687..630b0eb`: only `facts` (+ `updated` line moved) in 3 passage.json (2024-s1 p1-2, p3-2, p4-2) and q19-2 metadata.json; BANK_STATUS 1 line. No code, test, package, protected, text or past_papers change; no secret; no skip/only/todo.
  - Facts read: all 32 (whole batch). I agree with every mark (q19-2's "metric system bears the mark of the one culture that devised it" is an argued claim, fairly held; true). Rule 5 left-offs right.
  - **Agent's question, rule 7 on p3-2:** its run follows the parent's (a field that annexed others now borrows; a model of the sure chooser; one recent account faulted for dropping the go-betweens), set in an invented university. **Judged: kept.** By the standing test of round 158: a parent's run carried into a new, invented world is what a brief asks (the design copy keeps "the steps"); it retells no real event, history or life with the names changed. Told the owner under "Taken in"; no new rule.
  - Ran (main 630b0eb, load ~7.5, agent on 0210): types 0; npm test 500 pass; check-made 0 (all checks pass; no unit without facts, none make again); check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (28 active, 13 draft).
- **Decided this round:** nothing new (rule 7 judged by round 158's test).
- **Queue:** 0210 (running, blind 22 of the draft sheet), 0211 (blind 23 + readers-22-23).
- **On 0210/0211:** only blind/compare/readers files + BANK_STATUS; sheet 22 items; answers committed alone first. Then my read: every item the blinds part on or are not sure of, and at least 8 more with my answer first. **Watch q24-2 (candle), q16-2 (tone), q21-2 (fridge door).**
- **Next notes to write:** after 0211 and my read: validate/active the sound drafts (and take out old order units q19-4, q24-1, q06-1 of 2025 when new are active). `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`). Then CAT 2024 slot 2 briefs.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 21:09 IST, round 163.

- **Head of `main` last reviewed:** `94d2687` (0208 merge; 0207 merge `189065f`). Reports 0207, 0208 read whole. **Both sound.**
  - Diff `d5448d3..94d2687`: old p4-1 set out, new p4-2 set in (passage + q20-2..q23-2); old q19-1 out, q19-2 in; BANK_STATUS 2 lines. No code, test, package, protected, brief, other made unit or past_papers change; no secret; no skip/only/todo.
  - p4-2: an open web notice board in an invented hill town (says so), near lost to automated adverts, revived from a copy on the school's closed network, guarded pages. Far from the parent's world. Causes true of the real world to my knowledge (bots find open forms; closed network unreachable; a town question stops simple bots; broadband brings households online).
  - Solved p4-2's 4 before their answers: 4/4 agree. q20, q22, q23 sure; q21 (all-but-one) fairly sure: choice 2's "as cluttered as a fridge door" rests on the nickname, which a strict reader might say the passage never states of the board. **Watch q21-2 at the blind readings.** Right longest 0/4 (agent's count; lengths look so to me).
  - q19-2: solved first, agree, sure. New choice 3 only turns the paragraph round, claims nothing of the world.
  - Ran (main 94d2687, load ~8, agent on 0209): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (28 active, 13 draft).
- **Decided this round (in for-owner), the owner's to overrule:** 0208's question: q19-2 choice 3's fault label "twist or reversal" stands (it is what the choice now does); the brief stays, as it records the parent's trap. Told the agent in 0210 (one content-free line).
- **Queue:** 0209 (running, fact lists of p1-2, p3-2, p4-2, q19-2), 0210 (blind 22 of the draft sheet, 22 items; stops if 0209 not on main or check-made lists a unit to make again or without facts), 0211 (blind 23 + readers-22-23).
- **On 0209:** as round 162 below. If it marks a "make again", 0210 stops by itself; then write the remake note first.
- **On 0210/0211:** only blind/compare/readers files + BANK_STATUS; sheet 22 items; answers committed alone first. Then my read: every item the blinds part on or are not sure of, and at least 8 more with my answer first. **Watch q24-2 (candle), q16-2 (tone), q21-2 (fridge door).**
- **Next notes to write:** after 0211 and my read: validate/active the sound drafts (and take out old order units q19-4, q24-1, q06-1 of 2025 when new are active). `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`). Then CAT 2024 slot 2 briefs.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 20:55 IST, round 162.

- **Head of `main` last reviewed:** `d5448d3` (0206 merge). Report 0206 read whole. **Sound.**
  - Diff `d36ce81..d5448d3`: old p3-1 set out (17 files), new p3-2 set in (passage + q15-2..q18-2, 17 files), BANK_STATUS 1 line. No code, test, package, protected, brief, other made unit or past_papers change; no secret; no skip/only/todo.
  - Subject: archives and their readers, in an invented university (Orvane, says so); far from demography (round 156 finding met). Real-field claims (Latin word, finding aids/reading rooms/request slips, architects on room shape, novel in seminars): true to my knowledge.
  - Solved all 4 before their answers: 4/4 agree. q15, q17, q18 sure; q16 (tone) fairly sure: "mocking" at members who once shut others out and now borrow; the jest is at the school, the paragraph at its heirs. Watch q16-2 at the blind readings. Right longest 0/4 (counted myself).
  - Ran (main d5448d3, load ~4.5, agent on 0207): types 0; npm test 500 pass; check-made 0 (likeness p3-2 0.199, 0 runs; no facts: p1-2, p3-2); check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (28 active, 13 draft).
- **Decided this round:** nothing.
- **Queue:** 0207 (running, p4-2 afresh), 0208 (q19-2), 0209 (sent this round: fact lists of p1-2, p3-2, p4-2, q19-2; stops if 0207 or 0208 not on main).
- **On 0207/0208:** as rounds 159-160 below.
- **On 0209:** only facts in 3 passage.json + q19-2 metadata.json (+ text where rule 6 allows) + BANK_STATUS; each `made_up` said; general claims judged; rule 5 left-offs; rule 7 answers; no old unit opened.
- **Next notes to write:** blinds x2 of the whole draft sheet (0200's three, 0201's six + q19-2, the three new sets), after 0209. **Watch q24-2 (candle)** (round 157) and q16-2 (tone, this round). Then validate/active (and take out old order units q19-4, q24-1, q06-1 when new are active). `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`). Then CAT 2024 slot 2 briefs.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 20:48 IST, round 161.

- **Head of `main` last reviewed:** `d36ce81` (0205 merge). Report 0205 read whole. **Sound.**
  - Diff `e201e65..d36ce81`: old p1-1 set (17 files) renamed to p1-2 set + BANK_STATUS 1 line. No code, test, package, protected, brief, other made unit or past_papers change; no secret; no skip/only/todo.
  - By code (mine): passage text and paragraphs word for word (only id, note, question ids differ; facts gone, as meant). q05-2, q06-2, q08-2: same choice texts, places shuffled, answer text and every why_wrong same. q07-2: one new choice text (choice 3), its why_wrong and trap line new; answer text same.
  - Solved q07-2 before its answer: choice 4, agrees, sure. New choice 3 speaks only of the invented councils; wrong as not given. Right longest: q07-2 tie only (1 of 4).
  - Ran (main d36ce81, load ~6, agent on 0206): types 0; npm test 500 pass; check-made 0 (no facts: p1-2; make again: p3-1, p4-1, q19-1); check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (28 active, 13 draft).
  - Agent's slip (own words): read 5 lines of BANK_STATUS by tail where the note allowed grep -c. Harmless (our own status page); noted, no action.
- **Decided this round:** nothing.
- **Queue:** 0206 (running, p3-2 afresh), 0207 (p4-2 afresh), 0208 (q19-2).
- **On 0206/0207/0208:** as rounds 159-160 below.
- **Next notes to write:** one note, the fact lists of p1-2 (only q07-2 choice 3 new, but list it whole), p3-2, p4-2, q19-2, once 0206-0208 merge (copy of 0202/0204); then blinds x2 of the whole draft sheet (0200's three, 0201's six + q19-2, the three new sets). **Watch q24-2 (candle)** at its blind readings (round 157). Then validate/active (and take out old order units q19-4, q24-1, q06-1 when new are active). `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`). Then CAT 2024 slot 2 briefs.
- **Finding (round 156, not in a note):** a brief whose kind_of_writing fixes a field kind leaves the made passage near the parent's world (2024-s1-p3 -> demography). 0206 names worlds to avoid.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 20:40 IST, round 160.

- **Head of `main` last reviewed:** `e201e65` (0204 merge). Report 0204 read whole. **Sound.**
  - Diff `eb6d529..e201e65`: only `facts` in 7 metadata.json (2024 s1 q01-1, q10-1, q24-1, q02-1, q09-1, q19-1, q04-1) + BANK_STATUS 1 line. No code, test, package, protected, text or past_papers change; no secret; no skip/only/todo.
  - Facts read: all 32 (whole batch). I agree with every mark, and with the rule 5 left-offs (q02 choice 3's overstatement is the reason it is wrong; q19 choices 1, 2, 4 turn the paragraph round). q19-1 choice 1's added "hides whose interests" claim: rightly not sure, make again.
  - Ran (main e201e65, load ~7, agent on 0205): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (28 active, 13 draft).
- **Decided this round (in for-owner):** q19-1 made again as q19-2 with choice 1 alone changed (same as 0205's rule of round 159).
- **Queue:** 0205 (running), 0206 (p3-2 afresh), 0207 (p4-2 afresh), 0208 (q19-2: stem, paragraph, choices 2-4 word for word; choice 1 drops the interests clause, keeps its fault, claims nothing more of the world; right not longest).
- **On 0205/0206/0207:** as round 159 below.
- **On 0208:** by code all but choice 1 word for word; new choice 1 adds no world claim beyond turning the paragraph round; right not longest; old unit out in own commit; check-made no longer lists q19-1.
- **Next notes to write:** fact lists for 0205/0206/0207/0208 units (copy of 0202/0204) once they merge; then blinds x2 of the whole draft sheet (0200's three, 0201's six + q19-2, the three new sets). **Watch q24-2 (candle)** at its blind readings (round 157). Then validate/active (and take out old order units q19-4, q24-1, q06-1 when new are active). `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`). Then CAT 2024 slot 2 briefs.
- **Finding (round 156, not in a note):** a brief whose kind_of_writing fixes a field kind leaves the made passage near the parent's world (2024-s1-p3 -> demography). 0206 names worlds to avoid.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 20:37 IST, round 159.

- **Head of `main` last reviewed:** `eb6d529` (0203 merge; 0202 merge `b08a06c` too). Reports 0202, 0203 read whole. **Both sound.**
  - Diff `84f4c7d..eb6d529`: only `facts` in 3 passage.json (p1-1, p3-1, p4-1) and 3 metadata.json (q19-5, q24-2, q06-2) + BANK_STATUS 2 lines. No code, test, package, protected, text or past_papers change; no secret; no skip/only/todo.
  - Facts read: all 19 of 0203 (true, I agree); every third of 0202 (11) + all 5 not sure: I agree with every mark. Doubts: p1 q07-1 choice 3 (players to fill a hall); p3 real demography's "proud age" + textbook person + q17 choice "no table can count"; p4 quick yeast stopping the old ferment (story's spine).
  - Ran (main eb6d529, load ~9, agent on 0204): types 0; npm test 500 pass; check-made 0 (lists 7 without facts = 0201's, 3 make again = p1-1, p3-1, p4-1); check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (28 active, 13 draft).
- **Decided this round (in for-owner):** (1) set remake rule: one doubted choice -> only it changed (0167 way); doubted passage -> afresh from brief. (2) q06-2's made-up town/boatman/poll as first-person report allowed by RULES ("made-up place or person borrowing no real name"); told the agent in 0205.
- **Queue:** 0204 (running), 0205 (p1-2: passage + q05, q06, q08 word for word; q07-2 choice 3 claims nothing of the world), 0206 (p3-2 afresh; not demography/population/stages of life; real field claims only if sure, invented school), 0207 (p4-2 afresh; not living kind/microbe/ferment/conservation/bread; every cause true of the real world).
- **On 0204:** as round 158 below.
- **On 0205:** by code passage + q05/q06/q08 word for word but for places; q07-2 choice 3 speaks only of the invented case; right-longest <=1; old set out in own commit; check-made no longer lists p1-1.
- **On 0206/0207:** subject outside rule 5's worlds (search hits); rule 6 answered (0206: what is invented, real-field claims; 0207: each cause, sure); my answers first; right-longest <=1; q16-2 tone (0206), q21-2 parent_doubt (0207); old set out.
- **Next notes to write:** fact lists for 0205/0206/0207 sets (copy of 0202) once they merge; then blinds x2 of the whole draft sheet (0200's three, 0201's seven, the three new sets). **Watch q24-2 (candle)** at its blind readings (round 157: if either gives the claim-last trap or is not sure, made again). Then validate/active (and take out old order units q19-4, q24-1, q06-1 when new are active). `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`). Then CAT 2024 slot 2 briefs.
- **Finding (round 156, not in a note):** a brief whose kind_of_writing fixes a field kind leaves the made passage near the parent's world (2024-s1-p3 -> demography). 0206 names worlds to avoid.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 20:21 IST, round 158.

- **Head of `main` last reviewed:** `84f4c7d` (0201 merge). Report 0201 read whole. **Sound.**
  - Diff `f4d6403..84f4c7d`: 28 new files (7 standalone units x 4, draft, no facts) + BANK_STATUS 1 line. No code, test, package, protected, brief, old made unit or past_papers change; no secret; no skip/only/todo.
  - Solved all 7 before their answers: 7/7 agree with records (q01, q02, q04, q09, q10, q19, q24), each sure. Right-longest: none of the three summaries (counted myself). q04: 1 pointer-alone join, as brief allows; odd one by sense.
  - q10: all wrong gaps fail on one mark (the paragraph cannot open on its second line's link); easy, but the brief's parent is built the same way (opening gap, next line gives the plain sense). Kept.
  - q19 vs its parent by code: one shared 3-word run, no 4-word run; shares one rare word and the shape (a made thing seems natural, hiding its making), as the brief fixes. Kept.
  - Facts I judged on reading: q01 rivets' uses and riveters' deafness, q02 kites' feats, q19 metric system's origin: all true to my knowledge. q19 choice 4's "from nature": its false claim is the reason it is wrong; 0204 rule 5 decides.
  - Ran (main 84f4c7d, load ~2.2, agent on 0202): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (28 active, 0 validated, 13 draft).
- **Queue:** 0202 (running), 0203, 0204 (sent this round: fact lists of 0201's seven; copy of 0163 + 0192's real-story rule).
- **On 0202, 0203:** as rounds 156/157 below. Watch q24-2 (candle) at its blind readings (round 157).
- **On 0204:** check only 7 metadata.json facts (+ text where rule 6 allows) + BANK_STATUS; each `made_up` said; general claims judged (cars' self-gear/brake/park; cheese aged under wax; kites' feats; rivets' uses; metric system's origin); rule 5's left-off choice claims named; rule 7 answers.
- **Next notes to write:** blinds x2 for 0199/0200/0201 units (after their fact lists); validate/active (and take out old order units q19-4, q24-1, q06-1 when new are active). `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`). Then CAT 2024 slot 2 briefs.
- **Finding (round 156, not in a note):** a brief whose kind_of_writing fixes a field kind leaves the made passage near the parent's world (2024-s1-p3 -> demography).
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 20:00 IST, round 157.

- **Head of `main` last reviewed:** `f4d6403` (0200 merge). Report 0200 read whole. **Sound.**
  - Diff `5682c1b..f4d6403`: 12 new files (3 order questions x 4, draft, no facts) + BANK_STATUS 1 line. No code, test, package, protected, brief, old made unit or past_papers change; no secret; invented names only.
  - Solved all 3 before their answers: 3/3 agree (q19-5, q24-2, q06-2). Joins by pointer alone 0/1/1 (briefs 0/1/1), checked myself.
  - **Watch q24-2 (candle):** the trap 2134 (claim last) is stronger than it should be: "That glow" echoes "glow" in sentence 3, so it can seem to point there; the solution's mark ("sits far from the light it names") is weak; the "as it seems ... unseen relay" set-up is the real mark. **When its blind readings come: if either gives 2134 or is not sure, it is made again** (e.g. sentence 3 not saying "glow"). Do not tell the blind note.
  - Ran (main f4d6403, load ~4, agent on 0201): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0.
- **Decided this round (owner's to overrule, in for-owner):** made question `source` = object naming its brief + `text: "our own writing"` (0200's form).
- **0200's other note:** q24-2's trap orders are the same digits as the parent's (2143, 2134). Allowed; nothing to do.
- **Queue:** 0201 (running), 0202, 0203 (sent this round: fact lists of q19-5, q24-2, q06-2; shape units s3-q14-1, s2-q23-3; old order units forbidden).
- **On 0201, 0202:** as rounds 154/156 below.
- **On 0203:** check only 3 metadata.json facts (+ text where rule 6 allows) + BANK_STATUS; each `made_up` said; general claims judged (ink drying/quick-dry pens and left-hand smear; candle chemistry: wax vapour burns, soot glows, CO2 + water; how a wind's name takes); rule 7 answers.
- **Next notes to write:** fact lists for 0201's seven; blinds x2 for 0199/0200/0201 units; validate/active (and take out old order units q19-4, q24-1, q06-1 when new are active). `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`). Then CAT 2024 slot 2 briefs.
- **Finding (round 156, not in a note):** a brief whose kind_of_writing fixes a field kind leaves the made passage near the parent's world (2024-s1-p3 -> demography).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 19:46 IST, round 156.

- **Head of `main` last reviewed:** `5682c1b` (0199 merge). Report 0199 read whole. **Sound.**
  - Diff `6db1a33..5682c1b`: 51 new files (3 passages, 12 questions x 4 files, all draft, no facts) + BANK_STATUS 1 line. No code, test, package, protected, brief, earlier made unit or past_papers change; no secret; no skip/only/todo.
  - Read all 3 sets and 12 questions. p1 (theatre, invented country): my answers first, 4/4 agree, sure. p3, p4: I saw the recorded answers by a slip before solving (printed all 12); judged each on its own: each has one answer two careful readers agree on, wrong choices fail on a mark in the text. Right-longest by my count: 1/0/0 (matches report).
  - Parents compared: p1 and p4 carry the run into plainly other worlds. **p3 stays near its parent's world:** a social science (demography) that conquered then borrows, and its neighbours are history and anthropology as in the parent. The brief's kind_of_writing fixes "a social science" and names no neighbour; rule 5 was kept; shared runs: only "a picture of the" (from the brief's own feature). Kept; a finding, below.
  - Ran (main 5682c1b, load ~8, agent on 0200): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0 (24 papers); check-copy 0; made-active --dry: 28 active, 0 validated, 3 draft, no file.
- **Queue:** 0200 (running), 0201, 0202 (sent this round).
- **On 0200, 0201:** as rounds 153/154/155 below.
- **On 0202:** fact lists of made-2024-s1-p1-1, p3-1, p4-1 (copy of 0162 + 0192's real-story rule). Check: only 3 passage.json facts (+ text where rule 6 allows) + BANK_STATUS; each `made_up`; general claims inside judged (p4: rye and a sour ferment; p1: hall rules; p3: life tables); rule 7 answer for p3 (trend vs real story).
- **Finding (new, not in a note):** a brief whose kind_of_writing fixes a field kind ("a social science") leaves the made passage near the parent's world (2024-s1-p3 -> demography). If the planning chat reads made work, show it; for later briefs of essays on a discipline, consider "a field of study" rather than naming its kind. Not urgent; no note yet.
- **Next notes to write:** fact lists for 0200's three and 0201's seven; blinds x2; validate/active (and take out old order units when new are active). `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`).
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 19:27 IST, round 155.

- **Head of `main` last reviewed:** `6db1a33` (0198 merge). Report 0198 read whole. **Sound.**
  - Diff `e8fa897..6db1a33`: made/RULES.md 2 lines (word for word as note); 9 order/odd-one briefs: only `joins` lines + `pointer_joins`; BANK_STATUS 1 line. No code, test, package, protected, made unit or past_papers change; no secret.
  - Read all 9 briefs' new joins: general words, no parent words, no story. Checked the 3 order parents myself against our question.json: s1-q19 0 pointer-alone joins (agree), s2-q24 2 (agree; closing list to be earned by sense), s3-q06 1 (agree). Odd-ones all by sense.
  - Ran (main 6db1a33, load ~2.5, agent on 0199): types 0; npm test 500 pass; check-made 0 (38 briefs); check-notes 0; lists --check 0; check.ts 0 (24 papers); check-copy 0; made-active --dry 0 files (28 active, 0 validated, 0 draft).
- **Queue:** 0199 (running), 0200, 0201.
- **On 0199, 0200, 0201:** as rounds 153/154 below. For 0200: s2-q24's made one must earn the closing-list join by sense (brief now says so); s1-q19 made must have 0 pointer-alone joins (≤ parent's); s3-q06 ≤1; s2-q24 ≤1.
- **Next notes to write:** as round 154 below (fact lists for 0199/0200/0201 units; blinds x2; validate/active and take out old order units; For_the_reader; learning notes for skills with none; typed-answer code look; small mends; mountain years).
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 19:20 IST, round 154.

- **Head of `main` last reviewed:** `e8fa897` (0197 merge). Reports 0196 and 0197 read whole. **Both sound.**
  - Diff `ba1682e..e8fa897`: 7 new briefs (2024-s1-q01, q02, q04, q09, q10, q19, q24) + BANK_STATUS 1 line. No code, test, package, protected, made unit or past_papers change; no secret. Briefs 38 (counted by `ls`).
  - Read q01, q04, q10, q24 briefs whole, q02/q09/q19 kind, joins, right answer: lines by role; q24 whole hints "a form's rise from abroad, then its style" (broad, as 0196's); q10 hints a system shaped without plan (evolution-like). Handled by 0201 rule 5 (worlds to avoid named).
  - Ran (main e8fa897, load ~2): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0 (24 papers); check-copy 0; made-active --dry 0 files (28 active, 0 validated, 0 draft).
- **Queue:** 0198 (running), 0199, 0200, 0201 (sent this round).
- **On 0198, 0199, 0200:** as round 153 below.
- **On 0201:** the 7 standalones of 2024 s1 made (made-2024-s1-q01-1, q02-1, q04-1, q09-1, q10-1, q19-1, q24-1), draft. Stops if 0198 not on main. Check: my answers first; subjects outside rule 5's worlds; q04 pointer joins <= brief's pointer_joins and <= 1, odd one by sense; q01 gap pointer needs a thing only the given sentence names; right-longest count; q02 "research shows" only a sure real finding; invented dates.
- **Next notes to write:** fact lists for 0199's three sets, 0200's three, 0201's seven; blinds x2; validate/active (and take out the three old order units when their new are active). `docs/For_the_reader.md` note (entry 10; not urgent). Learning notes for skills with none (entry 10.3). Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small; mountain years (`made-2025-s3-p4-1`).
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

**Written:** Fri 18 Dec 2026, 19:12 IST, round 153.

- **Head of `main` last reviewed:** `ba1682e` (0196 merge; 0195 `a73e3d3`). Report 0195 read whole; **0196's report not yet in the mailbox: read it next round** (merge reviewed already). **Both sound.**
  - Diff `1a8445f..a73e3d3`: 5 metadata.json (status active, 2 review lines, version) + BANK_STATUS 1 line. Diff `a73e3d3..ba1682e`: 3 new briefs (2024-s1-p1, p3, p4) + BANK_STATUS 1 line. No code, test, package, protected, made text or past_papers change; no secret.
  - 0196 briefs read whole: lines by role; together each lets a maker guess the parent's broad field (p1 crafts vs mass production/guilds; p3 economics borrowing from psychology, model rational person; p4 species saved from near loss). Handled as 0158/0159 did: 0199 rule 5 names the worlds to stay out of. p4 q21 has parent_doubt (good). p3 q16 is a tone question (first made tone).
  - Ran (main ba1682e, load ~4): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (28 active, 0 validated, 0 draft).
- **Count by code (scratch-varc/count.py), CAT 2025 done:** 10 sets (40 q) + 18 alone. Kinds: inference 10, fact-stated 7, main-idea 6, summary 6, meaning 5, purpose 5, odd-one 5, place 4, strengthen 4, order 3, assumption 2, author-agrees 1, tone 0. Skills: under three: S-read-tone 0. Given in for-owner 19:11.
- **Entry 12 (new this round) taken in:** read all 8 live order/odd-one. All 3 order (`made-2025-s1-q19-4`, `s2-q24-1`, `s3-q06-1`) are pure pointer chains → made again (0200); old stay active until new active, then the activating note takes the old out. 5 odd-one kept (odd sentence found by sense). Mountain years in `made-2025-s3-p4-1`: mend when a note next touches it (still owed).
- **Queue:** 0197 (next/running), 0198, 0199, 0200 (all three sent this round).
- **On 0197:** as round 152 says (briefs of 2024 s1 alone; no joins rule yet; 0198 mends the order/odd ones).
- **On 0198:** two lines in made/RULES.md (≤1 pointer-alone join; brief says how parent makes each join); every order/odd-one brief's joins say how made + `pointer_joins`; maybe a tiny check-made change for the field (one test). Check: only those files; fixed parts unchanged; no parent words in briefs (read the mended joins); stops if 0197 not on main.
- **On 0199:** 2024 s1 sets made (made-2024-s1-p1-1 q05-1..q08-1; p3-1 q15-1..q18-1; p4-1 q20-1..q23-1), draft. Check: my answers first; subjects outside the named worlds; no real story retold; invented dates; right-longest ≤1 per set; q21 parent_doubt met; q16 tone plain.
- **On 0200:** order remade: made-2025-s1-q19-5, s2-q24-2, s3-q06-2, draft. Check: solve each with pointing words blanked; ≤1 pointer-alone join and ≤ brief's pointer_joins; old three untouched.
- **Next notes to write:** units from 0197's briefs (copy of 0159, with the pointer rule for any order/odd one, after 0198); fact lists for 0199's three sets, 0200's three, 0197's units; blinds x2; validate/active (and take out the three old order units when their new are active). `docs/For_the_reader.md` note (entry 10: due now CAT 2025 is done; not urgent). Learning notes for skills with none (entry 10.3). Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small; mountain years.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 152:**


**Written:** Fri 18 Dec 2026, 19:02 IST, round 152.

- **Head of `main` last reviewed:** `1a8445f` (0194 merge). Report 0194 read whole. **Sound.**
  - Diff `6836bee..1a8445f`: only blind-21, compare-21, readers-20-21 + BANK_STATUS 1 line. Blind commit `97a080e` alone first (only blind-21.json); `9bab13d` changed one `why` only (eight-word test), no answer. No code, test, package, protected, made, brief or past_papers change; no secret.
  - readers-20-21: 5/5 record = 20 = 21, all sure. Checked blind-21 answers against each unit's solution.json myself: all 5 match.
  - Ran (main 1a8445f, load ~5, agent on 0195): types 0; npm test 500 pass; check-made 0 (28 briefs); check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (23 active, 0 validated, 5 draft).
- **Queue:** 0195 (running), 0196, 0197 (sent this round).
- **On 0195:** the five drafts validated + active. Check: only 5 metadata.json + BANK_STATUS; review entry note 0195; made-active --dry 0 after; expect 28 active, 0 draft. **Then CAT 2025 is done: give the count by kind and by skill of active sets and alone questions under "Taken in" (from-owner entry 10, order 4); a kind or skill with fewer than three is made for first.**
- **On 0196:** briefs of CAT 2024 slot 1's sets (p1, p3, p4; p2 blocked by q13). Check: only new briefs + BANK_STATUS; read every line at the grain and each brief whole (no real story); parent_doubt where our record is not sure.
- **On 0197:** briefs of 2024 slot 1's alone questions (q01, q02, q04, q09, q10, q19, q24; q03 blocked). Same checks as 0196; parent_doubt says what made it close (entry 11).
- **Next notes to write:** units made from 0196's briefs (copy of 0158) and 0197's (copy of 0159), fact lists, blinds, validate/active. `docs/For_the_reader.md` note (entry 10: after CAT 2025's sets are done; not urgent). Learning notes for skills with none (entry 10, order 3). Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 151:**

**Written:** Fri 18 Dec 2026, 18:56 IST, round 151.

- **Head of `main` last reviewed:** `6836bee` (0193 merge; 0191 `4c0eeda`, 0192 `ff8afca`). Reports 0191, 0192, 0193 read whole. **All sound.**
  - Diff `6d277ae..6836bee`: 4 unit files of made-2025-s2-q06-2 (draft); its facts (4 claims, all true; I agree); blind-20 + compare-20 (5/5 agree, sure); BANK_STATUS 3 lines. No code, test, package, protected, brief or past_papers change; no secret.
  - q06-2: my answer first: agree, sure. Not a real history retold. Right not longest.
  - Ran (main 6836bee, load ~2, agent on 0194): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (23 active, 0 validated, 5 draft).
- **Queue:** 0194 (running), 0195, 0196 (both sent this round).
- **On 0194:** blind 21 + readers-20-21. Check: only blind-21, compare-21, readers-20-21 + BANK_STATUS; blind commit alone first; any differ or not sure: read that unit.
- **On 0195:** the five drafts (s2-q05-1, s2-q06-2, s2-q22-1, s3-q06-1, s3-q14-1) validated + active, each only if readers-20-21 shows record = 20 = 21, both sure. Check: only 5 metadata.json + BANK_STATUS; review entry note 0195; made-active --dry 0 after; expect 28 active, 0 draft. **Then CAT 2025 is done: give the count by kind and by skill of active sets and alone questions under "Taken in" (from-owner entry 10, order 4); a kind or skill with fewer than three is made for first.**
- **On 0196:** briefs of CAT 2024 slot 1's sets (my count: p1, p3, p4; p2 blocked by q13 on person list). Check: only new briefs + BANK_STATUS; read every line at the grain and each brief whole (no real story); parent_doubt where our record is not sure.
- **Next notes to write:** 0197 briefs of 2024 slot 1's standing-alone questions (my count: q01, q02, q04, q09, q10, q19, q24; q03 blocked), copy of 0149 with 0196's rules 4 and 5. Then units made from 0196's briefs (copy of 0158) and 0197's (copy of 0159), fact lists, blinds, validate/active. `docs/For_the_reader.md` note (entry 10: one note after CAT 2025's sets are done; not urgent). Learning notes for skills with none (entry 10, order 3). Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 150:**

**Written:** Fri 18 Dec 2026, 18:46 IST, round 150.

- **Head of `main` last reviewed:** `6d277ae` (0190 merge; 0189 `915fe46`). Reports 0189, 0190 read whole. **Both sound.**
  - Diff `47684b2..6d277ae`: 0189: facts in 2 metadata.json (s3-q06-1 3 claims, s3-q14-1 4; all true; I read each and agree). 0190: brief 2025-s2-q06 said again; made-2025-s2-q06-1 removed (4 files); one line in made/RULES.md; BANK_STATUS 2 lines. No code, test, package, protected or past_papers change; no secret.
  - Read the new brief 2025-s2-q06 whole myself: maker, aim, later party takes the work on and passes it on, maker gets little, later account stands. Fits many histories; no longer one real story. Fixed parts there (7 joins, 4 steps, 3 traps with parent choices 2, 3, 4). 0191's maker still asked to check its text.
  - Ran (main 6d277ae, load ~3, agent on 0191): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (23 active, 0 validated, 4 draft).
- **Queue:** 0191 (running), 0192, 0193, 0194 (last two sent this round).
- **On 0191:** made-2025-s2-q06-2, blind, from the re-said brief. Check: my answer first; subject new; **not a real history with names changed** (read whole); right not longest; only 4 unit files + BANK_STATUS.
- **On 0192:** fact list of q06-2 + rule 7 (says whether it retells a real story). Only metadata facts + BANK_STATUS.
- **On 0193 (sent):** blind 20 over the draft sheet of 5 (s2-q05-1, s2-q06-2, s2-q22-1, s3-q06-1, s3-q14-1). Stops if no 0192, or a made text changed since 6d277ae by a note but 0191/0192. Only blind-20, compare-20 + BANK_STATUS.
- **On 0194 (sent):** blind 21 + readers-20-21. Only blind-21, compare-21, readers-20-21 + BANK_STATUS.
- **Next notes to write:** after 0194, validate/active for the units where record = 20 = 21, all sure (copy of 0182, several units). Then count by kind and skill when CAT 2025 done (from-owner entry 10.4 / 11); then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 149:**

**Written:** Fri 18 Dec 2026, 18:38 IST, round 149.

- **Head of `main` last reviewed:** `47684b2` (0188 merge). Report 0188 read whole. **Sound.**
  - Diff `67a9df4..47684b2`: only 8 unit files (made-2025-s3-q06-1, q14-1, draft) + BANK_STATUS 1 line. No code, test, package, protected, brief or past_papers change; no secret; no skip/only/todo.
  - My answers first: q06-1 and q14-1 both agree with the records, sure.
  - Real-story check: q06-1 (a coined name a club's members refuse, a witness, figures) and q14-1 (a surprise source of foam on a bog) carry their parents' run of argument into new, invented worlds; no real history retold. Kept.
  - Ran (main 47684b2, load ~12, agent on 0189): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (23 active, 0 validated, 5 draft).
- **Audit of the 23 active units (10 passage units, 13 standalones) for 0190's fault: 0 hits.** Read each made text; parent subjects compared by word counts, and parents read where the made text runs close (2025-s3-p3, s3-p4, s3-q06, s3-q09, s3-q14).
  - Test used: does the made text retell a real event or history with the names changed? A parent's run of argument carried into a new, invented world is what a brief asks, and is not the fault.
  - Closest: `made-2025-s3-p3-1` (invented city's street-naming code follows its parent's run, paragraph by paragraph, in a new world; no year or name of the parent kept). Kept.
  - Small echo, left: `made-2025-s3-p4-1` gives its invented expeditions the two years of one real mountain's best-known expeditions. Says plainly it is invented. Not worth a note; a person may mend it later.
- **Queue:** 0189 (running), 0190, 0191, 0192 (0192 sent this round).
- **On 0189:** fact lists of 0188's two. Only metadata facts + BANK_STATUS; read every claim.
- **On 0190:** brief 2025-s2-q06 said again (whole-brief test); q06-1 taken out by git rm; one line in made/RULES.md. Check: only those files + BANK_STATUS; fixed parts unchanged; read the brief whole myself: can it be read as one real story?
- **On 0191:** made-2025-s2-q06-2, blind, from the re-said brief. Check: my answer first; subject new; not a real history with names changed; right not longest.
- **On 0192:** fact list of q06-2 (copy of 0189, one unit, choices); new rule 7: the fact session says whether the text retells a real story. Only metadata facts + BANK_STATUS.
- **Next notes to write:** blinds 20 and 21 + readers over the 5 drafts (s2-q05-1, s2-q06-2, s2-q22-1, s3-q06-1, s3-q14-1). Then validate/active. Then count by kind and skill when CAT 2025 done (from-owner entry 10.4 / 11); then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing new.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 148:**

**Written:** Fri 18 Dec 2026, 18:31 IST, round 148.

- **Head of `main` last reviewed:** `67a9df4` (0187 merge). Report 0187 read whole.
  - Diff `144397a..67a9df4`: only 3 metadata.json (facts) + BANK_STATUS 1 line. No code, test, package, protected, brief, past_papers change; no secret. 5 claims, all true; I agree.
  - Ran (main 67a9df4, load ~11, agent on 0188): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **FAULT found (my miss in rounds 146-147):** `made-2025-s2-q06-1` (draft) retells the parent's real history step by step with names changed (fact session flagged it; I confirmed by key words in the parent's record: the parent's real names/year present). Brief lines each at grain, but together they spell out the story. q05-1 and q22-1 checked: far from parents.
- **Queue:** 0188 (running), 0189, 0190, 0191 (0190 and 0191 sent this round).
- **On 0188:** units made-2025-s3-q06-1 (order) and q14-1 (odd one out). Check as 0186: only 8 unit files + BANK_STATUS; my answer first; parent_close mark. **NEW: check each against its parent's real story** (s3-q06's brief: a coined term, a witness who refuses it, figures of use; this may spell out one well-known real case. If the unit retells it, same mend as 0190/0191).
- **On 0189:** fact lists of 0188's two. Only metadata facts + BANK_STATUS; read every claim.
- **On 0190:** brief 2025-s2-q06 said again (whole-brief test; five points dropped or by role); q06-1 taken out by git rm (was draft); one line in made/RULES.md (made-up case made up whole). Check: only those files + BANK_STATUS; fixed parts unchanged; read the brief whole myself: can it be read as one real story?
- **On 0191:** made-2025-s2-q06-2, blind, from the re-said brief. Check: my answer first; subject new; **not a real history with names changed**; right not longest.
- **Next notes to write:** fact list of q06-2 (after 0191). Then blinds 20 and 21 + readers over the 5 drafts (s2-q05-1, s2-q06-2, s2-q22-1, s3-q06-1, s3-q14-1). Then validate/active. Then count by kind and skill when CAT 2025 done (from-owner entry 10.4 / 11); then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **To do myself next round:** audit the 23 active made units (and their briefs) for the same fault: does any retell its parent's real story with names changed? Compare each with its parent's record by key words (ids and counts only). Any hit: take it back to draft by note, make again.
- **Decided this round:** a made-up case is made up whole; a brief is read as a whole (in 0190; for-owner "Decided for you" 18:30).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds


- **Round 147:** reviewed 0186 (`144397a`); 3 units, draft; my answers 3/3 agree; sent 0189. (Missed: q06-1 retells parent's real history; found round 148.)

- **Round 146:**

**Written:** Fri 18 Dec 2026, 18:04 IST, round 146.

- **Head of `main` last reviewed:** `326469d` (0185 merge; 0184 `a327f9e`). Reports 0184, 0185 read whole. **Both sound.**
  - Diff `283366e..326469d`: only 5 briefs (2 new: 2025-s3-q06, q14; 3 said again: s2-q05, q06, q22; s3-q14 said again in 0185) + BANK_STATUS 2 lines. No code, test, package, protected, made unit or past_papers change; no secret.
  - Read every line of all five against their parents (parents opened by me, not the agent): grain now sound. Lines name roles; no thing of the parent's world named. s3-q06 (coined term, witness, figures) is near its parent's shape but names no group or term; left as is (structure the unit must keep).
  - Ran (main 326469d, load ~11, agent on 0186): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (23 active, 0 validated, 0 draft).
- **Queue:** 0186 (running), 0187, 0188 (both sent this round).
- **On 0186:** units made-2025-s2-q05-1, q06-1, q22-1. Check: only 3 units + BANK_STATUS; draft sheet holds the 3; right-longest count; subjects new; no doubtful fact; parent_close mark; read each unit, my answer first.
- **On 0187 (sent):** fact lists of 0186's three (copy of 0173). Only metadata facts + BANK_STATUS; read every claim.
- **On 0188 (sent):** units made-2025-s3-q06-1 (order, typed) and q14-1 (odd one out, typed), copy of 0186; witness and figures of q06 made up, plainly. Check as 0186.
- **Next notes to write:** fact lists of 0188's two; blinds 20 and 21 + readers over the 5 drafts; validate/active. Then count by kind and skill when CAT 2025 done (from-owner entry 10.4 / 11); then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 145:**

**Written:** Fri 18 Dec 2026, 17:55 IST, round 145.

- **Head of `main` last reviewed:** `283366e` (0183 merge). Reports 0182, 0183 read whole.
  - 0182 (`670f202`): only q10-2 metadata (validated, then active by made-active.ts; owner entry note "0143" as the earlier units) + BANK_STATUS. **Sound.** Agent printed q10-2's fact list on its own screen and said so; nothing kept.
  - 0183 (`283366e`): only 3 briefs (2025-s2-q05, q06, q22) + BANK_STATUS. Shape, steps, traps, parent_close sound; check-made passes. **Fault (my read): grain.** Lines name what things of the parent are (q05: worn by the great, unearthly makers, yearly growth, lightness; q22: body, illnesses, the exposed, popular label, uses; q06: warning against a harm, rules harsh/sharing, firm, pay). Finer than 0152's grain. Units held until mended (0185).
  - No parent_doubt in 0183's three (keys agree); s1-q10/q17 briefs carry one though keys agreed. Left as is, not worth a note.
  - Ran (main 283366e, load ~9, agent on 0184): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (23 active, 0 validated, 0 draft).
- **Queue:** 0184 (running), 0185, 0186.
- **On 0184:** briefs of 2025-s3-q06 (order), q14 (odd one out). Expect the same grain fault; 0185 mends it too. Check 2 briefs + BANK_STATUS only; 28 briefs.
- **On 0185:** the five briefs said again at the grain (stops if 0184 not on main). Read every line of all five by the test "could a maker guess the parent's world". Fixed parts unchanged (joins/steps/traps counts, skills, knowledge, form, parent choices). No new field. Only briefs + BANK_STATUS.
- **On 0186:** units made-2025-s2-q05-1, q06-1, q22-1 from the mended briefs (copy of 0172; stops if 0185 not on main). Check: draft sheet holds the 3; right-longest count; subjects new; no doubtful fact; parent_close mark; read each unit, my answer first.
- **Next notes to write:** fact lists of 0186's three (copy of 0173); blinds 20 and 21 + readers; validate/active. Units of slot 3's two (q06, q14) after 0185. Then count by kind and skill when CAT 2025 done (entry 10.4 / 11); then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing new (grain rule is round 121's).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 144:**

**Written:** Fri 18 Dec 2026, 17:47 IST, round 144.

- **Head of `main` last reviewed:** `92b70ea` (0181 merge). Report 0181 read whole. **Sound.**
  - Diff `d29c3cf..92b70ea`: blind-19 (own commit `7172b51`, alone, first), compare-19 (1 item, agree, sure), readers-18-19 (q10-2 record = blind 18 = blind 19, both sure) + BANK_STATUS. No code, test, package, protected, made/, past_papers change; no secret; no skip/only/todo.
  - Ran (main 92b70ea, load ~5, agent on 0182): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (22 active, 0 validated, 1 draft).
- **Queue:** 0182 (running since ~17:41 IST), 0183, 0184.
- **On 0182:** q10-2 validated then active (copy of 0179). Its condition holds (readers-18-19 all agree and sure). Expect q10-2 metadata.json + BANK_STATUS only; after: 23 active, 0 validated, 0 draft; draft sheet empty. Agent told to print none of q10-2's text.
- **On 0183:** briefs of 2025-s2-q05 (place), q06 (summary), q22 (odd one out); parent_close where parent not sure (q05 is not sure; check others). Only 3 briefs + BANK_STATUS. Read every line for the grain of 0152 (nothing of the parent's world) and that parent_close names roles only. check-made 26 briefs.
- **On 0184:** briefs of 2025-s3-q06 (order) and q14 (odd one out); same checks. 28 briefs.
- **Next notes to write:** units from 0183's briefs (copy of 0172, one paper; blind to parents, parent_close mark), then their fact lists, blinds, validate/active; same for slot 3 after 0184. Then count by kind and skill when CAT 2025 done (from-owner entry 10.4 / 11); then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.



- **Round 143:**

**Written:** Fri 18 Dec 2026, 17:40 IST, round 143.

- **Head of `main` last reviewed:** `d29c3cf` (0180 merge; 0179 `e76bf13`). Reports 0178, 0179, 0180 read whole. **All sound.**
  - Diff `7779954..d29c3cf`: 0179: q17-1 metadata.json only (status active, version 3, review entries supervisor 0179 + owner 0143) + BANK_STATUS. 0180: blind-18 (own commit `4d98c08`, alone, first), compare-18 (draft, 1 item, agree, sure) + BANK_STATUS. No code, test, package, protected, past_papers change; no secret; no skip/only/todo.
  - 0179's agent printed some of draft q10-2's text on its own screen (said so in its report). Nothing in a file; it was not a blind session, so no blind is spoiled. Told 0182 to print none.
  - Ran (main d29c3cf, load ~5, agent waiting for 0181): types 0; npm test 500 pass; check-made 0 (23 briefs); check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (22 active, 0 validated, 1 draft).
- **Queue:** 0181 (next), 0182, 0183, 0184 (last three sent this round).
- **On 0181:** blind 19 + readers-18-19. Only those 3 files + BANK_STATUS.
- **On 0182 (sent):** q10-2 validated then active (copy of 0179). Stops if no 0181; leaves draft if readers-18-19 not all agree and sure. Expect q10-2 metadata.json + BANK_STATUS only; after: 23 active, 0 validated, 0 draft; draft sheet empty.
- **On 0183 (sent):** briefs of 2025-s2-q05 (place), q06 (summary), q22 (odd one out); parent_close where parent not sure (q05 is not sure; check others). Only 3 briefs + BANK_STATUS. Read every line for the grain of 0152 (nothing of the parent's world) and that parent_close names roles only. check-made 26 briefs.
- **On 0184 (sent):** briefs of 2025-s3-q06 (order) and q14 (odd one out); same checks. 28 briefs.
- **Next notes to write:** units from 0183's briefs (copy of 0172, one paper; blind to parents, parent_close mark), then their fact lists, blinds, validate/active; same for slot 3 after 0184. Then count by kind and skill when CAT 2025 done (from-owner entry 10.4 / 11); then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 142:**

**Written:** Fri 18 Dec 2026, 17:32 IST, round 142.

- **Head of `main` last reviewed:** `7779954` (0178 merge; 0177 `4f59a12`). 0177's report read whole. **0178's report not yet in the mailbox** (merged on main; diff reviewed; read its report next round). **Both sound.**
  - Diff `84b11d5..4f59a12` (0177): q10-1 out (own commit `a15837f`), q10-2 in, BANK_STATUS 1 line. No code, test, package, protected, past_papers, checks/ change; no secret.
  - By code (~/scratch-varc/r142/cmp.py): text, paragraph, answer_form same; 3 old choice texts kept word for word, 1 new (32 words). Counts 45/35/32/40; right not longest.
  - My own answer first, then the record: agree, sure. New choice 3 (advice, outside the text) states no doubtful fact. Solution: only the outside-the-text reason new; wrong list and traps follow new places.
  - Diff `4f59a12..7779954` (0178): only q10-2 metadata.json (facts: 9 claims, all true, made_up false; only "updated" line removed besides) + BANK_STATUS. Read every claim: I agree; choice 3's advice rightly not listed as a claim of fact.
  - Ran (main 7779954, load ~7, agent on 0179): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (21 active, 0 validated, 2 draft).
- **Queue:** 0179 (running or next), 0180, 0181 (sent this round).
- **On 0179:** s1-q17-1 validated then active (copy of 0174). Expect its metadata.json + BANK_STATUS only; after: 22 active, 0 validated, 1 draft (q10-2); --dry no change; q10-2 untouched.
- **On 0180 (sent):** blind 18 on draft sheet (exactly 1 item, q10-2; stops if no 0178/0179 line, or text changed since 7779954 by other than 0179). Only blind-18, compare-18, BANK_STATUS; blind commit alone first.
- **On 0181 (sent):** blind 19 + readers-18-19. Only those 3 files + BANK_STATUS. If all agree and sure -> validate/active note for q10-2 (copy of 0179).
- **Next notes to write:** validate/active q10-2 after 0181 read; then briefs+units for s2-q05/q06/q22, s3-q06/q14 (the ones left out, now open by from-owner entry 11), a paper at a time; then count by kind and skill when CAT 2025 done; then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 141:**

**Written:** Fri 18 Dec 2026, 17:25 IST, round 141.

- **Head of `main` last reviewed:** `84b11d5` (0176 merge; 0174 `ed5dd11`, 0175 `9382444`). All three reports read whole. **All sound.**
  - Diff `013aa94..84b11d5`: 0174: p2-2 passage.json + 4 metadata.json (status, version, 2 review entries each: supervisor 0174, owner 0143; nothing else by diff count) + BANK_STATUS. 0175/0176: blind-16, blind-17 (each own commit, alone, first), compare-16, compare-17, readers-16-17 + BANK_STATUS. No code, test, package, protected, past_papers change; no secret; no skip/only/todo.
  - readers-16-17 by file: s1-q10-1 and s1-q17-1 each record = blind 16 = blind 17, both sure (= report).
  - Ran (main 84b11d5, load ~6, agent on 0177): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 files (21 active, 0 validated, 2 draft).
- **Queue:** 0177 (running since ~17:20 IST), 0178, 0179 (sent this round).
- **On 0177:** q10-1 made again as q10-2: paragraph, stem, choices 1-3 word for word; only choice 4 rewritten (25-40 words, outside the text, no forecast or doubtful fact as sure). Check by code: only choice 4 text differs; old unit out in own commit; solution only on choice 4; check-made 0 with no make-again; my own answer first.
- **On 0178:** fact list of q10-2 (fresh session; copy of 0173). Only metadata + BANK_STATUS; read every claim, esp. choice 4.
- **On 0179 (sent):** s1-q17-1 validated then active (copy of 0174, one standalone). Expect its metadata.json + BANK_STATUS only; review entry note 0179 blinds 16,17; owner entry "0143" by program; after: 22 active, 0 validated, 1 draft (q10-2); --dry no change; q10-1/q10-2 untouched.
- **Next notes to write:** blinds 18/19 + readers for q10-2 — better batched with the next made units (briefs+units for s2-q05/q06/q22, s3-q06/q14, a paper at a time) to save sessions. Then count by kind and skill when CAT 2025 done; then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 140:**


**Written:** Fri 18 Dec 2026, 17:19 IST, round 140.

- **Head of `main` last reviewed:** `013aa94` (0173 merge). Report read whole. **Sound.**
  - Diff `63e0842..013aa94`: 2 metadata.json (facts) + BANK_STATUS 1 line. No text, code, test, package, protected, past_papers change; no secret.
  - Every claim read: q10-1 10 claims (9 true; 1 not sure = wrong choice 4's forecast, "make again"; I agree). q17-1 made_up, 1 claim true.
  - Ran (main 013aa94, load ~8, agent on 0174): types 0; npm test 500 pass; check-made 0 (prints q10-1 make again); check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0174 (running since ~17:08 IST), 0175, 0176, 0177, 0178 (0177, 0178 sent this round).
- **On 0174:** p2-2 validated then active. Expect 5 files + BANK_STATUS; after: 21 active, 0 validated, 2 draft; --dry no change; s1-q10-1, s1-q17-1 untouched.
- **On 0175/0176:** blinds 16, 17 + readers-16-17 on the 2 draft items (q10-1, q17-1). Left unchanged on purpose: q10-1's readings are spent (it is made again in 0177); only q17-1's count. Only those files + BANK_STATUS; blind commit alone first.
- **On 0177 (sent):** q10-1 made again as q10-2: paragraph, stem, choices 1-3 word for word; only choice 4 rewritten (25-40 words, outside the text, no forecast or doubtful fact as sure). Stops if no 0176 line. Check by code: only choice 4 text differs; old unit out in own commit; solution only on choice 4; check-made 0 with no make-again; my own answer first.
- **On 0178 (sent):** fact list of q10-2 (fresh session; copy of 0173). Only metadata + BANK_STATUS; read every claim, esp. choice 4.
- **Next notes to write:** after 0176 read: validate/active of s1-q17-1 alone (if both blinds agree and sure; copy of 0174/0169). After 0178: blinds 18/19 + readers for q10-2 — better batched with the next made units (briefs+units for s2-q05/q06/q22, s3-q06/q14, a paper at a time) to save sessions. Then count by kind and skill when CAT 2025 done; then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** q10-1 made again as q10-2, only choice 4 (in for-owner).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 139:**

**Written:** Fri 18 Dec 2026, 17:08 IST, round 139.

- **Head of `main` last reviewed:** `63e0842` (0172 merge). Report read whole. **Sound.**
  - Diff `02afb75..63e0842`: 8 unit files (made-2025-s1-q10-1, s1-q17-1; draft, no facts) + BANK_STATUS 1 line. No code, test, package, protected, past_papers, brief, checks change; no secret; no skip/only/todo.
  - My own answer first, then the record: q10-1 and q17-1: 2/2 agree, each sure. q10-1 right carries the "most important" close; right not longest (45/40/35/34 words, right 40). q17-1 odd sentence uses town name before it is brought in.
  - By code (~/scratch-varc/r139): question text vs parent question text, shared 5-word runs: q10-1 0; q17-1 1 (the "key in the number of" instruction line only).
  - Ran (main 63e0842, load ~8, agent on 0173): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 units (20 active, 0 validated, 3 draft).
- **Queue:** 0173 (running since ~17:01 IST), 0174, 0175, 0176 (sent this round).
- **On 0173:** fact lists of s1-q10-1, s1-q17-1. Only the two metadata.json + BANK_STATUS; read every claim (knitting claims: designers less reason to publish, beginners lose free models; Vellamoor plainly imagined); no make-again or say which.
- **On 0174:** p2-2 validated then active. Expect 5 files + BANK_STATUS; after: 21 active, 0 validated, 2 draft; --dry no change; s1-q10-1, s1-q17-1 untouched.
- **On 0175 (sent):** blind 16 on draft sheet (exactly 2 items, s1-q10-1, s1-q17-1; stops if no 0173 and 0174 line). Only blind-16, compare-16, BANK_STATUS; blind commit alone first.
- **On 0176 (sent):** blind 17 + readers-16-17. Only those 3 files + BANK_STATUS. If both agree and sure -> validate/active note for the two (copy of 0174/0169).
- **Next notes to write:** validate/active s1-q10-1, s1-q17-1 after 0176 read; then briefs+units for s2-q05/q06/q22, s3-q06/q14, a paper at a time; then count by kind and skill when CAT 2025 done; then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.



- **Round 138:**


**Written:** Fri 18 Dec 2026, 16:59 IST, round 138.

- **Head of `main` last reviewed:** `02afb75` (0171 merge). Report read whole. **Sound.**
  - Diff `ec839b6..02afb75`: blind-15.json (own commit `6e48e81`, alone, first; one more commit `c409940` changes one `why` of question 4 only, to clear an eight-word run the compare refused; no answer or sure changed, checked by diff), compare-15.json (4/4 agree, 0 not sure), readers-14-15.json (4/4 all agree and sure), BANK_STATUS 1 line. No code, test, package, protected, past_papers, made/ change; no secret; no skip/only/todo.
  - My own answer first, then the record: q10-2, q12-2, q13-2: 3/3 agree, each sure (q11-2 read round 136). So all 4 of p2-2 read by me.
  - Ran (main 02afb75, load ~2.6, agent on 0172): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 units (20 active, 0 validated, 1 draft).
- **Queue:** 0172 (running since ~16:52 IST), 0173, 0174 (sent this round).
- **On 0172:** units made-2025-s1-q10-1 (summary) and s1-q17-1 (odd one out) from briefs with parent_close. Check: only 8 unit files + BANK_STATUS; check-made 0; my own 5-word search vs parent; read both, answer first; report's rule-4 line (mark that settles the parent's close) must hold in the text; right-longest count.
- **On 0173:** fact lists of s1-q10-1, s1-q17-1 (fresh session; copy of 0163). Only the two metadata.json + BANK_STATUS; read every claim; no make-again or say which.
- **On 0174 (sent):** p2-2 validated then active (copy of 0169, one set). Expect 5 files (1 passage.json, 4 metadata.json) + BANK_STATUS; review note 0174 blinds 14,15; owner entry "0143" by program; after: 21 active, 0 validated, draft = the 2 of 0172; --dry no change; s1-q10-1, s1-q17-1 untouched.
- **Next notes to write:** blinds 16/17 + readers for s1-q10-1, s1-q17-1 after 0173 (sheet must hold only those 2 items, after 0174); then their validate/active; then briefs+units for s2-q05/q06/q22, s3-q06/q14, a paper at a time; then count by kind and skill when CAT 2025 done; then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 137:**


- **Head of `main` last reviewed:** `ec839b6` (0170 merge; 0169 merge `b928d04`). Both reports read whole. **Both sound.**
  - Diff `a146263..ec839b6`: 0169: 3 passage.json + 17 metadata.json (status, version, updated, 2 review entries each: supervisor 0169, owner 0143) + BANK_STATUS. By code no other line in made/ changed. 0170: blind-14.json (own commit `22a4d00`, alone, first), compare-14.json (4/4 agree, all sure), BANK_STATUS. No code, test, package, protected, past_papers change; no secret; no skip/only/todo.
  - Ran (main ec839b6, load ~5, agent on 0171): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 units (20 active, 0 validated, 1 draft).
- **Queue:** 0171 (running since ~16:48 IST), 0172, 0173 (sent this round).
- **On 0171:** blind 15 + readers-14-15. Only those 3 files + BANK_STATUS; blind commit alone first. If all 4 agree, both sure -> send validate/active note for p2-2 (copy of 0169, one set). Before it: my own read, answer first, of q10-2, q12-2, q13-2 (q11-2 read round 136).
- **On 0172:** units made-2025-s1-q10-1 (summary) and s1-q17-1 (odd one out) from briefs with parent_close. Check: only 8 unit files + BANK_STATUS; check-made 0; my own 5-word search vs parent; read both, answer first; report's rule-4 line (mark that settles the parent's close) must hold in the text; right-longest count.
- **On 0173 (sent):** fact lists of s1-q10-1, s1-q17-1 (fresh session; copy of 0163). Only the two metadata.json + BANK_STATUS; read every claim; no make-again or say which.
- **Next notes to write:** validate/active p2-2 after 0171 read; blinds 16/17 + readers for s1-q10-1, s1-q17-1 after 0173; then briefs+units for s2-q05/q06/q22, s3-q06/q14, a paper at a time; then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 136:**


**Written:** Fri 18 Dec 2026, 16:45 IST, round 136.

- **Head of `main` last reviewed:** `a146263` (0168 merge; 0167 merge `e8ca26a`). Both reports read whole. **Both sound.**
  - Diff `24e0e66..a146263`: s3-p2-1 set out, s3-p2-2 set in (passage + q10-2..q13-2, 4 files each), p2-2 passage.json facts (own commit `a2ab2ef`, only that file), 2 BANK_STATUS lines. No code, test, package, protected, past_papers change; no secret; no skip/only/todo.
  - By code (~/scratch-varc/r136/cmp.mjs, cmp2.mjs): passage text/paragraphs identical but id/questions/note; stems identical; q12, q13 all 4 choice texts kept; q10, q11 3 of 4 kept each. Right never longest (q10 31/32, q11 46/47, q12 27 vs 28, q13 23 vs 27).
  - My own answer to q11-2 before its record: the one carrying the close (purpose/tool), sure; = record. The close is now carried.
  - Read all 22 claims of the p2-2 fact list: agree each true; calendar claims sound; q10-2 has no general claim.
  - Ran (main a146263, load ~4, agent on 0169): types 0; npm test 500 pass; check-made 0 (21 units, 23 briefs); check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0169 (running since ~16:41 IST), 0170, 0171, 0172 (sent this round).
- **On 0169:** expect 20 files (3 passage.json, 17 metadata.json) + BANK_STATUS; review entry note 0169 blinds 12,13; owner entry "0143" by program; after: 20 active, 0 validated, 1 draft (p2-2); --dry no change; draft sheet only p2-2 (4 items).
- **On 0170 (sent):** blind 14 on draft sheet (p2-2 only, exactly 4 items; stops if no 0169 line). Only blind-14, compare-14, BANK_STATUS; blind commit alone first.
- **On 0171 (sent):** blind 15 + readers-14-15. Only those 3 files + BANK_STATUS. If all 4 agree, both sure -> validate/active note for p2-2 (copy of 0169, one set).
- **On 0172 (sent):** units made-2025-s1-q10-1 (summary) and s1-q17-1 (odd one out) from briefs with parent_close; stops if no 0171 line. Check: only 8 unit files + BANK_STATUS; check-made 0; my own 5-word search vs parent; read both, answer first; report's rule-4 line (mark that settles the parent's close) must hold in the text; right-longest count.
- **Next notes to write:** validate/active p2-2 after 0171 read; fact lists of s1-q10-1, s1-q17-1 (fresh session, copy of 0163) after 0172; blinds for them; then briefs+units for s2-q05/q06/q22, s3-q06/q14, a paper at a time; then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 135:**


**Written:** Fri 18 Dec 2026, 16:36 IST, round 135.

- **Head of `main` last reviewed:** `24e0e66` (0166 merge). Report read whole. **Sound.**
  - Diff `2968321..24e0e66`: blind-13.json (own commit `c43438f`, alone, first), compare-13.json, readers-12-13.json, BANK_STATUS 1 line. No code, test, package, made, protected, past_papers change; no secret; no skip/only/todo.
  - By code: readers-12-13 21 items, 21 all agree and sure (= report).
  - Teacher read of the 6 slot 3 set questions not read before (q03-1, q05-1, q18-1, q20-1, q22-1, q24-1), my answer first: 6/6 agree, each sure. So every question of the 8 units to validate has now been answered by me.
  - Ran (main 24e0e66, load ~13, agent on 0167): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0 units (12 active, 0 validated, 9 draft); made-blind --draft 0 (21 items).
- **Queue:** 0167 (running since ~16:29 IST), 0168, 0169 (sent this round).
- **On 0167:** by code passage text identical; q12/q13 identical but places; q10 only ch3 words; q11 answer new carrying the close; longest-right rule; check-made 0 with no make-again listed. Read q11-2 myself, answer first.
- **On 0168:** only p2-2 passage.json facts + BANK_STATUS; read every claim; q10-2 ch3 no "most often"-like claim.
- **On 0169 (sent):** validate + made-active for 8 units (s3-p1-1, p3-1, p4-1 sets; q07-1, q08-1, q09-1, q15-1; s2-q23-3). Expect 20 files (3 passage.json, 17 metadata.json) + BANK_STATUS; review entry note 0169 blinds 12,13; owner entry "0143" by program; after: 20 active, 0 validated, 1 draft (p2-2); --dry no change; draft sheet only p2-2 (4 items).
- **Next notes to write:** blinds 14/15 + readers-14-15 for p2-2 after 0168; then validate/active p2-2; units for s1-q10 and s1-q17 (briefs ready, parent_close) then briefs+units for s2-q05/q06/q22, s3-q06/q14, a paper at a time; then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 134:**


**Written:** Fri 18 Dec 2026, 16:28 IST, round 134.

- **Head of `main` last reviewed:** `2968321` (0165 merge; 0164 merge `550ce81`). Both reports read whole. **Both sound.**
  - 0164 diff `9f778c0..550ce81`: blind-12.json, compare-12.json (21/21 agree, all sure), BANK_STATUS 1 line. Blind commit alone first. Blind's why of set 2 q2 (s3-q11-1) names the scheme left as a tool: it saw the close; 0167's mend still stands (answer should carry it).
  - 0165 diff `550ce81..2968321`: check-made.ts (rule 2 "not sure" failure out; rule 12 parent_close asked of a standing-alone brief whose parent was not sure), test (1 changed, 5 added; 495 -> 500; no skip/only/todo), made/RULES.md first rule, 2 briefs (s1-q10, s1-q17: parent_close only), BANK_STATUS. No protected, package, past_papers change; no secret. parent_close lines general, our own words.
  - Newly eligible standalones of CAT 2025 (report of 0165): s1-q10, s1-q17 (briefs ready), s2-q05, s2-q06, s2-q22, s3-q06, s3-q14 (no briefs). Person list keeps 6 out.
  - Ran (main 2968321, load ~11, agent on 0166): types 0; npm test 500 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0166 (running since ~16:23 IST), 0167, 0168 (sent this round: fact list of s3-p2-2; stops if 0167 not on main; fresh session never opens p2-1).
- **On 0166:** only blind-13, compare-13, readers-12-13, BANK_STATUS. Count units with record+12+13 agree, both sure. p2-1 cannot validate (make again) and is gone in 0167.
- **On 0167:** by code passage text identical; q12/q13 identical but places; q10 only ch3 words; q11 answer new carrying the close; longest-right rule; check-made 0 with no make-again listed. Read q11-2 myself, answer first.
- **On 0168:** only p2-2 passage.json facts + BANK_STATUS; read every claim; q10-2 ch3 no "most often"-like claim.
- **Next notes to write:** validate/active (copy of 0155) for units record+12+13 agree both sure (q23-3, s3-p1/p3/p4, q07/q08/q09/q15) after 0166's report is read; blinds 14/15 for p2-2 after 0168; units for s1-q10 and s1-q17 (briefs ready, parent_close) then briefs+units for s2-q05/q06/q22, s3-q06/q14, a paper at a time; then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 133:**


**Written:** Fri 18 Dec 2026, 16:21 IST, round 133.

- **Head of `main` last reviewed:** `9f778c0` (0163 merge); 0162 (`8904e62`) and 0163 reports read whole. **Both sound.** `main` is now `550ce81` (0164 merged: 21 items, 21 agree, 0 not sure by its subject; **its report not in yet: review 0164 next round**).
  - Diff `9e0b5b7..9f778c0`: 4 passage.json + 4 metadata.json (facts only; by code ~/scratch-varc/r133/nofacts.sh every other key the same) + 2 BANK_STATUS lines. No code, test, protected, past_papers change; no secret.
  - Read all 64 claims (39 sets + 25 alone): I agree with every mark. Agree with the agent's two choices left off (s3-q03-1 ch2 writer's own division; s3-q04-1 ch3 its fault is the claim).
  - Ran (main 550ce81, load ~4, agent between notes): types 0; npm test 495 pass; check-made 0 (21 units, 23 briefs); check-notes 0; lists --check 0; check.ts 0; check-copy 0.
  - Watch point found: s3-q11-1 (summary) right choice omits the last paragraph's stated conclusion (condition unspoken; scheme only an instrument). Put into 0167.
- **Queue:** 0165 (parent rule), 0166 (blind 13 + readers-12-13; stops if 0164 not on main), 0167 (s3-p2-1 made again as p2-2; passage word for word; q10 ch3 drops "most often"; q11 answer carries the close; q12/q13 word for word; stops if readers-12-13 not on main).
- **On 0164 when its report is in:** only blind-12, compare-12, BANK_STATUS. Read the why of p2-1's q11 too (did the blind miss the close?).
- **On 0165:** as round 132 below.
- **On 0166:** only blind-13, compare-13, readers-12-13, BANK_STATUS. Count units with record+12+13 agree, both sure. p2-1 cannot validate (make again) and goes in 0167.
- **On 0167:** by code passage text identical; q12/q13 identical but places; q10 only ch3 words; q11 answer new carrying the close; longest-right rule; check-made 0 with no make-again listed. Read q11-2 myself, answer first.
- **Next notes to write:** fact list of p2-2 (copy of 0162 for one set); validate/active (copy of 0155) for the units record+12+13 agree both sure (q23-3, s3-p1/p3/p4, q07/q08/q09/q15) after 0166 is read; blinds 14/15 for p2-2 after its facts; briefs+units for standalones 0165 lets in, a paper at a time; then CAT 2024. Code look for typed-answer notes. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** s3-p2-1 made again with the q11 mend (for-owner, Decided for you, 16:20).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 132:**

**Written:** Fri 18 Dec 2026, 16:21 IST, round 132.

- **Head of `main` last reviewed:** `9e0b5b7` (0161 merge). 0161 report read whole. **Sound.** `main` is now `8904e62` (0162 merged; **its report not in yet: review 0162 next round**).
  - 0161 diff from `dbfd36c`: checks/notes/S-judge-summary-blind.json (new), compare.json (+4 items, totals 44/44), S-judge-summary.json status draft->validated, BANK_STATUS 1 line. No code, test, made, protected, past_papers change. Blind answers 2/4/1/3 all sure = mine of round 131.
  - Ran (main 8904e62, load ~7, agent on 0163 likely): types 0; npm test 495 pass; check-made 0 (21 units, 23 briefs); check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **0162 (to review next round):** BANK_STATUS line says 39 claims, 38 true, 1 not sure in p2 (wine scheme) in a choice, done "make again". So made-2025-s3-p2-1 must be made again (copy of 0156 shape: take out p2-1, make p2-2 from brief, then fact list, then blinds). 0164's blind 12 still includes p2-1's 4 questions: wasted but harmless; p2-1 cannot validate (rule 8: make-again facts). Do not validate p2-1.
- **From-owner entry 11 (4:01 pm) taken in this round:** (1) parent rule loosened -> 0165 sent; (2) count by kind given in for-owner 16:20; (3) watch point: passage states a purpose in so many words, question on it should have the right choice carry it — check in every read; (4) order: slot 3 blinds, then units left out of slots 1-3 (now incl. not-sure validated standalone parents), then CAT 2024.
- **Queue:** 0163 (fact lists of 4 slot 3 standalones), 0164 (blind 12), 0165 (parent rule: check-made rule 2 drop sure; rule 12 brief needs parent_close when parent not sure; briefs 2025-s1-q10, s1-q17 get it; test 'a standing-alone parent not sure' changed not removed; 4 new tests; count of now-eligible standalones of 2025 s1-s3 in report).
- **On 0165 when it merges:** diff only check-made.ts, its test (+fixture), made/RULES.md, 2 briefs, BANK_STATUS. Test count rises (>=499). Rule 2 rest unchanged (validated, not listed, not re-solved). Read the two parent_close lines for copied words (5-word runs vs parent + its doubt).
- **Next notes to write:** blind 13 + readers-12-13 (copy of 0151); remake of s3-p2 (after reading 0162 report); validate/active (copy of 0155) for units both blinds sure; briefs+units for the standalones 0165 lets in, a paper at a time; then CAT 2024. Code look for typed-answer notes (S-order-sentences, S-sentence-links, S-odd-sentence, S-place-sentence). Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 131:**

**Written:** Fri 18 Dec 2026, 16:03 IST, round 131.

- **Head of `main` last reviewed:** `dbfd36c` (0160 merge). 0160 report read whole. **Sound.**
  - Diff from `a94c4c8`: study/notes/S-judge-summary.json (new, draft, note 0160) + BANK_STATUS 1 line. No code, test, package, protected, past_papers, made, checks/ change. No secret, no .skip/.only/.todo.
  - Teacher read: answered all 4 items blind from notes-blind sheet before the answers (ex1 2, ex2 4, ex3 1, try 3): 4/4 agree. Ex3 close wrong = too strong ("only those paid"); try close wrong = too weak ("may"). Right never longest; answers spread. Facts (hens lay little in winter; amateur from Latin lover; children keep score, hedged) true.
  - Mistakes: 69 ids read; 8 items, id counts 50/49/41/28/15/9/8/2 = report.
  - Ran (main dbfd36c, load ~6, agent on 0161): types 0; npm test 495 pass; check-notes 0; check-made 0; lists --check 0; check.ts 0; check-copy 0; notes-blind --skill S-judge-summary 0 (no answers shown).
- **Queue:** 0161 (running since ~15:58 IST), 0162, 0163, 0164 (sent this round).
- **On 0161:** blind of 0160; expect 4/4 agree (mine did); compare 40 old items unchanged; validated only if all agree sure.
- **On 0162 / 0163:** as rounds 129 / 130 below.
- **On 0164 (sent):** blind session 12 on draft sheet (21 questions: q23-3 + slot 3's 16 set questions + 4 standalones). Stops if 0162/0163 not on main, if blind-12/13 exist, or if made text changed after a94c4c8 by a note other than 0162/0163. Writes blind-12 + compare-12 only. Watch q10-1 (opposite-of) and q13-1 (maker's least sure).
- **Next notes to write:** blind 13 + readers-12-13 (copy of 0151), then validate/active (copy of 0155) for units both blinds sure. Code look for typed-answer notes (S-order-sentences, S-sentence-links, S-odd-sentence, S-place-sentence). Count by kind and skill when CAT 2025 done. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 130:**

**Written:** Fri 18 Dec 2026, 15:50 IST, round 130.

- **Head of `main` last reviewed:** `a94c4c8` (0159 merge). 0159 report read whole. **Sound.**
  - Diff from `65fd9bd`: 16 new files (q07-1, q08-1, q09-1, q15-1: question, solution, css, metadata) + BANK_STATUS 1 line. No code, test, package, protected, past_papers, study, brief change. No secret, no .skip/.only/.todo.
  - By code (~/scratch-varc/r130/runs.mjs): shared 5-word runs with parent only the fixed stem / JSON keys (q07 2, q09 1); solutions 0.
  - Teacher read, all 4, my answer first: 4/4 agree (q07 odd 4, q08 choice 4, q09 gap 3, q15 choice 2), each sure. Small: q07 sentences 5 and 1 both say "every society"/"no people lacks it" (a little repeated; pairs them; not a fault).
  - Ran (main a94c4c8, load ~8, agent on 0160): types 0; npm test 495 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-blind --draft 0 (sheet holds the 4, alone 2-5).
- **Queue:** 0160 (running since ~15:45 IST), 0161, 0162, 0163 (sent this round).
- **On 0160-0162:** as round 129 / 126 below.
- **On 0163 (sent):** fact lists of the 4 slot 3 standalones in metadata.json, fresh session (copy of 0162). q09-1 made_up (general tram/spring claims listed); q15-1 argument judged as writer's view; pointer words never touched. Check: only 4 metadata.json + BANK_STATUS; check-made 0, no "make again"; read every claim.
- **Next notes to write:** blinds 12/13 on the draft sheet (q23-3 + slot 3's 20 units together) after 0162 and 0163 merge, readers-12-13, validate/active. Code look for typed-answer notes (S-order-sentences, S-sentence-links, S-odd-sentence, S-place-sentence). Count by kind and skill when CAT 2025 done. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 129:**

**Written:** Fri 18 Dec 2026, 15:42 IST, round 129.

- **Head of `main` last reviewed:** `65fd9bd` (0158 merge). 0158 report read whole. **Sound.**
  - Diff from `67ff617`: 68 new made files (4 passages + 16 questions x4) + BANK_STATUS 1 line. No code, test, package, protected, past_papers, study, brief change. No secret.
  - By code (~/scratch-varc/r129/runs.mjs): 0 shared 5-word runs with each parent; all draft, source "our own writing", note 0158, family right, no facts yet.
  - Teacher read, rule: 1st and 3rd question of each set (q02,q04,q10,q12,q17,q19,q21,q23), my answer first: 8/8 agree, each sure. Subjects far from parents (tribal imagination/AI morals/forest act/dams -> walking/wine scheme/street names/mountain expeditions); argument skeletons follow briefs, as designed.
  - Small for later: p3 calls the law "Ordinance of 1887" yet says it was carried in 1886 (made-up history; plausible, not a fault). q10-1 (opposite-of) and q13-1 are maker's least sure: watch in blinds.
  - Ran (main 65fd9bd, load ~2.5, agent on 0159): types 0; npm test 495 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0. No .skip/.only/.todo.
- **Queue:** 0159 (running since ~15:34 IST), 0160, 0161, 0162 (sent this round).
- **On 0159-0161:** as round 126 / 124 below.
- **On 0162 (sent):** fact lists of the four slot 3 sets, fresh session (copy of 0141); p3, p4 made_up but general world claims inside listed; p2 calendar/wine claims listed. Standalones excluded. Check: only 4 passage.json + BANK_STATUS; check-made 0, no "make again"; read every claim.
- **Next notes to write:** fact lists of the 4 slot 3 standalones after 0159 merges (copy of 0162 / 0141); then blinds 12/13 on the draft sheet (q23-3 + slot 3's 20 units together), readers-12-13, validate/active. Code look for typed-answer notes (S-order-sentences, S-sentence-links, S-odd-sentence, S-place-sentence). Count by kind and skill when CAT 2025 done. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 128:**

**Written:** Fri 18 Dec 2026, 15:18 IST, round 128.

- **Head of `main` last reviewed:** `67ff617` (0157 merge). 0157 report read whole. **Sound.**
  - Diff from `5df994d`: q23-3 metadata.json (facts list added, 10 claims, all true, made_up false, done kept) + BANK_STATUS 1 line. No text, code, test, package, protected, past_papers, study change. No secret.
  - Teacher read of all 10 claims: each true (villein unfree, bound to manor; plague cut hands; bond loosened 14th-15th c., few left by 1500; villain from same word; pejoration; other country words e.g. churl/boor). Claims = q23-2's nine + the plague-years loosening, as expected.
  - Ran (main 67ff617, load ~5.9, agent on 0158): types 0; npm test 495 pass; check-made 0 (13 units, all pass); check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0158 (running since ~15:10 IST), 0159, 0160, 0161. Agent not idle. Sent nothing this round.
- **On 0158-0161:** as round 126 / 124 below.
- **Next notes to write:** as round 126 (fact lists of the 8 slot 3 units after 0158/0159, fresh session, copy of 0141/0157; then blinds 12/13 on the draft sheet with q23-3 + slot 3 together; readers-12-13; validate/active; code look for typed-answer notes; count by kind and skill when CAT 2025 done; small mends as round 113).
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.


- **Round 127:**

**Written:** Fri 18 Dec 2026, 15:11 IST, round 127.

- **Head of `main` last reviewed:** `5df994d` (0156 merge; 0155 merge `d907442`). Both reports read whole. **Sound.**
  - Diff from `87e80c1`: 0155 = 7 files (p4-1 passage.json, 6 metadata.json: status active, version 3, reviews supervisor 0155 + owner "0143") + BANK_STATUS. 0156 = q23-2 out (own commit `9d45ac5`), q23-3 in (question, solution, css, metadata; no facts), BANK_STATUS. No code, test, package, protected, past_papers, study change. No secret.
  - By code (~/scratch-varc/r127): q23-3 text lead line and paragraph identical to q23-2; only the sentence differs ("that same legal bond ... which the plague years were loosening").
  - My own placing before reading the answer: gap 3 (choice "3"), sure; gap 2 fails on "those centuries", "that same legal bond", "plague years" all told only after it. Solution's wrong lines match.
  - Ran (main 5df994d, load ~5.4, agent on 0157): types 0; npm test 495 pass; check-made 0 (13 units, all pass); check-notes 0; lists --check 0; check.ts 0; check-copy 0; made-active --dry 0. Active files 36 = 12 units.
- **Queue:** 0157 (running since ~15:05 IST), 0158, 0159, 0160, 0161. Agent not idle. Sent nothing this round.
- **On 0157:** fact list of q23-3, fresh session. Expect claims as q23-2's nine plus the plague-years loosening (true). Diff only q23-3 metadata + BANK_STATUS.
- **On 0158-0161:** as round 126 / 124 below.
- **Next notes to write:** as round 126 (fact lists of the 8 slot 3 units after 0158/0159, fresh session, copy of 0141; then blinds 12/13 on the draft sheet with q23-3 + slot 3 together; readers-12-13; validate/active; code look for typed-answer notes; count by kind and skill when CAT 2025 done; small mends as round 113).
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

- **Round 126:**

**Written:** Fri 18 Dec 2026, 15:06 IST, round 126.

- **Head of `main` last reviewed:** `87e80c1` (0154 merge). 0154 report read whole. **Sound.**
  - Diff from `7e0ab76`: checks/notes/S-test-argument-blind.json (own commit `df3b49f`, alone, first), compare.json, note status draft->validated (1 line), BANK_STATUS 1 line. No code, test, package, protected, past_papers, made change. No secret.
  - Blind 4/4 agree, all sure; matches my own blind read of round 125.
  - Ran (main 87e80c1, load ~8.4, agent on 0155): types 0; npm test 495 pass; check-notes 0; check-made 0; check.ts 0; check-copy 0; lists --check 0.
- **Queue:** 0155 (running since ~14:55 IST), 0156, 0157, 0158, 0159, 0160, 0161 (0160, 0161 sent this round). Agent not idle.
- **On 0155-0159:** as round 124 / 123 below.
- **On 0160 (sent):** learning note S-judge-summary, draft, shape of 0153; one paragraph (two at most), 120-220 words; routine 5 steps (stem; mark parts claim/support/turn/qualifier; own line; test part by part: drops/adds/twists/too far or not far enough; take). Must differ from S-main-point note (3 paragraphs, central idea). Mistakes from all 69 first-way questions. Check: only note + BANK_STATUS; check-notes 0 (11 notes); read every item answer first; facts true; subjects new (vs 10 notes + made/).
- **On 0161 (sent):** blind of 0160; compare 40 old items unchanged; validated only if all agree sure.
- **Skills still without a note after S-judge-summary:** S-order-sentences (63), S-sentence-links (140), S-odd-sentence (48), S-place-sentence (27). Items not 4-choice MCQ (typed order, odd one, place): check whether check-notes and notes-blind can hold a typed answer before writing them (likely a code note first).
- **Next notes to write:** fact lists of the 8 slot 3 units (after 0158/0159, fresh session, copy of 0141), then blinds 12/13 on the draft sheet (q23-3 + slot 3 together), readers-12-13, validate/active. Code look for typed-answer notes (above). Count by kind and skill when CAT 2025 done. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 125:**

**Written:** Fri 18 Dec 2026, 14:58 IST, round 125.

- **Head of `main` last reviewed:** `7e0ab76` (0153 merge). 0153 report read whole. **Sound.**
  - Diff from `213edd2`: study/notes/S-test-argument.json (new, draft) + BANK_STATUS 1 line. No code, test, package, protected, past_papers, made, checks/ change. No secret.
  - Teacher read: answered all 4 items blind before the answers (ex1, ex2, ex3, try): all 4 agree, each sure. Wrong choices each fail by a pointable reason; right never longest; answer ids all different. Facts (open kitchens praised; hygiene rules; bus bunching and holding timetables) true.
  - Mistakes: 8 items, counts 20/15/14/7/6/4/2/1 as reported; read rule names all 43. Two items shown in no item (the "not weaken" one, "too weak"): allowed.
  - Ran (main 7e0ab76, load ~11, agent on 0154): types 0; npm test 495 pass; check-notes 0; check-made 0; check.ts 0; check-copy 0; lists --check 0.
- **Queue:** 0154 (running since ~14:50 IST), 0155, 0156, 0157, 0158, 0159. Agent not idle.
- **On 0154:** blind reading of S-test-argument; expect 4/4 agree (mine did). Then validate note (as 0116-style) if both sure.
- **On 0155-0159:** as round 124 below.
- **Next notes to write:** S-test-argument validated (after 0154 reads sound); fact lists of the 8 slot 3 units (after 0158/0159, fresh session, copy of 0141), then blinds 12/13 on the draft sheet (q23-3 + slot 3 together), readers-12-13, validate/active. S-judge-summary note + blind. Count by kind and skill when CAT 2025 done. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round (owner's to overrule):** wrong-direction choice keeps fault "twist or reversal"; no eighth fault (for-owner Decided 14:58).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 124:**

**Written:** Fri 18 Dec 2026, 14:50 IST, round 124.

- **Head of `main` last reviewed:** `213edd2` (0152 merge). 0152 report read whole. **Sound.**
  - Diff from `7f0fbcb`: 6 slot 3 briefs (p1-p4, q08, q15), made/RULES.md 1 line (as the note's words), BANK_STATUS 1 line. No code, test, package, protected, past_papers, checks/, made unit change. No secret.
  - By code (~/scratch-varc/r124/cmp.mjs): all 8 briefs same skeleton (every non-prose field, trap parent_choice/fault, counts of features/traps/steps) before and after; kind_of_writing 18/17/18/19 words.
  - Teacher read of every added line: things said by role. Borderline only q15 (summary): its joins/right answer still in its own field's terms (belief, the moment held, its object): judged acceptable (the reasoning is what is kept); 0159 rule 5 tells the maker to stay off that field. q07, q09 left: agree with agent.
  - Ran (main 213edd2, load ~4.4, agent on 0153): types 0; npm test 495 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0153 (running since ~14:37 IST), 0154, 0155, 0156, 0157, 0158, 0159 (0158, 0159 sent this round). Agent not idle.
- **On 0153-0157:** as round 123 / 122 below.
- **On 0158 (sent):** four slot 3 sets made (made-2025-s3-p1-1 +q02-1..q05-1; p2-1 +q10-1..q13-1 (q10 parent_doubt); p3-1 +q17-1..q20-1; p4-1 +q21-1..q24-1), shape made-2025-s2-p4-1; right longest <=1 per set; whole sets only if short of time. Check: diff only 4 sets + BANK_STATUS; check-made 0; subjects far (read each passage), my 5-word search parent->child; sample-read >= 8 questions answer first; made-blind --draft sheet.
- **On 0159 (sent):** four slot 3 standalones (q07-1 odd, q08-1 summary, q09-1 gap, q15-1 summary); shapes s1-q18-2, s2-q17-1, s1-q11-4; right-longest over standalones with choices <=1 (q17-1 may already be 1 -> neither summary longest). Check: as 0158; q15-1 subject off belief/mind.
- **Next notes to write:** fact lists of the 8 slot 3 units (after 0158/0159, fresh session, copy of 0141), then blinds 12/13 on the draft sheet (q23-3 + slot 3 together), readers-12-13, validate/active. S-judge-summary note + blind. Count by kind and skill when CAT 2025 done. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing new (0158/0159 follow standing rules).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 123:**

**Written:** Fri 18 Dec 2026, 14:43 IST, round 123.

- **Head of `main` last reviewed:** `7f0fbcb` (0151 merge). 0151 report read whole. **Sound.**
  - Diff from `9b96e70`: blind-11 (own commit `0cd7582`, 1 file, first), compare-11, readers-10-11, BANK_STATUS 1 line. No code, test, package, protected, past_papers, made change. No secret.
  - readers-10-11: 7 items, all agree; all sure on 6 (q18-1..q21-1, q17-1, q24-1); q23-2 blind 10 not sure, both blinds name gap 2 as rival (sentence brings in "a ... bond" before the line's "the bond"; only "those centuries" rules gap 2 out).
  - Ran (main 7f0fbcb, load ~5.5, agent on 0152): types 0; npm test 495 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0152 (running since ~14:31 IST), 0153, 0154, 0155, 0156, 0157 (0155-0157 sent this round). Agent not idle.
- **On 0152 / 0153 / 0154:** as round 122 below.
- **On 0155 (sent):** validated (supervisor entry note 0155, blinds 10,11) + made-active.ts run for set made-2025-s2-p4-1 (+q18-1..q21-1), q17-1, q24-1. made-active writes owner entry note "0143" (its constant; told to leave it). Check: only 7 files (1 passage.json, 6 metadata.json) + BANK_STATUS; active 12 units after; q23-2 still draft; --dry no change; check-made 0.
- **On 0156 (sent):** q23-2 made again as q23-3: paragraph word for word; only the sentence's words bringing in the bond rewritten to point back to the bond/its loosening, so gap 2 fails on two grounds. Stops if no 0155 line. Check: by code only the sentence differs; old unit out in own commit; my own try in every gap; check-made 0.
- **On 0157 (sent):** fact list of q23-3, fresh session (copy of 0145). Then: two blind readings of draft sheet (blind 12, 13 + readers-12-13), then validate/active q23-3.
- **Skills still without a note after S-test-argument:** as round 122 (S-judge-summary next).
- **Next notes to write:** blinds 12/13 on draft sheet after 0157 (and after slot 3 units if made by then — better to wait and read them together if slot 3 units come soon). Slot 3 units after 0152 merges and reads sound (sets one note, alone one note), fact lists, blind readings. S-judge-summary note + blind. Count by kind and skill when CAT 2025 done. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round (owner's to overrule):** q23-2 made again (q23-3), not read more (for-owner Decided 14:42).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 122:**

**Written:** Fri 18 Dec 2026, 14:31 IST, round 122.

- **Head of `main` last reviewed:** `9b96e70` (0150 merge; 0149 `3d6f48b`). 0149, 0150 reports read whole.
  - Diff from `7d61dc0`: 4 briefs (2025-s3-q07, q08, q09, q15), blind-10 + compare-10 (= `66b491e` by `git diff`, empty), For_the_reader 1 line + heading (sheet field), BANK_STATUS 3 lines. No code, test, package, protected, past_papers, made unit change. No secret.
  - By code: traps on wrong choices only (q07 ans 1, q08 2, q09 1, q15 4), skills = first way; my 5-word search parent->brief 0 hits (4-word: 1 common phrase in q15).
  - Teacher read: same fault as 0148, lighter (q08, q15 name the parent's world most; q07 by role, fine). 0152 covers all eight briefs.
  - Ran (main 9b96e70, load ~9.8, agent on 0151): types 0; npm test 495 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0151 (running since ~14:24 IST), 0152, 0153, 0154 (0153, 0154 sent this round). Agent not idle.
- **On 0151:** as round 120 (blind 11 + readers-10-11; only 3 checks/made files + BANK_STATUS). Then write the validation note (rule 8 + made-active same note, my "validated" review entry on each question) for units record/10/11 agree both sure; q23-2 excluded (10 not sure) -> make again as q23-3.
- **On 0152:** as round 121 below.
- **On 0153 (sent):** learning note S-test-argument, draft, shape of 0112, routine 5 steps (stem; claim+reason; gap; test choices / deny for assumption; take). Items: adds, takes, taken-for-granted. Usual mistakes from all 43 questions whose first way uses S-test-argument. Check: only note + BANK_STATUS; check-notes 0 (10 notes); read every item myself, answer first; facts of the world true; subjects new.
- **On 0154 (sent):** blind of 0153's note; compare 36 old items unchanged; validated only if all agree sure.
- **Skills still without a note after S-test-argument:** S-judge-summary (69 first-way uses), S-order-sentences (63), S-sentence-links (140), S-odd-sentence (48), S-place-sentence (27). Their items are not 4-choice MCQ for order/odd/place: check check-notes and notes-blind can hold a typed answer before writing those notes (maybe a code note first). S-judge-summary next (fits MCQ shape).
- **Next notes to write:** validation note after 0151; q23-3; slot 3 units after 0152 merges and reads sound (sets one note, alone one note), fact lists, blind readings; S-judge-summary note + blind. Count by kind and skill when CAT 2025 done. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 121:**

**Written:** Fri 18 Dec 2026, 14:26 IST, round 121.

- **Head of `main` last reviewed:** `7d61dc0` (0148 merge). 0148 report read whole.
  - Diff from `7eff152`: 4 briefs (2025-s3-p1..p4) + BANK_STATUS 1 line. No code, test, package, protected, past_papers, checks/, made unit change. No secret.
  - By code: traps are on wrong choices only (match our answers), skills = our first way, 4 features / 12 traps each; my 5-word search parent->brief: 0 hits (4-word: 4 common phrases). parent_doubt only on q10 (= not sure).
  - **Fault found (teacher read):** kind_of_writing of p1-p4 25-40 words, names topic/field; features, right answers, traps name things of the parent's world (p3 most, p4, p2, p1). Breaks 0148 rule 3 "never the subject ... thing". Slot 1/2 briefs at 10-20 words, broad field. Code cannot see it. 3-4 of 4 briefs: over one in ten, so slot 3 units do not go on until mended.
  - Ran (main 7d61dc0, load ~7.4, agent on 0149): types 0; npm test 495 pass; check-made 0 (13 units, 19 briefs); check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0149 (running since ~14:13 IST), 0150, 0151, 0152 (sent this round). Agent not idle.
- **On 0149:** check its four briefs for the same fault (expected); 0152 mends them if so.
- **On 0150 / 0151:** as round 120 below.
- **On 0152 (sent):** slot 3 briefs said at the right grain + one made/RULES.md line. Stops if 0149 not on main. Check: diff only slot-3 briefs, RULES.md, BANK_STATUS; by code ids/kinds/skills/knowledge/form/parent_choice/fault/counts unchanged in each brief (compare against 7d61dc0 and 0149's merge); kind_of_writing <= 20 words; read every changed line for things of the parent's world; tests 495 (or a named RULES test).
- **Next notes to write:** the validation note after 0151; q23-2 made again (as round 120). Units from slot 3 briefs only after 0152 merges and reads sound (sets one note, alone one note), fact lists, blind readings. Count by kind and skill when CAT 2025 done. Skill notes: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small mends as round 113; brief 2025-s2-q21 step count small.
- **Lesson:** the brief check sees copied words only; read each brief for subject leakage every time.
- **Decided this round (owner's to overrule):** a brief's kind_of_writing at most 20 words at a broad field's grain; each thing of the parent by its role (0152).
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 120:**

**Written:** Fri 18 Dec 2026, 14:13 IST, round 120.

- **Head of `main` last reviewed:** `7eff152` (unchanged; nothing merged since round 119). 0146, 0147 reports read whole.
  - **0146 not merged, rightly:** with `compare-10.json` in place `tests/for-the-reader.test.ts` fails: the compare's `sheet` field (added by 0142) is not named in `docs/For_the_reader.md`. My miss in checking 0142 (no compare with the field existed then). Branch `origin/work/0146-draft-blind-10` at `66b491e`: read it. blind-10 committed alone first (`24e7d36`, 1 file); diff = blind-10, compare-10, BANK_STATUS 1 line; no secret. Compare: sheet draft, 7 items, 7 agree, 0 differ, 1 not sure = **made-2025-s2-q23-2** (reader saw a case for the gap before; held the answer by the pointer back to a stretch of time).
  - **0147 stopped, rightly** (0146 not on main). Nothing changed.
- **Queue:** 0148 (running since ~14:06 IST), 0149, 0150, 0151 (0150, 0151 sent this round). Agent not idle.
- **On 0148 / 0149:** as round 119 below (briefs of slot 3; 19 then 23 briefs; check each against its parent, 5-word search).
- **On 0150 (sent):** For_the_reader names compare `sheet` (draft/all); merges 0146's branch as it is (own merge commit), proof = test fails after that merge, before the page line. Check: diff vs main only BANK_STATUS, For_the_reader, blind-10, compare-10; `git diff 66b491e -- checks/made/` empty; no test change; tests 495; rule 6 answer (other unnamed fields written by code).
- **On 0151 (sent, = 0147 again):** blind 11 + readers-10-11 --draft. Stop if no 0150 line or made/passages|questions changed after 7eff152 (briefs commits allowed). Check as 0147 was to be checked.
- **q23-2:** reading 10 "not sure", so rule 8 cannot validate it whatever 11 says. After 0151: if 11 is sure and agrees, still not validated. Plan: make it again (q23-3), sharpening what rules out the gap before (the reader's case); then facts, two readings. Validate the rest (set p4-1 + q18-21, q17-1, q24-1) if 10 and 11 both sure and agree — validation + made-active in one note, my "validated" review entry asked for on each question.
- **Next notes to write:** the validation note after 0151; q23-2 again. Then units from slot 3 briefs (sets one note, alone one note), fact lists, blind readings. The count by kind and skill under "Taken in" when CAT 2025 is done (by code). Skill notes: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small mends as round 113; brief 2025-s2-q21 step count (3 vs parent 4) small.
- **Lesson:** when a note adds a field to a file the reader's page covers, the note must add the page line too (the test only sees files that exist).
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 119:**

**Written:** Fri 18 Dec 2026, 14:04 IST, round 119.

- **Head of `main` last reviewed:** `7eff152` (0145 merge; 0144 `8babe23`). **Sound.** 0144, 0145 reports read whole.
  - Diff from `d11225b`: q23-1 out (own commit), q23-2 in; by code q23-2's question/solution/css differ from q23-1 only in the id and the doubted words (question 1 place, solution 2, css 1); metadata: id, note 0144, one review entry, facts (9 claims, 9 true, all kept); BANK_STATUS 2 lines. No package, protected, code, test, brief, past_papers, checks/ change; made-2025-s1-q23-2 not in the diff. No secret.
  - My own try of the sentence in every gap: only gap 3 holds ("those centuries" needs the centuries line; "first gain" before "a second gain"). Agrees with the unit.
  - Ran (main 7eff152, load ~6.6, agent on 0146): types 0; npm test 495 pass; check-made 0 (13 units, 15 briefs); check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0146 (running since ~13:59 IST), 0147, 0148, 0149 (sent this round). Agent not idle.
- **On 0146:** blind 10 of the draft sheet (7 items). Check: compare "sheet":"draft"; only blind-10, compare-10 and BANK_STATUS.
- **On 0147 (sent):** blind 11 + `--readers --draft --blinds 10,11` (readers-10-11.json). Stops if 0146 not on main or draft units changed. Check: only the 3 new checks/made files + BANK_STATUS; read readers-10-11 whole; my own blind of any parting item. Then write the validation note (rule 8 + made-active in the same note) for the units both read sure and agreeing, with my "validated" review entry asked for on each question; remake where readers part.
- **On 0148 (sent):** briefs of 2025-s3-p1..p4. Rule 2 by my code (~/scratch-varc/r119/elig.py): parents p1-p4, alone q07 q08 q09 q15; blocked q01, q16 (solved, listed), q06, q14 (alone, not sure). q10 (in p2) not sure -> parent_doubt expected. Check: each brief against its parent; 5-word search; 19 briefs.
- **On 0149 (sent):** briefs of 2025-s3-q07, q08, q09, q15. Stops if 0148 not on main. Check as 0148; 23 briefs.
- **Next notes to write:** the validation note after 0147 (above). Then units from slot 3 briefs (sets one note, alone one note, made blind to parents), their fact lists, blind readings. The count by kind and skill under "Taken in" when CAT 2025 is done (by code). Skill notes: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small mends as round 113; brief 2025-s2-q21 step count (3 vs parent 4) small.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

## Earlier rounds

- **Round 118:**

**Written:** Fri 18 Dec 2026, 13:56 IST, round 118.

- **Head of `main` last reviewed:** `d11225b` (0143 merge). **Sound.** 0143 report read whole.
  - Diff from `006979b`: check-made.ts (rule 8 allows "active" on validated terms + supervisor "validated" entry on each question + set whole), check-records.ts rule 11 (past record "active" fails), new made-active.ts (read whole: reads check-made's own result; writes only status/version/updated + one owner review entry; --dry), tests +17 (478 -> 495; 3 mended, none removed; no .skip/.only/.todo), made/RULES.md and docs/For_the_reader.md status lines, 29 made files, BANK_STATUS 1 line. No package, protected, past_papers, checks/ change. No secret.
  - By code: 5 passages + 24 questions active (= 9 units, 29 files); every active question has the supervisor "validated" entry and the owner entry last; 1 passage draft (s2-p4-1); past records 566 validated, 76 solved, 0 active. made-active --dry: 0 to change.
  - Ran (main d11225b, load ~6.7, agent on 0144): types 0; npm test 495 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy (scripts/pastpapers/check-copy.ts) 0.
- **Queue:** 0144 (running since ~13:51 IST), 0145, 0146. Agent not idle.
- **On 0144 / 0145 / 0146:** as round 117 below. Note: 0144's unit is made-2025-**s2**-q23-2 (made-2025-s1-q23-2 already exists and is active; check 0144 did not touch it).
- **Next notes to write (when the queue drops to one):** as round 117 below (0147 blind 11 + readers-10-11 --draft; 0148 validation by rule 8 with made-active in the same note; then the count by kind and skill for CAT 2025; then slot 3 briefs; skill notes; small mends).
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.


- **Round 117:**

**Written:** Fri 18 Dec 2026, 13:47 IST, round 117.

- **Head of `main` last reviewed:** `006979b` (0142 merge; 0141 `1e14000`). **Sound.** 0141, 0142 reports read whole.
  - Diff from `922a04c`: 0141: `facts` added to 4 units (set p4-1, q17-1, q23-1, q24-1), by code nothing else in them changed; 0142: made-blind.ts `--draft`, tests +9 (none removed; one import line widened), BANK_STATUS 2 lines. No package, protected, past_papers, checks/ change. No .skip/.only/.todo; no secret.
  - By code: claims 17+1+8+4 = 30, 29 true; q23-1 one "not sure"/"make again" (= report). Draft sheet 7 items (set 1 q1-4 = q18-1..q21-1; alone 1-3 = q17-1, q23-1, q24-1); whole sheet 31; draft sheet prints no id/status.
  - Ran (main 006979b, load ~4.5, agent on 0143): types 0; npm test 478 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0143 (running since ~13:40 IST), 0144, 0145, 0146 (sent this round). Agent not idle.
- **On 0143:** as round 115 below (expect 9 units / 29 files active; only those files + code/tests/RULES/For_the_reader).
- **On 0144 (sent):** q23-1 made again as q23-2: only the opening line's words claiming what "most accounts" do rewritten; sentence, gaps, choices word for word (places by made.ts); solution only where it speaks of those words. Stops if no 0143 line. Check: by code text differs only there; old unit out in its own commit; check-made 0; draft sheet holds q23-2 not q23-1; my own try of the sentence in every gap.
- **On 0145 (sent):** fact list of q23-2, fresh session. Check: claims read whole; no make again left.
- **On 0146 (sent):** blind 10 of the draft sheet (7 items), committed first; compare --draft --blind 10 --note 0146. Stops if no 0145 line or blind-10 exists. Check: compare "sheet":"draft"; only 2 checks/made files.
- **Next notes to write (when the queue drops to one):** 0147: blind 11 of draft sheet + `--readers --draft --blinds 10,11` (writes readers-10-11.json; check it does). 0148: validation by rule 8 of the units both read sure and agreeing, **and made-active in the same note** (owner entry 10 point 3); remake where readers part. Then the count by kind and skill for CAT 2025 so far (by code). Then slot 3 briefs: p1-p4, alone q07 q08 q09 q15 (re-check rule 2 by code first). Skill notes: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small mends as round 113; brief 2025-s2-q21 step count (3 vs parent 4) small.
- **Decided this round (the owner's to overrule):** q23-1 made again, not mended (as 0131). for-owner Decided 13:43.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.


- **Round 116:**

**Written:** Fri 18 Dec 2026, 13:37 IST, round 116.

- **Head of `main` last reviewed:** `922a04c` (0140 merge). **Sound.** 0140 report read whole.
  - Diff from `38a474f`: 4 new draft units (set `made-2025-s2-p4-1` + q18-1..q21-1; alone q17-1, q23-1, q24-1; 29 files) + BANK_STATUS 1 line; docs v1.06 is the planning chat's (`d9a6c3e`). No package, protected, code, test, brief, past_papers, checks/ change. No secret.
  - My blind solve of all 7 first, from question files only: 7 of 7 agree with the unit's answer, each one I was sure of.
  - By code: right longest 0 of 4 in set; q17-1 (summary) right longest, 1 over all counted alone (allowed); all 7 draft, family = parent, note 0140; passage "our own writing", 515 words, no facts yet (0141's job).
  - Parent 2025-s2-p4 (by its subject field): place in literature joined to geography. Child: night's history joined to sciences of darkness. Same frame by the brief, new world; passes. Watch: the child names geography once in passing.
  - Ran (main 922a04c, load ~6.5, agent on 0141): types 0; npm test 469 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
  - Agent noted: brief 2025-s2-q21 gives 3 steps, parent 4; unit given 4. Small; no mend needed now (briefs are made once). Listed as a small mend.
- **Queue:** 0141 (running since ~13:30 IST), 0142, 0143. Agent not idle.
- **On 0141 / 0142 / 0143:** as rounds 113 and 115 below. For 0141: read the 4 fact lists whole; my own facts read of the 4 units found nothing false (villein/serfdom, sand kinds, light and moths/birds).
- **Next notes to write (when the queue drops to one):** as round 115 below.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.

- **Round 115:**

**Written:** Fri 18 Dec 2026, 13:33 IST, round 115.

- **Head of `main` last reviewed:** `38a474f` (0139 merge). Since then only `d9a6c3e`, the planning chat's docs v1.06 (design copy: past VARC held; validated made unit fit to show). Not a merge of the agent's; read, nothing to check.
- **Owner entry 10 (1:22 pm, "Yes only our sets are shown") taken in:** past units held (never "active"); validated made units -> "active" by a program; check changes; from now a unit is marked active in the same step it is validated. Then CAT 2025 sets, then 2024, back by year; notes for skills without one; a count by code under "Taken in" after each paper (active sets and alone questions by kind and skill; under three made for first). For_the_reader page for made units: one note after CAT 2025 sets (it exists already, docs/For_the_reader.md; 0143 brings status lines in line).
- **Queue:** 0140 (running since ~13:10 IST), 0141, 0142, 0143 (sent this round). Agent not idle.
- **On 0140 / 0141 / 0142:** as round 113 below.
- **On 0143 (sent):** made-active.ts marks validated units active (status, version+1, updated, review entry by "owner", note 0143); check-made rule 8 allows active only with rule-8 terms + supervisor review entry ("validated...") on each question + own-writing source + set whole; check-records fails a past record active (0 today); tests a-o first, the "active always fails" test mended not removed; RULES.md lines 80/81/87/94 and For_the_reader lines 45/235 in line. Expect 9 units (29 files) active. Check: only rule 9's files; diff of the 29 files = status/version/updated + one review entry (by code); no blind/compare/facts change; made-active --dry no change after; draft sheet excludes active.
- **Next notes to write (when the queue drops to one):** blind 10 of draft sheet (alone, committed first), blind 11 + readers-10-11 --draft (use 0142's CLI); then validation by rule 8 **and made-active in the same note** (or remake where readers part). Then the count by kind and skill for CAT 2025 so far (by code, read only; maybe a small script) to see which kinds/skills have under three. Then slot 3 briefs: p1-p4, alone q07 q08 q09 q15 (re-check rule 2 by code first). Skill notes: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small mends as round 113.
- **Decided this round (the owner's to overrule):** "supervisor's read on record" = review entry by supervisor beginning "validated" on each question; "validated" stays allowed, the program prints and fails on one it cannot mark. for-owner Decided 13:32; Taken in 13:32; Open past-VARC question moved to Answered.
- **Findings, person list, open with owner:** as round 93 below. Open: teacher for person list only.


- **Round 114:**

**Written:** Fri 18 Dec 2026, 13:16 IST, round 114.

- **Head of `main` last reviewed:** `38a474f` (0139 merge). **Sound.** 0139 report read whole.
  - Diff from `c683dc8`: 4 new briefs (`made/briefs/2025-s2-p4`, `-q17`, `-q23`, `-q24`, all draft) + BANK_STATUS 1 line. No package, protected, code, test, past_papers, checks/, made unit change. No secret.
  - Read each brief against its parent (passage p4 + q18-q21; q17; q23; q24): subject, frames, right answers, trap-to-choice mapping all right. My 5-word search brief vs parent text (~/scratch-varc/r114/runs.py): 0 runs in all 5 slot-2 briefs.
  - Ran (main 38a474f, load ~4.4, agent on 0140): types 0; npm test 469 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0140 (running since ~13:10 IST), 0141, 0142 (sent r113). Agent not idle.
- **On 0140 / 0141 / 0142:** as round 113 below.
- **Next notes to write (when the queue drops to one):** as round 113 below: blind 10 of draft sheet (alone, committed first), blind 11 + readers-10-11 --draft (use 0142's actual CLI); then validation by rule 8 (or remake where readers part). Then slot 3 briefs: p1-p4, alone q07 q08 q09 q15 (re-check rule 2 by code first). Skill notes: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small mends as round 113.
- **Decided this round:** nothing.
- **Findings, person list, open with owner:** as round 93 below. Open: past VARC held for own section; teacher for person list.

- **Round 113:**

**Written:** Fri 18 Dec 2026, 13:09 IST, round 113.

- **Head of `main` last reviewed:** `c683dc8` (0138 merge `c830637` + Planning chat's docs v1.05 `8114bd2` merged in; 0137 `19f19db`). **Sound.** 0137, 0138 reports read whole.
  - Diff from `750d9e0`: check-made.ts (rule 14 source must be "our own writing"; rule 6 all-tie not counted), tests +9 (5 of 0137, 4 of 0138), made_made_up.ts gains source on fixture passage, made/RULES.md (three kinds; line 55), BANK_STATUS 2 lines, docs v1.05 (planning chat's). No package, protected, past_papers, checks/, made unit change. No .skip/.only/.todo; no secret.
  - By code: 5 made passages all source "our own writing"; all-tie questions exactly q11-4 [2,2,2,2], q15-2 [1,1,1,1] (= report).
  - Ran (main c683dc8, load ~6.9, agent on 0139 briefs): types 0; npm test 469 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Owner entry 9 (1:01 pm) taken in:** kinds 2, 3 shut (0137 stays); two fresh readings per new unit enough -> 0142 draft sheet; go on a slot a batch, notes for skills without one.
- **Queue:** 0139 (running since ~13:04 IST), 0140, 0141, 0142 (sent this round). Agent not idle.
- **On 0139:** as round 112 below.
- **On 0140 (sent):** make set made-2025-s2-p4-1 (q18-1..q21-1) + alone q17-1 (summary), q23-1 (gap), q24-1 (order) from briefs, blind to parents; kind 1; note 0140; draft, no facts. Stops if no 0139 line/briefs. Carries my answer to 0138's ask (q15-2 rightly not counted). Check: only new units + BANK_STATUS; check-made 0; right-longest <=1 in set and over all alone (today 0 counted); subjects new by code; answer my blind of all 7 from the draft sheet first; no answer in commits/report.
- **On 0141 (sent):** fact lists of the 4 units, fresh session; make again where a doubted claim touches a question. Stops if no 0140 line. Check: claims read whole myself; any "make again" -> remake note.
- **On 0142 (sent):** made-blind.ts `--draft` on sheet/compare/readers; compare gains "sheet": "draft"/"all"; rule 8 still finds readings by id (test); tests first; no checks/ or made change. Stops if no 0141 line. Check: no old test changed; draft sheet 7 items; no id/status on sheet.
- **Next notes to write:** blind 10 of draft sheet (alone, committed first) and blind 11 + readers-10-11 --draft; then validation by rule 8 (or remake where readers part). Then slot 3 briefs: p1-p4, alone q07 q08 q09 q15 (re-check rule 2 by code first). Notes for skills without one (entry 9/7): M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line; a "too weak" example for S-eliminate (S-eliminate.json lines 11, 22 and S-main-point.json line 34 say "six"). Write the next when the queue drops to one.
- **Decided this round (the owner's to overrule):** one-word all-tie choices rightly not counted (q15-2); blind readings of draft units only from 0142. for-owner Decided 13:08.
- **Findings, person list, open with owner:** as round 93 below. Open: past VARC held for own section; teacher for person list. Kinds 2/3 shut by entry 9 (no longer open).

- **Round 112:**

**Written:** Fri 18 Dec 2026, 12:59 IST, round 112.

- **Head of `main` last reviewed:** `750d9e0` (0136 merge; 0135 `06c9570`; 0134 `5224735` report now read). **Sound.** 0134, 0135, 0136 reports read whole.
  - Diff from `5224735`: 0135: 4 passage.json + 16 metadata.json (status validated, version +1, one review entry "by supervisor, note 0135", blinds 7,8,9 / 8,9); 0136: check-notes.ts (HABIT_FAULTS six, FAULTS = six + "too weak"; rule 12 uses HABIT_FAULTS; messages "seven"), check-made.ts (2 message lines), tests +4 and 1 mended (message only, same failure: "too dull"), knowledge.md K-choice-faults line, RULES.md line 52; BANK_STATUS 2 lines. No package, protected, past_papers, checks/ change. No .skip/.only/.todo; no secret.
  - By code: made files validated 29 (9 units), draft 0. compare-7/8/9 on the 16 questions of 0135: 12/12 (7 has no s2-p1-5), 16/16, 16/16 agree and sure.
  - Ran (main 750d9e0, load ~3.4, agent on 0137): types 0; npm test 460 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0137 (running since ~12:57 IST), 0138 (sent), 0139 (sent). Agent not idle.
- **On 0137:** check-made: passage `source` must be exactly "our own writing"; else fails; tests first; RULES.md line 26 -> three kinds + "no real essay's run of argument". No record change. Check: all 5 passages pass; no record changed; test count up from 460.
- **On 0138 (sent):** rule 6 of check-made: a question whose choices all have the same word count is not counted "right longest" (q11-4, gap); part tie still counts. Tests a-d first (d passes before). RULES.md line 55 one clause. check-notes not changed. Stops if no 0137 line. Check: only check-made.ts, its test, RULES line, BANK_STATUS; count up; report names ids no longer counted (expect q11-4).
- **On 0139 (sent):** briefs of 2025-s2-p4, q17, q23, q24 (shape 0113); blocked by rule 2 (checked by code, ~/scratch-varc/r97-parents.py . "re-solved after the key was read"): sets p2 (q09), p3 (q15); alone q05, q06, q07, q12, q22. Stops if no 0138 line. Check: 15 briefs; check-made 0; read each brief against its parent (subject, names, frames; my five-word search); parent_doubt where not sure (p4: none expected; q13 notsure is p3).
- **Next notes to write:** make slot 2 units from 0139's briefs (fresh session, never opens a parent; ids -1 if first; facts in their own note; blinds of whole sheet after). Then slot 3 briefs: p1-p4, alone q07 q08 q09 q15 (re-check rule 2 by code first). Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line; a "too weak" example for S-eliminate (0136 report suggests; S-eliminate.json lines 11, 22 and S-main-point.json line 34 say "six"). Write the next when the queue drops to one.
- **Decided this round:** nothing new (0138 carries round 103's decision, already in for-owner).
- **Findings, person list, open with owner:** as round 93 below. Open: past VARC held for own section; teacher for person list; kind-2 site; kind-3 hold.

- **Round 111:**

**Written:** Fri 18 Dec 2026, 12:52 IST, round 111.

- **Head of `main` last reviewed:** `5224735` (0134 merge `2d21a76`; 0133 `f09b2d7`). **Sound.** 0133 report read whole; 0134 report not yet in (status still "working on 0134" at 12:44 IST, but merged): read it next round.
  - Diff from `212c5d5`: blind-8, compare-8, blind-9, compare-9, readers-8-9 (only new files in checks/made), BANK_STATUS 2 lines (counts only), docs/What_the_design_says.md by the Planning chat (`3031ed0`, `ba54458`, v1.04; the agent merged origin/main). Blind commits alone first (`66d9979`, `fd3ebb6`). No package, protected, code, test, made, past_papers change.
  - By code (inline python): blind-8/9 24 items, 24 sure; compare items = blind answers = made solution.json answers, 0 mismatch each; readers-8-9 totals 24/24/0/0.
  - Ran (main 5224735, load ~4.5, agent between notes): types 0; npm test 456 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Owner entry 8 (12:47) taken in:** "too weak" = 7th fault (0136); made passage kinds 1/2/3, only kind 1 now (0137); nothing fetched. Kind 2 waits for a named site; kind 3 held.
- **Queue:** 0135 (validation, sent r110), 0136, 0137 (sent). Agent not idle.
- **On 0135:** as round 110 below.
- **On 0136 (sent):** "too weak" added last to FAULTS; habit rule 12 keeps the six (HABIT_FAULTS); "six" messages -> seven; tests a-d first (d passes before); knowledge.md K-choice-faults line, RULES.md line 52. Stops if no 0135 line. Check: no note/made/record changed; S-eliminate still passes; test count up; no test loosened.
- **On 0137 (sent):** check-made: passage `source` must be exactly "our own writing"; else fails (kind 2 waits, kind 3 held); tests first; RULES.md line 26 replaced by the three kinds + "no real essay's run of argument". No record change. Stops if no 0136 line. Check: all 5 passages pass; no record changed.
- **Decided this round (the owner's to overrule):** habit keeps six; non-kind-1 passages fail the check until a site is named. for-owner Decided 12:51.
- **Next notes to write:** the small gap-longest mend. Then slot 2 briefs: p1 (exists; made), p4, alone q17 q23 q24 only (list the blocked in the note). Then slot 3: p1-p4, alone q07 q08 q09 q15. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line; maybe a "too weak" example for S-read-tone/S-eliminate later. Write the next when the queue drops to two (when 0136 starts).
- **Findings, person list, open with owner:** as round 93 below, less "too weak" (answered). Open: past VARC held for own section; teacher for person list; kind-2 site; kind-3 hold.

- **Round 110:**
**Written:** Fri 18 Dec 2026, 12:44 IST, round 110.

- **Head of `main` last reviewed:** `212c5d5` (0132; 0131 `cbac424`). **Sound.** Both reports read whole.
  - Diff from `294c7ea`: s2-p1-4 out (own commit `4d93eb3` first), s2-p1-5 in; 0132 changed only `facts` (by code); BANK_STATUS 2 lines (counts only). No package, protected, code, test, checks/, past_papers change. No secret; no answer in commits.
  - By code (~/scratch-varc/r110/cmp.py, cmp2.py): passage only 2 of 32 sentences differ; q01/q03/q04 stem + choice texts same (ids reordered), q02-5 new stem, 3 choices kept, right kept. `run` para 4 outline rewritten (accepted; Decided 12:43).
  - My blind answer to q02-5 first: equals record, sure. Facts 35/35 true, I agree.
  - Ran (main 212c5d5, load ~1.6, agent on 0133): types 0; npm test 456 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0133 (running since ~12:39 IST), 0134, 0135 (sent). Agent not idle.
- **On 0133 / 0134:** as round 109 below.
- **On 0135 (sent):** set p2-2, p3-2, p4-2, s2-p1-5 "validated" where check-made rule 8 holds; stops if 0134 not on main; no code. Check: only status/version/updated/review changed (by code); review names blinds 7,8 (p2/p3/p4) and 8,9 (s2-p1-5); any set left draft named with blind and question; 5 earlier validated untouched.
- **Next notes to write:** the small gap-longest mend. Then slot 2 briefs: p1 (exists; made), p4, alone q17 q23 q24 only (list the blocked in the note). Then slot 3: p1-p4, alone q07 q08 q09 q15. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line. Write the next when the queue drops to two (i.e. when 0134 starts).
- **Findings, person list, open with owner:** as round 93 below (unchanged).


- **Round 109:**

**Written:** Fri 18 Dec 2026, 12:36 IST, round 109.

- **Head of `main` last reviewed:** `294c7ea` (0130; 0129 `a564ec4`). **Sound.** Both reports read whole.
  - Diff from `ad6f9ec`: p4-2 passage.json (only 5 "Supposed:" claims of q23-2 out + version 2->3, by code ~/scratch-varc/r109/cmp.py; other 23 claims same, same order), RULES.md 1 line (0129 ruling, as asked), blind-7.json (own commit `e3bfc4a`, alone, first), compare-7.json, BANK_STATUS 2 lines (counts only). No package, protected, code, test, past_papers change. No .skip/.only/.todo; no secret; no answer in commits.
  - Blind 7: 24/24 agree, all sure (blind file = compare = record, by code). The 16 questions of the 4 remade sets agree, sure (first blind for each).
  - Ran (main 294c7ea, load ~1.3, agent on 0131): types 0; npm test 456 pass; check-made 0 (no unit listed make again now except s2-p1-4, which 0131 replaces); check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Found:** `readersMade` (made-blind.ts:208) demands each compare's items equal the sheet now. After 0131 swaps s2-p1-4 -> s2-p1-5, compare-7 no longer fits the sheet, so `--readers --blinds 7,8` would fail. So: 0133 is blind 8 alone; 0134 is blind 9 + readers-8-9 (one sheet). Validation by rule 8 reads blind files per id, so p2-2, p3-2, p4-2 have 2 blinds after 0133 (7 and 8); s2-p1-5 after 0134 (8 and 9).
- **Queue:** 0131 (running since ~12:31 IST), 0132, 0133 (sent), 0134 (sent). Agent not idle.
- **On 0131 / 0132:** as round 108 below.
- **On 0133 (sent):** blind 8 of whole sheet (24 items expected: sets p1-3, p2-2, p3-2, p4-2, s2-p1-5, alone q11-4, q16-3, q18-2, q19-4); stops if no 0132 line; no readers. Check: blind commit alone first; only 2 new files in checks/made; my blind answers to s2-p1-5's 4 questions from the sheet first.
- **On 0134 (sent):** blind 9 + readers-8-9; stops if 0133 not on main or made/ changed since. Check: blind commit first; 3 new files only; readers totals by code against blind-8/9.
- **Next notes to write:** validation run by 0125's rule after 0134 (expect p2-2, p3-2, p4-2, s2-p1-5 if blinds sure; check-made decides). Then the small gap-longest mend. Then slot 2 briefs: p1 (exists; made), p4, alone q17 q23 q24 only (list the blocked in the note). Then slot 3: p1-p4, alone q07 q08 q09 q15. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line.
- **Findings, person list, open with owner:** as round 93 below (unchanged).


- **Round 108:**

**Written:** Fri 18 Dec 2026, 12:28 IST, round 108.

- **Head of `main` last reviewed:** `ad6f9ec` (0128; 0127 `a39b240`). **Sound.** Both reports read whole.
  - Diff from `7f78e3d`: old sets p3-1, s2-p1-3 out (own commit `5574b0e` first), p3-2, s2-p1-4 in, RULES.md 1 line (0127 ruling), facts of both (only key `facts` changed in 0128, by code), BANK_STATUS 2 lines (counts only). No package, protected, code, test, checks/, past_papers change. No .skip/.only/.todo; no secret; no answer in commits.
  - By code (~/scratch-varc/r108/same.py, same2.py): both passages same as old (only id, note, questions, facts differ). q12, q14, q15, s2-q02..04: stem + 4 choices same. q13-2: stem + 4 choices new. s2-q01-4: stem new, 3 of 4 choices kept, 1 new.
  - My blind answers from the sheet (~/scratch-varc/r108/sheet.txt, sets 3 and 5) first: 3,2,2,4 / 1,1,3,2. All 8 equal the report's table, all sure.
  - Facts read whole myself (16 + 30): true ones true by my knowledge (Gabo 1920 manifesto, Moore truth to material, Indian pipe blackens, heath family). I agree with the 2 doubted (scales "built for nothing", "cannot be helped").
  - Ran (main ad6f9ec, load ~1.6, agent on 0129): types 0; npm test 456 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0129 (running since ~12:24 IST), 0130, 0131 (sent), 0132 (sent). Agent not idle.
- **On 0129 / 0130:** as round 107 below. Note 0130's blind 7 still reads s2-p1-4 (to be replaced by 0131): those 4 items are wasted; fine.
- **On 0131 (sent):** s2-p1-4 -> s2-p1-5 (s2-q01-05-5); stops if no 0130 line; passage word for word except the 2 doubted sentences of para 4 (hedged); q02-5 afresh; q01, q03, q04 kept word for word (stop if one rests on the doubted lines); no RULES change; no facts; checks/made not opened. Check: passage diff by code only 2 sentences; my blind answer to q02-5 first; the new lines claim nothing doubtful.
- **On 0132 (sent):** fact list of s2-p1-5, fresh session. Read every not-true claim and the 2 new lines myself.
- **Decided this round (the owner's to overrule):** s2-p1-4 made again around its two doubted lines (0128's ask). for-owner Decided 12:27.
- **Next notes to write:** blind 8 + readers-7-8 (`--readers --blinds 7,8`) after 0132 is queued/started (s2-p1-5 then gets its first blind in 8; it needs a 9th, or blind 9 of the whole sheet). Then validation run by 0125's rule (expect p2-2, p4-2, p3-2 if blinds 7/8 sure). Then the small gap-longest mend. Then slot 2 briefs: p1 (exists; made), p4, alone q17 q23 q24 only (list the blocked in the note). Then slot 3: p1-p4, alone q07 q08 q09 q15. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line.
- **Findings, person list, open with owner:** as round 93 below (unchanged).


- **Round 107:**

**Written:** Fri 18 Dec 2026, 12:21 IST, round 107.

- **Head of `main` last reviewed:** `7f78e3d` (0126; 0125 `14cbb2a`). **Sound.** Both reports read whole.
  - Diff from `2ed2b76`: check-made.ts rule 8 (validated by rule), tests +11 (445 -> 456; tests commit `0db9482` before code `b6fbcf5`), 8 question metadata + p1-3 passage set validated (only status, version, a supervisor review entry: by code), RULES.md (rule 8 lines replace line 74), For_the_reader 1 para, p2-2/p4-2 facts (p4-2: one word cut, wc 570->569, v2), BANK_STATUS 2 lines. No package, protected, past_papers, checks/, config, study change. No .skip/.only/.todo, no test removed. No secret, no answer in commits.
  - Read check-made.ts change whole: reads blind files themselves, set whole, active fails. Sound.
  - Facts: all 15 of p2-2 and all 28 of p4-2 read myself; the true ones true by my knowledge (Quebec 1989, Sept 2017 X flares, flare classes, retention research).
  - Ran (main 7f78e3d, load ~1.1, agent on 0127): types 0; npm test 456 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
  - 0125 asked to confirm its reading of "the compare's id must still match" (label fits the question's place; compare names its blind, holds id once; answers equal blind file and record): **confirmed**, in this state; no note needed.
- **Queue:** 0127 (running since ~12:15 IST), 0128, 0129 (sent), 0130 (sent). Agent not idle.
- **On 0127 / 0128:** as round 106 below.
- **On 0129 (sent):** take the 5 "Supposed:" claims of q23-2's choices off p4-2's list (3 make again + 2 true); stops if no 0128 line or no 0127 RULES line; one RULES line (assumption choices not listed); version +1. Check by code: only those 5 claims, version, updated changed; check-made no longer prints p4-2 make again.
- **On 0130 (sent):** blind 7 of whole sheet (24 items expected: sets p1-3, p2-2, p3-2, p4-2, s2-p1-4, alone q11-4, q16-3, q18-2, q19-4); stops if no 0129 line; blind-7.json alone first, compare-7. Check: blind commit alone first; only 2 new files in checks/made; my own answers for the new q13-2 (p3-2) and s2-q01-4 first.
- **Decided this round (the owner's to overrule):** assumption-question choices are not on the fact list unless one states a general claim or a named fact (0126's ask). for-owner Decided 12:20.
- **Next notes to write:** blind 8 + readers-7-8 (`--readers --blinds 7,8`) after 0130 (write when 0130 starts). Then validation run by 0125's rule (the check finds who passes; expect p2-2, p4-2, p3-2, s2-p1-4 if blinds 7/8 sure). Then the small gap-longest mend. Then slot 2 briefs: p1 (exists; made), p4, alone q17 q23 q24 only (list the blocked in the note). Then slot 3: p1-p4, alone q07 q08 q09 q15. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line.
- **Findings, person list, open with owner:** as round 93 below (unchanged).

- **Round 106:**

**Written:** Fri 18 Dec 2026, 12:12 IST, round 106.

- **Head of `main` last reviewed:** `2ed2b76` (0124). **Sound.** Report read whole.
  - Diff from `9cb6e9b`: p2-1, p4-1 sets out (own commit `5576d35` first), p2-2 (q06-09-2), p4-2 (q20-23-2) in, BANK_STATUS 1 line (counts only). Only made/ and BANK_STATUS. No package, protected, code, test, RULES, checks, past_papers change. No secret, no answer in commits.
  - By code (~/scratch-varc/r106/same.py, same2.py): both passage texts same as -1 (only id, note, questions, facts keys differ; facts dropped as rule 6). q06, q07, q09, q20, q21: stem + all 4 choices same. q08, q22: stem and 4 choices new. q23: stem same, 1 choice kept (right), 3 new.
  - My blind answers from the sheet (~/scratch-varc/r106/sheet.txt, sets 2 and 4) first: 1,3,4,2 / 1,4,3,4. All 8 equal the report, all sure.
  - Read new choices: q08-2 c3 ("may be left out by older classmates") true as "may"; q22-2 c4 (small flares outnumber large) true; c2 is the pictured town. q23-2: right choice kept, wrong 1-2 are negations, 3 a trust claim: no giveaway I can see; watch blinds 7/8.
  - Ran (main 2ed2b76, load ~2.1, agent on 0125): types 0; npm test 445 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0. No .skip/.only/.todo.
- **Queue:** 0125 (running since ~12:03 IST), 0126, 0127 (sent), 0128 (sent). Agent not idle.
- **On 0125 / 0126:** as round 105 below.
- **On 0127 (sent):** p3-1 -> p3-2 (q12-15-2), s2-p1-3 -> s2-p1-4 (s2-q01-04-4); stops if no 0126 line in BANK_STATUS; passages + other questions word for word; q13-2 and s2-q01-4 afresh, doubted choice (q13 c1; s2-q01 c2) not back; may read blind-5/6 whys; one RULES line (rule-4 ruling below); no facts. Check: passage same by code, only the 2 questions new, RULES 1 line, my blind answers first.
- **On 0128 (sent):** fact lists of p3-2, s2-p1-4; fresh session; old sets not opened. Read every not-true claim and a sample.
- **Decided this round (the owner's to overrule):** a wrong choice speaking only of the passage's made-up case is not listed unless it also states a general claim of the world (0124's ask). for-owner Decided 12:10.
- **Next notes to write:** blind 7, 8 (whole sheet; blind-7/8, compare-7/8, readers-7-8) after 0128. Then validation run by 0125's rule (whatever passes). Then the small gap-longest mend. Then slot 2 briefs: p1 (exists; made), p4, alone q17 q23 q24 only (list the blocked in the note). Then slot 3: p1-p4, alone q07 q08 q09 q15. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line. Write blind 7 when the queue drops to two.
- **Findings, person list, open with owner:** as round 93 below (unchanged).


- **Round 105:**

**Written:** Fri 18 Dec 2026, 12:03 IST, round 105.

- **Head of `main` last reviewed:** `9cb6e9b` (0123). **Sound.** 0122 report read whole too.
  - Diff from `8d007e3`: blind-6.json (own commit `ccd5566`, alone, first), compare-6.json, readers-5-6.json, BANK_STATUS 1 line (counts only, no answer). readers.json, readers-3-4.json unchanged. No package, protected, code, test, made, past_papers change.
  - By code (~inline python): readers-5-6 totals 24 / 22 agree+sure / 0 part / 2 not sure; blind-5 and blind-6 files match it item by item. Not sure: q13-1 (blind 5 only), s2-q01-3 (both).
  - Ran (main 9cb6e9b, load ~0.7, agent on 0124): types 0; npm test 445 pass; check-made 0; check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Queue:** 0124 (running since ~11:56 IST), 0125 (validation by rule, sent), 0126 (fact lists of p2-2, p4-2, sent). Agent not idle.
- **On 0124:** as round 104 below.
- **On 0125:** stops if 0124 not on main. Tests first (a-g), check-made rule 8 changed: validated only if fact list has no doubted kept/make-again claim, >=2 blinds per question, all agree + sure, read from blind files (edited compare fails), set whole; active still fails. Expect validated: set p1-3 (q02-05-3), q11-4, q16-3, q18-2, q19-4. Draft: p3-1, s2-p1-3, p2-2, p4-2. Review entry by "supervisor" (may add to allowed values). RULES.md line 74 replaced; For_the_reader 1 line. Check: no made text/answer/facts changed (diff by code: only status, version, updated, review); test count up; no loosened test.
- **On 0126:** stops if 0124 not on main; fresh session, -1 sets and history not opened; choices judged by round-104 ruling; only facts (+ allowed text) and BANK_STATUS. Read every not-true claim and a sample myself.
- **Decided this round (the owner's to overrule):** the rule for "validated" on a made unit (above). for-owner Decided 12:02.
- **Next notes to write:** blind 7, 8 (whole sheet) after 0126. Then make again q13 of p3-1 (as p3-2) and q01 of s2-p1-3 (as s2-p1-4): only the question with the not-sure, its rival choice made plainly wrong; then their facts + 2 blinds (can ride in blind 7/8 if made first: consider sending the make-again before blind 7). Then the small gap-longest mend. Then slot 2 briefs: p1 (exists; made), p4, alone q17 q23 q24 only (list the blocked in the note). Then slot 3: p1-p4, alone q07 q08 q09 q15. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line.
- **Findings, person list, open with owner:** as round 93 below (unchanged).


- **Round 104:**

**Written:** Fri 18 Dec 2026, 11:55 IST, round 104.

- **Head of `main` last reviewed:** `8d007e3` (0122; 0121 `00cb97c` too). **Sound.**
  - Diff from `33f2b65`: facts lists only in the 8 new units (by code: only key `facts` changed in each), blind-5.json (own commit `1ddafe5`, alone, first), compare-5.json, BANK_STATUS 2 lines. No package, protected, code, test, checks code, brief, RULES, past_papers change. No answer in commits or BANK_STATUS. No secret, no address.
  - 0121: 93 claims, 91 true, 1 not sure (p2-1, q08-1 wrong choice), 1 false (p4-1, q22-1 choice 2): both "make again". Sample (every 9th claim, 10): all true by my knowledge.
  - 0122 (report not yet in my mailbox copy; read from main): blind 5: 24/24 agree, 2 not sure (q13-1 of p3-1; s2-q01-3, my weak point of round 102).
  - Ran (main 8d007e3, load ~2.9, agent on 0123): types 0; npm test 445 pass; check-made 0 (prints p2-1, p4-1 make again); check-notes 0; check.ts 0; check-copy 0; lists --check 0. No .skip/.only/.todo.
- **Queue:** 0123 (running since ~11:48 IST), 0124 (sent this round). Agent not idle.
- **On 0124 (sent):** p2-1 -> p2-2 (q06-09-2), p4-1 -> p4-2 (q20-23-2); stops if 0123 not on main; passages may be kept word for word; q08-2's faulty wrong choice replaced; q22-2 old choices 2 and 4 both replaced; every other wrong choice of both sets read again for world-false suppositions; right choice place may move with ids; longest <=1 per set; no facts yet. Check: passages same as -1 (or reason), only the named choices + any rule-4 finds changed, my own blind answers to the 8 from the sheet first.
- **Decided this round (the owner's to overrule):** a wrong choice may not suppose a finding against a known fact of the world even with no named event (0121's ask on q22-1 choice 4).
- **On 0123:** read its report whole; check readers-5-6.json, readers.json and readers-3-4.json unchanged; blind-6 commit alone first. Then validation note for the 6 sound new units (p1-3, p3-1, s2-p1-3, q11-4, q16-3, q19-4): validated only if facts with none doubted, record + blind 5 + blind 6 agree and both sure; the rest listed (q13-1 of p3-1 and s2-q01-3 were not sure in blind 5, so p3-1 and s2-p1-3 stay draft and are listed).
- **Next notes to write:** validation (above) after 0123's read. Then fact list of p2-2, p4-2 (after 0124), then blind 7, 8 of them (whole sheet). Then the small gap-longest mend. Then slot 2 briefs: p1 (exists; made), p4, alone q17 q23 q24 only (list the blocked in the note). Then slot 3: p1-p4, alone q07 q08 q09 q15. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line.
- **Findings, person list, open with owner:** as round 93 below (unchanged).


- **Round 103:**

**Written:** Fri 18 Dec 2026, 11:48 IST, round 103.

- **Head of `main` last reviewed:** `33f2b65` (0120). **Sound.**
  - Diff from `3ed11b6`: q11-3, q16-2, q19-3 out (own commit `d29f709` first), q11-4, q16-3, q19-4 in (draft, v1, note 0120, no facts), BANK_STATUS 1 line. No package, protected, code, test, checks, brief, config, RULES, past_papers change. No answer in commits or BANK_STATUS. No secret.
  - My blind answers from the sheet (~/scratch-varc/r103/sheet.txt, alone 1, 2, 4) first: 3 (gap 1), 2, 3241. All 3 equal the records, all sure.
  - Facts read myself: barn raisings by neighbours in 1800s North America, some Amish still hold them, the proverb is old; hair cells in the inner ear with bristle tufts, temporary strain recovers, mammals never replace them, birds can: true. q16-3 choice 3 (cells in the ear canal) is false but is why it is wrong: allowed (round 98 ruling). q19-4 has no real name.
  - Ran (main 33f2b65, load ~1.5, agent on 0121): types 0; npm test 445 pass; check-made 0 (8 units without facts, as expected until 0121); check-notes 0; check.ts 0; check-copy 0; lists --check 0; made-blind runs.
- **Queue:** 0121 (running since ~11:42 IST), 0122, 0123 (sent this round). Agent not idle.
- **On 0123 (sent):** blind 6, whole sheet; stops if 0122 not on main (by ls-tree and BANK_STATUS line); readers-5-6 by existing code (readersFileOf is generic); readers.json and readers-3-4.json unchanged; nothing validated (validation a note of its own after my read).
- **On 0121 / 0122:** as round 102 and 101 below.
- **Decided this round (the owner's to overrule):** a gap question (choices are labels) does not count in "right choice longest"; mend check-made by a small note later (find where the count is made; a test first).
- **Next notes to write:** validation of the 8 new units after 0123 (validated only if facts listed with none doubted, record + blind 5 + blind 6 agree and both sure; the rest listed). Then any make-again the facts or blinds raise. Then the small gap-longest mend. Then slot 2 briefs: p1 (exists; made), p4, alone q17 q23 q24 only (list the blocked in the note). Then slot 3: p1-p4, alone q07 q08 q09 q15. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line.
- **Findings, person list, open with owner:** as round 93 below (unchanged).


- **Round 102:**

**Written:** Fri 18 Dec 2026, 11:50 IST, round 102.

- **Head of `main` last reviewed:** `3ed11b6` (0119). **Sound.**
  - Diff from `3346ed8`: the two -2 sets out (own commit first), made-2025-s1-p1-3 (q02-q05-3) and made-2025-s2-p1-3 (q01-q04-3) in, made/RULES.md (2 lines edited, 2 added: the rulings of round 98; read whole, sound), BANK_STATUS 1 line. No package, protected, code, test, checks, brief, config, past_papers change. No answer in commits or BANK_STATUS.
  - My blind answers from the sheet (~/scratch-varc/r102/sheet.txt, sets 1 and 5) first: 2,3,2,2 / 1,4,1,2. All 8 equal the report, all sure. Right choice longest in none.
  - Facts read myself: Newton to Parliament 1714 (watch hard: motion, heat, damp), almanac from the 1760s with home computers paid by piece and each sheet worked twice, Harrison a self-taught Yorkshire carpenter ~40 years on sea clocks, longitude a byword beside perpetual motion, "mystery" = craft: true. Ghost plant: no chlorophyll, fungus joined to tree roots, heath family with blueberries and rhododendrons, dust seeds, scale leaves, blackens when picked: true. Crosses and the compound are suppositions (0121 judges them).
  - Weak point, not a fault: set 5 q1 (s2-q01-3): choice 2 (where it grows) is also arguably not an adaptation; I chose 1 (about other plants), fairly sure. Watch the two blinds on it.
  - Ran (main 3ed11b6, load ~0.2): types 0; npm test 445 pass; check-made 0; check-notes 0; check.ts 0; check-copy 0; lists --check 0; made-blind runs (sheet: 5 sets, 4 alone).
- **Queue:** 0120 (running since ~11:32 IST), 0121, 0122 (sent this round). Agent not idle.
- **On 0122 (sent):** blind 5, whole sheet; stops if no 0121 line in BANK_STATUS; opens nothing of made/ or checks/made/ before its answers are committed; blind-5.json alone first, then compare-5 (--note 0122); nothing validated; report counts for the 8 new units apart.
- **On 0120 / 0121:** as round 101 and 99 below.
- **Next notes to write:** blind B (0123: blind-6, compare-6, readers-5-6 as 0110 did for 3-4; validation of a new unit only if facts listed with none left, both blinds agree with the record and sure; or keep validation to a note of its own: decide when writing). Then any make-again the facts or blinds raise. Then slot 2 briefs: p1 (exists; made), p4, alone q17 q23 q24 only (list the blocked in the note). Then slot 3: p1-p4, alone q07 q08 q09 q15. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line. Write blind B when the queue drops to two.
- **Findings, person list, open with owner:** as round 93 below (unchanged).


- **Round 101:**

**Written:** Fri 18 Dec 2026, 11:26 IST, round 101.

- **Head of `main` last reviewed:** `3346ed8` (0118). **Sound.**
  - Diff from `1b600ec`: 51 made files (3 passages, 12 questions: made-2025-s1-p2-1, p3-1, p4-1; q06-09, q12-15, q20-23 -1) + BANK_STATUS 1 line. No package, protected, code, test, checks, brief, past_papers change. No answer in commits or BANK_STATUS.
  - My blind answers from the sheet (~/scratch-varc/r101/sheet.txt, sets 2-4) first: 2,4,2,4 / 4,2,2,1 / 3,1,1,4. All 12 equal the records, all sure.
  - Facts read myself (to check 0121's list): p3 Tolstoy infection, Gabo 1920 manifesto, Smith welded steel, Moore truth to material: true. p4 flare classes x10, Sept 2017 two big flares 4 days apart, Oct-Nov 2003 run, Quebec Mar 1989 ~90 s: true; flood insurance rise-and-drift studies: true. p2 general research claims, hedged: sound.
  - Small slips, not faults: p3 a stray comma ("the second, is that"); q22-1 choice 2 supposes the reverse of the real Sept 2017 event (0121 rule 4 judges it).
  - Ran (main 3346ed8, load ~1): types 0; npm test 445 pass; check-made 0; check-notes 0; check.ts 0; check-copy 0; lists --check 0; made-blind runs (5 sets, 4 alone).
- **Queue:** 0119 (running since 11:23 IST), 0120, 0121 (sent this round). Agent not idle.
- **On 0119 / 0120:** as round 99 and 98 below.
- **On 0121 (sent):** stops if 0120 not on main; facts for 8 units (p2-1, p3-1, p4-1, s1-p1-3, s2-p1-3 in passage.json; q11-4, q16-3, q19-4 in metadata.json); no brief/past opened; text changed only where nothing rests on it (version+1, word_count); q22-1 choice 2 judged (decided, the owner's to overrule: a supposition of the reverse of a real named event is listed and is make again unless plainly made a supposition of no real event); check-made 0 with no unit without a list; read every not-true claim and a sample of true ones myself.
- **Next notes to write:** blind A, blind B for the 8 new units (whole sheet; blind-5, blind-6 files; compare; readers-5-6) after 0121; then any make-again the facts or blinds raise. Then slot 2 briefs: p1 (exists; made), p4, alone q17 q23 q24 only (list the blocked in the note). Then slot 3: p1-p4, alone q07 q08 q09 q15. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line. Write blind A when the queue drops to two.
- **Findings, person list, open with owner:** as round 93 below (unchanged).


- **Round 100:**

**Written:** Fri 18 Dec 2026, 11:16 IST, round 100.

- **Head of `main` last reviewed:** `1b600ec` (0117). **Sound.**
  - Diff from `c1246ec`: blind file (`4358eff`, alone, first: only that file), compare.json `note` line only, note status draft -> validated, BANK_STATUS 1 line. No package, protected, code, tests, made, past_papers change.
  - Blind answers 2,4,1,3, all sure = note = mine (try 3). Validated rightly (rule: 4 agree + sure).
  - Ran (main 1b600ec, load ~1): types 0; npm test 445 pass; check-notes 0; check-made 0; check.ts 0; check-copy 0; lists --check 0.
- **Validated learning notes:** 9. M-meaning-in-context done.
- **Queue:** 0118 (running since 11:06 IST), 0119, 0120. Agent not idle.
- **On 0118 / 0119 / 0120:** as round 99 below.
- **Next notes to write:** as round 99 below (fact lists of 0118's 3 + 0119's 2 + 0120's 3 by a fresh session; then blind A, blind B; slot 2 briefs; slot 3; notes M-argument, M-summary, M-sentence-order, M-paragraph-fit; small: apply-idea-read, For_the_reader line). Write the fact-list note when the queue drops to two.
- **Findings, person list, open with owner:** as round 93 below (unchanged).



- **Round 99:**

**Written:** Fri 18 Dec 2026, 11:08 IST, round 99.

- **Head of `main` last reviewed:** `c1246ec` (0116). **Sound.**
  - Diff from `b42bcb5`: `study/notes/S-word-in-context.json` (try only; status draft, note 0116; by code ~/scratch-varc/r99/same.py only `note`, `status`, `pieces` differ, and in pieces only the try) + BANK_STATUS 1 line (+1 fix commit). No package, protected, code, tests, checks, made, past_papers change. No answer in commits.
  - My blind answer from the sheet first: choice 3, sure. Agrees with the note. Close wrong choice 4 fails on the rival line: right. Subject (standard-form contracts, Hobson's choice) searched myself: "hobson", "standard form" hit only the note; "consent" 2 past files, passing words. Facts sound.
  - Weak point, not a fault: the right choice is near the restatement of the next sentence, so the try is a little easy. Left as is.
  - Ran (main c1246ec, load ~2): types 0; npm test 445 pass; check-notes 0; check-made 0; check.ts 0; check-copy 0; lists --check 0.
- **Queue:** 0117 (running since 11:03 IST), 0118, 0119, 0120. Agent not idle.
- **On 0117:** blind commit first and alone; replaces blind file; other notes' items unchanged; my answer is 3 (sure); validated only if all 4 agree + sure.
- **On 0120 (sent this round):** stops if 0119 not on main; old 3 out in own commit first; ids q11-4, q16-3, q19-4; q19 new subject, q11/q16 may keep; each doubted claim's fate listed; every order/gap tried, wrong lists; right longest <=1 of q11-4, q16-3, q18-2; no facts yet; check-made 0, no new id in make-again list; answer the 3 blind myself first from made-blind sheet.
- **On 0118 / 0119:** as round 98 below.
- **Next notes to write:** fact lists (fresh session) of 0118's 3 sets + 0119's 2 sets + 0120's 3; then blind A, blind B (whole sheet). Then slot 2 briefs: p1 (exists; made), p4, alone q17 q23 q24 only (list the blocked in the note). Then slot 3: p1-p4, alone q07 q08 q09 q15. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line.
- **Findings, person list, open with owner:** as round 93 below (unchanged).


- **Round 98:**

**Written:** Fri 18 Dec 2026, 11:06 IST, round 98.

- **Head of `main` last reviewed:** `b42bcb5` (0115). **Sound.** Also `4b4b32c` (0114). Sound.
  - Diff from `ab1cc59`: blind file (`e0946ba`, alone, first), compare.json, note status line only; 0111 branch merged as is + check-made rule 13 "make again" (read whole: sound) + 18 tests (11 of 0111, 7 of 0115; 1 mended message) + facts of 6 units + RULES.md + reader line + BANK_STATUS. No package, protected, scripts/pastpapers, config, past_papers change; no skip/only/todo.
  - 6 units equal to ab1cc59 with `facts` removed (~/scratch-varc/r98/nofacts.py): all same.
  - Blind 0114: 2,4,1,3 sure = my answers. Facts read: all doubted + every 2nd true of p1-2, s2-p1-2: marks right.
  - Ran (main b42bcb5, load ~5): types 0; npm test 445 pass; check-made 0 (prints 5 make again); check-notes 0; lists --check 0; check.ts 0; check-copy 0.
- **Decided, the owner's to overrule:** a unit made again may keep its subject (new id, new facts, two new blinds); a wrong choice whose false claim is the reason it is wrong (passage says the truth) is allowed and not listed. 0115's guard pass was right (my guard words too wide). for-owner Decided 11:05.
- **Queue:** 0116 (running since 10:54 IST), 0117, 0118, 0119. Agent not idle.
- **On 0119:** two -2 sets out in own commit first; -3 sets (s1-p1-3 q02-q05-3; s2-p1-3 q01-q04-3); each doubted claim's fate listed; "rotters" gone or said right; set 1 q4 long odd wrong choice fixed; RULES.md 3 lines only; no facts yet; right longest <=1 per set; check-made 0 and no -3 in make-again list; checks/made unchanged; answer the 8 blind myself first from made-blind sheet.
- **On 0116 / 0117 / 0118:** as round 97 below (0116: only the try changed, status draft; 0117: blind first alone, whole sheet).
- **Next notes to write:** 0120 the three standalones made again (q11-4, q16-3, q19-4; new subjects; take out old units first; standalone wrong choices plain; every gap/order tried as 0108). Then fact lists (fresh session) of 0118's 3 sets + 0119's 2 sets + 0120's 3; then blind A, blind B (whole sheet). Then slot 2 briefs: p1 (exists; made), p4, alone q17 q23 q24 only (list the blocked in the note). Then slot 3: p1-p4, alone q07 q08 q09 q15. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line.
- **Findings, person list, open with owner:** as round 93 below (unchanged).


- **Round 97:**

**Written:** Fri 18 Dec 2026, 10:58 IST, round 97.

- **Head of `main` last reviewed:** `ab1cc59` (0113). **Sound.**
  - Diff from `a3ffec6`: 5 briefs (2025-s1-p2, p3, p4, q10, q17) + BANK_STATUS. No protected, package, scripts, tests, config, past_papers, checks change.
  - Read p2 (whole), q10 (whole), p3/p4 features, q17 joins: general words, no subject; p3 says "an art form" and p4 one image a little near; check passes; maker must go far (0118 rule 4).
  - Ran (main ab1cc59, load ~8): types 0; npm test 427 pass; check-made 0 (11 briefs); check-notes 0; lists --check 0; check.ts 0; check-copy 0.
  - q01, q24 not written (check-made rule 2 forbids). q10, q17 written but parents "not sure" (standalone): no child.
- **Decided, the owner's to overrule:** rule 2 stays; a parent in doubt gets no made child for now. for-owner Decided 10:58.
- **Rule-2 parents of 2025, by code (~/scratch-varc/r97-parents.py):** fail: s1 q01 q10 q17 q24 (alone); s2 alone q05 q06 q07 q12 q22, passage-q q09 (p2), q15 (p3), notsure-only q13 (passage q: allowed); s3 alone q01 q06 q14 q16, q10 notsure (passage q: allowed). So: s2 sets p1, p4 ok (p2, p3 blocked); s2 alone ok q17 q23 q24; s3 all 4 sets ok, alone ok q07 q08 q09 q15.
- **Queue:** 0114 (running since 10:45 IST), 0115, 0116, 0117, 0118. Agent not idle.
- **On 0118:** stops if 0115 not on main; diff only 3 passages + 12 questions + BANK_STATUS; ids made-2025-s1-p<n>-1, q<nn>-1; answer the 12 blind myself first from made-blind sheet; subjects far (search words listed; check vs past standalones); facts true (incl. wrong choices); right longest <=1 per set; wrong choices plain, like length; parent_doubt of p2's q06 followed; no answer in commits/BANK_STATUS; check-made 0 with closeness.
- **On 0114 / 0115 / 0116 / 0117:** as round 96 below.
- **Next notes to write:** after 0118: fact lists of the 3 (fresh session); then blind A, blind B (whole sheet); then the remakes (made-2025-s1-p1-2, s2-p1-2, q11-3, q19-3, q16-2, whatever 0115 lists). Then slot 2 briefs: p1, p4, alone q17 q23 q24 only (list the blocked in the note). Then slot 3: p1-p4, alone q07 q08 q09 q15. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line.
- **Findings, person list, open with owner:** as round 93 below (unchanged). Read made facts harder (round 95). Search subjects against past standalones too (round 96).

- **Round 96:**

**Written:** Fri 18 Dec 2026, 10:45 IST, round 96.

- **Head of `main` last reviewed:** `a3ffec6` (0112). **Sound, one fault (the try's subject).**
  - Diff from `721d1e3`: `study/notes/S-word-in-context.json` (new) + BANK_STATUS 1 line. Nothing else; no answer in commit messages.
  - My blind answers (sheet first): 2,4,1,3. Note the same, all sure. 43 first-way ids re-derived by code (r88/ids.py): same 43.
  - Facts: hedges slow wind, shelter several heights wide, porous beats solid, gaps funnel: true. City as body (arteries, lungs): true. Puns rarely survive translation: true. Example 2 made-up town.
  - **Fault:** try's subject (translating jokes) = past subject translation: 2017-1 q28 (summary), 2018-1 q04 (odd one), 2023-2 p3 (dubbing). Agent searched past passages only, it seems. Sent 0116 (try made again, new subject, search words listed) + 0117 (blind again, whole sheet, replaces blind file).
  - Ran (main a3ffec6, load ~4): types 0; npm test 427 pass; check-notes 0; check-made 0; check.ts 0; check-copy 0; lists --check 0. Not run: check-records (no record changed).
- **Decided, the owner's to overrule:** a past standalone item's subject counts as a past subject for notes and made passages.
- **Queue:** 0113 (running since 10:37 IST), 0114, 0115, 0116, 0117. Agent not idle.
- **On 0114:** blind file first and alone; compare 32 old items unchanged; my answers 2,4,1,3. If validated, 0116 sets it back to draft.
- **On 0115:** as round 95 below.
- **On 0113:** 7 briefs, shape of 0099; brief check 0; read each against its parent for subject/names/frames; parent_doubt for 2025-1 q24 at least; no raw pages opened. **Also: each brief's chosen subject searched against past standalone items too (new rule).**
- **On 0116:** only the try + pointers changed (diff the note JSON by code: idea, know, 3 examples, mistakes same); status draft, note 0116; subject search words listed and plausible; answer it blind myself first from the sheet; facts true; blind/compare files unchanged.
- **On 0117:** blind commit first and alone; replaces blind file; other notes' items unchanged; validated only if 4 agree + sure.
- **Next notes to write:** the maker note for the 7 of slot 1 (after 0113; fact list by a fresh session after making, before blinds; wrong choices under the fact rule; `wrong`-list decision of round 94; subject search includes past standalones); then the 5 (or more) made again (`made-2025-s1-p1-2`, `made-2025-s2-p1-2`, `-q11-3`, `-q19-3`, `-q16-2`; whatever 0115 lists; lean: standalones made again whole as -4/-3; sets: passage + questions whole, new id -3); then fact lists and blinds A/B for all new ones. Then slot 2 briefs, slot 3. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line.
- **Findings, person list, open with owner:** as round 93 below (unchanged). Read made facts harder (round 95). Search subjects against past standalones too (round 96).



- **Round 95:**

**Written:** Fri 18 Dec 2026, 10:36 IST, round 95.

- **Head of `main` last reviewed:** `721d1e3` (0110). Sound. No merge since.
- **0111's report read whole. Not merged** (branch `work/0111-fact-lists` pushed: check rule 13, six lists, RULES.md 43 lines, reader line; 438 tests on branch). check-made failed: 9 not-sure claims kept (rule 4 vs 6 of my note: my fault). I read the check-made diff (factsProblems): sound.
  - Not sure: p1-2 (1, onlookers' groups), s2-p1-2 (1, "rotters": the plant's partner fungi are root fungi, agent is right), q11-3 (3), q19-3 (4 of 4). Wrong choices with doubtful facts: set 1 question made from q05 (folk etymology), q16-2 (hair cells).
- **Decided, the owner's to overrule:** check strict for validated/active; draft may hold doubted claim only as `done: "make again"`; unit made again later, not patched; fact rule covers wrong choices.
- **Sent 0115** (merge 0111's branch + `make again` + the two wrong-choice claims + second read of all choices + RULES.md settles the 5 disagreements with sources).
- **On 0115 merge, check:** 0111's branch merged as is (merge commit), then tests failing first; `make again` with mark true fails; doubted+make again passes only on draft; kept doubted still fails everywhere; no 0111 test loosened (a mended one named); no unit text change (git diff on text/word_count/version empty); checks/ unchanged; RULES.md lines sourced; read the 0111 claims lists in a sample (all 6 units' not-true lines, plus 10 true ones of p1-2 and s2-p1-2 by every 2nd claim) and judge facts myself; types, test, check-made 0 with "make again" ids printed, check-notes, lists --check, check.ts, check-copy.
- **Queue:** 0112 (running since 10:25 IST), 0113, 0114, 0115. Agent not idle.
- **Next notes to write:** the maker note for the 7 of slot 1 (after 0113; fact list by a fresh session after making, before blinds; wrong choices under the fact rule; `wrong`-list decision of round 94); then **the 5 (or more) made again** (`made-2025-s1-p1-2`, `made-2025-s2-p1-2`, `-q11-3`, `-q19-3`, `-q16-2`; whatever 0115 lists): a set's whole set or only its touched questions + passage said less, decide when writing (lean: standalones made again whole as -4/-3; sets: passage made again whole, new id -3, since its questions rest on it); then fact lists and blinds A/B for all new ones. Then slot 2 briefs, slot 3. Notes after word-in-context: M-argument, M-summary, M-sentence-order, M-paragraph-fit. Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line.
- **Findings, person list, open with owner:** as round 93 below (unchanged). My round-93 read that q11-3/q19-3 facts were "sound" was too easy: read made facts harder.


- **Round 94:**

**Written:** Fri 18 Dec 2026, 10:22 IST, round 94.

- **Head of `main` last reviewed:** `721d1e3` (0110). **Sound.** Also `ac89f7d` (0109). Sound.
  - Diff from `ab2a946`: blind-3 (`c226ac7`, alone, first), blind-4 (`0aacfa6`, alone, first), compare-3/4, readers-3-4.json, made-blind.ts (`readersFileOf`: 1,2 -> readers.json, else readers-n-m.json), 3 tests made-compare + 1 for-the-reader, reader page 1 line, BANK_STATUS 2 lines. No package, protected, past_papers, config, made change; no skip/only/todo; no secret/address.
  - Blind 3 and 4: 12/12 agree with records, all sure (equal my answers). readers-3-4: 12 all agree and sure, 0 part.
  - Ran (main 721d1e3, load ~4): types 0; npm test 427 pass; check-made 0; check-notes 0; check.ts 0; check-copy 0; lists --check 0. checks/notes/compare.json 32 items.
- **0108's report read whole.** Its ask on the `wrong` list: decided, keep as is (one line per parent trap; nearer orders in `check`); tell the agent in the maker note of the 7. Its fact ask is 0111's work.
- **Queue:** 0111 (running since 10:15 IST), 0112 (note S-word-in-context), 0113 (briefs 2025-s1 rest), 0114 (blind of 0112's note; stops if 0112 not on main). Agent not idle.
- **On 0111 / 0112 / 0113:** as round 93 below.
- **On 0114:** blind file committed alone first; compare 32 old items unchanged; validated only if all agree and sure; my own blind answers from `notes-blind.ts --skill S-word-in-context` first (do it when 0112 merges).
- **Next notes to write:** after 0113: the maker note for the 7 (fresh session, briefs only, made/RULES.md; ids `made-<parent>-1`; include the `wrong`-list decision), then its fact list, then blind A, blind B (whole sheet, 28 items), then slot 2 briefs, slot 3. Notes after word-in-context: M-argument (S-test-argument), M-summary (S-judge-summary), M-sentence-order (S-sentence-links, S-order-sentences), M-paragraph-fit (S-odd-sentence, S-place-sentence). Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line.
- **Findings, person list, open with owner:** as round 93 below (unchanged).


- **Round 93:**

**Written:** Fri 18 Dec 2026, 10:12 IST, round 93.

- **Head of `main` last reviewed:** `ab2a946` (0108). **Sound.** (0108's report not yet in the mailbox at 10:12: read it whole next round; the merge is reviewed.)
  - Diff from `5c530e1`: `b55991b` takes out q19-2, q11-2 (own commit); `85d9eef` q19-3; `2768c7c` q11-3; BANK_STATUS 1 line. `41cc499` is the planning chat's (design copy v1.03, fact rule). No package, protected, scripts, tests, config, past_papers, checks change; no address, secret.
  - My blind answers from the sheet first: q11-3 gap 1 (choice 3), q19-3 3241. Records the same; both sure. Subjects: barn raising, big families at table. Facts sound (barn raising N. America; old saying).
  - q19-3 wrong list names only 1324 and 3421; nearest 3214 weighed in `check`. Fine.
  - Ran (main ab2a946, load ~6): types 0; npm test 423 pass; check-made 0; check-notes 0; check.ts 0; check-copy 0; lists --check 0. Not run: check-records (no record changed). compare-1/2 naming -2 ids broke nothing.
- **From-owner entry 7 (10:02) taken in:** fact rule (0111); plain wrong choices (in RULES.md, my read); go on: rest of 2025 a slot a batch (0113 briefs first), notes for the 7 skills without (0112 first), apply-idea read done (0094).
- **Queue:** 0109 (blind-3), 0110 (blind-4, readers-3-4), 0111 (fact lists of the 6, check, made/RULES.md), 0112 (note S-word-in-context, draft), 0113 (briefs of 2025-s1 p2 p3 p4 q01 q10 q17 q24). Agent not idle.
- **On 0109/0110:** as round 92 said (blind commit first and alone; my answers: round 87 for the ten; q11-3 choice 3, q19-3 3241).
- **On 0111:** stops if blind-3/4 not on main; lists cover all 6 (passages + alone + choices stating facts); nothing kept "not sure"/"false"; any text change touches nothing a question rests on (else unchanged + listed); check: shape, doubted-kept fails, validated-without-list fails, draft-without-list counted; tests failed first; RULES.md a gathering with sources, includes plain-wrong-choice line; reader page line; no checks/made change. Check the claims myself (Newton 1714 longitude act, Harrison, etc.).
- **On 0112:** answer blind myself first (`notes-blind.ts --skill S-word-in-context`); routine in every item; old-sense item, figurative item, "most nearly means" stem; wrong choice fits sentence not paragraph; longest <=1; places <=2; subjects new; facts listed true; mistakes from all 43 first-way (re-derive by code); diff only note + BANK_STATUS.
- **On 0113:** 7 briefs, shape of 0099; brief check 0; read each against its parent for subject/names/frames (my own five-word search); parent_doubt for 2025-1 q24 at least (on person list); no raw pages opened.
- **Next notes to write:** after 0112: its blind note (`--note`). After 0113: the maker note for the 7 (fresh session, briefs only, made/RULES.md; ids `made-<parent>-1`, a first make; made.ts places by a hash of the id, no suffix rule), then its fact list note, then blind A, blind B (made-blind needs a way to give only the new batch's sheet, or whole sheet: decide then; whole sheet grows to 28 questions, still cheap). Then slot 2 briefs (p2 p3 p4; alone q05 q06 q07 q12 q17 q22 q23 q24), slot 3 (all 4 p + 8 alone). Notes after word-in-context: M-argument (S-test-argument), M-summary (S-judge-summary), M-sentence-order (S-sentence-links, S-order-sentences), M-paragraph-fit (S-odd-sentence, S-place-sentence). Small: apply-idea-read "yes" for the 2 not sure; For_the_reader "note 0093" line.
- **Findings not in a note:** agent's proposal of a closed fault list for order/odd/place (planning chat's). Set 2 "forest's rotters" loose (leave). Set 1 q4: one wrong choice ~3x long and odd (planning chat): fold into any remake of set 1, or ask 0111's RULES line be applied when set 1 is next touched. Untracked scratch folders in the agent's copy: harmless.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** "too weak" as a seventh fault (for-owner 10:00; I say yes; nothing waits). Whether past VARC questions are held for a section of their own. A teacher for the person list.


- **Round 92:**

**Written:** Fri 18 Dec 2026, 10:01 IST, round 92.

- **Head of `main` last reviewed:** `5c530e1` (0107). **Sound.** Also `9ce9f59` (0106). Sound.
  - Diff from `c0e85ba`: `study/notes/S-read-tone.json` (new), `checks/notes/S-read-tone-blind.json` (commit `4851871` alone, first), compare.json (+4 items, note 0107), BANK_STATUS 2 lines. 0107 changed only the note's status line. No package, protected, past_papers, config, made change.
  - My blind answers (sheet first): 3,1,4,2. Note and blind file the same, all sure. Right choice longest 0 of 4. Mistake ids: 12 first-way, re-derived by code, same.
  - Subjects (pencil, warnings, mission statements, cooks/scales): past/made/notes only passing mentions (1-2 words). New.
  - Ran (main 5c530e1, load ~6): types 0; npm test 423 pass; check-notes 0; check-made 0; check.ts 0; check-copy 0; lists --check 0; eight-words study/ 0. Not run: check-records (no record changed).
  - Small: 0106 said passages 150-260 words; check-notes caps 220. Say 150-220 in later note notes.
- **Validated notes:** 8. Modules with all notes: M-stated-detail, M-inference, M-main-idea, M-purpose-and-tone.
- **Queue:** 0108 (running since 09:56 IST), 0109 (blind-3, whole sheet, compare --blind 3 --note 0109), 0110 (blind-4; compare; readers --blinds 3,4 -> readers-3-4.json, readers.json unchanged; reader page line). Agent not idle.
- **On 0108:** answer the two -3 blind myself first from made-blind sheet; every other order/gap ruled out on a text mark (report lists); closer only closes; wrong list weighs nearest orders/gaps; longest across q11-3,q16-2,q18-2 <=1; subjects new; diff only 2 folders out, 2 in, BANK_STATUS; no answer in commits/BANK_STATUS; checks/made unchanged; does any test/check break on compare-1/2 naming -2 ids now gone?
- **On 0109:** blind commit first and alone; nothing of checks/made or made/ opened before; compare-3; no earlier checks/made file changed; my answers (round 87 for the ten; mine of the two -3 from 0108 review) vs blind-3.
- **On 0110:** as 0109; readers.json unchanged (git diff empty); readersMade: --blinds 1,2 -> readers.json, else readers-n-m.json; test failed first.
- **Then write:** after 0110, if all 12 agree and sure: for-owner Taken in, the made sample for the planning chat's look (send, and go on cheaply as if yes: from-owner entry 6). If either -3 parts again: stop that one and list it; say so.
- **Next notes to write (other), when the queue drops to one:** the next module by `study/modules.md` (M-meaning-in-context: S-word-in-context); apply-idea-read "yes" for the 2 not sure (small); For_the_reader "note 0093" line (with a code note).
- **Findings not in a note:** agent's proposal of a closed fault list for order/odd/place (planning chat's). Set 2 "forest's rotters" loose (no reader tripped; leave). Untracked scratch folders in the agent's copy: harmless.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** "too weak" as a seventh fault (for-owner 10:00; I say yes; nothing waits). Whether past VARC questions are held for a section of their own (planning chat asked him).


- **Round 91:**

**Written:** Fri 18 Dec 2026, 09:53 IST, round 91.

- **Head of `main` last reviewed:** `c0e85ba` (0105). **Sound.**
  - Diff from `0ce2c6b`: blind-2.json (commit `be37b8c` alone, first), compare-2.json, readers.json, made-blind.ts (+readersMade, --readers --blinds), tests/made-compare.test.ts (+5), for-the-reader test (+1), For_the_reader (+readers.json), BANK_STATUS. No made/, package, protected, past_papers, config change; no skip/only/todo, no expect removed; no address, secret.
  - Blind-2 answers = mine of round 87, all 12 (q19-2 3142, sure). readers.json: 10 all agree+sure; part q19-2; not sure q11-2.
  - Ran (main c0e85ba, load ~5): types 0; npm test 423 pass; check-made 0; check-notes 0; check.ts 0; check-copy 0; lists --check 0. Not run: check-records (no record changed).
- **Validated notes:** 7 (unchanged).
- **Queue:** 0106 (running since 09:45 IST), 0107 (S-read-tone blind, `--note 0107`), 0108 (q19 + q11 made again as -3 from briefs; -2 removed own commit; checks/made unchanged). Agent not idle.
- **On 0106:** answer blind myself first from `notes-blind.ts --skill S-read-tone`; routine (target, loaded words, stance+strength, test direction/strength/target) in every item; stems: attitude-towards-X, tone-of-passage, irony item; one wrong choice too strong, one off-target; no two near-synonym choices unless one fails plainly; longest <=1; place <=2; subjects new (vs 28 note passages, made/, past); mistakes from all 12 first-way ids (re-derive); no invented findings; diff only note + BANK_STATUS.
- **On 0107:** blind commit first and alone; compare --note 0107; earlier items same save note line; validated only per rule 8; my blind answers (from 0106 review) vs blind file.
- **On 0108:** answer the two -3 blind myself first from made-blind sheet; every other order/gap ruled out on a text mark (report lists); closer only closes; wrong list weighs nearest orders/gaps; longest across q11-3,q16-2,q18-2 <=1; subjects new; diff only 2 folders out, 2 in, BANK_STATUS; no answer in commits/BANK_STATUS; checks/made unchanged.
- **Then write:** after 0108, the blind notes on the remade: blind-3 then blind-4 (whole sheet of 12, cheap; compare --blind n; readers --blinds 3,4); then for-owner Taken in for the planning chat's look at the made sample (send, and go on cheaply as if yes: from-owner entry 6).
- **Next notes to write (other):** after M-purpose-and-tone, the next module by `study/modules.md` (M-meaning-in-context: S-word-in-context); apply-idea-read "yes" for the 2 not sure (small); For_the_reader "note 0093" line (with a code note).
- **Findings not in a note:** agent's proposal of a closed fault list for order/odd/place (planning chat's). Set 2 "forest's rotters" loose (no reader tripped; leave). Untracked scratch folders in the agent's copy: harmless.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** whether past VARC questions are held for a section of their own (planning chat asked him). Nothing of mine open; Decided 09:53 (remake a not-sure made question).


- **Round 90:**

**Written:** Fri 18 Dec 2026, 09:51 IST, round 90.

- **Head of `main` last reviewed:** `0ce2c6b` (0104). **Sound.**
  - Diff from `9e8c516`: checks/made/blind-1.json (commit `95e5d55` alone, first), compare-1.json, made-blind.ts (+compare), tests/made-compare.test.ts (+9), for-the-reader test (+1), For_the_reader (+checks/made), BANK_STATUS. No made/, package, protected, past_papers, config change; no skip/only/todo, no expect removed; no address, secret.
  - Compare: 12 items, 11 agree, q19-2 differs (blind 3142 vs made 3124), q11-2 agrees but not sure (gap 2 rival). Blind answers = mine of round 87, all 12. Made answers = records.
  - Ran (main 0ce2c6b, load ~6): types 0; npm test 417 pass; check-made 0; check-notes 0; check.ts 0; lists --check 0; check-copy 0. Not run: check-records (no record changed).
- **Validated notes:** 7 (unchanged).
- **Queue:** 0105 (running since 09:40 IST), 0106 (S-read-tone note, draft), 0107 (S-read-tone blind, `--note 0107`). Agent not idle.
- **On 0105:** blind-2 committed first; opened no checks/made before; readers.json; no blind-1 change.
- **On 0106:** answer blind myself first from `notes-blind.ts --skill S-read-tone`; routine (target, loaded words, stance+strength, test direction/strength/target) in every item; stems: attitude-towards-X, tone-of-passage, irony item; one wrong choice too strong, one off-target; no two near-synonym choices unless one fails plainly; longest <=1; place <=2; subjects new (vs 28 note passages, made/, past); mistakes from all 12 first-way ids (re-derive); no invented findings; diff only note + BANK_STATUS.
- **On 0107:** blind commit first and alone; compare --note 0107; earlier items same save note line; validated only per rule 8; my blind answers (from 0106 review) vs blind file.
- **Then write:** remake note (as -3) for q19-2 + q11-2 (not sure in blind-1) + every question blind-2 parts on or marks not sure (after 0105); then the two blind notes for the remade; then for-owner Taken in for the planning chat's look at the made sample (send, and go on cheaply as if yes: from-owner entry 6).
- **Next notes to write (other):** after M-purpose-and-tone, the next module by `study/modules.md` (M-meaning-in-context: S-word-in-context); apply-idea-read "yes" for the 2 not sure (small); For_the_reader "note 0093" line (with a code note).
- **Findings not in a note:** agent's proposal of a closed fault list for order/odd/place (planning chat's). Untracked scratch folders in the agent's copy: harmless.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** whether past VARC questions are held for a section of their own (planning chat asked him). Nothing of mine open.

- **Round 89:**

**Written:** Fri 18 Dec 2026, 09:38 IST, round 89.

- **Head of `main` last reviewed:** `9e8c516` (0103). **Sound.** Also `38f1344` (0102). Sound.
  - 0102 diff from `607400c`: 2 blind files (blind commit `1fa7373` alone and first), compare.json (+8 items), 2 status lines, BANK_STATUS. Blind answers main-point 3,1,4,2; map 2,4,1,3: same as mine. Both validated.
  - 0103 diff: 9 test files, notes-blind.ts, compare.json (only "note" 0093 -> 0102), For_the_reader (+--note twice), BANK_STATUS. By code: each test file same as before once the timeout args are stripped, except notes-compare (NOTE passed to compareNotes, command test +--note, 2 new tests) and the 4 that had 30000. No expect loosened; no skip/only/todo; no package, protected, past_papers, config change; no address, secret (cookie/token hits are context lines only).
  - Ran (main 9e8c516, load ~4): types 0; npm test 407 pass; check-notes 0; check.ts 0; check-copy 0; lists --check 0; check-made 0; eight-words over study/ 0. Not run: check-records (no record changed).
  - Small, not in a note: `docs/For_the_reader.md` still says the compare's `note` is `0093` (the agent flagged it). Fold into the next code/doc note.
- **Validated notes now 7:** S-eliminate, S-locate-and-read, S-untangle-stem, S-supported-or-not, S-apply-idea, S-main-point, S-map-argument.
- **Queue:** 0104 (running since 09:34 IST), 0105, 0106 (S-read-tone note, draft; mistakes from all 12 first-way records). Agent not idle.
- **On 0104:** blind commit first and alone; session opened no made/ file (report); compare ties labels by the sheet's code; no made file changed; all stay draft; reader page only +checks/made; my answers (round 87) vs blind-1: set1 2,3,2,2; set2 4,2,3,1; alone gap-choice 1, summary 1, odd 3, order 3142 (record 3124).
- **On 0105:** blind-2 committed first; opened no checks/made before; readers.json; no blind-1 change.
- **On 0106:** answer blind myself first from `notes-blind.ts --skill S-read-tone`; routine (target, loaded words, stance+strength, test direction/strength/target) in every item; stems: attitude-towards-X, tone-of-passage, irony item; one wrong choice too strong, one off-target; no two near-synonym choices unless one fails plainly; longest <=1; place <=2; subjects new (vs 28 note passages, made/, past); mistakes from all 12 first-way ids (re-derive); no invented findings; diff only note + BANK_STATUS.
- **Then write:** remake note (as -3) for q19-2 + every question the readers part on or mark not sure (after 0105); then the two blind notes for the remade; then for-owner Taken in for the planning chat's look at the made sample (send, and go on cheaply as if yes: from-owner entry 6). Blind note for S-read-tone after 0106.
- **Next notes to write (other):** after M-purpose-and-tone, the next module by `study/modules.md` (M-meaning-in-context: S-word-in-context); apply-idea-read "yes" for the 2 not sure (small); For_the_reader "note" line (with a code note).
- **Findings not in a note:** agent's proposal of a closed fault list for order/odd/place (planning chat's). Untracked scratch folders in the agent's copy: harmless.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** whether past VARC questions are held for a section of their own (planning chat asked him). Nothing of mine open.


- **Round 88:**

**Written:** Fri 18 Dec 2026, 09:31 IST, round 88.

- **Head of `main` last reviewed:** `607400c` (0101). **Sound.** `38f1344` (0102) is on main, its report not yet out: review next round.
  - Diff from `d4708c8`: 2 new notes (`study/notes/S-main-point.json`, `S-map-argument.json`) + BANK_STATUS 1 line. Nothing else; no answer in commit messages or BANK_STATUS; no address, secret.
  - My blind answers (from notes-blind, before opening 0102's files): main-point 3,1,4,2; map 2,4,1,3. Same as the notes, all 8. Right choice longest 0 of 6 examples (try held by check-notes). Places distinct.
  - Mistake ids re-derived (`~/scratch-varc/r88/ids.py`): 125/every 10th = 13, 95/every 8th = 12; same as report.
  - Subjects: keyword grep of past_papers/read, made/, other notes: 0 hits for each; storms only in 2017-s1 q07 (warming and rainfall, not naming). New.
  - Ran (main 38f1344, load ~5): types 0; npm test 405 pass; check-notes 0; check.ts 0; check-copy 0; lists --check 0; check-made 0; eight-words over study/ 0. Not run: check-records (no record changed).
  - The agent's failing start run (check-notes "the command" timeout 5 s) named, as rule 10 asks; 0103 mends.
- **Queue:** 0102 (running/finishing, merged as `38f1344`), 0103, 0104, 0105. Agent not idle.
- **On 0102:** as 0098; blind commit first and alone (`1fa7373` before `53c90f4`: looks so); compare 28 items, earlier 20 unchanged; validated only per rule 13; its answers vs mine above (blind files already match mine, glanced).
- **On 0103:** only `it`s that spawn get 60 s (check by grep: each has spawnSync/execFileSync); no expect changed (diff of tests: only timeout args + new --note tests); compare.json diff only the "note" line; three whole test runs.
- **On 0104:** blind commit first and alone; session opened no made/ file (report); compare ties labels by the sheet's code; no made file changed; all stay draft; reader page only +checks/made; my answers (round 87) vs blind-1: set1 2,3,2,2; set2 4,2,3,1; alone gap-choice 1, summary 1, odd 3, order 3142 (record 3124).
- **On 0105:** blind-2 committed first; opened no checks/made before; readers.json; no blind-1 change.
- **Then write:** remake note (as -3) for q19-2 + every question the readers part on or mark not sure; then the two blind notes for the remade; then for-owner Taken in for the planning chat's look at the sample (send, and go on cheaply as if yes: from-owner entry 6).
- **Next notes to write (other):** M-purpose-and-tone notes (S-read-tone new; S-map-argument done) + their blind note when the queue drops to one; apply-idea-read "yes" for the 2 not sure (small).
- **Findings not in a note:** agent's proposal of a closed fault list for order/odd/place (planning chat's). Untracked scratch folders in the agent's copy: harmless.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** whether past VARC questions are held for a section of their own (planning chat asked him). Nothing of mine open.


- **Round 87:**

**Written:** Fri 18 Dec 2026, 09:18 IST, round 87.

- **Head of `main` last reviewed:** `d4708c8` (0100). **Sound.**
  - Diff from `f5aceb7`: 2 made passages + 10 made question folders (ids -2), check-made.ts (right_order rule 7, stricter), tests/check-made.test.ts (+5), made_made_up.ts (+odd), BANK_STATUS. No package, protected, past_papers, record, brief, config, study change; no skip/only/todo; no address, secret.
  - Ran: types 0; npm test 405 pass; check-made 0 (likeness 0.112-0.197, 0 runs); check-notes 0; check.ts 0; lists --check 0; for-a-person --check 0; check-copy 0; eight-words study/ 0. Sheet in `~/scratch-varc/r87/sheet.txt`.
  - **My blind answers (do not put in a note):** set1 2,3,2,2; set2 4,2,3,1; alone gap-choice 1, summary 1, odd 3, order 3142. Records: same except q19-2 = 3124. **q19-2 to be made again** (3142 defensible; record's wrong list lacks it). Closer must only close.
  - Closeness read: subjects new; set2 and q19 keep parent's idea (brief asks); accepted. Small: set2 "forest's rotters" loose science; q04 rests on it.
- **Queue:** 0101 (running since 09:12 IST), 0102, 0103, 0104 (blind-1 on made + compare `made-blind --compare --blind n --note`; checks/made/; reader page), 0105 (blind-2; readers.json side by side). Agent not idle.
- **On 0101:** both draft; answer blind myself first from notes-blind; routines per rule 3 (main-point: roles per paragraph, gist line before choices, three faults; map: roles + signal words; stems as listed); longest ≤1; place ≤2; subjects new (vs 20 note passages, made/, past); mistake ids re-derived (main-point first-way every 10th of 125 = 13; map every 8th of 95 = 12); no invented findings; diff only 2 notes + BANK_STATUS; failing test runs named (rule 10).
- **On 0102:** as 0098; earlier compared items unchanged.
- **On 0103:** only `it`s that spawn get 60 s (check by grep: each has spawnSync/execFileSync); no expect changed (diff of tests: only timeout args + new --note tests); compare.json diff only the "note" line; three whole test runs.
- **On 0104:** blind commit first and alone; session opened no made/ file (report); compare ties labels by the sheet's code; no made file changed; all stay draft; reader page only +checks/made; my answers above vs blind-1.
- **On 0105:** blind-2 committed first; opened no checks/made before; readers.json; no blind-1 change.
- **Then write:** remake note (as -3) for q19-2 + every question the readers part on or mark not sure; then the two blind notes for the remade; then for-owner Taken in for the planning chat's look at the sample.
- **Findings not in a note:** agent's proposal of a closed fault list for order/odd/place (planning chat's). Untracked scratch folders in the agent's copy: harmless.
- **Next notes to write (other):** apply-idea-read "yes" for the 2 not sure (small); next module after M-main-idea: M-purpose-and-tone (S-read-tone new) when the queue drops to one.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** whether past VARC questions are held for a section of their own (planning chat asked him). Nothing of mine open; Decided 09:16 (real well-known people in made passages) for the planning chat to see.


- **Round 86:**

**Written:** Fri 18 Dec 2026, 08:58 IST, round 86.

- **Head of `main` last reviewed:** `f5aceb7` (0099). **Sound.**
  - Diff from `1e1b468`: 0095's six units removed (own commit `633462d`), 6 briefs in `made/briefs/`, check-made.ts (closeness: 5-word runs, likeness 0.23; brief check; messages ids only via tag()/key()), tests/check-made.test.ts, tests/made_made_up.ts, BANK_STATUS. No package, protected, past_papers, record, config, study change; no skip/only/todo; no address, secret.
  - Briefs read all six: general words; no names. kind_of_writing names the genre (p1 "two professions overlapping", s2-p1 "adaptation in nature"): a genre, accepted, but watch that 0100 picks subjects far from it. My 5-word check of briefs vs all past text (`~/scratch-varc/r86/five_which.py`): 3 runs, all stock stem wording from other questions, none from a parent.
  - Agent's numbers near mine: controls 0.220/0.200 (mine 0.221/0.195); old six 0.254, 0.196, 0.325, 0.240, 0.362, 0.258 (mine 0.25, 0.19, 0.32, 0.24, 0.37, 0.26).
  - Ran in my copy: types 0; npm test 400 pass (one run, 25 s); check-made 0; check-notes 0; check.ts 0; lists --check 0; for-a-person --check 0; check-copy 0; eight-words over study/ 0. check-records not run (no record changed).
  - Fault: agent pushed main after a failing run (`npm test | grep`). Failing test: check-notes "the command" timeout 5 s under load ~11. 0101/0102 already forbid; 0103 mends the timeout.
- **Queue:** 0100 (running since 08:51 IST), 0101, 0102, 0103 (60 s limit on the tests that start a process; `--note NNNN` for notes-blind --compare; needs 0102 on main). Agent not idle.
- **On 0100:** session opened nothing forbidden (report + no `git show` of made/); subjects far from parents' world and from the brief's genre line; my closeness feel by reading parent and made side by side (not only the code); no invented finding/quote; answer blind first from made-blind; longest rule; place by made.ts; ids -2. **Then write the two blind made notes** (two sessions on made-blind.ts, compare by code; a question two readers do not agree on is made again). Then for-owner Taken in for the planning chat's look.
- **On 0101:** both draft; answer blind myself first from notes-blind; routines per rule 3 (main-point: roles per paragraph, gist line before choices, three faults; map: roles + signal words; stems as listed); longest ≤1; place ≤2; subjects new (vs 20 note passages, made/, past); mistake ids re-derived (main-point first-way every 10th of 125 = 13; map every 8th of 95 = 12); no invented findings; diff only 2 notes + BANK_STATUS; failing test runs named (rule 10).
- **On 0102:** as 0098; earlier compared items unchanged.
- **On 0103:** only `it`s that spawn get 60 s (check by grep: each has spawnSync/execFileSync); no expect changed (diff of tests: only timeout args + new --note tests); compare.json diff only the "note" line; three whole test runs.
- **Findings not in a note:** the 0096 flaky run (likely the same timeout; 0103 covers); agent's proposal of a closed fault list for order/odd/place (planning chat's). Untracked scratch-0095/0097/0098/0099 in the agent's copy: harmless, its own.
- **Next notes to write:** blind made notes (after 0100 and my read); made-again notes for failing items; apply-idea-read "yes" for the 2 not sure (small); next module after M-main-idea: M-purpose-and-tone (S-read-tone new) when the queue drops to one.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** whether past VARC questions are held for a section of their own (planning chat asked him). Nothing of mine open; Decided 08:58 (60 s test limit) for the planning chat to see.


- **Round 85:**

**Written:** Fri 18 Dec 2026, 08:44 IST, round 85.

- **Head of `main` last reviewed:** `1e1b468` (0098). **Sound.**
  - Diff from `e278b8d`: 2 blind files (`checks/notes/S-supported-or-not-blind.json`, `S-apply-idea-blind.json`; blind commit `6fd28e2` alone and first), `checks/notes/compare.json` (+8 items), line 2 (status) of the 2 notes, BANK_STATUS +1 line. No code, test, package, protected, past_papers, record, config or made/ change; no skip/only/todo; no address, secret.
  - Blind answers: supported-or-not 2,3,4,1; apply-idea 3,1,4,2; all sure. Same as my own of round 84. Three readers agree on all 8.
  - Ran in my copy: types 0; npm test 387 pass; check-notes 0; notes-blind --compare 0 (no byte change); lists --check 0; for-a-person --check 0; check.ts 0; check-copy 0; check-made 0; eight-words over study/ 0. check-records not run (no record changed).
  - Small: `compare.json` top field `"note": "0093"` is stale (the code writes it). Cosmetic; fold into a later code note.
- **Validated notes now 5:** S-eliminate, S-locate-and-read, S-untangle-stem, S-supported-or-not, S-apply-idea.
- **Queue:** 0099 (running since 08:35 IST), 0100, 0101, 0102. Agent not idle.
- **On 0099:** six units removed in their own commit; briefs: read all six whole: no subject, name, image, phrase or sentence frame of parent; features general; traps general; check-made messages carry no text (grep its problems.push strings); controls < 0.23 (else it stops); the old six numbers near mine; test for empty bank.
- **On 0100:** session opened nothing forbidden (report + no `git show` of made/); subjects far from parents' world; my closeness feel by reading parent and made side by side (not only the code); no invented finding/quote; answer blind first from made-blind; longest rule; place by made.ts; ids -2. **Then write the two blind made notes** (two sessions on made-blind.ts, compare by code; a question two readers do not agree on is made again). Then for-owner Taken in for the planning chat's look.
- **On 0101:** both draft; answer blind myself first from notes-blind; routines per rule 3 (main-point: roles per paragraph, gist line before choices, three faults; map: roles + signal words; stems as listed); longest ≤1; place ≤2; subjects new (vs 20 note passages, made/, past); mistake ids re-derived (main-point first-way every 10th of 125 = 13; map every 8th of 95 = 12); no invented findings; diff only 2 notes + BANK_STATUS; failing test runs named (rule 10).
- **On 0102:** as 0098; earlier compared items unchanged.
- **Findings not in a note:** the 0096 flaky run (not reproduced, now 4 clean runs); stale `"note"` field in notes compare.json; agent's proposal of a closed fault list for order/odd/place (planning chat's). Untracked scratch-0095/0097/0098 in the agent's copy: harmless, its own.
- **Next notes to write:** blind made notes (after 0100 and my read); made-again notes for failing items; apply-idea-read "yes" for the 2 not sure (small; may carry the compare.json note-field mend); next module after M-main-idea: M-purpose-and-tone (S-read-tone new) when the queue drops to one.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** whether past VARC questions are held for a section of their own (planning chat asked him). Nothing of mine open.


- **Round 84:**

**Written:** Fri 18 Dec 2026, 08:38 IST, round 84.

- **Head of `main` last reviewed:** `e278b8d` (0097). **Sound.** Also `bf4185d` (0096, with 0093 merged in). Sound.
  - Diff from `e17627b`: checks/notes (3 blind files, compare.json), check-notes.ts (rule 13), notes-blind.ts (--compare), docs/For_the_reader.md (+2 sections, +2 lines), tests check-notes (validated now needs blind+compare: stricter), for-the-reader (+2 kinds, +1 kindOf test), notes-compare (+26), 3 note status lines, 2 new notes, BANK_STATUS. No package, protected, past_papers, config, records, made/ change; no skip/only/todo; no address.
  - Ran in my copy: types 0; npm test 387 three times, all pass (0096's one failing run on main not reproduced; cause unknown); check-notes 0; lists --check 0; for-a-person --check 0; check.ts 0; check-copy 0; check-made 0; eight-words over study/ (`~/scratch-varc/r75/eight.py`) 0. check-records not re-run (no record changed).
  - Blind first from notes-blind: supported-or-not 2,3,4,1; apply-idea 3,1,4,2: all 8 agree with the notes. Longest right choice 0 of 8; no answer place twice. Mistake ids re-derived (every 10th of 120; every 3rd of 39): same as report.
  - Invented findings: pattern search over all 5 notes' 20 passages (study, survey, per cent, found that, research, years, quotes): 0 invented findings; one unnamed "one new university site" story in apply-idea ex1, a widely told case, accepted. Closes the old finding on 0092's passages (by search, not a full read).
  - Subjects: none of queue/desire line/keystone/seed library/post office in past_papers/read; "apolog" in one past question is another subject.
- **Queue:** 0098 (running since 08:32 IST), 0099, 0100, 0101 (M-main-idea notes: S-main-point, S-map-argument; draft), 0102 (their blind answer). Agent not idle.
- **On 0098:** blind commit first and alone; compare keeps 0093 items same; validated only per rule 13. My answers above (8 agree).
- **On 0099:** six units removed in their own commit; briefs: read all six whole: no subject, name, image, phrase or sentence frame of parent; features general; traps general; check-made messages carry no text (grep its problems.push strings); controls < 0.23 (else it stops); the old six numbers near mine; test for empty bank.
- **On 0100:** session opened nothing forbidden (report + no `git show` of made/); subjects far from parents' world; my closeness feel by reading parent and made side by side (not only the code); no invented finding/quote; answer blind first from made-blind; longest rule; place by made.ts; ids -2. **Then write the two blind made notes** (two sessions on made-blind.ts, compare by code; a question two readers do not agree on is made again). Then for-owner Taken in for the planning chat's look.
- **On 0101:** both draft; answer blind myself first from notes-blind; routines per rule 3 (main-point: roles per paragraph, gist line before choices, three faults; map: roles + signal words; stems as listed); longest ≤1; place ≤2; subjects new (vs 20 note passages, made/, past); mistake ids re-derived (main-point first-way every 10th of 125 = 13; map every 8th of 95 = 12); no invented findings; diff only 2 notes + BANK_STATUS; failing test runs named (rule 10).
- **On 0102:** as 0098; earlier compared items unchanged.
- **Findings not in a note:** the 0096 flaky run (one of 387 failed once on main; agent's command hid the name; pushed before seeing it). Not reproduced in 3 runs. 0101/0102 now ask a failing run to be named and main pushed only after a seen pass. Agent's proposal: a closed fault list for order/odd/place: left for the planning chat. Untracked `scratch-0095/` in the agent's copy: harmless, its own.
- **Next notes to write:** blind made notes (after 0100 and my read); made-again notes for failing items; apply-idea-read "yes" for the 2 not sure (small); next module after M-main-idea: M-purpose-and-tone (S-read-tone new; S-map-argument done in 0101) when the queue drops to one.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** whether past VARC questions are held for a section of their own (planning chat asked him). Nothing of mine open.


- **Round 83:**

**Written:** Fri 18 Dec 2026, 08:30 IST, round 83.

- **Head of `main` last reviewed:** `e17627b` (0095, the own-sets sample). **Checks sound; content FAILS my read.**
  - Diff from `f63b8a3`: only made/ (2 passages, 12 questions), made.ts, check-made.ts, made-blind.ts, tests/check-made.test.ts, tests/made_made_up.ts, BANK_STATUS. No package, protected, past_papers, records, config change; no skip/only/todo; no address.
  - Ran in my copy: types 0; 360 tests; check-made 0; check-notes 0; lists --check 0; for-a-person --check 0; check.ts 0; check-copy 0. check-records not re-run (no record changed). Parents not re-derived by me.
  - Blind first from made-blind.ts: all 12 agree with records (set1 2,3,4,2; set2 2,1,4,1; place gap 1; summary 2; odd 1; order 2314).
  - **Fault:** all 6 are sentence-by-sentence rewrites of the parent (same moves, same order, parent's sentence frames, nouns swapped; lone ones on near-twin subjects). Against design s6 "changed wholly" and owner "totally different in context". Partly my 0095 wording (parent text given; "same kind of joins").
  - Measure (`~/scratch-varc/r83/lcs.py`): unit likeness = mean over made sentences (6+ words) of best 2*LCS/(a+b) vs parent sentences. Controls: past passage pairs same paper max 0.221 (2018-s1 p2/p4); lone same kind same paper max 0.195. 0095: set1 0.25, set2 0.19, q11 0.37, q16 0.26, q18 0.24, q19 0.32. Line set at 0.23 in 0099 (a floor; set2 passes it).
- **Queue:** 0096 (running since 08:15 IST), 0097 (edited before start: no invented findings rule), 0098, 0099 (take out 0095's six, briefs of six parents in general words, closeness check, check-made messages ids only), 0100 (make the six again as `-2` from briefs only, blind to parents; no invented findings; `source` field; typed full order). Agent not idle.
- **On 0096:** as before: merge commit keeps 0093's commits; test fails first on the old page; two kinds added, none skipped; compare.json same bytes; check-notes 0; all checks; full npm test (covers 0093's tests); status lines validated only for the 3 notes.
- **On 0097:** both draft; answer blind myself first from notes-blind; routines per rule 3; longest ≤1; answer place ≤2; subjects new; mistake ids re-derived; eight-words; no invented finding/quote presented as real; diff only 2 notes + BANK_STATUS.
- **On 0098:** blind commit first and alone; compare keeps 0093 items same; validated only per rule 13.
- **On 0099:** six units removed in their own commit; briefs: read all six whole: no subject, name, image, phrase or sentence frame of parent; features general; traps general; check-made messages carry no text (grep its problems.push strings); controls < 0.23 (else it stops); the old six numbers near mine; test for empty bank.
- **On 0100:** session opened nothing forbidden (report + no `git show` of made/); subjects far from parents' world; my closeness feel by reading parent and made side by side (not only the code); no invented finding/quote; answer blind first from made-blind; longest rule; place by made.ts; ids -2. **Then write the two blind made notes** (two sessions on made-blind.ts, compare by code; a question two readers do not agree on is made again). Then for-owner Taken in for the planning chat's look.
- **Findings not in a note:** 0092's 12 learning-note passages not yet read for invented findings presented as real (check at 0097's merge, both sets). Agent's proposal: a closed fault list for order/odd/place: left for the planning chat.
- **Next notes to write:** blind made notes (after 0100 merges and my read); made-again notes for failing items; apply-idea-read "yes" for the 2 not sure (small); next module (study/modules.md order) when the queue drops to one.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** whether past VARC questions are held for a section of their own (planning chat asked him). Nothing of mine open; two Decided lines of 08:28 (no invented findings; remake from briefs) for the planning chat to see.


- **Round 82:**

**Written:** Fri 18 Dec 2026, 07:58 IST, round 82.

- **Head of `main` last reviewed:** `f63b8a3` (0094). **Sound.**
  - Diff from `989267a`: checks/apply-idea-read.json, lists.ts (--check reads it), tests/apply-idea-read.test.ts (+7), 14 records (solution skills + metadata review/version/updated), counts.json, BANK_STATUS, and, beyond the note, docs/For_the_reader.md (+1 table line, +1 section) and tests/for-the-reader.test.ts (+1 kind): additive; accepted (for-owner Decided 07:57). No package, protected, past_papers, config change; no skip/only/todo; no address.
  - By code (`~/scratch-varc/r82/diff.py`): 28 record files, only skills/review/version/updated changed; review appended.
  - Ran in my copy: types 0; 313 tests; lists --check 0; for-a-person --check 0; check-notes 0; check.ts 0; check-copy 0; check-records --solved 0 all 24.
  - Sample (rule: every 5th of the 54 by sorted id = 11, + moved up to 10, + both not sure = 19): 0 I would change; borderline moved 2018-s1-q31, 2020-s1-q09. Both not-sure (2021-s1-q07, 2024-s2-q09) I read as fit (decided, for-owner Decided 07:57): fold "yes" into checks/apply-idea-read.json in a later small note.
- **Queue:** 0095 (running since 07:54 IST), 0096 (edited before start: 0094 already on main; only 0093's two kinds), 0097 (M-inference notes: S-supported-or-not, S-apply-idea; draft), 0098 (their blind answer). Agent not idle.
- **On 0095:** parents re-derived by code; read every made unit whole, answer blind first; subjects new; trap kept per wrong choice; length within 15%; place set by code; longest rule; eight-words; reader page only if rule 12. Then send the two blind made notes (next free numbers; two sessions on made-blind.ts, compare by code; a question two readers do not agree on is made again). Then to for-owner Taken in.
- **On 0096:** merge commit keeps 0093's commits; test fails first on the old page; two kinds added (`<skill>-blind.json`, notes compare.json apart from a paper's), none skipped; compare.json same bytes; check-notes 0; all checks; types; full npm test in my copy (covers 0093's tests); status lines validated only for the 3 notes.
- **On 0097:** both draft; answer blind myself first from notes-blind; routines per rule 3 (apply-idea: idea named first; one like-case, one opposite, one analogy; right case not in passage); longest ≤1; answer place ≤2; subjects new vs 12 existing + past; mistake ids re-derived (supported first-way every 10th; apply-idea first-way every 3rd, on main at start); eight-words; diff only 2 notes + BANK_STATUS; no answer in BANK_STATUS/commits.
- **On 0098:** blind commit first and alone; compare keeps 0093 items same; validated only per rule 13; differing items made again in a later note.
- **Next notes to write:** blind made notes (after 0095); made-again notes for failing items; the small apply-idea-read "yes" for the 2 not sure; next module (see study/modules.md order) when the queue drops to one.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** whether past VARC questions are held for a section of their own (planning chat asked him). Nothing of mine open.



- **Round 81:**

**Written:** Fri 18 Dec 2026, 07:49 IST, round 81.

- **Head of `main` last reviewed:** `989267a` (0092). Sound (round 80). No merge since.
- **0093 report read:** NOT merged. Branch `work/0093-notes-blind-stated-detail` (43f99e0 blind alone first, a03775b tests, 59ea595 compare + check-notes rule 13, 6cfad39 compare.json + 3 statuses validated, e714a11 BANK_STATUS). 12/12 agree, all sure. Fails only `tests/for-the-reader.test.ts`: page/test do not know `checks/notes/<skill>-blind.json` and `checks/notes/compare.json`; 0093 rule 12 forbade those files. Agent right to stop.
  - I read the branch diff: only checks/notes, check-notes.ts, notes-blind.ts, 3 status lines, tests (notes-compare +26; check-notes status test mended to need blind+compare: stricter), BANK_STATUS. No skip/only/todo. Blind file lines our own. Did NOT run its tests (will run on 0096's merge).
- **Sent 0096:** the reader page and its test name the new checks kinds (`<skill>-blind.json`; notes `compare.json` as its own kind apart from a paper's; `apply-idea-read.json` if 0094 merged in); merge 0093's branch (and 0094's if it stopped on the same test only) with merge commits; nothing loosened.
- **Edited 0095 before it started:** blind notes no longer numbered (were 0096/0097); rule 12 added: may add a kind to the reader test + page if a new `checks/` file trips it; gate stat allows them.
- **Queue:** 0094 (running since 07:44 IST), 0095, 0096. Agent not idle.
- **On 0094:** likely stops on the same reader test (new `checks/apply-idea-read.json`; its gate stat forbids the page). If so, 0096 covers it; review both at 0096's merge. Otherwise: my own sample of the 54 (every 5th by sorted id, plus all moved ones up to 10): judge fit; moved records change only skill ids (+knowledge where needed), version, review; answers/status unchanged; counts.
- **On 0095:** parents re-derived by code; read every made unit whole, answer blind first; subjects new; trap kept per wrong choice; length within 15%; place set by code; longest rule; eight-words; reader page only if rule 12. Then send the two blind made notes (next free numbers; two sessions on made-blind.ts, compare by code; a question two readers do not agree on is made again). Then to for-owner Taken in.
- **On 0096:** merge commits keep 0093's (and 0094's) commits; test fails first on the old page; kinds added, none skipped; page sections by heading; compare.json same bytes; check-notes 0; all checks; types; full npm test in my copy (also covers 0093's tests); my blind-file read; status lines validated only for the 3 notes.
- **Next notes to write:** the two blind made notes (after 0095); made-again notes for failing items; learning notes for M-inference (S-supported-or-not, S-apply-idea; S-untangle-stem done) once 0094 lands, then its blind note. Write the next module's note when the queue drops to one.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** whether past VARC questions are held for a section of their own (planning chat asked him). Nothing of mine open.


- **Round 80:**

**Written:** Fri 18 Dec 2026, 07:50 IST, round 80.

- **Head of `main` last reviewed:** `989267a` (0092, the learning notes of M-stated-detail). **Sound.**
  - Diff from `7aaa561`: check-notes.ts (5 rules), notes-blind.ts (sheet: order, passage, question, choices only), 3 notes json, tests check-notes (+), notes-blind (+3), notes_made_up.ts, BANK_STATUS. No package, protected, past_papers, records, lists change; no skip/only/todo; no address/secret; no answer in commit messages or BANK_STATUS.
  - Ran in my copy: types 0; 306 tests; check.ts 0; check-copy 0; check-notes 0; lists --check 0; for-a-person --check 0; check-records --solved 0 all 24; eight-words over study/ (`~/scratch-varc/r75/eight.py`) 0.
  - Blind first from notes-blind: my answers L&R 2,3,4,1; untangle 3,2,1,4; eliminate 3,2,1,4: all 12 agree. Right choice longest by words: 0 of 12 (`~/scratch-varc/r80/ans.py`; try answer is under kept_apart.answer). Mistake ids re-derived (`~/scratch-varc/r80/ids.py`): 13/8/15 same as note.
  - Put to for-owner Taken in 07:50 for the planning chat's look.
- **Queue:** 0093 (running since 07:39 IST), 0094, 0095. Agent not idle.
- **On 0093:** blind commit first and alone; nothing of study/notes opened before (report + git log order); compare.json totals (expect 12 agree if the blind reader reads as I did); validated only per rule; differing items not mended. Then send the made-again note for any failing items, and the next module (M-inference: S-supported-or-not, S-apply-idea; S-untangle-stem already done) after 0094 lands.
- **On 0094:** my own sample of the 54 (every 5th by sorted id, plus all moved ones up to 10): judge fit; moved records change only skill ids (+knowledge where needed), version, review; answers/status unchanged; counts.
- **On 0095:** parents re-derived by code; read every made unit whole, answer blind first; subjects new; trap kept per wrong choice; length within 15%; place set by code; longest rule; eight-words. Then send 0096/0097 (two blind sessions on made-blind.ts, compare by code; a question two readers do not agree on is made again). Then to for-owner Taken in.
- **Next notes to write:** 0096, 0097 (blind made, after 0095); made-again notes for failing items; learning notes for the next modules, one module a note, each followed by its blind note. Write the next module's note when the queue drops to one, so the agent never idles.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** whether past VARC questions are held for a section of their own (planning chat asked him). Nothing of mine open.

## Earlier rounds

- **Round 79 (07:25 IST):**
**Written:** Fri 18 Dec 2026, 07:25 IST, round 79.

- **Head of `main` last reviewed:** `7aaa561` (0091, the lists settled). **Sound.**
  - Diff from `0b66d61`: check-records.ts (readLists returns habits from `## Habits`), lists.ts (habits in counts.json), records.ts (complete-paragraph off KINDS; comments), study/ skills, knowledge, kinds, modules, lists-proposal, counts.json; 2025-3 q10 solution (K id x2) + metadata (review 0091, v3, updated); docs/For_the_reader.md (lists lines + 3 counts the record changed: accepted); tests/lists-settled.test.ts (+3, mkdtemp tmp dirs); BANK_STATUS. No package, protected, past_papers, checks, notes change; no skip/only/todo; no request.
  - Ran in my copy: types 0; 282 tests; check.ts 0; check-copy 0; lists --check 0; for-a-person --check 0; check-notes 0; check-records --solved 0 all 24. grep K-ethics-terms|complete-paragraph: only kinds.md line 5 (allowed). counts.json: 13 kinds, 15 skills, habits [S-eliminate], 13 knowledge, missing/unused none. Versions 1:7, 2:600, 3:35 (as page).
- **Queue:** 0092 (running since 07:21 IST), 0093, 0094, 0095. Agent not idle.
- **On 0092 / 0093 / 0094 / 0095:** as round 78 below (kept here):
  - **0092:** read all three notes whole; answer every example and try myself first, blind (use notes-blind.ts); check longest/answer-spread myself by code; passages not past subjects, not each other's; last example CAT-like prose with a close wrong choice; try no easier; mistakes ids by the stated rules (re-derive by code: untangle first-way every 20th; eliminate any-way every 40th); shown_in faults match; old status test mended not removed; eight-words over study/notes; no answer in BANK_STATUS/commit messages. Then to for-owner Taken in for the planning chat's look.
  - **0093:** blind commit first and alone; nothing of study/notes opened before (report + git log order); compare.json totals; validated only per rule; differing items not mended. Then send the made-again note for any failing items, and the next module (M-inference: S-supported-or-not, S-apply-idea; S-untangle-stem already done) after 0094 lands.
  - **0094:** my own sample of the 54 (every 5th by sorted id, plus all moved ones up to 10): judge fit; moved records change only skill ids (+knowledge where needed), version, review; answers/status unchanged; counts.
  - **0095:** parents re-derived by code; read every made unit whole, answer blind first; subjects new; trap kept per wrong choice; length within 15%; place set by code; longest rule; eight-words. Then send 0096/0097 (two blind sessions on made-blind.ts, compare by code; a question two readers do not agree on is made again). Then to for-owner Taken in.
- **Next notes to write:** 0096, 0097 (blind made, after 0095); made-again notes for failing items; learning notes for the next modules, one module a note, each followed by its blind note. Write the next module's note when the queue drops to one, so the agent never idles.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** whether past VARC questions are held for a section of their own (planning chat asked him). Nothing of mine open.


- **Round 78 (07:14 IST):**
**Written:** Fri 18 Dec 2026, 07:14 IST, round 78.

- **Head of `main` last reviewed:** `0b66d61` (0090). Sound (round 76). No merge since.
- **New this round:** from-owner entry 6 (18 Dec 07:02): lists stand with changes (3 sentence skills NOT merged; complete-paragraph and K-ethics-terms dropped; S-eliminate a habit; pages to "decided by the planning chat, 18 Dec; a teacher's look still to come"). Learning-note shape stands + 4 changes (last example CAT grade with one close wrong choice; try no easier; mistake may be a misread question; right choice longest in at most one, by code; last passage in CAT prose). Order: lists note; learning notes a module at a time (M-stated-detail first), each item answered blind by a fresh session before "validated"; S-apply-idea read; own-sets sample (hold of entry 5 lifted for this sample only). **Never let the agent idle for a read: send, go on, say so under Decided.**
- **Queue (round 78, all sent now):**
  - **0091** lists settled: skills.md (Habits heading for S-eliminate), knowledge.md (K-ethics-terms out, K-academic-vocabulary widened), 2025-3 q10 record (K id only; answer/sure/status/key unchanged), complete-paragraph out of records.ts/kinds.md/modules.md/counts.json, status lines, lists-proposal.md head says what was decided (merge NOT taken), For_the_reader lines on lists.
  - **0092** M-stated-detail notes: S-locate-and-read rewritten, S-untangle-stem and S-eliminate new, all "draft"; check-notes stricter (status draft|validated; longest right choice ≤1; answer id ≤2 times; shown_in fault matches; "misread question" mistakes; S-eliminate names all six faults); notes-blind.ts sheet.
  - **0093** blind answer of 0092's items by a fresh session (sheet only), checks/notes/<skill>-blind.json, compare.json; "validated" only if every item agrees and blind sure; check-notes holds it.
  - **0094** S-apply-idea's uses read against its line; moved ones change skill ids only; checks/apply-idea-read.json; a check.
  - **0095** own-sets sample: 2 reading sets + 4 lone (order, odd, place, summary), parents by rule (all validated, none for-a-person, none re-solved; newest first); made/ folder; made.ts (place by code), check-made.ts, made-blind.ts; all "draft".
- **On 0091:** diff only the named files; `grep K-ethics-terms|complete-paragraph` clean outside lists-proposal and kinds.md dropped line; 2025-3 q10 only K id + version + review line; lists --check 0 and same bytes; test fails first; S-eliminate still valid id (habit); no 3-skill merge done.
- **On 0092:** read all three notes whole; answer every example and try myself first, blind (use notes-blind.ts); check longest/answer-spread myself by code; passages not past subjects, not each other's; last example CAT-like prose with a close wrong choice; try no easier; mistakes ids by the stated rules (re-derive by code: untangle first-way every 20th; eliminate any-way every 40th); shown_in faults match; old status test mended not removed; eight-words over study/notes; no answer in BANK_STATUS/commit messages.
- **On 0093:** blind commit first and alone; nothing of study/notes opened before (report + git log order); compare.json totals; validated only per rule; differing items not mended. Then send the made-again note for any failing items, and the next module (M-inference: S-supported-or-not, S-apply-idea, S-untangle-stem already done) after 0094 lands.
- **On 0094:** my own sample of the 54 (every 5th by sorted id, plus all moved ones up to 10): judge fit; moved records change only skill ids (+knowledge where needed), version, review; answers/status unchanged; counts.
- **On 0095:** parents re-derived by code; read every made unit whole, answer blind first; subjects new; trap kept per wrong choice; length within 15%; place set by code; longest rule; eight-words. Then send 0096/0097 (two blind sessions on made-blind.ts, compare by code; a question two readers do not agree on is made again). Then to for-owner Taken in for the planning chat.
- **Next notes to write:** 0096, 0097 (blind made, after 0095); made-again notes for any failing items; learning notes for the next modules, one module a note, each followed by its blind note.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21. Planning chat tells the owner it is ready for a teacher.
- **Open with the owner:** whether past VARC questions are held for a section of their own (planning chat asked him). Nothing of mine open.
- BANK_STATUS double 0039 line: only one 0039 line found now; dropped from my list.

- **Round 77 (06:07 IST):**
**Written:** Fri 18 Dec 2026, 06:07 IST, round 77 (nothing new; all below as round 76).

- **Head of `main` last reviewed:** `0b66d61` (0090, the two page mends). **Sound.**
  - Diff from `01845e5`: only `docs/For_the_reader.md` (3 lines), `tests/for-the-reader.test.ts` (+1 test, counts lone questions with direction null and needs that number on the page's `text` line), BANK_STATUS. No skip/only/todo, no address, no secret, no record/code/package/protected change; no request.
  - Ran in my copy on `0b66d61`: types 0; 279 tests; check.ts 0; `scripts/pastpapers/check-copy.ts` 0 (trivially: no raw-keys in my copy; path is pastpapers/, not bank/); check-notes 0; lists --check 0; for-a-person --check 0; check-records --solved 0 for all 24 papers.
  - My count: 204 lone questions, 6 with direction set: as the page says (198).
- **Queue (round 76):** empty. **The agent is idle** since 02:56 IST, waiting on the planning chat: the lists (for-owner Open 02:36) and the learning-note shape (Open 02:58). Said in for-owner Taken in 03:08.
- **Next notes, when from-owner answers:** lists decided -> note mending records to decided ids (139 if as proposed) and skills.md/knowledge.md (+ docs/For_the_reader.md section 8 line on lists). Shape stands -> learning notes in batches (a few skills a note), with whatever changes it rules; mend the 0089 slip (mistake "borrows a word" points to ex3 choice 4 whose line says "outside the text") in the first batch. BANK_STATUS double 0039 line (low; fold into a later note). Any future fetch note's gate names check-copy.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** the lists (02:36 IST); the learning-note shape (02:58 IST).

- **Round 75 (02:58 IST):**
# The supervisor's state

**Written:** Fri 18 Dec 2026, 02:58 IST, round 75.

- **Head of `main` last reviewed:** `01845e5` (0089, the learning-note sample). **Sound.**
  - Diff from `a33cbc8`: `scripts/bank/check-notes.ts` (reads files only, no fetch), `tests/check-notes.test.ts` (32 new) + `tests/notes_made_up.ts`, `study/notes/S-locate-and-read.json`, BANK_STATUS. No skip/only/todo, no address, no secret, no record/list/package/protected change.
  - Ran in my copy on `01845e5`: types 0; 278 tests; check-notes 0; check.ts 0; check-copy 0; lists --check 0; for-a-person --check 0; check-records --solved 0 for all 24 papers.
  - Rule-4 ids: my count 287 any / 241 first way; every 20th from the 1st = the same 13 ids (`python3 -I ~/scratch-varc/r75/ids.py` from bank root). Eight-words over all of `study/` incl. notes (`~/scratch-varc/r75/eight.py`): 0. No past passage on its four subjects (salt in 2 passages in passing only).
  - Read whole, answered blind first: ex1 2, ex2 3, ex3 1, try 4: all as the note. Findings for the planning chat (for-owner 02:58): examples well below CAT grade; mistakes should cover a misread stem; slip: mistake "borrows a word" (fault twist) points to ex3 choice 4 whose line says "outside the text".
- **Queue (round 75):** 0090 (running since 02:51 IST: the two page mends). Nothing after it.
- **On 0090:** diff only the page, `tests/for-the-reader.test.ts`, BANK_STATUS; page states 198 (or the count) and 2019-2 for the 6; section 8 says the shape stands (from-owner 17 Dec); test fails first; no record change.
- **Next notes:** after 0090 the agent stands idle until the planning chat decides the lists (02:36) and the note shape (02:58). When the lists decision lands: note mending records to decided ids (139 if as proposed) and skills.md/knowledge.md. When the shape stands: learning notes in batches (a few skills a note), with whatever changes it rules; mend the 0089 slip in the first batch. BANK_STATUS double 0039 line (low). Any future fetch note's gate names check-copy.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** the lists (02:36 IST); the learning-note shape (02:58 IST).



- **Round 74 (02:51 IST):**
**Written:** Fri 18 Dec 2026, 02:51 IST, round 74.

- **Head of `main` last reviewed:** `a33cbc8` (0088). **0087 (`eb68882`) sound; 0088 sound, its report read whole in round 74** (counts 30/39/7, 76 all solved; tests 240->246 fail-first; its two "not quite as worded" points, one reader-test line and a short page subsection, were in the diff I read in round 73: accepted, they make the test stricter).
  - 0087 diff from `8d084bc`: only `docs/For_the_reader.md`, `tests/for-the-reader.test.ts` (+2), BANK_STATUS. 0088 diff: `scripts/bank/for-a-person.ts` (reads records, writes one file; no fetch), `tests/for-a-person.test.ts` (+6), `checks/for-a-person.json`, page +17 lines, reader test +1 line, BANK_STATUS. No skip/only/todo, no address, no secret, no record/package/protected change.
  - Ran in my copy on `a33cbc8`: types 0; 246 tests; check.ts 0; check-copy 0; for-a-person --check 0; lists --check 0; check-records --solved 0 for all 24 papers.
  - for-a-person.json: settle 30 / glance 39 / no_key 7, ids the same as my list below; keys id year slot number group kind ours key sure status cases_in; longest value 47 chars.
  - Page read whole: sound. Two mends sent as **0090**: (1) VA `text` holds the direction line at its head (my count: 204 VA, 198 direction null, all 198 with a direction-like first line; 6 set, 2019-2); page must say so, with the count, test checks the count. (2) Section 8 calls the record shape a draft: wrong, from-owner entry 2 "keep it".
  - Agent's three questions answered in 0090: rests_on [1] for VA stands (entry 2 pt 4); sure+doubt allowed (decided, mine; in for-owner); empty doubt in second-solve = none.
- **Queue (round 74):** 0089 (running since 02:42 IST: learning-note sample, `S-locate-and-read`), 0090 (the two page mends).
- **On 0089:** diff only check-notes.ts, its test(s), the note json, BANK_STATUS; read the note whole: passages our own, 120-220 words, not a past subject; answer every example and the try myself first, blind; mistakes in our words with ids by the every-20th rule (check the ids against the sorted list of first-way S-locate-and-read questions); eight-words over study/notes; check-notes 0; tests rise. Then to for-owner "Taken in" for the planning chat to read (handbook 9 step 6).
- **On 0090:** diff only the page, `tests/for-the-reader.test.ts`, BANK_STATUS; page states 198 (or the count) and 2019-2 for the 6; section 8 says the shape stands (from-owner 17 Dec); test fails first; no record change.
- **Next notes:** after 0090 the agent stands idle until the planning chat decides the lists and reads the sample (said in for-owner 02:44). When the lists decision lands: note mending records to decided ids (139 if as proposed) and skills.md/knowledge.md. When the sample's shape stands: learning notes in batches. BANK_STATUS double 0039 line (low). Any future fetch note's gate names check-copy.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** the lists (02:36 IST).


- **Round 72 (02:38 IST):**
**Written:** Fri 18 Dec 2026, 02:38 IST, round 72.

- **Head of `main` last reviewed:** `8d084bc` (0086, the lists proposed). **Sound.**
  - Diff from `e133150`: `scripts/bank/lists.ts` (reads records and study lists, writes `study/counts.json` only; no fetch), `tests/lists.test.ts` (11 new, none skipped), `study/counts.json`, `study/kinds.md`, `study/modules.md`, `study/lists-proposal.md`, BANK_STATUS. No record, list (skills.md/knowledge.md), checks, past_papers, package or protected change.
  - Ran in my copy on `8d084bc`: types 0; 238 tests (227 + 11); check.ts 0; check-copy 0; lists.ts --check 0; lists.ts rerun gives same bytes; check-records --solved 0 for all 24 papers (form `--paper 2025-1`, not `2025-slot1`).
  - My count (`node ~/scratch-varc/r72/count.js <bank>`): kinds, skill any/first, knowledge any: all match the report; K-ethics-terms only 2025-3 q10. Eight-words over study/ vs all passages+questions (`python3 -I ~/scratch-varc/r72/eight.py` from bank root): 0.
  - Proposal: 13 kinds kept, complete-paragraph dropped; 9 modules in 2 sections; S-eliminate a habit; S-order/odd/place-sentence -> S-build-paragraph (138 records); K-ethics-terms dropped (1 record). Put to the planning chat under Open (02:36) with my yes; my one doubt: S-judge-summary (66 of 73 summary) by the same rule; I would keep it.
- **Queue (round 72):** 0087 (running since 02:27 IST: `docs/For_the_reader.md`), 0088 (list for a person), **0089** (sent round 72: learning-note sample for `S-locate-and-read`, `study/notes/S-locate-and-read.json` + `scripts/bank/check-notes.ts`; stops if 0088 not on main; stop after it for the planning chat).
- **On 0087:** diff only docs/For_the_reader.md, test(s), BANK_STATUS; page says "validated" may be shown as settled, "solved" not; key not official; re-solved records only a person validates; what a student sees and passages word for word are open; no site address; test fails before page. **Look at how it describes `text` of a question that stands alone:** direction line (and summary paragraph) inside `text`, `direction` null, except 2019-2's 6 typed ones. If the page does not say it plainly, mend by note; moving it out is a record-shape change: propose to the planning chat.
- **On 0088:** diff only the program, test(s), `checks/for-a-person.json`, docs/For_the_reader.md, BANK_STATUS; counts 30 settle / 39 glance / 7 no_key; no text in the file (eight-words); `--check` 0; tests rise, fail-first.
- **On 0089:** diff only check-notes.ts, its test(s), the note json, BANK_STATUS; read the note whole: passages our own, 120-220 words, not a past subject; answer every example and the try myself first, blind (do two careful readers agree?); mistakes in our words with ids by the every-20th rule (check the ids against the sorted list of first-way S-locate-and-read questions); eight-words over study/notes; check-notes 0; tests rise. Then to for-owner "Taken in" for the planning chat to read (handbook 9 step 6: sample read by them).
- **Next notes:** after 0089 the agent stands idle until the planning chat decides the lists and reads the sample. When the lists decision lands: note mending records to decided ids (139 records if as proposed) and skills.md/knowledge.md. When the sample's shape stands: learning notes in batches (a few skills a note), by my gate. Possible filler if idle long: read all 54 S-apply-idea uses against its line (a count, no record change) — only after the decision says it is wanted. BANK_STATUS double 0039 line (low). Any future fetch note's gate names check-copy.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Glance, where I lean our old answer: 2023-1 q21, 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** the lists (02:36 IST).

- **Round 71 (02:29 IST):**
**Written:** Fri 18 Dec 2026, 02:29 IST, round 71.

- **Head of `main` last reviewed:** `e133150` (0085, the 5 differs of 2017-2 read again with the key known). **Sound.**
  - Diff from `caf4585`: the 5 folders 2017-2 q01 q11 q13 q18 q28 (metadata, solution; css for the 4 persuaded), `checks/2017-slot2/order-pairs.json` (q01, q11 pairs), `checks/2017-slot2/key-compare.json`, BANK_STATUS. No script, test, config, package, passages, study, raw or protected change. No request; no key page or explanation opened (report).
  - Ran in my copy on `e133150`: types 0; 227 tests; check.ts 0; check-copy 0 (trivially here); check-records --solved 0 for all 24 papers.
  - My count: 605 agree, differ 30 (all not sure), no key 7; validated 566; re-solved after key 69 (39 now agree, 30 differ). Matches the report.
  - Answers: q01 53421 (persuaded, now sure), q11 43512 (persuaded), q18 4 (persuaded, sure -> not sure), q28 3 (persuaded, sure -> not sure), q13 3 kept (not persuaded, sure -> not sure). All 5: status solved, review 0085 entry, none validated.
  - **My read, answer first, all 5:** q01 I reach 53421; q11 43512; q18 4 (choice 1's "opponents" and disproving-only miss Bacon); q28 I lean 3 but the passage bears 1 too (not sure right); q13 I lean ours, 3 (paragraph 6: jams end when cars become a utility; 4 is the "full circle" point): not persuaded right. 0 to change. Handbook 9 stop rule: 1 of 34 open after the re-read: not met.
- **Queue (round 71):** 0086 (running since 02:17 IST: lists proposal), 0087 (`docs/For_the_reader.md`), **0088** (sent round 71: `scripts/bank/for-a-person.ts` + `checks/for-a-person.json`, groups settle / glance / no_key; stops if 0086 or 0087 not on main).
- **On 0086:** diff only `scripts/bank/lists.ts`, tests, `study/` (3 new md + counts.json), BANK_STATUS; no questions/passages/checks/past_papers change; skills.md/knowledge.md unchanged; tests rise; `lists.ts --check` 0; counts.json numbers only (kinds sum 642: my count before 0084/0085 fact-stated 118, inference 112, summary 66, order 63, main-idea 49, odd 48, strengthen-weaken 41, purpose 40, meaning 37, author-agrees 34, place 27, tone 4, assumption 3; 0084/0085 changed answers, not kinds); eight-words search over study/. Then the proposal to `for-owner.md` "Taken in" for the planning chat to decide (step 5 is theirs).
- **On 0087:** diff only docs/For_the_reader.md, test(s), BANK_STATUS; page says "validated" may be shown as settled, "solved" not; key not official; re-solved records only a person validates; what a student sees and passages word for word are open (not decided); no site address; test fails before page. **Look at how it describes `text` of a question that stands alone:** in every paper the direction line (and for summaries the short passage) sits inside `text`, with `direction` null, except 2019-2's 6 typed ones (page sets it apart). Round 5 decided direction out of the passage for passages only. If the page does not say this plainly, mend by note; moving it out is a record-shape change: propose to the planning chat, do not send. (This is the old "2025-1 summary question" item: it is all papers, not one.)
- **On 0088:** diff only the program, test(s), `checks/for-a-person.json`, docs/For_the_reader.md, BANK_STATUS; counts 30 settle / 39 glance / 7 no_key; no text in the file (eight-words search); `--check` 0; tests rise, fail-first.
- **Next notes:** after 0088 the agent stands idle until the planning chat decides the lists (step 6 learning-note sample is built on them). Said in for-owner 02:28. When the decision lands in from-owner: write the step-6 sample note (one skill's learning note, design copy section 5) and the note mending records to the decided list ids. BANK_STATUS double 0039 line (low). Any future fetch note's gate names check-copy.
- **For a person (30 settle):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key), 2017-2 q13 (I lean ours). Persuaded where I lean our old answer (a person's glance; in 0088's glance group): 2023-1 q21 (was in my old settle list by mistake: it agrees with the key now), 2018-1 q22, q28. 7 no key: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21.
- **Open with the owner:** none of mine.

- **Round 70 (02:18 IST):**
**Written:** Fri 18 Dec 2026, 02:18 IST, round 70.

- **Head of `main` last reviewed:** `caf4585` (0084, the 5 differs of 2017-1 read again with the key known). **Sound.**
  - Diff from `ee50ed3`: the 5 folders 2017-1 q07 q08 q19 q20 q30 (metadata review line + version; solution; css only for q08, q20), `checks/2017-slot1/key-compare.json`, BANK_STATUS. No script, test, config, package, passages, study, raw, order-pairs or protected change. No request; no key page opened.
  - Ran in my copy on `caf4585`: types 0; 227 tests; check.ts 0; check-copy 0 (trivially here); check-records --solved 0 for all 24 papers.
  - My count: differ 34 (sure 3: 2017-2 q13 q18 q28; rest not sure), no key 7. Matches the report (36 - 2 persuaded).
  - Answers: q07 2 (kept), q19 23145 (kept), q30 51423 (kept, sure -> not sure), q08 5 -> 1, q20 1 -> 2. Each persuaded one names what the first solve missed (q08: sentence 5 is the frame tying air to water; q20: paragraphs 2 and 4 correct a belief, not an explanation). Entry 5's guard met.
  - **My read, answer first, all 5:** q07 I pick 2 (as ours; choice 3's causal chain is wrong): not persuaded right. q08 I reach 1: persuaded right. q19 I pick 23145 (as ours; 3 cannot open on "reconfirm"): right. q20 I reach 2: right. **q30 I lean the key, 54123** (4's seven of 101 positives -> 1's "did not spread with such intensity" is the tight link): not persuaded is allowed, listed for a person; a person's glance should know I lean the key. 0 to change.
  - Low: q30 css still names the first solve's rivals (report says so; note asked css mended only where persuaded). Leave until a person settles it.
- **Queue (round 70):** 0085 (running since 02:11 IST: 2017-2 differs), 0086 (the lists proposal), 0087 (`docs/For_the_reader.md`).
- **On 0085:** as 0084, for 2017-2 q01 q11 q13 q18 q28; read the three sure ones (q13 q18 q28) with care, answer first with `~/scratch-varc/r48/showp.sh <bank> <paper> <q>`; if two careful readers would not agree on more than one in ten of the paper, stop and say so (handbook 9). Count with `node ~/scratch-varc/r33/count.js ~/dev/varc-bank`.
- **On 0086:** diff only `scripts/bank/lists.ts`, tests, `study/` (3 new md + counts.json), BANK_STATUS; no questions/passages/checks/past_papers change; skills.md/knowledge.md unchanged; tests rise; `lists.ts --check` 0; counts.json numbers only (kinds sum 642: my count before 0084/0085 fact-stated 118, inference 112, summary 66, order 63, main-idea 49, odd 48, strengthen-weaken 41, purpose 40, meaning 37, author-agrees 34, place 27, tone 4, assumption 3; 0084 changed answers, not kinds); eight-words search over study/. Then the proposal to `for-owner.md` "Taken in" for the planning chat to decide (step 5 is theirs).
- **On 0087:** diff only docs/For_the_reader.md, test(s), BANK_STATUS; page says "validated" may be shown as settled, "solved" not; key not official; re-solved records only a person validates; what a student sees and passages word for word are open (not decided); no site address; test fails before page.
- **Next notes:** step 6 (learning-note sample) waits on the planning chat's decision of the lists (after 0086). After 0087 the agent may stand idle until then: say so in for-owner when 0086 lands. Also look at the 2025-1 summary question that holds its direction line in `text`. No-key left (7: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21) for a later look or a person. BANK_STATUS double 0039 line (low). Any future fetch note's gate names check-copy.
- **For a person so far (30):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27, 2017-1 q07, 2017-1 q19, 2017-1 q30 (I lean the key). Persuaded where I lean our old answer (a person's glance): 2018-1 q22, q28.
- **Open with the owner:** none of mine.

- **Round 69 (02:12 IST):**
**Written:** Fri 18 Dec 2026, 02:12 IST, round 69.

- **Head of `main` last reviewed:** `ee50ed3` (0083, the 2iim key of 2017-2 read into records and compared). **Sound.**
  - Diff from `7b71a57`: the 34 `questions/2017-slot2/q*/metadata.json` (key block only), `past_papers/keys/2017-slot2.json` (fields: source, official, questions{key, matched, why_none}; nothing of the site's words), `checks/2017-slot2/key-compare.json`, BANK_STATUS. No script, test, config, package, passages, study, raw or protected change. raw-keys tracked 0. No request.
  - Ran in my copy on `ee50ed3`: types 0; 227 tests; check.ts 0; check-copy 0 (trivially: no raw-keys here); check-records --solved 0 for all 24 papers.
  - My count (`node ~/scratch-varc/r33/count.js`): validated 566 (491 sure, 75 not sure); agree 599 (sure 497, not sure 102); differ 36 (sure 4, not sure 32); no key 7. Matches the report.
  - 2017-2: 29 agree (24 sure, 5 not sure: q10 q23 q25 q30 q32, validated as entry 5 rules); differ q01, q11 (not sure orders), **q13, q18, q28 (sure)**. 3 of 27 sure differ: above the 1 in 20 rate; none of the three was in my round-65 read. q02 keyed on a tied choice by the exact-words rule (margin 0.087); agrees with ours.
- **Queue (round 69):** 0084 (running since 02:03 IST: 2017-1 differs), 0085 (2017-2 differs), 0086 (the lists proposal), 0087 (`docs/For_the_reader.md`).
- **On 0084:** as 0075 (5 folders: 2017-1 q07 q08 q19 q20 q30; pairs file only for a persuaded order; read all 5 answer first with `~/scratch-varc/r48/showp.sh <bank> <paper> <q>`). **On 0085:** same, for 2017-2 q01 q11 q13 q18 q28; read the three sure ones with care: if two careful readers would not agree on more than one in ten of the paper, stop and say so (handbook 9).
- **On 0086:** diff only `scripts/bank/lists.ts`, tests, `study/` (3 new md + counts.json), BANK_STATUS; no questions/passages/checks/past_papers change; skills.md/knowledge.md unchanged; tests rise; `lists.ts --check` 0; counts.json numbers only (kinds sum 642: my count before 0084/0085 fact-stated 118, inference 112, summary 66, order 63, main-idea 49, odd 48, strengthen-weaken 41, purpose 40, meaning 37, author-agrees 34, place 27, tone 4, assumption 3); eight-words search over study/. Then the proposal to `for-owner.md` "Taken in" for the planning chat to decide (step 5 is theirs).
- **On 0087:** diff only docs/For_the_reader.md, test(s), BANK_STATUS; page says "validated" may be shown as settled, "solved" not; key not official; re-solved records only a person validates; what a student sees and passages word for word are open (not decided); no site address; test fails before page.
- **Next notes:** step 6 (learning-note sample) waits on the planning chat's decision of the lists. Also look at the 2025-1 summary question that holds its direction line in `text`. No-key left (7: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21) for a later look or a person. BANK_STATUS double 0039 line (low). Any future fetch note's gate names check-copy.
- **For a person so far (27):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27. Persuaded where I lean our old answer (a person's glance): 2018-1 q22, q28.
- **Open with the owner:** none of mine.

- **Round 68 (02:05 IST):**
**Written:** Fri 18 Dec 2026, 02:05 IST, round 68.

- **Head of `main` last reviewed:** `7b71a57` (0082, the made-up test stems reworded). **Sound.**
  - Diff from `a467259`: `tests/bank_made_up.ts`, `tests/keys_made_up.ts`, `tests/keys.test.ts` (6 string lines: the order and odd-one stems, and the wrapped copy) + one BANK_STATUS line. No script, config, record, past_papers, study, package or protected change. check-copy unchanged. No .skip/.only/.todo. Stems still made up; word counts kept so the pinned hash holds (report).
  - Ran in my copy on `7b71a57`: types 0; 227 tests (same as before); check.ts 0; `scripts/pastpapers/check-copy.ts` 0 (trivially: no raw-keys on my box; the agent's copy: 1 -> 0, report); `scripts/bank/check-records.ts --solved --paper <y>-<s>` 0 for all 24 papers.
  - Paths for my checks: check-copy is `scripts/pastpapers/check-copy.ts`; check-records takes `--paper 2025-1` (not a positional).
- **Queue (round 68):** 0083 (running since 01:57 IST: 2017-2 key read into records and compared), 0084 (2017-1 differs), 0085 (2017-2 differs), 0086 (the lists proposal), 0087 (`docs/For_the_reader.md`).
- **On 0083, 0084:** as 0071/0072 and 0075 (count: `node ~/scratch-varc/r33/count.js ~/dev/varc-bank`; read 0084's 5 answer first with `~/scratch-varc/r48/showp.sh <bank> <paper> <q>`). Check 2017-2 not sure ones against the key. **On 0085:** same, for the 2017-2 differs.
- **On 0086:** diff only `scripts/bank/lists.ts`, tests, `study/` (3 new md + counts.json), BANK_STATUS; no questions/passages/checks/past_papers change; skills.md/knowledge.md unchanged; tests rise; `lists.ts --check` 0; counts.json numbers only (kinds sum 642: my count before 0084/0085 fact-stated 118, inference 112, summary 66, order 63, main-idea 49, odd 48, strengthen-weaken 41, purpose 40, meaning 37, author-agrees 34, place 27, tone 4, assumption 3); eight-words search over study/. Then the proposal to `for-owner.md` "Taken in" for the planning chat to decide (step 5 is theirs).
- **On 0087:** diff only docs/For_the_reader.md, test(s), BANK_STATUS; page says "validated" may be shown as settled, "solved" not; key not official; re-solved records only a person validates; what a student sees and passages word for word are open (not decided); no site address; test fails before page.
- **Next notes:** step 6 (learning-note sample) waits on the planning chat's decision of the lists. Also look at the 2025-1 summary question that holds its direction line in `text`. No-key left (7: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21) for a later look or a person. BANK_STATUS double 0039 line (low). Any future fetch note's gate names check-copy.
- **For a person so far (27):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27. Persuaded where I lean our old answer (a person's glance): 2018-1 q22, q28.
- **Open with the owner:** none of mine.


- **Round 67 (01:55 IST):**
**Written:** Fri 18 Dec 2026, 01:55 IST, round 67 (nothing new: 0081 stopped at start, as expected; state below is round 66's, still true).

- **Head of `main` last reviewed:** `a467259` (0077, the 2iim key page of 2017-2 kept). **Sound.**
  - Diff: BANK_STATUS only (one line). raw-keys tracked 0. Report: 3 requests (robots dry run; robots + 1 page), one host, all 200, no redirect, set-cookie 0; 48 of 80 across runs (45 after 0071 + 3: matches).
  - Ran in my copy on `a467259`: types 0; 227 tests; check.ts 0; check-records --solved 0 for all 24 papers. check-copy ends 0 in my copy only because raw-keys is not on my box: I cannot run it as the agent does.
- **What went wrong:** after 0077 kept the 2017-2 page, `check-copy.ts` ends 1 in the agent's copy: `tests/bank_made_up.ts` and `tests/keys_made_up.ts` share one 8-word run with the page (the CAT direction line form of the odd-one / order stems, "Five sentences (labelled 1, 2, 3, 4, and 5)..."). 0078, 0079 stopped at start (right); 0080 stopped (0078/0079 not on main); 0081 running, will stop (0080 not on main). 0077's gate did not name check-copy: any future fetch note's gate must run check-copy.
  - Not section 11: our own made-up words in a common form; nothing of the site's copied.
  - **Decided, the owner's to overrule:** reword our made-up stems; check-copy untouched.
- **Sent round 66:** **0082** (reword the made-up stems in the two test files, and any test quoting them, e.g. `tests/keys.test.ts:200`; check-copy unchanged; tests count same; `tests/pastpapers_kept.test.ts` DIRECTION looked at, kept if not flagged). **0083** = 0078 again, **0084** = 0079 again, **0085** = 0080 again (stops if 0083/0084 not on main), **0086** = 0081 again (stops if 0085 not on main); each stops if 0082 not on main. **0087** `docs/For_the_reader.md` + a test that every field path in the records is named on the page; no record change; says what a student sees is open with the owner.
- **Queue (round 67):** 0082 (running since 01:49 IST), 0083, 0084, 0085, 0086, 0087. 0081 stopped at start (0080 not on main), changed nothing: right.
- **On 0082:** diff only `tests/` + BANK_STATUS; check-copy.ts unchanged (`git diff main -- scripts` empty); test count 227 same; read the diff: no expectation dropped/widened; reworded stems keep what the reader needs. Report must show check-copy 1 → 0.
- **On 0083, 0084:** as 0071/0072 and 0075 (count: `node ~/scratch-varc/r33/count.js ~/dev/varc-bank`; read 0084's 5 answer first with `~/scratch-varc/r48/showp.sh <bank> <paper> <q>`). Check 2017-2 not sure ones against the key. **On 0085:** same, for the 2017-2 differs.
- **On 0086:** diff only `scripts/bank/lists.ts`, tests, `study/` (3 new md + counts.json), BANK_STATUS; no questions/passages/checks/past_papers change; skills.md/knowledge.md unchanged; tests rise; `lists.ts --check` 0; counts.json numbers only (kinds sum 642: my count before 0084/0085 fact-stated 118, inference 112, summary 66, order 63, main-idea 49, odd 48, strengthen-weaken 41, purpose 40, meaning 37, author-agrees 34, place 27, tone 4, assumption 3); eight-words search over study/. Then the proposal to `for-owner.md` "Taken in" for the planning chat to decide (step 5 is theirs).
- **On 0087:** diff only docs/For_the_reader.md, test(s), BANK_STATUS; page says "validated" may be shown as settled, "solved" not; key not official; re-solved records only a person validates; what a student sees and passages word for word are open (not decided); no site address; test fails before page.
- **Next notes:** step 6 (learning-note sample) waits on the planning chat's decision of the lists. Also look at the 2025-1 summary question that holds its direction line in `text`. No-key left (7: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21) for a later look or a person. BANK_STATUS double 0039 line (low).
- **For a person so far (27):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27. Persuaded where I lean our old answer (a person's glance): 2018-1 q22, q28.
- **Open with the owner:** none of mine.



- **Round 65 (01:40 IST):**
**Written:** Fri 18 Dec 2026, 01:40 IST, round 65.

- **Head of `main` last reviewed:** `f2f9575` (0076, CAT 2017 slot 2 solved blind, the last paper). **Sound.**
  - Files: 136 under `questions/2017-slot2/`, 10 under `passages/2017-slot2/`, `checks/2017-slot2/order-pairs.json` (q01 3 pairs; q11, q19, q34 4 each), BANK_STATUS. No code, test, config, package, study, raw, gitignore or protected change. Commits: build `478bd02`, solve `f1c4300`, key run `9dfacd7` (empty: no 2iim file yet, page marks none): solve before key.
  - Ran in my copy on `f2f9575`: types 0; 227 tests; check.ts 0; check-copy 0; check-records --solved 0 for all 24 papers.
  - My count: 2017-2 34 solved, 27 sure, 7 not sure (q01 q10 q11 q23 q25 q30 q32). Matches the report. Totals: validated 537; agree 570; differ 31; no key 41 (34 of 2017-2 not yet keyed + 7).
  - Blind: agent opened only 2024-1 q05 for layout (allowed). Slip (low): after the solve commit it searched 2017-2 read files for "key"; it saw no key value (the page marks none). Solve was already committed: no harm.
  - **My read, answer first, 17:** rule q = 1 mod 4 outside report sample and not-sure list (q05 q09 q17 q21 q29 q33) + q02 q06; every not sure (7); sure orders q19 q34. Same as the record on all 17 (on q01, q10, q11, q23, q25, q30, q32 I lean the record's answer too). **0 to change.**
- **Sent round 65:** **0080** (2017-2 differs, generic: list taken from key-compare.json; stops if 0078 or 0079 not on main; none differ → BANK_STATUS only). **0081** (step 5, the lists proposal: `scripts/bank/lists.ts` + test, `study/counts.json`, `study/kinds.md`, `study/modules.md`, `study/lists-proposal.md`; `lists.ts --check`; no record change; skills.md/knowledge.md not edited; stops if 0080 not on main).
- **Queue (round 65):** 0077 (running since 01:35 IST), 0078, 0079, 0080, 0081.
- **On 0077, 0078:** as 0071/0072 (count: `node ~/scratch-varc/r33/count.js ~/dev/varc-bank`). Check 2017-2 not sure ones against the key.
- **On 0079:** as 0075, 5 folders of 2017-1; pairs file only for a persuaded order; read all 5 answer first (`~/scratch-varc/r48/showp.sh <bank> <paper> <q>`). **On 0080:** same, for the 2017-2 differs.
- **On 0081:** diff only `scripts/bank/lists.ts`, tests, `study/` (3 new md + counts.json), BANK_STATUS; no questions/passages/checks/past_papers change; skills.md/knowledge.md unchanged; tests rise; `lists.ts --check` 0; counts.json numbers only (kinds sum 642: my count fact-stated 118, inference 112, summary 66, order 63, main-idea 49, odd 48, strengthen-weaken 41, purpose 40, meaning 37, author-agrees 34, place 27, tone 4, assumption 3 before 0079/0080); eight-words search over study/. Then the proposal goes to `for-owner.md` "Taken in" for the planning chat to decide (step 5 is theirs).
- **Next notes:** `docs/For_the_reader.md` (from-owner entry 2: "when all are solved"; all are solved now): what each field of each record means and which statuses may be shown (nothing shown as settled before key or person; entry 5's open question on what a student sees). Write it next round as 0082. Also look then at the 2025-1 summary question that holds its direction line in `text`. Then step 6 (learning-note sample) waits on the planning chat's decision of the lists. No-key left (7: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21) for a later look or a person. BANK_STATUS double 0039 line (low).
- **For a person so far (27):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27. Persuaded where I lean our old answer (a person's glance): 2018-1 q22, q28.
- **Open with the owner:** none of mine.



- **Round 64 (01:24 IST):**
**Written:** Fri 18 Dec 2026, 01:24 IST, round 64.

- **Head of `main` last reviewed:** `109b174` (0075, the 8 differs of 2018 read again). **Sound.**
  - Files: only the 8 question folders (persuaded 2018-1 q04, q22, q28, 2018-2 q25, q28: metadata/solution/css; not persuaded 2018-1 q01, 2018-2 q17, q27: metadata/solution), the two 2018 order-pairs files (q28 of each only), the two 2018 compare files, BANK_STATUS. No code, test, config, package, passages, study, raw or protected change. No request; no explanation or key page opened (report).
  - All 8: status solved, last review note 0075; none validated. Persuaded: version 3, doubt names the old answer and its case (read q22 whole). 2018-2 q25 persuaded and stays sure (as 2020-1 q01 in 0073). Not persuaded: version 2, not sure.
  - Ran in my copy on `109b174`: types 0; 227 tests; check.ts 0; check-copy 0; check-records --solved 0 for all 23 papers.
  - My count: validated 537 (467 sure, 70 not sure); agree 570; differ 31; no key 7. Matches the report.
  - **My read, answer first:** 2018-2 q25: I reach 3 (the key), clearly. 2018-2 q28: I reach 4213 (the key). 2018-1 q04: I lean the key 2 mildly (2 is the aside; 5 to 3 runs without it). 2018-1 q22: I lean our old 1 mildly (1 reads against "hidden"); record not sure, its doubt states that case: no change. 2018-1 q28: I lean our old 3241 mildly; the record's link (1's "transparently" before 2's quoted word) is a real thing in the sentences; not sure kept: no change. Not persuaded q01, q17, q27: doubts read; both cases written. 0 to change. Guard of entry 5 holds: each persuaded names a link.
  - Report notes: my 0075 named `scripts/pastpapers/check-records.ts`; the tool is `scripts/bank/check-records.ts`. 0079 says only `check-records.ts` (no folder): the agent will find it. Write `scripts/bank/` in new notes. The agent was unsure which check reads the pairs file: it is check-records (0016).
- **Sent round 64:** none (queue holds four).
- **Queue (round 64):** 0076 (running since 01:20 IST), 0077, 0078, 0079.
- **On 0076 merge:** as 0070; read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh <bank> 2017-slot2 qNN`). **On 0077, 0078:** as 0071/0072 (count: `node ~/scratch-varc/r33/count.js ~/dev/varc-bank`).
- **On 0079:** as 0075, 5 folders of 2017-1; pairs file only for a persuaded order; read all 5 answer first (`~/scratch-varc/r48/showp.sh <bank> <paper> <q>`).
- **Next notes:** 2017-2 differs (write it when 0078's compare is on main; copy 0079, path `scripts/bank/check-records.ts`). Then step 5 (the lists proposal) once all 24 solved and keyed: plan it after 0076 merges. No-key left (7: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21) for a later look or a person. BANK_STATUS double 0039 line (low).
- **For a person so far (27):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20, 2018-1 q01, 2018-2 q17, 2018-2 q27. Persuaded where I lean our old answer (a person's glance): 2018-1 q22, q28.
- **Open with the owner:** none of mine.


- **Round 63 (01:20 IST):**
**Written:** Fri 18 Dec 2026, 01:20 IST, round 63.

- **Head of `main` last reviewed:** `26a6906` (0074, the 5 differs of 2019 read again). **Sound.**
  - Files: only the 5 question folders (2019-1 q09, q20: metadata/solution; 2019-2 q18, q30, q33: metadata/solution/css), `checks/2019-slot2/order-pairs.json` (q18 only: 2→4, 3→1, first 2), the two 2019 compare files, BANK_STATUS. No code, test, config, package, passages, study, raw or protected change. No request; no explanation or key page opened (report).
  - All 5: status solved, not sure, last review note 0074; none validated. q18, q30, q33 persuaded (answer = key, version 3, doubt names the old answer and why weaker); q09, q20 not persuaded (version 2).
  - Ran in my copy on `26a6906`: types 0; 227 tests; check.ts 0; check-copy 0; check-records --solved 0 for all 23 papers.
  - My count: validated 537 (467 sure, 70 not sure); agree 565; differ 36; no key 7. 2019: 66 agree, 2 differ. Matches the report.
  - **My read, answer first:** 2019-2 q18: I reach 2431 (2's equivalence, then 4 defines categorizing by it); persuaded names a link. q30: I reach 1 (the turn after "however"). q33: I reach 1 (3 gives 2's pointing word its referent). 2019-1 q09: all five chain; I lean ours mildly, not sure. 2019-1 q20: cannot settle; both cases written. 0 to change. Guard of entry 5 holds.
- **Sent round 63:** none (queue holds five).
- **Queue (round 63):** 0075 (running since 01:09 IST), 0076, 0077, 0078, 0079.
- **On 0075:** as 0069, 8 folders; 2018 pairs only for persuaded orders; read all 8 answer first (`~/scratch-varc/r48/showp.sh <bank> <paper> <q>`).
- **On 0076 merge:** as 0070; read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh <bank> 2017-slot2 qNN`). **On 0077, 0078:** as 0071/0072 (count: `node ~/scratch-varc/r33/count.js ~/dev/varc-bank`).
- **On 0079:** as 0075, 5 folders of 2017-1; pairs file only for a persuaded order; read all 5 answer first.
- **Next notes:** 2017-2 differs (after 0078; write it when 0078's compare is on main). Then step 5 (the lists proposal) once all 24 solved and keyed: plan it after 0076 merges. No-key left (7: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21) for a later look or a person. BANK_STATUS double 0039 line (low).
- **For a person so far (24):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15, 2019-1 q09, 2019-1 q20.
- **Open with the owner:** none of mine.


- **Round 62 (01:09 IST):**
**Written:** Fri 18 Dec 2026, 01:09 IST, round 62.

- **Head of `main` last reviewed:** `11c51b5` (0073, the 5 differs of 2020 read again). **Sound.**
  - Files: only the 5 question folders (2020-1 q01, 2020-3 q23: metadata/solution/css; 2020-1 q12, 2020-2 q09, 2020-2 q15: metadata/solution), the three 2020 compare files, BANK_STATUS. No code, test, config, package, passages, study, raw or protected change. No request; no explanation or key page opened (report).
  - All 5: status solved, review entry note 0073; none validated. q01 (sure) and q23 (not sure) persuaded, agrees_with_ours true, version 3; q12, q09, q15 not persuaded, version 2 (q15 was sure, now not sure).
  - Ran in my copy on `11c51b5`: types 0; 227 tests; check.ts 0; check-copy 0; check-records --solved 0 for all 23 papers.
  - My count: validated 537 (467 sure, 70 not sure); agree 562; differ 39; no key 7. 2020: 71 agree, 3 differ, as the report.
  - **My read, answer first:** 2020-1 q01: I reach the key 4 (the paragraph's setting aside of old mechanisms; the record names it, not the key). 2020-3 q23: I lean the key 3 mildly (sentence 1's pointer to 4); not sure is right. 2020-2 q09: I lean ours 5. q12, q15: both cases written in doubt; read the doubts only. 0 to change. Guard of entry 5 holds: each persuaded names a thing in the passage.
- **Sent round 62:** none (queue holds six).
- **Queue (round 62):** 0074 (running since 01:03 IST), 0075, 0076, 0077, 0078, 0079.
- **On 0074:** as 0069, 5 folders; 2019-2 pairs file only if q18 persuaded. **On 0075:** as 0069, 8 folders; 2018 pairs only for persuaded orders; read all 8 answer first (`~/scratch-varc/r48/showp.sh <bank> <paper> <q>`).
- **On 0076 merge:** as 0070; read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh <bank> 2017-slot2 qNN`). **On 0077, 0078:** as 0071/0072 (count: `node ~/scratch-varc/r33/count.js ~/dev/varc-bank`).
- **On 0079:** as 0075, 5 folders of 2017-1; pairs file only for a persuaded order; read all 5 answer first.
- **Next notes:** 2017-2 differs (after 0078). Then step 5 (the lists proposal) once all 24 solved and keyed: plan it after 0076 merges. No-key left (7: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21) for a later look or a person. BANK_STATUS double 0039 line (low).
- **For a person so far (22):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03, 2020-1 q12, 2020-2 q09, 2020-2 q15.
- **Open with the owner:** none of mine.


- **Round 61 (01:05 IST):**
**Written:** Fri 18 Dec 2026, 01:05 IST, round 61.

- **Head of `main` last reviewed:** `3b13fb8` (0072, the 2iim key of 2017-1). **Sound.** Also `d316af6` (0071): diff BANK_STATUS only; report: 3 requests, one host, 200s, 45 of 80 across runs; raw-keys tracked 0; set-cookie 0.
  - 0072 files: only `past_papers/keys/2017-slot1.json` (source/official false/questions: ids, key, match scores, why_none), 32 `questions/2017-slot1/*/metadata.json` (key, status, review, version only), `checks/2017-slot1/key-compare.json`, BANK_STATUS. Other key files same bytes. No code, test, config, package, passages, study, raw or protected change. No request.
  - Ran in my copy on `3b13fb8`: types 0; 227 tests; check.ts 0; check-copy 0; check-records (`scripts/bank/check-records.ts`) --solved 0 for all 23 papers.
  - My count: validated 537 (467 sure, 70 not sure); agree 560; differ 41; no key 7. Matches the report.
  - 2017-1 differs: q07 (summary), q08 (odd), q19 (order), q20 (main idea), q30 (order, sure). No key: q03 (their third choice matches none of ours), q05 (their letter and their words name different choices). My leans of round 60: q08 rival 1 = the key; q19 my 23514 is neither ours nor the key's 32145.
- **Sent round 61:** **0079** (the 5 differs of 2017-1, copy of 0075; stops if 0075 not on main).
- **Queue (round 61):** 0073 (running since 00:55 IST), 0074, 0075, 0076, 0077, 0078, 0079.
- **On 0073:** as 0069, 5 folders. **On 0074:** as 0069, 5 folders; 2019-2 pairs file only if q18 persuaded. **On 0075:** as 0069, 8 folders; 2018 pairs only for persuaded orders; read all 8 answer first (`~/scratch-varc/r48/showp.sh`).
- **On 0076 merge:** as 0070; read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh <bank> 2017-slot2 qNN`). **On 0077, 0078:** as 0071/0072 (count: `node ~/scratch-varc/r33/count.js ~/dev/varc-bank`).
- **On 0079:** as 0075, 5 folders of 2017-1; pairs file only for a persuaded order; read all 5 answer first.
- **Next notes:** 2017-2 differs (after 0078). Then step 5 (the lists proposal) once all 24 solved and keyed: plan it after 0076 merges. No-key left (7: 2017-1 q03 q05; 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21) for a later look or a person. BANK_STATUS double 0039 line (low).
- **For a person so far (19):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03.
- **Open with the owner:** none of mine.


- **Round 60 (00:53 IST):**
**Written:** Fri 18 Dec 2026, 00:53 IST, round 60.

- **Head of `main` last reviewed:** `8d8c267` (0070, CAT 2017 slot 1 solved blind). **Sound.** `main` is now at `d316af6` (0071 merged; its diff is BANK_STATUS only; report not yet in the mailbox: review next round).
  - Files: 136 under `questions/2017-slot1/`, 10 under `passages/2017-slot1/`, `checks/2017-slot1/order-pairs.json` (4 orders), BANK_STATUS. No code, test, config, package, study, raw, gitignore or protected change. Commits: build `7b5a607`, solve `738f4db`, key run `edd0eed` (1 first-site mark, q01, agrees): solve before key.
  - Ran in my copy on `d316af6`: types 0; 227 tests; check.ts 0; check-copy 0 (`scripts/pastpapers/check-copy.ts`); check-records --solved 0 for all 23 papers.
  - My count: 2017-1 34 solved, 26 sure, 8 not sure (q01 q07 q08 q16 q17 q19 q20 q26). Matches the report. Totals unchanged: validated 510; agree 533; differ 36; no key 5 (+34 of 2017-1 not yet keyed).
  - Blind: agent opened only 2024-1 q01 for layout (allowed).
  - **My read, answer first, 18:** rule q = 1 mod 4 outside report sample and not-sure list (q05 q09 q21 q25 q29 q33) + q02 q06; every not sure (8); sure orders q27 q30. Same as the record on 15. q30: my first order differed (54231); on a second look agree with 51423. q08: I lean the named rival 1. q19: I lean 23514, which the record lists among the failing near rivals (its named rival is 23154); the key in 0072 will tell. q07: agree mildly with 2. **0 to change.**
- **Sent round 60:** **0076** (solve 2017-2, copy of 0070; my scratch build: 34 q, 5 p, 24 tied, 10 alone, 7 typed all 5 sentences: orders q01 q11 q19 q34, odd q09 q10 q27; p2 one paragraph), **0077** (key page 2017-2), **0078** (key 2017-2; stops if 0072 not on main).
- **Queue (round 60):** 0072 (next), 0073, 0074, 0075, 0076, 0077, 0078. (0071 merged, report pending.)
- **On 0071 report:** as 0067: requests ≤3, one host, 200s; raw-keys tracked 0; only BANK_STATUS.
- **On 0072 merge:** as 0068 (count: `node ~/scratch-varc/r33/count.js ~/dev/varc-bank`); check 2017-1 q19 and q08 against the key (my lean differs). **On 0073:** as 0069, 5 folders. **On 0074:** as 0069, 5 folders; 2019-2 pairs file only if q18 persuaded. **On 0075:** as 0069, 8 folders; 2018 pairs only for persuaded orders; read all 8 answer first (`~/scratch-varc/r48/showp.sh`).
- **On 0076 merge:** as 0070; read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh <bank> 2017-slot2 qNN`). **On 0077, 0078:** as 0071/0072.
- **Next notes:** 2017-1 and 2017-2 differs (after 0072, 0078). Then step 5 (the lists proposal) once all 24 solved and keyed: plan it after 0076 merges. No-key left (5: 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21) for a later look or a person. BANK_STATUS double 0039 line (low).
- **For a person so far (19):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03.
- **Open with the owner:** none of mine.

- **Round 59 (00:38 IST):**
**Written:** Fri 18 Dec 2026, 00:38 IST, round 59.

- **Head of `main` last reviewed:** `4a6e327` (0069, the 3 differs of 2021 read again). **Sound.**
  - Files: only the 3 question folders (2021-1 q14 metadata/solution/css; 2021-1 q21, 2021-3 q03 metadata/solution), the two compare files (2021-1, 2021-3), BANK_STATUS. No code, test, config, package, passages, study, raw or protected change. No request; no explanation or key page opened (report).
  - All 3: status solved, not sure, review entry note 0069; none validated. q14 persuaded (answer = key 1, agrees_with_ours true, version 3); q21, q03 not persuaded.
  - Ran in my copy on `4a6e327`: types 0; 227 tests; check.ts 0; check-copy 0; check-records --solved 0 for all 22 papers (ids as `2021-1`).
  - My count: validated 510 (444 sure, 66 not sure); agree 533; differ 36; no key 5. Matches the report.
  - **My read, answer first:** q14 I reach the key (1 states the passage's hedged hypothesis as fact; the record names that). q21 I lean the key mildly. q03 I lean ours. 0 to change.
- **Sent round 59:** **0075** (2018 differs, copy of 0074: 2018-1 q01 q04 q22 q28; 2018-2 q17 q25 q27 q28; all typed: summary 1, odd-one-out 4, orders 3; stops if 0074 not on main).
- **Queue (round 59):** 0070 (running since 00:29 IST), 0071, 0072, 0073, 0074, 0075.
- **On 0070 merge look for:** as 0066; 2017-1 typed 7 all 5 sentences; order pairs of 4 orders, 16 rivals each; read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh <bank> 2017-slot1 qNN`).
- **On 0071, 0072:** as 0067/0068 (count: `node ~/scratch-varc/r33/count.js ~/dev/varc-bank`; check-records takes `--paper 2017-1`). **On 0073:** as 0069, 5 folders. **On 0074:** as 0069, 5 folders; 2019-2 pairs file only if q18 persuaded. **On 0075:** as 0069, 8 folders; 2018 pairs files only for persuaded orders; read all 8 answer first (`~/scratch-varc/r48/showp.sh`).
- **Next notes:** 2017-2 solve (+ page + key; build first in scratch for its numbers), then 2017-1 and 2017-2 differs. Then step 5 (the lists proposal) once all 24 solved. No-key left (5: 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21) for a later look or a person. BANK_STATUS double 0039 line (low).
- **For a person so far (19):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22, 2021-1 q21, 2021-3 q03.
- **Open with the owner:** none of mine.

- **Round 58 (00:30 IST):**
**Written:** Fri 18 Dec 2026, 00:30 IST, round 58.

- **Head of `main` last reviewed:** `2ce597c` (0068, the 2iim key of 2018-2). **Sound.** Also `836f8af` (0067): diff is BANK_STATUS only; report: 3 requests, one host (`online.2iim.com`), 200s, 42 of 80 across runs; raw-keys tracked 0; set-cookie 0.
  - 0068 files: only `past_papers/keys/2018-slot2.json` (source/official false/questions), 34 `questions/2018-slot2/*/metadata.json` (only key, status, review, version), `checks/2018-slot2/key-compare.json`, BANK_STATUS. No code, test, config, package, passages, study, raw or protected change. No request.
  - Ran in my copy on `2ce597c`: types 0; 227 tests; check.ts 0; check-copy 0; check-records --solved 0 for all 22 papers.
  - My count: validated 510 (444 sure, 66 not sure); agree 532; differ 37; no key 5. Matches the report.
  - 2018-2 differs: q17 (order, not sure), q25 (sure), q27 (not sure), q28 (order, not sure). To the 2018 re-read.
- **Sent round 58:** **0074** (2019 differs, copy of 0073: 2019-1 q09 q20; 2019-2 q18 q30 q33; three odd-one-out, one order, one summary; stops if 0073 not on main).
- **Queue (round 58):** 0069 (running since 00:23 IST), 0070, 0071, 0072, 0073, 0074.
- **On 0069 merge look for:** as 0065: only the 3 folders + compare + BANK_STATUS; none validated; read all 3, answer first (`~/scratch-varc/r48/showp.sh <bank> <paper> <q>`).
- **On 0070 merge look for:** as 0066; 2017-1 typed 7 all 5 sentences; order pairs of 4 orders, 16 rivals each; read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh <bank> 2017-slot1 qNN`).
- **On 0071, 0072:** as 0067/0068 (count: `node ~/scratch-varc/r33/count.js ~/dev/varc-bank`). **On 0073:** as 0069, 5 folders. **On 0074:** as 0069, 5 folders; 2019-2 pairs file only if q18 persuaded.
- **Next notes:** 2018 differs (8: 2018-1 q01 q04 q22 q28; 2018-2 q17 q25 q27 q28; orders 2018-1 q28, 2018-2 q17 q28), then 2017-2 solve (+ page + key; build first in scratch for its numbers), then 2017 differs. Then step 5 (the lists proposal) once all 24 solved. No-key left (5: 2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21) for a later look or a person. BANK_STATUS double 0039 line (low).
- **For a person so far (17):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22.
- **Open with the owner:** none of mine.


- **Round 57 (00:22 IST):**
**Written:** Fri 18 Dec 2026, 00:22 IST, round 57.

- **Head of `main` last reviewed:** `fa93238` (0066, CAT 2018 slot 2 solved blind). **Sound.** `main` is now at `836f8af` (0067 merged; its diff is BANK_STATUS only; report not yet in the mailbox: review next round).
  - Files: 136 under `questions/2018-slot2/`, 10 under `passages/2018-slot2/`, `checks/2018-slot2/order-pairs.json`, BANK_STATUS. No code, test, config, package, study, raw, gitignore or protected change. Commits: build `5f415a0`, solve `1383507`, then key run (empty) `0360c65`: solve before key.
  - Ran in my copy on `836f8af`: types 0; 227 tests; check.ts 0; check-copy 0; check-records --solved 0 for all 22 papers.
  - My count: 2018-2 34 solved, 27 sure, 7 not sure (q01 q10 q17 q23 q27 q28 q30). Matches the report. Totals unchanged: validated 480; agree 502; differ 33; no key 5 (+34 of 2018-2 not yet keyed).
  - Blind: agent opened only 2024-1 q01 for layout (allowed).
  - **My read, answer first, 17 questions:** rule: q = 1 mod 4 not in the report's sample or not-sure list (q05 q09 q21 q25 q29 q33) + q02 q06; every not sure (7); the 2 sure orders (q24 q26). Same as the record on 15. q10: I lean rival 4, q01: I lean rival 2; both already "not sure" with that rival named. q25 I first had 3, on a second look agree with 1. **0 to change.**
- **Sent round 57:** **0070** (solve 2017-1, copy of 0066; 7 typed, all 5 sentences: orders q19 q26 q27 q30, odd q08 q15 q29; 16 one-move rivals for an order of five; p2 para 5 no stop as read), **0071** (key page 2017-1), **0072** (key 2017-1), **0073** (2020 differs: 2020-1 q01 q12; 2020-2 q09 q15; 2020-3 q23; two odd-one-out; no-key 4 left out).
- **Queue (round 57):** 0068 (next), 0069, 0070, 0071, 0072, 0073. (0067 merged, report pending.)
- **On 0067 report:** as 0062: requests ≤3, one host, 200s; raw-keys tracked 0; only BANK_STATUS.
- **On 0068 merge:** as 0063: only 2018-2 key file, metadata, compare, BANK_STATUS; other key files same bytes; my count (`node ~/scratch-varc/r33/count.js ~/dev/varc-bank`).
- **On 0069 merge look for:** as 0065: only the 3 folders + compare + BANK_STATUS; none validated; read all 3, answer first (`~/scratch-varc/r48/showp.sh <bank> <paper> <q>`).
- **On 0070 merge look for:** as 0066; 2017-1 typed 7 all 5 sentences; order pairs of 4 orders, 16 rivals each; read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh <bank> 2017-slot1 qNN`); my scratch build gave the same numbers (clone deleted).
- **On 0071, 0072:** as 0067/0068. **On 0073:** as 0069, 5 folders; odd-one-out link reasoning.
- **Next notes:** then 2019 differs (5: 2019-1 q09 q20; 2019-2 q18 q30 q33), then 2018 differs (2018-1 q01 q04 q22 q28 + 2018-2's once keyed), then 2017-2 solve (+ page + key; build first in scratch for its numbers), then 2017 differs. Then step 5 (the lists proposal) once all 24 solved. No-key left (5) for a later look or a person. BANK_STATUS double 0039 line (low).
- **For a person so far (17):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22.
- **Open with the owner:** none of mine.



- **Round 56 (00:08 IST):**
**Written:** Fri 18 Dec 2026, 00:08 IST, round 56.

- **Head of `main` last reviewed:** `14256e4` (0065, the 11 differs of 2022 read again). **Sound.**
  - Files: only the 11 question folders (metadata, solution; css for the 5 persuaded), `checks/2022-slot1/order-pairs.json` and `checks/2022-slot3/order-pairs.json` (q11, q01: new orders), the three 2022 key-compare files, BANK_STATUS. No code, test, config, package, passages, study, raw or protected change. No request; no explanation or key page opened (report).
  - All 11: status solved, not sure, one review entry note 0065; none validated. Persuaded 5 (2022-1 q01 q11 q20; 2022-3 q01 q11): answer = key, agrees_with_ours true; the old answer is in `wrong` and `doubt`. Not persuaded 6: answer stays, both cases in doubt.
  - Ran in my copy on `14256e4`: types 0; 227 tests; check.ts 0; check-copy 0 (no raw-keys on my box); check-records --solved 0 for all 21 papers.
  - My count: validated 480 (418 sure, 62 not sure); agree 502; differ 33; no key 5. Matches the report.
  - **My read of all 11, answer first:** agree with all 5 persuaded (each names a thing in the passage). Not persuaded, all truly argue: 2022-1 q06 q09 q24 I lean ours; 2022-2 q13, 2022-3 q20 I lean the key; 2022-3 q22 the key mildly. 0 to change.
- **Sent round 56:** **0069** (2021 differs re-read, copy of 0065: 2021-1 q14 q21, 2021-3 q03; no orders; stops if 0065 not on main).
- **Queue (round 56):** 0066 (running since 00:03 IST), 0067, 0068, 0069.
- **On 0066 merge look for:** as 0061; read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh <bank> 2018-slot2 qNN`); no record of 2018-1 or other paper opened; typed 4/5 each.
- **On 0067, 0068:** as 0062/0063 (0068 runs on the 0064 reader: expect typed set-apart lines keyed "alone, their block before it joined").
- **On 0069 merge look for:** as 0065: only the 3 folders + compare + BANK_STATUS; none validated; read all 3, answer first (`~/scratch-varc/r48/showp.sh <bank> <paper> <q>`). Then send 2020 differs (5: 2020-1 q01 q12; 2020-2 q09 q15; 2020-3 q23), then 2019 (5: 2019-1 q09 q20; 2019-2 q18 q30 q33), then 2018 (2018-1 q01 q04 q22 q28 + 2018-2's once keyed).
- **Next notes:** 2017-1 solve (+ page + key) after I read 0066 (tell it: p2 para 5 ends without a stop, as read; decided round 49), then 2017-2. Then step 5 (the lists proposal) once all 24 solved. No-key left (5) for a later look or a person. BANK_STATUS double 0039 line (low). Rule "tools only from the repo" in every note.
- **For a person so far (17):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22, 2022-1 q06, 2022-1 q09, 2022-1 q24, 2022-2 q13, 2022-3 q20, 2022-3 q22.
- **Open with the owner:** none of mine.


- **Round 55 (23:59 IST):**
**Written:** Thu 17 Dec 2026, 23:59 IST, round 55.

- **Head of `main` last reviewed:** `ed3ca42` (0064, the key reader reads a direction line set apart). **Sound.**
  - Files: read-keys.ts (diff read whole: a closed rule by place; tried only after the question failed in its passage and alone; the block only one that matched none of our passages for "no sure match"; bar/margin untouched), tests/keys.test.ts (+3, 224→227, only added, all made-up words), tests/keys_made_up.ts, 2 key files (2018-1, 2019-2), 5 metadata, 2 compare files, BANK_STATUS. No config, fetch, package, passages, study, raw or protected change; no request (report).
  - Ran in my copy on `ed3ca42`: types 0; 227 tests; check.ts 0; check-copy 0; check-records --solved 0 for all 21 papers.
  - sha256 of the other 19 key files the same as `7cfbeb8`. In the 2 changed: top fields same; only the 5 formerly null entries changed (2018-1 q02 q04 q21; 2019-2 q17 q18). Metadata: only those 5.
  - My count: validated 480 (418 sure, 62 not sure); agree 497; differ 38; no key 5 (2018-1 q16; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21). Matches the report.
  - New differs: 2018-1 q04 (ours 1, key 2, not sure), 2019-2 q18 (order, not sure). Add to their year's re-read.
- **Sent round 55:** nothing (queue holds four).
- **Queue (round 55):** 0065 (running since 23:53 IST), 0066, 0067, 0068.
- **On 0065 merge look for:** as 0059: only the 11 folders + 2022 pairs (orders persuaded only) + compare + BANK_STATUS; none validated; read all 11, answer first (`~/scratch-varc/r48/showp.sh <bank> <paper> <q>`); no tool outside the repo. Then send 2021 differs (3: 2021-1 q14 q21; 2021-3 q03), then 2020 (5: 2020-1 q01 q12; 2020-2 q09 q15; 2020-3 q23), then 2019 (5: 2019-1 q09 q20; 2019-2 q18 q30 q33), then 2018 (2018-1 q01 q04 q22 q28 + 2018-2's once keyed).
- **On 0066 merge look for:** as 0061; read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh <bank> 2018-slot2 qNN`); no record of 2018-1 or other paper opened; typed 4/5 each.
- **On 0067, 0068:** as 0062/0063 (0068 runs on the 0064 reader: expect typed set-apart lines keyed "alone, their block before it joined").
- **Next notes:** 2017-1 solve (+ page + key) after I read 0066 (tell it: p2 para 5 ends without a stop, as read; decided round 49), then 2017-2. Then step 5 (the lists proposal) once all 24 solved. No-key left (5) for a later look or a person. BANK_STATUS double 0039 line (low). Rule "tools only from the repo" in every note.
- **For a person so far (11):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22.
- **Open with the owner:** none of mine.


- **Round 54 (23:53 IST):**
**Written:** Thu 17 Dec 2026, 23:53 IST, round 54.

- **Head of `main` last reviewed:** `7cfbeb8` (0063, the 2iim key of 2018-1). **Sound.**
  - Files: only `past_papers/keys/2018-slot1.json`, 30 `questions/2018-slot1/*/metadata.json`, `checks/2018-slot1/key-compare.json`, BANK_STATUS. No code, test, config, package, passages, study, raw or protected change. raw-keys tracked 0. No request (report). Key file holds source/official/questions only (ids, key, match scores, why_none).
  - Ran in my copy on `7cfbeb8`: types 0; 224 tests; check.ts 0; check-copy 0; check-records --solved 0 for all 21 papers.
  - My count: validated 477 (417 sure, 60 not sure); agree 494; differ 36; no key 10. Matches the report.
  - 2018-1 differs: q01 (ours 1, key 3, not sure), q22 (ours 1, key 5, sure), q28 (order, sure). No key: q02 q04 q21 (direction line set apart; 0064 should key them), q16 (weak at the choice; 0064 will not touch it).
- **Sent round 54:** nothing (queue holds five).
- **Queue (round 54):** 0064 (running since 23:46 IST), 0065, 0066, 0067, 0068.
- **On 0064 merge look for:** read-keys.ts diff whole (rule by position, not words; bar 0.8 / margin 0.2 untouched); test added, fail-before named; sha256 of every other key file same; only formerly unkeyed entries of 2019-2 (q17 q18) and 2018-1 (q02 q04 q21) changed; metadata only of newly keyed; my count after (`node ~/scratch-varc/r33/count.js ~/dev/varc-bank`).
- **On 0065 merge look for:** as 0059: only the 11 folders + 2022 pairs (orders persuaded only) + compare + BANK_STATUS; none validated; read all 11, answer first (`~/scratch-varc/r48/showp.sh <bank> <paper> <q>`); no tool outside the repo. Then send 2021 differs (3: 2021-1 q14 q21; 2021-3 q03), then 2020 (5: 2020-1 q01 q12; 2020-2 q09 q15; 2020-3 q23), then 2019 (2019-1 q09 q20; 2019-2 q30 q33), then 2018-1 (q01 q22 q28) and 2018-2's once keyed.
- **On 0066 merge look for:** as 0061; read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh <bank> 2018-slot2 qNN`); no record of 2018-1 or other paper opened; typed 4/5 each.
- **On 0067, 0068:** as 0062/0063.
- **Next notes:** 2017-1 solve (+ page + key) after I read 0066 (tell it: p2 para 5 ends without a stop, as read; decided round 49), then 2017-2. Then step 5 (the lists proposal) once all 24 solved. The no-key questions left after 0064 (2018-1 q16; 2020's 4) for a later look or a person. BANK_STATUS double 0039 line (low). Rule "tools only from the repo" in every note.
- **For a person so far (11):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22.
- **Open with the owner:** none of mine.

- **Round 53 (23:45 IST):**
**Written:** Thu 17 Dec 2026, 23:45 IST, round 53.

- **Head of `main` last reviewed:** `e82a274` (0062). **Sound.** Also `8cc0198` (0061, solve 2018-1). **Sound.**
  - 0061 files: only `questions/2018-slot1/` (34 × 4), `passages/2018-slot1/` (5 × 2), `checks/2018-slot1/order-pairs.json`, BANK_STATUS. 0062: only BANK_STATUS. No code, test, config, package, study, raw or protected change. raw-keys tracked 0. Requests: 3 in 0062, 39 of 80 across runs (report).
  - Ran in my copy on `e82a274`: types 0; 224 tests; check.ts 0; check-copy 0; check-records --solved 0 for all 21 papers.
  - My count 2018-1: 34 solved, 26 sure, 8 not sure (q01 q03 q04 q16 q20 q21 q23 q26; under a quarter). Typed 7, each 4/5 sentences. Kept page keys only q01 (3; ours 1, not sure, rival 3). Matches the report.
  - **My read, answer first (16: q02 q05 q08 q11 q14 q17 q28 q29 + every not sure/order q01 q03 q04 q16 q20 q21 q23 q26):** agree all 16. q01 and q04 I am not sure either (q01 I lean ours, 1). 0 to change.
- **Sent round 53:** **0066** (solve 2018-2, copy of 0061; 34 q, 5 passages, 24 tied, 10 alone; typed q01 q17 q24 q25 q26 q27 q28 (orders by direction q17 q24 q26 q28; odd q01 q25 q27); stops if 0061 not on main; rule 16 tools only from the repo; sample q3 8 13 18 23). **0067** (its 2iim page, copy of 0062; ≤ 42 of 80). **0068** (its key, copy of 0063; stops if 0064 not on main; totals over 22).
- **Queue (round 53):** 0063 (running since 23:41 IST), 0064, 0065, 0066, 0067, 0068.
- **On 0063 merge look for:** as 0058: only 2018-1 key file, metadata, compare, BANK_STATUS; my count after (`node ~/scratch-varc/r33/count.js ~/dev/varc-bank`). Typed 2018-1 may go unkeyed until 0064.
- **On 0064 merge look for:** read-keys.ts diff whole (rule by position, not words; bar 0.8 / margin 0.2 untouched); test added, fail-before named; sha256 of every other key file same; only formerly unkeyed entries changed; metadata only of newly keyed; my count after.
- **On 0065 merge look for:** as 0059: only the 11 folders + 2022 pairs (orders persuaded only) + compare + BANK_STATUS; none validated; read all 11, answer first (`~/scratch-varc/r48/showp.sh <bank> <paper> <q>`); no tool outside the repo. Then send 2021 differs (3: 2021-1 q14 q21; 2021-3 q03), then 2020 (5: 2020-1 q01 q12; 2020-2 q09 q15; 2020-3 q23), then 2019 (2019-1 q09 q20; 2019-2 q30 q33), then 2018-1's differs once keyed.
- **On 0066 merge look for:** as 0061; read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh <bank> 2018-slot2 qNN`); no record of 2018-1 or other paper opened; typed 4/5 each.
- **On 0067, 0068:** as 0062/0063.
- **Next notes:** 2017-1 solve (+ page + key) after I read 0066 (tell it: p2 para 5 ends without a stop, as read; decided round 49), then 2017-2. Then step 5 (the lists proposal) once all 24 solved. BANK_STATUS double 0039 line (low). Rule "tools only from the repo" in every note.
- **For a person so far (11):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22.
- **Open with the owner:** none of mine.


- **Round 52 (23:31 IST):**
**Written:** Thu 17 Dec 2026, 23:31 IST, round 52.

- **Head of `main` last reviewed:** `10c167c` (0060). **Sound.** Also `fdef941` (0059). **Sound.**
  - 0059 files: only the 9 question folders of 2023, `checks/2023-slot1/order-pairs.json`, three 2023 key-compare files, BANK_STATUS. No code, test, passages, raw, study or protected change; no request.
  - 0060 files: records.ts (sentencesOf: `^\s*(\d{1,2})\s*[.:)]\s*(.*\S)`; "l" as 1 only where no 1 and a 2), check-records.ts (typed < 4 fails), tests/bank.test.ts (+15, 209→224; one old gap test mended "2)"→"2-", same failure asserted), BANK_STATUS. Read whole. No data file changed. Package files same.
  - Ran in my copy on `10c167c`: types 0; 224 tests; check.ts 0; check-copy 0; check-records --solved 0 for all 20 papers.
  - My count: validated 450 (394 sure, 56 not sure); agree 467; differ 33; no key 6. Matches 0059's report.
  - **My read of 2023's 9, answer first:** reach the key on 2023-1 q07, q24; 2023-2 q12; 2023-3 q12. **2023-1 q21 (persuaded): I lean our first answer (1)**; added to the person list. Not persuaded: q05 and 2023-2 q19 I lean the key mildly; 2023-2 q21, q22 I lean ours. All truly argue. 0 to change by note.
  - **0060 slip (agent's own report):** ran `npx tsx` from its scratch folder; npm downloaded tsx 4.23.16 and ran it. Breaks CLAUDE.md "never run a file not in this repo"; no paper site; rerun with repo's tsx. Not section 11. Rule 2 of 0065 forbids it; put the same line in every note from now.
  - Low: the 0060 label regex allows no space after the mark, so a typed line like "3.5 million" would read as a sentence. 0 such in 2017–2025 (proof and scratch builds). Watch only.
- **Sent round 52:** **0065** (2022 differs re-read, copy of 0059; 11: 2022-1 q01 q06 q09 q11 q20 q24; 2022-2 q13; 2022-3 q01 q11 q20 q22; 5 sure; orders 2022-1 q11, 2022-3 q01 q22; place 2022-1 q01 q24, 2022-3 q11; rule 2: tools only from the repo).
- **Queue (round 52):** 0061 (running since 23:26 IST), 0062, 0063, 0064, 0065.
- **On 0061 merge look for:** as 0056 (round 44); read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh`); typed sentences 4/5 each (2018-1: q02 4, q04 5, q20 4, q21 4, q22 5, q27 5, q28 4).
- **On 0062, 0063 merge look for:** as 0057/0058: 0062 only BANK_STATUS, raw-keys tracked 0, ≤ 39 of 80 requests; 0063 only 2018-1 key file, metadata, compare, BANK_STATUS; my count after.
- **On 0064 merge look for:** read-keys.ts diff whole (rule by position, not words; bar 0.8 / margin 0.2 untouched); test added, fail-before named; sha256 of every other key file same; only formerly unkeyed entries changed; metadata only of newly keyed; my count after.
- **On 0065 merge look for:** as 0059: only the 11 folders + 2022 pairs (orders persuaded only) + compare + BANK_STATUS; none validated; read all 11, answer first (`~/scratch-varc/r48/showp.sh <bank> <paper> <q>`); no tool outside the repo. Then send 2021 differs (3: 2021-1 q14 q21; 2021-3 q03), then 2020 (5: 2020-1 q01 q12; 2020-2 q09 q15; 2020-3 q23), then 2019 (2019-1 q09 q20; 2019-2 q30 q33).
- **Next notes:** solve 2018-2 (+ page + key) after I read 0061; then 2017-1 (tell it: p2 para 5 ends without a stop, as read; decided round 49), 2017-2. BANK_STATUS double 0039 line (low). Add the "tools only from the repo" rule to each.
- **For a person so far (11):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14, 2023-1 q05, 2023-1 q21, 2023-2 q19, 2023-2 q21, 2023-2 q22.
- **Open with the owner:** none of mine.


- **Round 51 (23:24 IST):**
**Written:** Thu 17 Dec 2026, 23:24 IST, round 51.

- **Head of `main` last reviewed:** `274c49a` (0058, the 2iim key of 2019-2). **Sound.**
  - Files: only `past_papers/keys/2019-slot2.json`, 32 `questions/2019-slot2/*/metadata.json`, `checks/2019-slot2/key-compare.json`, BANK_STATUS. No code, test, config, package, passages, study, raw or protected change. raw-keys tracked 0. No request (report).
  - Ran in my copy on `274c49a`: types 0; 209 tests; check.ts 0; check-copy 0; check-records --solved 0 for all 20 papers (arg is `--paper 2019-2`, not the folder name).
  - My count: validated 450 (394 sure, 56 not sure); agree 462; differ 38; no key 6 (2019-2 q17 q18; 2020-1 q21; 2020-2 q10; 2020-3 q05 q21). Matches.
  - 2019-2 differs: q30 (ours 2, key 1, sure), q33 (ours 3, key 1, not sure). Add to the 2019 differs re-read with 2019-1 q09 q20.
- **Found:** 2019-2 q17/q18 unkeyed because their page sets the typed direction line apart as a passage (0052's shape). Will recur in 2018/2017 (many typed). 2020's 4 no-key have other reasons (3 against 4 sentences; mark with words beside an order; mark words differ from choice; weak sentence) — leave for a person / a later look.
- **Sent round 51:** **0064** (key reader: a direction line set apart as a passage read as the line of the questions under it, closed rule, test first; bar/margin unchanged; only 2019-2 and, if 0063 merged, 2018-1 key files may change, only unkeyed entries; key.ts + key-compare for those papers).
- **Queue (round 51):** 0059 (running since 23:14 IST), 0060, 0061, 0062, 0063, 0064.
- **On 0059 merge look for:** as round 48 (below): each "persuaded" names a thing in the passage, not the key; read all 9 myself, answer first; none validated. Then send 2022 differs (11: 2022-1 q01 q06 q09 q11 q20 q24; 2022-2 q13; 2022-3 q01 q11 q20 q22), then 2021 (3), 2020 (5), 2019 (2019-1 q09 q20, 2019-2 q30 q33), each after my read of the one before.
- **On 0060 merge look for:** records.ts and check-records.ts diffs whole (closed rule only; "l" only by its narrow case); tests added, fail-before named; no file under questions/passages/checks/past_papers/study; rule 5 differences 0; four scratch checks 0 and the typed counts (2018-1: 7, incl. q02 4 sent.; 2017-1 q15, 2017-2 q19 q27 5 sent.).
- **On 0061 merge look for:** as 0056 (round 44); read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh`); typed sentences 4/5 each.
- **On 0062, 0063 merge look for:** as 0057/0058 (round 44): 0062 only BANK_STATUS, raw-keys tracked 0, ≤ 39 of 80 requests; 0063 only 2018-1 key file, metadata, compare, BANK_STATUS; my count after.
- **On 0064 merge look for:** read-keys.ts diff whole (rule by position on the page, not by words; bar 0.8 / margin 0.2 untouched); test added, fail-before named; sha256 of every other key file same; only formerly unkeyed entries changed; metadata only of newly keyed; my count after.
- **Next notes:** solve 2018-2 (+ page + key) after I read 0061; then 2017-1 (tell it: p2 para 5 ends without a stop, as read; decided round 49), 2017-2. 2022 differs after I read 0059. BANK_STATUS double 0039 line (low).
- **For a person so far (from re-reads):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14.
- **Open with the owner:** none of mine.

- **Round 50 (23:16 IST):**
**Written:** Thu 17 Dec 2026, 23:16 IST, round 50.

- **Head of `main` last reviewed:** `7eebd02` (0057). **Sound.** Also `57d4a71` (0056, solve 2019-2). **Sound.**
  - 0056 files: only `questions/2019-slot2/` (34 × 4), `passages/2019-slot2/` (5 × 2), `checks/2019-slot2/order-pairs.json`, BANK_STATUS. 0057: only BANK_STATUS. No code, test, config, package, study, raw, protected change. raw-keys tracked 0. Requests: 3 in 0057, 36 of 80 across runs (report).
  - Ran in my copy on `7eebd02`: types 0; 209 tests; check.ts 0; check-copy 0; check-records --solved 0 for all 20 papers.
  - My count 2019-2: 34 solved, 29 sure, 5 not sure (q17, q18, q19, q29, q33); choice 6/9/7/5 of 27. Matches. All 4 orders not sure (q18 for a two-pair swap). Overall unchanged: 36 differ, 4 no key; 2019-2 unkeyed until 0058.
  - **My read, answer first (12: q02, 05, 08, 11, 14, 20, 23 + every not sure/order q17, 18, 19, 29, 33):** agree all 12; q33 I weighed the same rival (1). 0 to change.
- **My slip:** STATE said "solve 2019-3". CAT 2019 had two slots (as 2017, 2018): 24 papers = 6×3 + 3×2. 2019 is done. Next papers: 2018-1, 2018-2, 2017-1, 2017-2.
- **Found (scratch build `~/scratch-varc/r50/root`):** 9 typed questions of 2017/2018 read wrong at the build (`sentencesOf` knows only "N. "): 5 with no sentence (2018-1 q04, q20, q21, q22, q27; labels "N)") — check-records does NOT catch these; 4 with sentence 1 missed (2018-1 q02 "1.X"; 2017-1 q15 "l."; 2017-2 q19, q27 "1:"). Read files fine; fix is in `records.ts`. All 83 typed in the 20 solved papers have 4 or 5 sentences.
- **Sent round 50:** **0060** (sentencesOf: labels N . : ) with/without space, plus "l" as 1 only where no 1 and a 2; check-records fails a typed question with < 4 sentences; tests on made-up text; proof 0 differences over the 83 solved typed; scratch builds of the 4 papers check 0; nothing of them committed). **0061** (solve 2018-1, copy of 0056; stops if 0060 not on main; typed q02, q04, q20, q21, q22, q27, q28). **0062** (2iim page of 2018-1, copy of 0057; ≤ 39 of 80). **0063** (key of 2018-1, copy of 0058; totals over 21).
- **Queue (round 50):** 0058 (running since 23:09 IST), 0059, 0060, 0061, 0062, 0063.
- **On 0058 merge look for:** as round 44 (below): only 2019-2's key file, metadata, compare, BANK_STATUS; reader bytes same for others; my count after.
- **On 0059 merge look for:** as round 48 (below): each "persuaded" names a thing in the passage, not the key; read all 9 myself, answer first; none validated. Then send 2022 differs (11: 2022-1 q01 q06 q09 q11 q20 q24; 2022-2 q13; 2022-3 q01 q11 q20 q22), then 2021 (3), 2020 (5), 2019 (2019-1 q09 q20 + any of 2019-2), each after my read of the one before.
- **On 0060 merge look for:** records.ts and check-records.ts diffs whole (closed rule only; "l" only by its narrow case); tests added, fail-before named; no file under questions/passages/checks/past_papers/study; rule 5 differences 0; four scratch checks 0 and the typed counts (2018-1: 7, incl. q02 4 sent.; 2017-1 q15, 2017-2 q19 q27 5 sent.).
- **On 0061 merge look for:** as 0056 (round 44); read 8 + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh`); typed sentences 4/5 each.
- **Next notes:** solve 2018-2 (+ page + key) after I read 0061; then 2017-1 (tell it: p2 para 5 ends without a stop, as read; decided round 49), 2017-2. 2022 differs after I read 0059. BANK_STATUS double 0039 line (low).
- **For a person so far (from re-reads):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14.
- **Open with the owner:** none of mine.


- **Round 49 (22:58 IST):**

**Written:** Thu 17 Dec 2026, 22:58 IST, round 49.

- **Head of `main` last reviewed:** `b104dce` (0055, paragraphs cut by the page joined). **Sound.**
  - Files: read.ts, check.ts, renumber.ts (diffs read whole: closed rule `isCut`, join one space/none after a dash, check.ts fails on a cut left, renumber moves numbers only where the join explains the passage), 2 test files (202→209, only additions, no skip/only/todo), 6 read files (one line each), inventory.json (time only, requests 0), passages 2019-1 p2 p3 p5 and 2023-3 p1, 11 question folders of 2019-1 (css/solution: numbers; q18 and q13 words mended, read), BANK_STATUS. No raw, keys, checks, study, package, metadata or protected change.
  - Ran in my copy on `b104dce`: types 0; 209 tests; check.ts 0 (it now holds my cut scan: 0 left); check-copy 0; check-records --solved 0 for all 19 papers.
  - My count: validated 420; differ 36; no key 4. Unchanged, as it must be.
  - **Decided (owner's to overrule):** 2017-1 p2 5/6 (no stop, next a capital, a new `<p>`) stays two paragraphs: a lost full stop, not a cut. In for-owner. Tell the 2017-1 solve note: its p2 para 5 ends without a stop, as read.
- **Sent round 49:** nothing (queue holds four).
- **Queue (round 49):** 0056 (running since 22:52 IST), 0057, 0058, 0059.
- **On 0056 merge look for:** as round 44 (below). 2019-2 records built on the joined read (p4 5+6, p5 1+2): check passages p4/p5 paragraph counts follow the read file.
- **On 0057, 0058 merge look for:** as round 44 (below).
- **On 0059 merge look for:** as round 48 (below). Then the 2022 differs note, etc. (round 48).
- **For a person so far (from re-reads):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14.
- **Next notes:** solve 2019-3 after I read 0056 (+ its page + key); 2022 differs after I read 0059; 2017/2018 reader mend (gaps) before their builds; BANK_STATUS double 0039 line (low).
- **Open with the owner:** none of mine.

- **Round 48 (22:49 IST):**

**Written:** Thu 17 Dec 2026, 22:49 IST, round 48.

- **Head of `main` last reviewed:** `aacdf3f` (0054, the 10 differs of 2024 read again). **Sound.**
  - Files: only the 10 question folders, the three 2024 key-compare files, BANK_STATUS. No code, test, pairs, passages, study, raw or protected change. No request made (report).
  - Ran in my copy on `aacdf3f`: types 0; 202 tests; check.ts 0; check-copy 0; `scripts/bank/check-records.ts --paper <y>-<s> --solved` 0 for all 19 papers (the path is scripts/bank/).
  - My count (`node ~/scratch-varc/r33/count.js ~/dev/varc-bank`): validated 420; agree but re-solved 12 (none validated); differ 36; no key 4. Matches the report.
  - **My read, all 10, my answer first** (`~/scratch-varc/r48/showp.sh <bank> <paper> <q>`): 7 persuaded: I reach the key on 6 (2024-1 q03 q13; 2024-2 q13 q14; 2024-3 q07 q17); 2024-2 q18 I lean the key but choice 2 has some ground (marked not sure: right). 3 not persuaded: 2024-2 q08 I hold ours (the stem's double turn); 2024-3 q03 I lean the key; 2024-3 q14 I lean ours. All three truly argue: rightly for a person. Each (a) names a passage thing in the report, never the key. 0 to change.
- **Sent round 48:** **0059** (2023 differs re-read, copy of 0054; 9: 2023-1 q05 q07 q21 q24; 2023-2 q12 q19 q21 q22; 2023-3 q12; 4 sure; typed: 2023-1 q05 odd, 2023-1 q07, q24, 2023-2 q19 orders; stops if 0055 not on main).
- **Queue (round 48):** 0055 (running since 22:42 IST), 0056, 0057, 0058, 0059.
- **On 0055–0058 merge look for:** as round 44 below (unchanged).
- **On 0059 merge look for:** as 0054: only the 9 folders + 2023 pairs (orders persuaded only) + compare + BANK_STATUS; none validated; my count after; read all 9, my answer first. Then send 2022 differs (11: 2022-1 q01 q06 q09 q11 q20 q24; 2022-2 q13; 2022-3 q01 q11 q20 q22), then 2021 (3: 2021-1 q14 q21; 2021-3 q03), 2020 (5), 2019 (2019-1 q09 q20 + 2019-2's), each after my read of the one before.
- **For a person so far (from re-reads):** 2025-1 q24, 2025-2 q09, 2025-3 q16, 2024-2 q08, 2024-3 q03, 2024-3 q14.
- **Next notes:** solve 2019-3 after I read 0056; 2017/2018 reader mend (gaps) before their builds; BANK_STATUS double 0039 line (low).
- **Open with the owner:** none of mine.

## Earlier rounds

- **Round 47 (22:41 IST):**

**Written:** Thu 17 Dec 2026, 22:41 IST, round 47.

- **Head of `main` last reviewed:** `f5ba396` (0053). Unchanged since round 46. **0053 report read whole: matches my count** (420 of 472 validated: 366 sure, 54 not sure; 5 agrees left solved, the re-solved 2025 ones; 43 differ; 4 no key; tests 196→202, the 7 that failed before the code named). Its 54 ids agree with the not-sure agrees I counted. Nothing it asks.
- **Sent round 47:** nothing (queue holds five).
- **Queue (round 47):** 0054 (running since 22:32 IST), 0055, 0056, 0057, 0058.
- **On 0054–0058 merge look for:** as round 44 below (unchanged). 0054 is the first differs re-read under the guard: check each "persuaded" names a thing in the passage, not the key; read all 10, my answer first.
- **Next notes:** as round 44 below, plus 2019 differs (2019-1 q09 q20) after 2020's.
- **Open with the owner:** none of mine.


- **Round 46 (22:40 IST):**

**Written:** Thu 17 Dec 2026, 22:40 IST, round 46.

- **Head of `main` last reviewed:** `f5ba396` (0053 merged; its report not yet in). **0052 `06865c9`: sound. 0053 `f5ba396`: sound on its diff and counts; read its report next round.**
  - 0052: read-keys.ts diff whole (passage = `p` just before a list with no `p` of its own; typed digits in one `b` only on a question with no choices). Tests 190→196, none loosened, none removed. Files: read-keys.ts, 2 test files, key file 2019-1, 34 metadata of 2019-1, compare file, BANK_STATUS. No fetch (local parse only); no protected, config, package, raw, passages or study change.
  - The agent's point (direction lines taken as a "passage"): judged harmless. Such a "passage" matches none of ours, its questions are matched as alone, and a test proves it. No note.
  - 0053: check-records rule 9 (a) and key.ts diffs whole: (a) now sure or not sure, never with a "re-solved after the key was read" entry; doubt kept. Tests 196→202; mended tests now assert the new rule and still fail a not-sure differ / no key / re-solved. Only 54 metadata.json in questions; checks/ unchanged.
  - Ran in my copy on `f5ba396`: types 0; 202 tests; check.ts 0; check-copy 0; `check-records --paper <y>-<s> --solved` 0 for all 19 papers; 8-word runs 2019-slot1 0.
  - My count: validated 420 (366 sure, 54 not sure); agree 425; differ 43 (19 sure, 24 not sure); no key 4. Agrees left solved: 5, all the re-solved 2025 ones (2025-1 q01; 2025-2 q07, q12, q15; 2025-3 q01). All 54 new entries keep "not sure" and a doubt. Matches both reports/commits.
  - 2019-1 differs: q09 (sure), q20 (not sure), both odd-one-out. Join the differs list (2019 differs after 2020's).
- **Sent round 46:** nothing (queue holds five).
- **Queue (round 46):** 0053 (report pending), 0054, 0055, 0056, 0057, 0058.
- **On 0053 report:** read whole; check its numbers against mine above.
- **On 0054–0058 merge look for:** as round 44 below (unchanged).
- **Next notes:** as round 44 below, plus 2019 differs (2019-1 q09 q20) after 2020's.
- **Open with the owner:** none of mine.

- **Round 45 (22:28 IST):**

**Written:** Thu 17 Dec 2026, 22:28 IST, round 45.

- **Head of `main` last reviewed:** `3cda28e` (0051, the 2iim page of 2019-1 fetched). **Sound.** Only BANK_STATUS (one line). raw-keys tracked 0. Requests per the report: 3 this note, 33 of 80 across runs, all 200, one host.
  - Ran in my copy on `06865c9` (0052 already merged, its report not yet in): types 0; 196 tests (190→196, added by 0052; not yet read); check.ts 0.
- **0052 merged (`06865c9`) before its report.** Review it whole next round, when its report lands: read-keys.ts diff whole (mended for a passage outside its list and a typed mark in digits), tests +6 (none loosened), only 2019-1's key/metadata/compare files; my count after (`node ~/scratch-varc/r33/count.js ~/dev/varc-bank`). Commit message: 34 of 34 keyed, 27 validated, 32 agree, 2 differ, 0 no key.
- **Sent round 45:** nothing (queue holds six).
- **Queue (round 45):** 0052 (report pending), 0053, 0054, 0055, 0056, 0057, 0058.
- **On 0053–0058 merge look for:** as round 44 below (unchanged).
- **Next notes, open with the owner:** as round 44 below (unchanged).


- **Round 44 (22:20 IST):**

**Written:** Thu 17 Dec 2026, 22:20 IST, round 44.

- **Head of `main` last reviewed:** `7410074` (0050, the solve of 2019-1). **Sound.** Files: only `questions/2019-slot1/` (34 × 4), `passages/2019-slot1/` (5 × 2), `checks/2019-slot1/order-pairs.json`, BANK_STATUS. No code, test, study, package, config, raw or protected change. Also in it `344e3f9` (planning chat, docs).
  - Ran in my copy on `7410074`: types; 190 tests; check.ts 0; `scripts/pastpapers/check-copy.ts` 0 (the path is pastpapers/, not bank/); `check-records --paper <y>-<s> --solved` 0 for all 19 papers; 8-word runs 2019-slot1 0.
  - My count: 34 solved, 28 sure, 6 not sure (q01, q08, q10, q20, q27, q33); choice spread 11/4/7/5 of 27; 4 orders (q14, q21, q27, q28), 3 odd-one-out (q01, q09, q20). No key (page none, 2iim none yet). Matches the report.
  - **My read, answer first (14: q01,02,05,08,10,11,14,17,20,21,23,27,28,33; rule: 8 by the 3-step + every not sure + every order):** agree all 14; q01 and q20 I could not settle either (both marked not sure: right). 0 to change.
  - Report's "Queue" line at its end is stale (names 0047–0049); harmless.
- **Found:** the reader cuts paragraphs mid-sentence at page breaks. Rule (prev ends without . ? ! : … or closing quote/bracket, next starts lower-case): 2019-1 p2 1/2, 3/4, 4/5; p3 5/6; p5 1/2, 3/4; 2023-3 p1 5/6; 2019-2 (scratch build `~/scratch-varc/r44/root`) p4 5/6, p5 1/2. Not joined: 2024-2 p1 3/4, 2024-3 p4 2/3 (ellipsis, next capital). After the joins 2019-1 p2's paragraph 3 is what q13's stem names: a sign the rule is right. **Decided (owner's to overrule):** join by the reader, renumber by code (0055). In for-owner.
- **Sent round 44:** **0055** (reader joins cut paragraphs by the closed rule; check.ts fails on a pair left; renumber.ts learns the join; 2019-1 and 2023-3 records renumbered; no answer/status change; stops if 0052 not on main). **0056** (solve 2019-2, copy of 0050; 34 q, 5 passages, 24 tied, 10 alone, typed q16–q19, q29, q33, q34; may open one 2024 question not re-read by 0054; stops if 0055 not on main; `key.ts --note 0056`). **0057** (2iim page of 2019-2, copy of 0051; stops if 0056 not merged; ≤ 36 of 80). **0058** (key of 2019-2, copy of 0052; `--note 0058`).
- **Queue (round 44):** 0051 (running since 22:14 IST), 0052, 0053, 0054, 0055, 0056, 0057, 0058.
- **On 0051 merge look for:** only BANK_STATUS; ≤ 33 of 80; one page.
- **On 0052 merge look for:** as 0049; only 2019-1's files; my count after (`node ~/scratch-varc/r33/count.js ~/dev/varc-bank`). Before 0053, key.ts validates only sure agrees.
- **On 0053 merge look for:** check-records diff whole (rule 9 only; re-solved still only by person); key.ts diff whole; tests mended not loosened (count not falling); only metadata.json in questions; key-compare same bytes; my count: validated should rise by the not-sure agrees without a re-solved entry. Each new entry keeps doubt and rival.
- **On 0054 merge look for:** each (a) names a thing in the passage (not the key); read all 10 myself, my answer first, then the record; only the 10 folders + pairs + compare + BANK_STATUS; none validated; 8-word runs 0. Then send 2023 differs (9: 2023-1 q05 q07 q21 q24; 2023-2 q12 q19 q21 q22; 2023-3 q12), then 2022 (11), 2021 (3), 2020 (5: 2020-1 q01 q12; 2020-2 q09 q15; 2020-3 q23), each after my read of the one before.
- **On 0055 merge look for:** read.ts, check.ts, renumber.ts diffs whole; tests added not loosened; read/ changed only where joins (9 expected + any in 2017/2018/2019-3); raw untouched; in questions/passages only 2019-1 and 2023-3, and in solution/css/reading only paragraph numbers; 0 answer/sure/status lines changed; keys and key-compare unchanged; check.ts counts same; rerun my scan (0 pairs left).
- **On 0056 merge look for:** as 0050; read 8 (q02,05,08,11,14,17,20,23 or nearest) + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh`); not-sure share (stop above a quarter). Then send solve 2019-3 (scratch build first) + its page + key.
- **Next notes:** solve 2019-3 after I read 0056; differs 2023 after I read 0054; 2017/2018 reader mend (gaps) before their builds; BANK_STATUS double 0039 line (low).
- **Open with the owner:** none of mine. The planning chat asked the owner what a student sees from this bank; if past questions are held apart, step 7 moves up. Until then nothing of step 7.

## Earlier rounds

- **Round 43 (22:16 IST):**

**Written:** Thu 17 Dec 2026, 22:16 IST, round 43.

- **Head of `main` last reviewed:** `344e3f9` (planning chat, docs only: design copy v1.02, section 1: validated when the key agrees with our blind solve, sure or not sure; a record rewritten after the key was seen is validated only by a person). Before it `2aa5370` (0049), sound (round 42). No agent merge since. No tests run this round (no code change).
- **from-owner entry 5 (22:02) taken in:** not-sure that agrees = validated (design mended); the differs re-read a year to a note by my gate, with the guard: "persuaded" must name the thing in the passage our first solve missed, never "the key says so"; explanations not fetched; step 7 not started until the owner says what a student sees; go on with solves 2019 to 2017, each keyed after.
- **Sent round 43:** **0053** (0040 again: check rule 9 (a) sure or not sure, no re-solved entry; key.ts validates not-sure agrees with what "the 2iim key agrees with a not-sure solve; its doubt is kept"; `--all --note 0053`; stops if design copy not v1.02). **0054** (2024 differs re-read, copy of 0037 + guard; 10: 2024-1 q03 q13; 2024-2 q08 q13 q14 q18; 2024-3 q03 q07 q14 q17; 5 were sure; typed: 2024-1 q03, 2024-2 q14; key.ts --paper --note 0054 then key-compare; stops if 0043 not on main).
- **Queue (round 43):** 0050 (running since 22:00 IST), 0051, 0052, 0053, 0054.
- **On 0050 merge look for:** as 0047; read 8 (q02,05,08,11,14,17,20,23 or nearest) + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh`). 34 questions: watch the not-sure share (stop above a quarter). Then send solve 2019-2 (check its build by a scratch build; `~/scratch-varc/r29/build-2019-2.txt`) + its 2iim page + key notes.
- **On 0051 merge look for:** only BANK_STATUS; ≤ 33 of 80; one page.
- **On 0052 merge look for:** as 0049; only 2019-1's files; my count after. Note: before 0053, key.ts validates only sure agrees.
- **On 0053 merge look for:** check-records diff whole (rule 9 only; re-solved still only by person); key.ts diff whole; tests mended not loosened (count not falling); only metadata.json in questions; key-compare same bytes; my count: validated should rise by the not-sure agrees without a re-solved entry (37 in 15 papers at 0040 + 2020 + 2019-1). Each new entry keeps doubt and rival.
- **On 0054 merge look for:** each (a) names a thing in the passage (not the key); read all 10 myself, my answer first, then the record; only the 10 folders + pairs + compare + BANK_STATUS; none validated; 8-word runs 0. Then send 2023 differs (9: 2023-1 q05 q07 q21 q24; 2023-2 q12 q19 q21 q22; 2023-3 q12), then 2022 (11), 2021 (3), 2020 (5: 2020-1 q01 q12; 2020-2 q09 q15; 2020-3 q23), each after my read of the one before.
- **Next notes:** solve 2019-2 after I read 0050; differs 2023 after I read 0054; 2017/2018 reader mend before their builds; BANK_STATUS double 0039 line (low).
- **Open with the owner:** none of mine. The planning chat asked the owner what a student sees from this bank (past questions held apart, as QA?); if yes, step 7 moves up. Until then nothing of step 7.

- **Round 42 (22:04 IST):**

**Written:** Thu 17 Dec 2026, 22:04 IST, round 42.

- **Head of `main` last reviewed:** `2aa5370` (0049, the 2iim key of 2020-3 read, into records, compared). **Sound.** Also `42e230f` (0048, 2iim page of 2020-3): only BANK_STATUS. 0049 files: key file 2020-slot3, 24 metadata.json of 2020-3 (q05, q21 unchanged), compare file, BANK_STATUS. No code, config, test, package, .gitignore, passages, study, raw or protected change. Key file holds no site text (why_none in our words). raw-keys tracked 0. 30 of 80 requests across runs (report).
  - Ran in my copy on `2aa5370`: types; 190 tests; check.ts 0; check-copy 0; `scripts/bank/check-records.ts --paper <y>-<s> --solved` 0 for all 18 papers; 8-word runs 2020-slot3 0.
  - My count (`node ~/scratch-varc/r33/count.js ~/dev/varc-bank`): validated 339; agree 393; differ 41 (18 sure, 23 not sure); no key 4 (2020-1 q21, 2020-2 q10, 2020-3 q05, q21). Matches the report.
  - 2020-3 differs: q23 (ours 1, key 3, not sure). Joins the differs waiting on the planning chat's yes to re-read.
  - **Decided (owner's to overrule):** 2020-3 q05 and q21 stay without a key (page's mark broken; reader's guards refused). In for-owner.
- **Sent round 42:** nothing (queue holds 0050 running, 0051, 0052).
- **Queue (round 42):** 0050 (running since 22:00 IST), 0051, 0052.
- **On 0050 merge look for:** as 0047; read 8 (q02,05,08,11,14,17,20,23 or nearest) + every not sure + every order, answer first (`~/scratch-varc/r41/show.sh`). 34 questions: watch the not-sure share (stop above a quarter). Then send solve 2019-2 (check its build by a scratch build; `~/scratch-varc/r29/build-2019-2.txt`) + its 2iim page + key notes.
- **On 0051 merge look for:** only BANK_STATUS; ≤ 33 of 80; one page.
- **On 0052 merge look for:** as 0049; only 2019-1's files; my count after.
- **Next notes:** solve 2019-2 after I read 0050; resend of 0040 when the planning chat mends the design page; the differs (41) when the planning chat says yes; 2017/2018 reader mend before their builds; BANK_STATUS double 0039 line (low).
- **Open with the owner (unchanged):** 0040 vs design section 1 (21:03); the differs re-read (20:58); explanations fetch (recommend no). from-owner.md unchanged since 19:33 IST.


- **Round 41 (21:57 IST):**

- **Head of `main` last reviewed:** `2a1b4ca` (0047, the solve of 2020-3). **Sound.** Files: only `questions/2020-slot3/` (26 × 4), `passages/2020-slot3/` (4), `checks/2020-slot3/order-pairs.json`, BANK_STATUS. No code, test, study, package or protected change.
  - Ran in my copy on `2a1b4ca`: types; 190 tests; check.ts 0; check-copy 0; `check-records --paper <y>-<s> --solved` 0 for all 18 papers; 8-word runs 2020-slot3 0 (`node ~/scratch-varc/runs.js ~/dev/varc-bank 2020-slot3`).
  - My count: 26 solved (review 0047), 20 sure, 6 not sure (q06, q18, q23, q24, q25, q26); spread 4/6/3/8 of 21; pairs q05 3, q07 2, q26 3; every question 2 ways. Page key q01 agrees. Matches the report.
  - **My read, answer first (14: q02,05,06,07,08,11,14,17,18,20,23,24,25,26; rule: 8 by the 3-step + every not sure + every order):** agree all 14 (`~/scratch-varc/r41/show.sh` prints a question without its answer). 0 to change.
  - My slip, caught by the agent: 0047 rule 1 listed "2020-3" for "2020-2". Harmless.
- **Sent round 41:** **0050** solve 2019-1 (copy of 0047; 34 q, 5 passages, 24 tied, 10 alone, typed q01, q09, q14, q20, q21, q27, q28; stops if 0047 not on main; `key.ts --note 0050`). **0051** 2iim page of 2019-1 (copy of 0048; stops if 0050 not merged; first paper before 2020 on that list: stop if not one page). **0052** key of 2019-1 read, into records, compared (copy of 0049; stops if 0050 or 0051 not merged; `--note 0052`).
- **Queue (round 41):** 0048 (running since 21:52 IST), 0049, 0050, 0051, 0052.
- **On 0048 merge look for:** only BANK_STATUS; raw-keys tracked 0; across runs ≤ 30 of 80.
- **On 0049 merge look for:** as 0041/0046; only 2020-3's metadata + key + compare file; my count after (`~/scratch-varc/r33/count.js`).
- **On 0050 merge look for:** as 0047; read 8 (q02,05,08,11,14,17,20,23 or nearest) + every not sure + every order, answer first. 34 questions: watch the not-sure share (stop above a quarter).
- **On 0051 merge look for:** only BANK_STATUS; ≤ 33 of 80; one page.
- **On 0052 merge look for:** as 0049; only 2019-1's files.
- **Next notes:** solve 2019-2 after I read 0050 (34 q? check by a scratch build; `~/scratch-varc/r29/build-2019-2.txt`); resend of 0040 when the planning chat mends the design page; the differs (40 + any of 2020-3) when the planning chat says yes; 2017/2018 reader mend before their builds; BANK_STATUS double 0039 line (low).
- **Open with the owner (unchanged):** 0040 vs design section 1 (21:03); the differs re-read (20:58); explanations fetch (recommend no). from-owner.md unchanged since 19:33 IST.


- **Round 40 (21:50 IST):**

- **Head of `main` last reviewed:** `aec1c4b` (0046, the 2iim key of 2020-2 read, into records, compared). **Sound.** Files: key file 2020-slot2, 25 metadata.json of 2020-2 (key fields only; q10 unchanged), compare file, BANK_STATUS. No code, config, test, package, .gitignore, passages, study, raw or protected change. Key file holds no site text (only why_none, our words). raw-keys tracked 0.
  - Ran in my copy on `aec1c4b`: types; 190 tests; check.ts 0; check-copy 0; `check-records --paper <y>-<s> --solved` 0 for all 17 papers; 8-word runs 2020-slot2 0 (`node ~/scratch-varc/runs.js ~/dev/varc-bank 2020-slot2`).
  - My count (`~/scratch-varc/r33/count.js`): validated 321; agree 370; differ 40 (18 sure, 22 not sure); no key 2 (2020-1 q21, 2020-2 q10). Matches the report.
  - 2020-2 differs: q09 (typed, ours 5, key 4, not sure), q15 (ours 1, key 4, sure). Join the differs waiting on the planning chat's yes to re-read.
  - **Decided (owner's to overrule):** 2020-2 q10 stays without a key (page labels two sentences B.); no hand keying, no reader mend. In for-owner.
- **Queue (round 40):** 0047 (running since 21:41 IST), 0048, 0049.
- **On 0047 merge look for:** as 0042; read 8 (q02,05,08,11,14,17,20,23) + every not sure + the orders, answer first.
- **On 0048 merge look for:** only BANK_STATUS; raw-keys tracked 0; across runs ≤ 30 of 80.
- **On 0049 merge look for:** as 0041/0046; only 2020-3's metadata + key + compare file; my count after.
- **Next notes:** solve 2019-1 after I read 0047 (copy of 0047; 34 q, 5 passages, 7 typed by round-29 scratch build: find typed by read files with no choices); resend of 0040 when the planning chat mends the design page; the differs (now 40, incl. 2020-1 q01/q12, 2020-2 q09/q15) when the planning chat says yes; 2017/2018 reader mend before their builds; BANK_STATUS double 0039 line (low).
- **Open with the owner (unchanged):** 0040 vs design section 1 (21:03); the 33 differs re-read (20:58); explanations fetch (recommend no). from-owner.md unchanged since 19:33 IST.



- **Round 39 (21:42 IST):**


- **Head of `main` last reviewed:** `1ace029` (0045, the 2iim page of 2020-2 fetched). **Sound.** Only BANK_STATUS changed (one line). raw-keys tracked 0 (my copy has no raw-keys folder; the request count is the report's: 3 this note, 27 of 80 across runs, all 200, one host).
  - Ran in my copy on `1ace029`: types; 190 tests; check.ts 0.
  - The agent notes BANK_STATUS has the 0039 line twice (before 0045). Harmless; fold into a later note's tidy, low.
- **Queue (round 39):** 0046 (running since 21:36 IST), 0047, 0048, 0049.
- **On 0046 merge look for:** as 0041; only 2020-2's metadata + its key file + compare file; my count after (`~/scratch-varc/r33/count.js`).
- **On 0047 merge look for:** as 0042; read 8 (q02,05,08,11,14,17,20,23) + every not sure + the orders, answer first.
- **On 0048 merge look for:** only BANK_STATUS; raw-keys tracked 0; across runs ≤ 30 of 80.
- **On 0049 merge look for:** as 0041/0046; only 2020-3's metadata; my count after.
- **Next notes:** solve 2019-1 after I read 0047 (copy of 0047; 34 q, 5 passages, 7 typed by round-29 scratch build: find typed by read files with no choices); resend of 0040 when the planning chat mends the design page; the 33 differs of 2021–2024 when the planning chat says yes; 2017/2018 reader mend before their builds; BANK_STATUS double 0039 line (low).
- **Open with the owner (unchanged):** 0040 vs design section 1 (21:03); the 33 differs re-read (20:58); explanations fetch (recommend no). from-owner.md unchanged since 19:33 IST.



- **Round 38 (21:36 IST):**

- **Head of `main` last reviewed:** `1e84f9a` (0044, tied choice keyed by same words in order; reader finds earlier runs' pages). **Sound.** Files: read-keys.ts (tied pick only, exactly one of ours same words in order; findKeptPages from index.jsonl via fetch's own `final` + `chooseLinks`, final 200 only, no request), fetch.ts (only `export` on `final`), tests/keys.test.ts (+9), 4 key files (only the 7 tied entries), 7 metadata.json, 4 compare files, BANK_STATUS. No config, .gitignore, package, protected, passages, study, past_papers/raw change; no skip/only/todo; no secret.
  - Ran in my copy on `1e84f9a`: types; 190 tests (181→190); check.ts 0; check-copy 0; `check-records --paper <y>-<s> --solved` 0 for all 17 papers. raw-keys tracked 0.
  - My count: validated 302; agree 347 (302 + 43 not sure + 2 re-solved sure); differ 38 (17 sure, 21 not sure); no 2iim key 1 (2020-1 q21, typed) + 2020-2's 26 (not yet keyed). Matches the report.
  - 2020-1 q24 (margin 0): choices 2 and 4 are the same 25 words in another order; only one is in their order, so exact. **Decided (owner's to overrule):** stands validated.
  - Not mended, accepted: the fallback does not repeat the sign-in check on a kept page; every page it finds was a final 200 of a run that applied it. Watch if a future fetch keeps a refused page.
- **Queue (round 38):** 0045 (running since 21:32 IST), 0046, 0047, 0048, 0049.
- **On 0045 merge look for:** only BANK_STATUS; raw-keys tracked 0; ≤ 27 of 80.
- **On 0046 merge look for:** as 0041; only 2020-2's metadata; my count after (`~/scratch-varc/r33/count.js`).
- **On 0047 merge look for:** as 0042; read 8 (q02,05,08,11,14,17,20,23) + every not sure + the orders, answer first.
- **On 0048 merge look for:** only BANK_STATUS; raw-keys tracked 0; across runs ≤ 30 of 80.
- **On 0049 merge look for:** as 0041/0046; only 2020-3's metadata; my count after.
- **Next notes:** solve 2019-1 after I read 0047 (copy of 0047; 34 q, 5 passages, 7 typed by round-29 scratch build: find typed by read files with no choices); resend of 0040 when the planning chat mends the design page; the 33 differs of 2021–2024 when the planning chat says yes; 2017/2018 reader mend before their builds.
- **Open with the owner (unchanged):** 0040 vs design section 1 (21:03); the 33 differs re-read (20:58); explanations fetch (recommend no). from-owner.md unchanged since 19:33 IST.


- **Round 37 (21:28 IST):** reviewed `372c8b9` (0043), sound; 181 tests; no note sent.

- **Round 36 (21:21 IST):**

- **Head of `main` last reviewed:** `3dd0da0` (0042, solve of 2020-2). **Sound.** Files: only `questions/2020-slot2/` (26 × 4), `passages/2020-slot2/` (4), `checks/2020-slot2/order-pairs.json`, BANK_STATUS. No code, test, study, protected, package or config change.
  - Ran in my copy on `3dd0da0`: types; 176 tests; check.ts 0; check-copy 0; `check-records --paper <y>-<s> --solved` 0 for all 17 papers.
  - My count: 26 solved, 5 not sure (q08, q09, q16, q20, q23); spread 11/3/3/4 of 21 (lean to 1 this paper, like 2021-1; the 2iim key will tell); typed q01 2143, q07 2, q08 2413, q09 5, q10 1342; key fields empty. 8-word runs (`~/scratch-varc/runs.js`) 0. Matches the report.
  - **My read, answer first (12: q01,02,05,08,09,10,11,14,16,17,20,23):** agree all 12. My own doubts fell where theirs did (q08 rival 2134, q16 rival 4, q20 rival 4, q23 rival 3). Layout opened 2024-1 q05 only: within rule.
- **Sent round 36:** **0047** solve 2020-3 (copy of 0042; typed q05, q06, q07, q23, q26 by read files with no choices; stops if 0042 not on main). **0048** fetch 2iim page of 2020-3 (copy of 0045; stops if 0047 not merged; ≤ 3 requests). **0049** key of 2020-3 read, into records, compared (copy of 0046; stops if 0047 or 0048 not merged; `--note 0049`).
  - **On 0047 merge look for:** as 0042; read 8 (q02,05,08,11,14,17,20,23) + every not sure + the orders, answer first.
  - **On 0048 merge look for:** only BANK_STATUS; raw-keys tracked 0; across runs ≤ 30 of 80.
  - **On 0049 merge look for:** as 0041/0046; only 2020-3's metadata; my count after (`~/scratch-varc/r33/count.js`).
- **On 0044 merge look for (round 35):** read-keys + tests only in code; fetch.ts diff at most `export`; every non-tied key entry same bytes; report item 8.
- **On 0045 merge look for:** only BANK_STATUS; raw-keys tracked 0; ≤ 27 of 80.
- **On 0046 merge look for:** as 0041; only 2020-2's metadata; my count after.
- **On 0043 merge look for:** check-records + key.ts + tests + BANK_STATUS only; no record changed.
- **Queue (round 36):** 0043 (running since 21:15), 0044 (amended), 0045, 0046, 0047, 0048, 0049.
- **Next notes:** solve 2019-1 after I read 0047 (copy of 0047; 34 q, 5 passages, 7 typed by round-29 scratch build: find typed by read files with no choices); resend of 0040 when the planning chat mends the design page; the 33 differs of 2021–2024 when the planning chat says yes; 2017/2018 reader mend before their builds.
- **Open with the owner (unchanged):** 0040 vs design section 1 (21:03); the 33 differs re-read (20:58); explanations fetch (recommend no). from-owner.md unchanged since 19:33 IST.


- **Round 35:**
- **Head of `main` last reviewed:** `24ee100` (0041, key of 2020-1). **Sound.** Files: read-keys.ts (mend: lettered sentences A., B. and a lettered typed mark, only on a question with no choices; words beside a one-letter mark must match the sentence it names, words beside an order → no key), tests (keys.test.ts +4, keys_made_up.ts), key file 2020-slot1, 23 metadata.json of 2020-1, compare file, BANK_STATUS. No protected, package, config, fetch.ts, .gitignore, passages or study change. Key file: 2iim, official false, only why_none strings >4 words. raw-keys tracked 0.
  - Ran in my copy on `24ee100`: types; 176 tests; check.ts 0; check-copy 0; `check-records --paper <y>-<s> --solved` 0 for all 16 papers (form is `2020-1`, not `2020-slot1`).
  - **My count** (`node ~/scratch-varc/r33/count.js ~/dev/varc-bank`): validated 295; not-sure agree 43; sure agree re-solved 2; differ 38 (17 sure, 21 not sure); no 2iim key 8 (2020-1 q21 weak, q23, q24 tied; the 5 tied of 2021). Matches the report.
  - 2020-1 differs: q01 (ours 1, key 4, sure; first site 4 too), q12 (ours 3, key 4, not sure). My round-31 lean was to the key on q01.
- **Finding (round 35): `raw-keys/inventory.json` holds only the latest fetch run's rows** (fetch.ts writes it whole each run). So read-keys can no longer find the pages of 0026/0034 runs. **0044 needs them** (the 5 tied are in 2021). **I amended 0044 before it started** ("Added in round 35"): reader mend, test first, finds a paper's page from the kept index + kept answers when the inventory has no row; no request; fetch.ts unchanged but for the word `export`; same-bytes proof for all 17 papers; report item 8. **On 0044 merge look for:** read-keys + tests only in code; fetch.ts diff at most `export`; every non-tied key entry same bytes; report item 8.
- **Sent round 35: 0046** key of 2020-2 read + into records + compared (copy of 0041; stops if 0042 or 0045 not merged; `--note 0046`; scratch never /tmp). **On merge look for:** as 0041; only 2020-2's metadata; my count after.
- **Queue (round 35):** 0042 (running since 21:05 IST), 0043, 0044 (amended), 0045, 0046.
- **Next notes:** solve 2020-3 after I read 0042 (copy of 0042); resend of 0040 when the planning chat mends the design page; the 33 differs of 2021–2024 when the planning chat says yes; fetch 2020-3 key page after its solve.
- **Open with the owner (unchanged):** 0040 vs design section 1 (21:03); the 33 differs re-read (20:58); explanations fetch (recommend no). from-owner.md unchanged since 19:33 IST.



- **Round 34: 0040 NOT DONE, rightly.** The design copy, section 1 (line 24), says "validated" only when the key agrees with a SURE solve or a person settled it; from-owner entry 3 says not-sure + agree is "Validated". The agent obeys the design page. **Owner's (handbook 10: note vs design).** In `for-owner.md` Open, 21:03: I recommend entry 3 and the design page mended; then resend 0040 under a new number. 0040 is used up. 37 records wait (40 after 0041). **0041 rule:** "if 0040 is not merged, go on by the program on main, say so" — fine.
- **Sent round 34: 0045** fetch 2iim page of 2020-2 (copy of 0039; stops if 0042 not merged; ≤ 3 requests; scratch never /tmp). **On merge look for:** only BANK_STATUS; raw-keys tracked 0; across runs ≤ 27 of 80.
- **Queue (round 34):** 0041 (running), 0042, 0043, 0044, 0045.
- **Next notes:** the 2020-2 key read + compare (copy of 0041) after 0045; solve 2020-3 after 0042 is read (copy of 0042); resend of 0040 when the planning chat mends the design page; the 33 differs of 2021–2024 when the planning chat says yes.
- **Round 33: 0037 and 0038 reviewed. Sound.**
  - **0037 (`b04c61f`):** files only the 8 folders + 2025-3 order-pairs + 3 key-compare + BANK_STATUS. Persuaded 5 (2025-1 q01, 2025-2 q07, q12, q15, 2025-3 q01), not 3 (2025-1 q24, 2025-2 q09, 2025-3 q16; now not sure, both cases, listed for a person). I read all 8 records: agree with each handling; on the 3 open I lean ours on 1-q24 and 3-q16, key on 2-q09. Slips: 3 order links missed, 1 typed against steps, 1 scope. agrees_with_ours set by hand (key.ts guard refused) → **0043** mends. 2025-1 and 2025-2 have **no order-pairs.json** (check gap; the 0013/0016 check began with 2024-1).
  - **0038 (`60e1436`):** files: 4 key files, 91 metadata.json of those 4 papers, 4 compare files, BANK_STATUS. Key files: 2iim, official false, only strings >4 words are the why_none reason. 5 tied, no key (2021-1 q02, q23; 2021-2 q03, q19; 2021-3 q10) → **0044** (exact same words in order, only where tied). Commit message of afc5d88 says 92/4, truth 91/5 (agent's own note; not mended, main not rewritten: fine).
  - Ran in my copy on `0c0330b`: types; 172 tests; check.ts 0; check-copy 0; --solved 0 for all 16 papers. raw-keys tracked 0.
  - **My count (`~/scratch-varc/r33/count.js`):** validated 277 (all sure + 2iim agree); solved not-sure agree 40 (37 + 3 re-solved); solved sure agree 2 (re-solved); differ 36 (16 sure, 20 not sure); no 2iim key 31 (2020-1's 26 + the 5 tied). Matches the reports.
- **0040 expected (queued before this round):** validates the 37 not-sure agrees that are not re-solved → validated 314. **On merge look for:** only metadata.json + key.ts + check-records + tests + BANK_STATUS; validated not-sure keep doubt; the 5 re-solved records that agree stay solved; key-compare same bytes.
- **Sent round 33:**
  - **0041** key of 2020-1 (read-keys + key.ts + compare, as 0038, one paper, 26 q; q01 first site 4 vs ours 1). **On merge look for:** as 0038; only 2020-1's metadata; my count after.
  - **0042** solve of 2020-2 (copy of 0035; 26 q; typed q01, q07, q08, q09, q10 per read files with no choices; layout may open one 2024 question only, **not 2025** (re-solved records); **rule 8 b**: each order pair named by its link; every one-move rival tried; a surviving rival → not sure). **Hold on solves lifted** (0037 read). **On merge look for:** as 0035 + the 8 b lines in each order's ways/wrong and the report's rival counts.
  - **0043** key.ts sets agrees_with_ours after a re-solve (guard lets a stale agrees by under keyBeforeFill only; status of re-solved never changed; --all same bytes). **On merge look for:** check-records + key.ts + tests + BANK_STATUS only; no record changed.
  - **0044** tie-break by the very same words in the same order (only "tied" choice picks; not contains; exactly one). **On merge look for:** read-keys + tests + only the tied entries in key files changed + metadata of newly keyed + compare files; my count after.
- **Next notes (not yet sent):**
  - Fetch the 2iim page of 2020-2 after 0042 merges (copy of 0039), then its key (copy of 0041).
  - Solve 2020-3 after 0042 is read (copy of 0042).
  - **The 33 differs of 2021–2024: WAIT for the planning chat's word** on the 0037 sample (Open, 20:58). When yes: a year to a note (2024: 10; 2023: 9; 2022: 11; 2021: 3; then 2020-1's), copy of 0037 rules, after 0043 is merged (so no hand-set agrees).
  - Order-pairs files for 2025-1 and 2025-2 (every typed order, pairs from the first way's steps; report only, never mend an answer now the key is in). Low.
  - 2017/2018 reader mend before their builds (own note).
- **Round 32: 0036 reviewed.** Files: key.ts, records.ts (readKeyFile, keyOf), check-records.ts, key-compare.ts (first-site mark from read file), tests (key-into-records.test.ts new, 11; bank/key-compare mended), 264 metadata.json, BANK_STATUS. No skip/only/todo. Ran in my copy: types, 172 tests, check.ts 0, check-copy 0, --solved 0 for 16. My count (`~/scratch-varc/r32/count.js`): validated 201 (all sure+2iim agree, entry by code 0036), not sure agree 29, differ 34 (20 not sure, 14 sure); 2021-1 q01 and 2020-1 q01 still kept-page keys (not keyed yet).
  - **My error found:** from-owner entry 3 says a NOT SURE solve that the key agrees with is "Validated" (doubt kept); entry 2 too ("until a key agrees"). Note 0036 (mine) and check rule 9 (note 0007) held them "solved". **Sent 0040**: rule 9(a) drops "sure"; key.ts validates not-sure+2iim agree (entry by code, note 0040); --all. Told owner (Taken in, 20:45). **On 0040 merge look for:** only metadata.json + key.ts + check-records + tests + BANK_STATUS; validated not-sure keep doubt; re-solved (0037) records stay solved; my count: validated = all agrees minus re-solved; key-compare same bytes.
  - Note 0038's rule 4 tells the agent not-sure agrees stay solved: fine, 0040 runs after and covers them by --all.
- **The agent (round 33):** 0039 merged; on 0040 next.
- **Queue (round 33):** 0040, 0041, 0042, 0043, 0044.
- **Round 31 (mailbox copy was stale: status still said 0034 while the agent was on 0036; I read the 0034/0035 reports from `origin/mailbox` with git show, read only).**
  - **2021 slot 3 (0033):** 21 sure, 3 not sure (q15 rival 3, q22 rival 2, q24 rival 1234). No page key. 5 typed (orders q01, q14, q24; odd q06, q08). Spread 2/1/10/6 of 19. My read 11 (q02,05,08,11,14,15,17,20,22,23,24), my answer first: agree all 11; q24 doubt fair.
  - **0034:** only BANK_STATUS; 6 requests (report's word), one host, all 200; 21 across runs of 80.
  - **2020 slot 1 (0035):** 26 q, 21 sure, 5 not sure (q06, q10, q12, q15, q21). First-site key q01 = 4, ours 1 (sure): differs. 5 typed (orders q03, q21, q26; odd q13, q14). q15 choice 4 and q21 sentence 4 cut off **on the kept raw page itself** (checked by grep): not a reader fault. My read 14 (rule 8 + 5 not sure + q01): agree 12; **q01 I lean to 4 (the key's)**; **q21 I lean to rival 1324**; q12 3 vs 4 close. Counts mine match; 8-word runs 0.
  - Ran in my copy on `816ac9c`: types; 161 tests; check.ts 0; check-copy 0; --solved 0 for all 16 papers.
- **THE KEY COUNT (round 30): 264 keyed, 230 agree, 34 differ, 0 no key. Sure 201/14, not sure 29/20. 2025: 64/8.** My count by `~/scratch-varc/r30/count.js` matches. Spread ours 49/54/62/63, key 48/55/62/63: the lean is the paper's. First site 9/9 agree with 2iim. In `for-owner.md` under Taken in.
  - **My gate read is weak:** ~17 of the 34 differs were in my samples (2022–2024); I sided with ours on all but 2024-1 q13. Told the owner.
  - **HOLD: no new solve note** (after 0035, already queued) until 0037 (2025 differs, the sample) is merged and read by me. Decided, in for-owner. Then: the other 26 differs in batches (2024: 10; 2023: 9; 2022: 7), and solves on (mended if 0037 shows a repeated slip). Explanations: none on kept pages (behind solution links, never fetched); asked owner in Open (recommend not fetch).
  - **0036** (sent round 30): 2iim key into `metadata.key` (value, from "2iim", official false, agrees by code; same 4 fields); check-records mended so key must be exactly what files make; "validated" by code for sure+agree with review entry by "code", note 0036; skip any record with review `what: "re-solved after the key was read"`; first site vs 2iim differ → refuse paper. **On merge look for:** only metadata.json in questions/ + code + tests + BANK_STATUS; my expected 201 validated / 29 not-sure agree / 34 differ; check fails validated without rule 9; key-compare files same bytes; no solution/css change.
  - **0037** (sent round 30): the 8 differs of 2025 (2025-1 q01,q24; 2025-2 q07,q09,q12,q15; 2025-3 q01,q16), re-read with key known; (a) persuaded → rewritten afresh, css mended, pairs mended; (b) not → stays, not sure, both cases in doubt; review `re-solved after the key was read`; status solved; key-compare rerun. **On merge look for:** only those 8 folders + pairs + key-compare + BANK_STATUS; read all 8 myself; count (a)/(b) and the slip kinds; no explanation read; 8-word runs in the 8 records. Then the sample to planning chat via for-owner.
- **The key: `from-owner.md` entry 3 is in (read whole, round 18).** Source `online.2iim.com`: robots.txt, the list `/CAT-question-paper/`, the VARC page(s) of each paper only. Pages in `past_papers/raw-keys/` (git-ignored); only `past_papers/keys/<year>-slot<s>.json` committed (our ids, how matched, source name, `official: false`). A paper's key only after its solve is committed. Matching by words; no sure match → no key, listed. Compare by code in a note of its own. Differ → the explanation of that one question may be read; persuaded (rewrite afresh, `settled_by`, listed for a glance; validated only after my read) or not (both cases, listed, stays solved). Check by code: no 8 words in a row of a kept key page in any committed file. After the first three papers' keys: counts under "Taken in" (agree/differ/no key; of not-sure ones, how many agree; each differ's case).
  - **Plan:** 0023 program fit + tests + dry run (sent) → I read the dry run → **0026 (next free number): fetch the solved papers' pages** (`--papers`, only those solved and committed) → **then a note: the key reader/matcher writing `past_papers/keys/` for 2025 slot 1 first (sample), with the 8-word check** → a note: compare by code + the differ cases → on, paper by paper. Solves go on beside (0024 and after).
  - **0023 merged, read (round 21):** sound. Dry run 2 requests (robots.txt empty, 200; list 200); 24 papers, 1 VARC link each; no Crawl-delay. Two manners mended (sign-in marks on any page type; nothing on another host). `--papers` refuses a paper not built / not `--solved` / dirty; real run without `--papers` refused. Tests 118→130. I could not see `raw-keys/index.jsonl` (the agent's copy, not mine): the request count is the report's word only.
  - **0026 merged, read (round 24): sound.** Diff only BANK_STATUS (1 line). 11 papers named (all solved ones; 2022-3 refused as not built). 13 requests in the note (1 dry + 12 run), all 200, one host; 15 across runs of 80. raw-keys untracked; no keys/ folder. Ran in my copy: types, 130 tests, check.ts 0, --solved 0 for 11. Request counts are the report's word (raw-keys is in the agent's copy only). Agent slip: tried a write to `/tmp` (refused), redid in its scratch; self-reported.
  - **0028** (sent round 24): reader + matcher + copy check, tests first on a made-up page; one run for **2025 slot 1 only**; writes `past_papers/keys/2025-slot1.json` only; no record changed; no compare; **no explanation text printed or read** (page shape learned by a tree with word counts; answer mark text ≤ 6 words only). Copy check: 8-word runs of a key page not in the paper's read files must be in no tracked file outside past_papers/raw and read. **On merge look for:** files: the reader, its tests, the copy check, keys/2025-slot1.json, BANK_STATUS, .gitignore only if needed (raw-keys still ignored); no fetch.ts manner touched; key file has 24 ids, our choice ids / typed in our numbering, scores, why_none, `2iim`, `official:false`, no text of theirs (run my 8-word runs against our read files and eyeball no English beyond reasons); q01 cross-check same as the cracku key; bars and margins sane (margin real, not 0); test count up; report says no explanation text was read. I cannot run the copy check against real pages (none in my copy): say so.
  - **0028 merged, read (round 27): sound.** Files: read-keys.ts, check-copy.ts, tests/keys*.ts, keys/2025-slot1.json, BANK_STATUS. No fetch.ts/config/.gitignore/package change. Reader takes only `ol.ques` p (passage), li stem p, `ol.choice > li`, the one "Correct Answer" tooltip; explanation not on the page. Bar 0.8 / margin 0.2 in code; Dice on words. Key file: 24 ids, all keyed; source 2iim, official false; no text, no address; lowest score 0.941, smallest margin 0.486. Copy check drops runs in read files (text, direction, choices). Tests 130→148, no skip. Ran in my copy: types, 148, check.ts 0, check-copy 0 (no pages in my copy: trivially), --solved 0 for 12. q01 cross-check impossible: my note's error (2025-1 has no first-site key).
  - **Sent round 27: 0031** (keys for the other 10 kept papers, same program; no compare) and **0032** (compare by code → `checks/<paper>/key-compare.json`; totals split sure/not sure; spread ours vs key; first-site marks vs 2iim; no record or status change; no explanation). **On 0031 merge look for:** only keys/*.json (10) + BANK_STATUS (+ reader mend with test if a page differs); no record touched; scores/margins over bar; no text in key files; check-copy 0. **On 0032 merge look for:** new script + tests + checks/*/key-compare.json + BANK_STATUS only; `questions/`, `passages/` unchanged; my own count of agree/differ from solution.json vs keys/*.json.
  - **After 0032 is read:** (a) the "Taken in" counts to `for-owner.md`, high (entry 3/4); spread: keys lean too → paper's; only ours → solver's habit, tell owner. (b) a note: differ cases for the 2025 papers first (one-question explanation read; persuaded → rewrite afresh, settled_by, listed; not → both cases, listed) and "validated" set by code for sure+agree (the check already allows it). Then the rest.
  - **Then fetch notes:** key pages for 2022-3, 2021-1, 2021-2 (as 0026, `--papers` those only) once those solves merge.
  - **(Old plan) Next after 0028 is read:** a note running the reader for the other 10 solved papers (one note; it is the same program, by code; or 3 first if 0028 is shaky), then the compare by code (agree / differ / no key; the validated rule; differ cases with the one-question explanation read). After the first three papers' keys: counts under "Taken in" (from-owner entry 3).
- **From-owner entry 4 (7:34 pm, taken in round 26): "Sound; go on as you are."** Three asks, each for a later note:
  - **The lean to choice 4:** in the compare note (by code), set the spread of the site's keys beside the spread of our answers, paper by paper. Keys lean too → the paper's; only ours lean → the solver's habit: tell the owner in `for-owner.md`.
  - **2017/2018 typed questions with gaps:** the reader is mended first, in its own note, before those papers' build notes (already planned).
  - **After the first three papers' keys are compared:** the counts under "Taken in" (entry 3). That number decides how much is shown to the first students: put it high in that round's `for-owner.md`.
  - **0038** (sent round 31): read-keys + 0036's program + key-compare for 2022-3, 2021-1, 2021-2, 2021-3 only; stops if 0034/0036 not merged; first-site vs 2iim differ (2021-1 q01) → nothing written for that paper. **On merge look for:** 4 key files, only metadata.json of those 4 papers, 4 compare files, BANK_STATUS; my own agree/differ count; totals over 15 papers.
  - **0039** (sent round 31): fetch the 2iim page of 2020-1 only (copy of 0034; ≤ 3 requests). **On merge look for:** only BANK_STATUS; raw-keys tracked 0; across-runs ≤ 80 (was 21).
  - **After 0039:** read-keys + into records + compare for 2020-1 (q01: first site 4 vs ours 1; if 2iim also 4 it's a differ).
  - **Still held:** no new solve note until 0037 is merged and read by me (2020-2 next, copy of 0035).
  - **0035** — solve of 2020 slot 1 (sent round 29; copy of 0033 with 2020-1). Scratch build (clone, deleted): check passed unchanged; **26 q**, 4 passages, 18 tied, 8 alone; typed q03, q21, q26 (4 sentences), q13, q14 (5). Layout files: 2025/2024 only. **On merge look for:** as 0027; 26 questions; no keys/ or key-compare opened.
  - **0034** — key pages fetched for 2022-3, 2021-1, 2021-2, and 2021-3 if merged (sent round 29; copy of 0026). ≤ 2+N requests, one host; no page opened; no key file; no record. **On merge look for:** only BANK_STATUS (1 line); raw-keys tracked 0; request counts (report's word; raw-keys not in my copy); across-runs total ≤ 80 (was 15).
  - **After 0034 merges:** a note running read-keys for those papers (once 0031 is read sound), then the compare (0032's script) for them.
  - Scratch builds of round 29 also passed unchanged for 2020-2, 2020-3 (26 q each) and 2019-1, 2019-2 (34 q, 5 passages, 7 typed each).
  - **0033** — solve of 2021 slot 3 (sent round 28; copy of 0030, plus: pairs-file form given in the note, no other paper's pairs file; pairs read off the first way's steps, may be written after; no key-compare.json opened; copy check named in the gate). Scratch build (clone, deleted): check passed unchanged; 24 q, 4 passages, 16 tied, 8 alone; typed q01, q14, q24 (4 sentences), q06, q08 (5). **On merge look for:** as 0027; check the pairs file was not copied from another paper; no keys/ or key-compare opened (report's word).
  - **0030** — solve of 2021 slot 2 (sent round 25; copy of 0029). Scratch build (clone, deleted): check passed unchanged; 24 q, 4 passages, 16 tied, 8 alone; typed q06, q12, q18 (4 sentences), q01, q24 (5). **On merge look for:** as 0027.
  - **0029** — solve of 2021 slot 1 (sent round 24; copy of 0027). I built it in `~/scratch-varc` (clone, deleted): check passed unchanged; 24 q, 4 passages, 16 tied, 8 alone; typed q05, q06, q15 (4 sentences), q16, q19 (5). Gate adds 0028's copy check if on main. **On merge look for:** as 0027.
  - **2022-3 is merged (round 25); after 2021-1 (and 2021-2) merge:** a fetch note for their key pages (as 0026, `--papers` those only, ≤ 2+N requests) — can batch a few papers.
  - **How I review a solve merge:** files only that paper's questions/passages/checks, study/, BANK_STATUS; commits build→solve→key→status; run types, test, check.ts, check-records --solved for every solved paper; counts by script; `~/scratch-varc/runs.js <repo> <year-slotN>` for 8-word runs in study/; read 8 (q02,05,08,11,14,17,20,23) + every not sure, my answer first.
- **Next notes:** (held, see THE KEY COUNT) solve of 2020 slot 2 (copy of 0035); 2020-3, then 2019; after 0034: read-keys + key-into-records + compare for 2022-3, 2021-1..3; 2017/2018 need the reader mend first (own note). Key notes as above.
- **2021 slot 2 (0030):** 22 sure, 2 not sure (q12 order rival 1432, q16 rival 3). **No page key.** Typed 5: orders q06, q12, q18 (pairs 3/2/2, fit first run); odd-one-out q01, q24. No code change; study/ unchanged (15/14). 19 choice 5/5/4/5 (no lean). Layout: 2025-3 q01 only, within rule. Agent's 8-word check caught 2 runs of its own (q15 step, q21 asks); reworded before commit. My read: 10 (q02,05,08,11,14,16,17,20,23 + q12), my answer first; agree all 10; q16 rival fair. Loose fits (agent's): q16 overstated-quote as strengthen-weaken; q03 as meaning-in-context.
- **2021 slot 1 (0029):** 21 sure, 3 not sure (q14 rival 1, q17 rival 3, q19 rival 1). Page key q01 only; agrees. Typed 5: orders q05, q06, q15 (pairs 3/3/2, fit first run); odd-one-out q16, q19. No code change; study/ unchanged (15/14). 19 choice 8/4/3/4 (lean to 1 this paper). Layout: opened 2025-3 q01 (allowed) **and 2025-3's pairs file (not allowed; third layout slip; self-reported; form only)**. Pairs written after the answer, from the steps (agent's word) — fine, clarified in 0033. My read: 9 (q02,05,08,11,14,17,19,20,23), my answer first; agree all 9; q14, q17 doubts fair. Loose fits (agent's): q03, q07, q23 apply-an-idea under inference (the `apply` kind question for step 5); q01, q21 under strengthen-weaken.
- **2022 slot 3 (0027):** 21 sure, 3 not sure (q11, q17, q20). **The kept page marks no key for this paper** (no key commit). Typed 3, all orders (q01, q21, q22), pairs fit first run. No code change; study/ unchanged (15/14). 21 choice 4/5/7/5 (no lean). Layout: opened 2025-3 q01 only, within rule 3. My read: 10 (q02,05,08,11,14,17,20,23 incl. the 3 not sure), my answer first; agree all. Loose fits (agent's): q02, q06 keywords as main-idea; q05 as strengthen-weaken; q16, q18 apply-an-idea filed under inference (for the `apply` kind question at step 5).
- **2022 slot 2 (0025):** 19 sure, 5 not sure (q09, q10, q13, q19, q24). Page key q01 only; agrees. Typed 3, all orders (q06, q08, q10), pairs fit first run. No code change; study/ unchanged (15/14). 21 choice 3/3/6/9 (lean to 4 again, third paper; watch). Layout: opened 2025-3 q05 only, within rule 3. The --solved 8-word check caught one run of ours in q13 css; reworded before commit. My read: 13 (q02,05,08,11,14,17,20,23 + the 5 not sure), my answer first; agree all 13; q09, q13 close. Loose fits (agent's): q13 meaning-in-context (what a phrase points back to), q21 main-idea (keywords).
- **2022 slot 1 (0024):** 20 sure, 4 not sure (q01, q05, q11, q20). Page key q01 only: **differs** (ours gap 3, page gap 2); both stand, listed for a person; the 2iim key will settle the compare. Typed 3, all orders (q07, q08, q11), pairs fit first run. Both heading lines in `direction`. No code change; study/ unchanged (15/14). 21 choice 2/9/8/2 (lean to 2 and 3 this paper; watch). Layout: opened 2025-3 q01 only, within rule 3. My read: 9 (q02,05,08,11,14,17,20,23 + q01), my answer first; agree all 9; q01 I lean to 3 as ours, gap 2 close. Loose fits (agent's): q12 meaning-in-context, q20 main-idea (one paragraph), q22 author-agrees (contradicts). Every solve note carries the no-raw-keys rule.
- **2023 slot 3 (0022):** 20 sure, 4 not sure (q11, q13, q14, q19). Page key q01 only; agrees. Typed 4 (q06, q20 orders, pairs fit; q14, q15 odd-one-out). No code change; study/ unchanged (15 skills, 14 knowledge). 20 choice 2/4/5/9 (lean to 4 again, as 2024-2; watch). Layout: opened 2024-3 q01 only, within rule 3. My read: 10 (q02,05,08,11,13,14,17,19,20,23), my answer first; agree all 10; q11 I lean to 1 as they do. Loose fits (agent's): q22 strengthen-weaken, q16 fact-stated (EXCEPT). p1 paragraphs 5/6 split mid-sentence: the page's own `<br/>` inside the sentence (checked in the raw page); harmless; left (decided, in for-owner).
- **2023 slot 2 (0021):** 19 sure, 5 not sure (q08, q12, q17, q19, q22). Page key q01 only; agrees. Typed 4 (q18, q19 orders, pairs fit; q05, q17 odd-one-out). No code change. 20 choice 7/4/6/3. My read: 11 (8 + q12, q19, q22); agree all 11 at first sight. Loose fits (agent's): q03 author-agrees, q11 and q15 inference. **Slip:** for layout the agent opened 2025-3 q05 (4 files) + q01 solution and css + a reading + a pairs file: more than rule 3 allows; self-reported, other paper, not used to solve. Second layout slip (after 0008). Watch 0022 (same rule, already running).
- **2023 slot 1 (0020):** 19 sure, 5 not sure (q05, q16, q17, q18, q24). Page key q01 only; agrees. Typed 4 (q07, q24 orders, pairs fit; q05, q18 odd-one-out). Code mend: `sentencesOf` reads "N . " and check-records fails a typed question with a sentence gap (+2 tests, 118). Agent says 9 typed questions of 2017/2018 read with gaps or none: **the build of those papers will fail by this check; their notes must mend the reader first.** p4 para 2 is ". ." only: the source's ". . . ." split by a line break in the reading (para 1 ends ". ."); harmless, left (decided). My read: 11 (8 + q16, q18, q24); agree all; q16 close (rival 4), q17 agree. Loose fit q02 (odd pair) as fact-stated. Spread 3/4/8/5 of 20.
- **2024 slot 3 (0019):** 22 sure, 2 not sure (q07, q22). Page key for q01 only; agrees. Typed: 2, both odd-one-out; pairs `{}`. My read: 10 (q02,05,08,11,14,17,20,23 + q07,q22). Agree with 8 at first sight; q20 my first answer was the gap before (blank 2), their case (the next line's "these expenditures" needs the list) persuades me; q07 torn, lean to the rival 2; q22 agree, doubt honest. 0 to change. Loose fits (agent's): q13, q15 as meaning-in-context. Added `K-figurative-language`. Choice spread 5/4/9/4 of 22.
- **The agent's choices in 0019, decided (not for the owner):** `rests_on` [1] for a question that stands alone: already ruled fine (from-owner entry 2, point 4). A scratch folder inside the repo, never committed, deleted: within CLAUDE.md's scratch rule.
- **2024 slot 2 (0018):** 20 sure, 4 not sure (q02, q14, q17, q18). Page key for q01 only; agrees. No typed order (pairs `{}`). My read: 13 questions, all agree (8 sure + 4 not sure + q01). Not sure ones listed, not settled. Loose fits (agent's): q08 as fact-stated, q11 as main-idea (one paragraph's point). Choice spread 2/8/1/11 of 22: a lean to 4 this paper; watch.
- **2024 slot 1 (0017):** 21 sure, 3 not sure (q03, q13, q21). Page key for q01 only; agrees. No typed order (pairs file `{}`). My read: 8 sure agree; q03, q21 agree; q13 I lean to the rival 2. Listed, not settled.
- **0016's report read (round 14):** matches my review. The 8th test is (h): bad entries (question not in paper, order not solved, empty pairs, wrong way name). (a) and (g) passed before by nature (they check nothing goes wrong). Fine.
- **Lesson:** a note waits on another only where it truly needs it; and a gate check must not forbid what the note's own rules cause.
- **The planning chat's read of the sample is in** (`from-owner.md`, 17 Dec entry 2). Rulings that bind:
  - Second blind solve for 2025 slots 2 and 3 only (done); then one solve a paper.
  - Nothing "validated" on our word. Until a key, all stay "solved".
  - Every "not sure" keeps the rival and its case in `doubt`.
  - Order: every paper, newest first, a paper to a note, by my gate (every "not sure", plus 8 more with my answer first). Do not wait for the planning chat.
  - **Stop and say so** if more than a quarter of a paper is "not sure", or passages read wrongly.
  - When all are solved: `docs/For_the_reader.md` in the bank.
  - 2025 slot 1 q02: left as it is.
- **Small gap:** none open (0018's agent ran --solved for 2024-1 too; so did I). Papers: 24 in all (2017–2025), 642 questions. Keep one paper queued ahead.
- **Scratch:** only `~/scratch-varc`, never `/tmp` (round 23 slip: a redirect to another user's `/tmp/x`, refused).
- **Findings for later notes:**
  - 0023's agent: in the first source's run a redirect of `robots.txt` is followed to any host. The first source is never run for VARC (no fetch allowed); low. If ever mended: match `--keys` (no redirect of robots.txt followed).
  - For the lists (step 5): `K-ethics-terms` (added 0010) is named by no skill; 2025 slot 3 q10 (opposite of a defined theory) filed under meaning-in-context, a loose fit.
  - Choice spread so far: slot 1 nine of 20 are "1"; slot 2 4/4/6/6; slot 3 6/3/4/7; 2024 slot 1 6/8/5/3. No lean.
  - For the lists: 2024 slot 1 q18 (point of one paragraph) filed under purpose-of-part, a loose fit (agent's own word).
  - The 0008 solver opened one filled slot-1 question (q02) for layout, against the note's rule 3; it says so; not used to solve, other passage. Decided: allowed from 0010 for layout only, one question, named in the report. In `for-owner.md`.
  - For the lists proposal (step 5): the 0008 report asks if an `apply` kind is wanted (2025 slot 2 q15, filed under inference). Bring it with the lists; not now.
  - 2025 slot 2 p3 has 2 paragraphs, the first very long. Looks like the source; not a read fault.
  - Choice "1" is the answer of 9 of 20 choice questions in 2025 slot 1, in both solves. 2025 slot 2: 4 of 20. No lean; keep watching.
  - The summary question of 2025 slot 1 holds its direction line in `text`, as the page gave it. Look again when `For_the_reader.md` is written.
  - `tests/` hold 16 eight-word runs of the sentence-order direction line (boilerplate). Not a fault.
  - `checks/2025-slot1/second-solve.json` names paragraphs 3 times in the old numbering: left (decided).
  - `CLAUDE.md` says the user agent's contact is the company's name; the code takes it from `ATP_PASTPAPERS_CONTACT`. No fetch allowed for VARC; nothing waits on it.
  - 2020 slot 3 p3 ends without a full stop: the page's own.
  - About 3,300 old test temp folders in `/tmp` from runs before 0012's afterEach mend (reported in 0016). Not the agent's to delete by CLAUDE.md; no harm. If ever mended: a note that has tests make their temp folders under a scratch folder of the repo's own. Low.
  - 0016's agent typed one `cp` into `/tmp/x` by slip (a file of another's already there; nothing run from it; self-reported). Against CLAUDE.md's scratch rule; once, owned. Watch for a repeat.
- **2025 slot 2:** solved twice; 3 of 24 differ (1 a slip). Over the 1-in-10 line of handbook 9 only by the slip; the two real readings (q06, q15) are 2 of 24. Not stopped: the planning chat's own stop line (a quarter not sure) is not crossed (6 of 24). Watch on slot 3.
- **2025 slot 3 (0011):** 21 agree, 3 differ (q01, q14, q21), each one sure / one not sure. Three papers: 65 of 72 agree; 1 slip, 6 readings. My q21 read: 3 (first solve's).
- **The sample's result:** 24 questions, 23 agree, 1 differs (q01, both not sure). Not sure in either: 5.
- **Open with the owner:** `decisions.md` section 5 (a lawyer's look; who the teacher is; sources for made passages). The key's source is settled (entry 3). Nothing new from me.
