# 0217 — The seven standing-alone questions of CAT 2024 slot 2, made from their briefs

## Where this stands

Note 0212 wrote the briefs of CAT 2024 slot 2: one reading set (made by note 0216) and seven questions that stand alone: `2024-s2-q05`, `q15`, `q22` (summary), `2024-s2-q16`, `q17`, `q23` (a sentence placed in a gap), `2024-s2-q24` (odd one out, `pointer_joins` 1). The supervisor has read 0212's merge: sound. **This note makes the seven units from those briefs, blind to the parents,** as note 0201 made slot 1's. Everything stays `"draft"`. A later note writes the fact lists (a fresh session); later notes answer them blind.

Every made passage is our own writing (kind 1); kinds 2 and 3 are shut (`check-made.ts` rule 14).

**If 0212 is not on `main` (a 0212 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`. This note does not wait for 0214, 0215 or 0216. If 0216's set is on `main`, your subjects differ from its subject too.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **You work from the briefs, blind to the parents.** You open the seven briefs, `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, the code, and, for the shape of the records only, `made-2024-s1-q04-1` (odd one out), `made-2024-s1-q02-1` (a summary) and `made-2024-s1-q01-1` (a gap). **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, `study/notes/`, or any other brief. Running `check-made.ts` is fine: it prints ids and numbers. If any program prints a sentence of a past paper to you, stop and say so.
3. **What is kept from the brief, and what is ours:** as note 0100, rule 3, and `made/RULES.md`. The brief fixes the kind, the sentences and words, how the lines join, skills and knowledge, steps, form, what is asked, how the right answer stands, and the trap and fault of each wrong choice. Everything else is ours: subject, setting, sentences. Words within a tenth of the brief's.
4. **The text is our own writing** (kind 1): `source: "our own writing"`. Written afresh; it follows no real essay's run and puts none into other words.
5. **Each subject is far from its parent's kind of world, and new to the bank.** A brief says each thing of the parent by its role; do not guess back from a role to the parent's thing, and do not choose a subject that a role's words suggest. **Not on:**
   - **`q05`:** states, war, propaganda, information or influence campaigns, the press or media, online trolls or hired posters, nor any new medium of talk. Carry "one actor's set of tools, one tool's working, agents hired for it" into a world plainly other.
   - **`q15`:** two kinds of scientists, or two fields of learning, working together; nor research teams or labs.
   - **`q16`:** trade, money, globalisation, empires, exploration, ships or the age of sail; nor an early contact between peoples.
   - **`q17`:** living things or bodies changing one stuff into another; nor chemistry, alchemy, digestion or food.
   - **`q22`:** comedy, jokes, satire, limits on speech, censorship or offence.
   - **`q23`:** a group of people's habit judged by a study: not sleep, waking hours, tidiness, or any trait of character tested by research.
   - **`q24`:** where any human trait comes from: not genes, upbringing, nature or nurture, sex or gender, intelligence, nor the politics of science.
   - Search **by code**, with at least five key words (and their other forms) for each, over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only, never text. Choose a subject with no hit, or only passing ones. The seven subjects differ from each other and from every made unit's.
6. **What a text may say** (`made/RULES.md`): no invented study, finding, figure, quotation or person presented as real; a case the text needs is plainly a supposition, or set with a made-up place or person borrowing no real name. **A made-up case is made up whole:** its dates and numbers too. Where a brief's weight names a study, a finding or a figure, in ours it is set in an invented body, made up whole and said to be so, or it is left out. **Every claim of the real world, in the text and in every choice, right or wrong, is one you are sure is true.** Where you are not sure, leave it out or say less.
7. **The answer is fixed first;** one two careful readers agree on, sure. Each wrong choice is wrong for a reason a student can point to in the text.
8. **The summaries (`q05`, `q15`, `q22`):** wrong choices plain, each as plain and as likely as the right one, of like length, saying nothing odd. **The right choice is the longest (by words; a tie counts) in at most one of all the bank's standing-alone questions with choices.** Count it by code on `main` before you start and say the count; if it is already one, no new summary has its right choice longest. A gap's choices tie and are not counted. The place of the right choice is set by `made.ts` from the id; if it breaks a rule, change the wording, not the place.
9. **The gaps (`q16`, `q17`, `q23`):** as note 0108, rule 5. Set the sentence in **every** gap; each but one fails on a mark in the text. The sentence cannot serve as a summing-up of any later part. Its `wrong` list weighs each gap.
   - **`q17` has a `parent_close`: follow it.** The parent had two gaps close. **In ours, only one gap gives the sentence a home:** the near gap fails on a mark a student can point to (a line that would no longer follow, or a thing the sentence needs that is not yet said), not on a shade of taste.
10. **The odd one out (`q24`):** the four that belong make one paragraph. **The pointing-word rule of `made/RULES.md` holds:** at most one join rests on a pointing word alone, and no more than the brief's `pointer_joins` (1); every other join is earned by sense, of the kind the brief's `joins` name. The odd sentence is told apart by sense, never by a missing pointer: on the same broad topic, plain and of like length, and no tie of the four needs it. Try it in every place of the paragraph and say why it fits none. Each of the brief's traps on a sentence that belongs is kept. `solution.json` holds the four kept sentences in order beside the answer. Ask of your paragraph: could its order be found by pointing words alone? If so, write it again.
11. **The records, in the whole form, as the shape units of rule 2:** `made/questions/made-2024-s2-q05-1/`, `q15-1/`, `q16-1/`, `q17-1/`, `q22-1/`, `q23-1/`, `q24-1/`, each with `question.json`, `solution.json`, `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family = the parent's id (as the brief gives it); the question's `source` names its brief; note `0217`; version 1; dates. No level, no key field. **No `facts` list yet.** If `made.ts` or `check-made.ts` does not take a 2024 slot 2 standing-alone id, stop and say so; do not change the code in this note.
12. **`check-made.ts` ends with 0, with the closeness check.** A unit that fails it is written again from the brief, not nudged word by word.
13. **Change nothing else.** Only the seven new units and `BANK_STATUS.md`. No brief, earlier made unit, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in `scratch-0217/`, never in `/tmp`. Run `tsx` from the repo root.
14. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.
15. **If time runs short,** finish and merge the units that are done, whole, and say which are not made. Never merge half a unit.

## The work

Branch `work/0217-made-2024-s2-alone`, cut from `main`. One commit for each unit; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the seven new questions (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 13's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each unit: its subject in three or four words, and its field; its words against the brief's; its likeness by the check and its shared five-word runs; how sure you are.
3. For the three summaries: whether the right choice is its longest (not which choice is right), and the closest wrong choice's fault, in a line. The count of "right longest" over all standing-alone questions with choices, before and after.
4. For each gap question: for each gap other than the answer, the kind of mark that rules it out; for `q17`, how the near gap fails. For `q24`: its joins by a pointing word alone (a count, against the brief's `pointer_joins`) and the kind of sense of each other join; for each place the odd sentence was tried, the kind of mark that rules it out; for each trap, the tie that holds.
5. Your search words for each subject, and the hits (ids and counts). Subjects dropped for real hits.
6. Where rule 6 bit: what is invented (a few words each), and a count of the places you set a case as a supposition or left out a fact you were not sure of.
7. The traps you found hard to keep from the brief alone: a count, and why, in a line each. Any brief line you could not follow without knowing the parent: by brief and field.
8. That you opened nothing rule 2 forbids, plainly said.
9. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
