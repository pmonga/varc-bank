# 0099 — Briefs of the six parents, a closeness check, and 0095's units taken out

## Where this stands

0095 is on `main` (`e17627b`): two reading sets and four questions that stand alone, all `draft`. Every check passed, and the supervisor, answering blind, agrees with all twelve answers. **But the supervisor's read finds all six too close to their parents.** Each made text follows its parent sentence by sentence: the same moves in the same order, many on the parent's own sentence frames with the nouns changed. Set 1 keeps the parent's opening question, its likeness sentence and its "conversely" sentence, its distinction "not the same thing, however", and its last paragraph's list of shared ties; set 2 keeps each paragraph's move in turn, down to the aside about a grandmother and the first guess that a test sets aside; the four that stand alone keep each sentence's frame and job, with a near twin of the parent's subject (a family craft yard, a body's waste piling up, a building walked through as a ritual, a coach and a group taught to hold back).

That breaks the design copy, section 6 ("changed wholly: the subject, the setting, the wording"; the owner: "totally different in context") and the spirit of `CLAUDE.md`, past papers rule 6: a past passage is someone else's writing, and a close rewrite of it is still its shape. The fault is partly the supervisor's: 0095 put the parent's text in front of the maker and asked for "the same kind of joins". **No blame on the work: the checks you were given all passed.**

So the six are made again, in two notes. **This note** takes them out, writes a short **brief** of each parent in our own general words, and adds a **closeness check** to `check-made.ts`. **The next note (0100)** makes the six again from the briefs only, in a fresh session that never opens a parent's text.

If `main` is not at or after `e17627b`, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything.
2. **Take out 0095's six units:** both folders under `made/passages/` and all twelve under `made/questions/`, in one commit of their own. Git keeps them; nothing is lost. **Nothing else of `made/` changes**, and `made.ts`, `made-blind.ts` stay. `check-made.ts` must end with 0 on a bank with no made unit (mend it if it does not; a test).
3. **A brief for each of the six parents:** `made/briefs/<parent id>.json`, for `2025-s1-p1`, `2025-s2-p1`, `2025-s1-q19`, `2025-s1-q18`, `2025-s1-q11`, `2025-s1-q16`. It is what the maker of 0100 will have instead of the parent. Our own words, general, short.
   - **For a passage:** its kind of writing in general terms (say "scholarly history of a profession", never its subject); words and paragraphs (by code); the weight of reading (plain or dense; how many hard words, roughly); its tone in a few words. Then **only the features its four questions rest on**, one line each, said as a reasoning feature, not as content: for example "a distinction between two things readers would run together, which a question tests", or "a list of what two groups share, then what divides them, in the last paragraph". Where a question names a place ("the last paragraph"), the brief may say where the feature sits; otherwise it gives no order of paragraphs and no paragraph-by-paragraph plan.
   - **For each question:** its kind; the skills and knowledge of the first way (ids); the steps of the shortest way; the form; what the stem asks, in general words; how the right answer stands to the text (for example "names what the text says joins them most, not the ties it lists first"); and **each wrong choice's trap**, in general words (as `css.json` and `solution.json` already hold them, made general where they name the parent's content), with its fault. These are kept by 0100, as section 6 asks.
   - **For a question that stands alone:** its kind; the number of sentences and their words, roughly; the joins that carry its logic, **named by the work they do, never by their words** (for example "one sentence draws a conclusion from something no other sentence gives", "a pointer back to a group the opener names"); and the trap of each wrong choice or order, in general words.
   - **Never in a brief:** the parent's subject, any person, place, thing, image, example or number of it; any phrase of its passage, question or choices; a sentence frame ("Though X might seem ..., A, unlike B, ..."); the stem's wording.
4. **The closeness check, in `check-made.ts`, run on every made unit from now on.** For each made unit, take the sentences of its passage (for a reading set) or of its paragraph or numbered sentences (for one that stands alone). Not the fixed direction line, not the choices' labels. Compare each with every sentence of its parent's text the same way. **It ends with 1 when:**
   - any **five words in a row** (lower case, words only) are shared with the parent; or
   - the **likeness** of the unit to its parent is **0.23 or more.** The likeness of two sentences is 2 × (the longest common subsequence of their word lists) ÷ (the words of both). The likeness of the unit is the mean, over its sentences of six words or more, of each one's highest likeness to any parent sentence of six words or more. Write it plainly in the code. (The supervisor's own count, for your bearings: over every pair of past passages of one paper, and every pair of past standing-alone questions of one kind in one paper, the highest is about 0.22; 0095's units run from about 0.19 to 0.37.)
   - **And for a brief:** any five words in a row shared with its parent's passage or question text, or any word of the parent's text that is written with a capital letter inside a sentence (a name) found in the brief.
   - **Every message of `check-made.ts`, old and new, names ids and numbers only, never a word of any text,** so the maker of 0100 can run it blind. Mend any old message that prints text (a test).
5. **Tests first,** on the made-up bank: a made-up parent; a unit built on its sentence frames with the nouns changed (fails); a unit of its own frames on another subject (passes); a brief with a name of the parent (fails), and with five words of it in a row (fails); an empty made bank (passes). No test loosened or removed; 0095's tests that need units are mended to use the made-up bank, not dropped.
6. **A control, and the six old units, by the new check.** Run the likeness over every ordered pair of past passages of the same paper (all 24 papers), and every ordered pair of past questions that stand alone of the same kind in the same paper (their text without the direction line), and report the highest of each. **If a pair of different past units reaches 0.23, stop and say so;** do not change the line. Then run the check over 0095's six, from git (`git show e17627b:<path>` into your scratch folder; do not put them back in `made/`): for each, its highest likeness and its count of shared five-word runs. Report them as numbers. Some may pass this check: the line is a floor, not the read.
7. **Change nothing else.** No past record, list, note, key, `past_papers/` or config change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
8. **The reader page:** as 0095's rule 12. Only if a file under `checks/` trips its test; this note plans none.

## The work

Branch `work/0099-briefs-and-closeness`, cut from `main`. One commit taking out the six units; one for the tests; one for `check-made.ts`; one for the six briefs; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/bank/check-made.ts` ends with 0 (no units; six briefs); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only `made/`, `check-made.ts`, its tests and made-up bank, and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The six briefs: for each, its number of lines, and the count of its features and traps.
3. The likeness you used, in one line. The control: the highest likeness between two past passages of one paper, and between two standing-alone questions of one kind in one paper, and which pair (by id).
4. 0095's six by the new check: for each, its highest likeness and its shared five-word runs, and pass or fail.
5. The tests, before and after. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
