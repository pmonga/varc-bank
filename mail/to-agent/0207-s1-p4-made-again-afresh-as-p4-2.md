# 0207 — `made-2024-s1-p4-1` made again, afresh from its brief, as `made-2024-s1-p4-2`

## Where this stands

Note 0199 made the set `made-2024-s1-p4-1` from the brief `2024-s1-p4`. Note 0202 wrote its fact list: one claim "not sure", marked `"make again"`. It is the spine of the story: how the incomer drove the old kind out (a quick, modern rival getting into a place and making the old kind fail beside it). Nobody can stand behind it as a fact of the real world, and `q20-1`, `q22-1` and `q23-1` rest on it, so the set cannot be kept word for word. The supervisor has read 0202 and agrees with the mark.

The supervisor's own read also finds the old set near what 0199's rule 5 kept it from: a living kind brought back from near loss, in a guarded zone.

**The supervisor's ruling (decided, the owner's to overrule):** the set is made again **afresh from the brief**, as note 0199 made it, under the new id `made-2024-s1-p4-2` (questions `made-2024-s1-q20-2` to `q23-2`). The old set is taken out. Nothing of the old set is kept, and you do not open it (rule 2).

**If 0202 is not on `main` (a 0202 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`. If `made/passages/made-2024-s1-p4-1/` is not on `main`, or is not `"draft"`, stop and say so. This note does not wait for 0205 or 0206.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **You work from the brief, blind to the parent and to the old set.** You open the brief `made/briefs/2024-s1-p4.json`, `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, the code, and, for the shape of the records only, `made-2025-s2-p4-1` with its four questions. **You never open** the old set `made-2024-s1-p4-1` or its questions (beyond `git rm` and listing their file names), a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, or `study/notes/`. Running `check-made.ts` is fine: it prints ids and numbers. If any program prints a sentence of a past paper to you, stop and say so.
3. **What is kept from the brief, and what is ours:** as note 0100, rule 3, and `made/RULES.md`. The brief fixes the kind of writing in general, the reading weight, the tone, the features, and for each question its kind, skills and knowledge, steps, form, and the trap and fault of each wrong choice. Everything else is ours: subject, setting, order of the argument, sentences. Words within a tenth of the brief's; paragraphs as the brief's.
4. **The passage is our own writing** (kind 1): `source: "our own writing"`. Written afresh. It follows no one real essay's run of argument and puts no real essay into other words.
5. **The subject is far from its parent's kind of world, new to the bank, and not the old set's.** Not on an animal, a plant, a microbe, a yeast or a ferment brought back from near loss; not on pests, reserves, guarded zones or conservation; not on bread, baking or food cultures. Carry the brief's run (near loss, an attempted revival, quoted voices) into a world plainly other. Do not guess back from a role in the brief to the parent's thing. Search **by code**, with at least five key words (and their other forms), over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only, never text. Choose a subject with no hit, or only passing ones, and other than every made unit's.
6. **The cause (the new rule of this note).** The story's turns (what brought the thing near loss, what kept it alive in one place, what helped its revival) are each **a cause you are sure works so in the real world** for things of that kind. Where the story needs a cause you are not sure of, choose another cause or another subject; a made-up place does not make a doubtful cause safe, since a student takes how the world works from it. Say each such cause in the report, in a few words.
7. **What a text may say** (`made/RULES.md`): no invented study, finding, figure, quotation or person presented as real; a case the text needs is plainly a supposition, or set with a made-up place or person borrowing no real name. A made-up case is made up whole, its dates and numbers too. **Every claim of the real world, in the text and in every choice, right or wrong, is one you are sure is true;** a wrong choice may be false only where its false claim is the very reason it is wrong. Where you are not sure, leave it out or say less. (A choice like "X is a thing no one can measure" is a claim of the world: do not write one you could not stand behind.)
8. **The answer is fixed first;** one two careful readers agree on, sure. Each wrong choice is wrong for a reason a student can point to in the text.
   - **The brief's question for `q21` has a `parent_doubt`: follow it.** The child's right choice stretches its superlative plainly past the group the text limits it to; no wrong choice moves a trait to a place other than the one the text gives.
   - **Where a paragraph states its purpose in so many words** (the owner's side, entry 11), the right choice of a question on that part carries that purpose, or the question asks something else.
9. **Wrong choices are plain:** each as plain and as likely as the right one, of like length, saying nothing odd. **The right choice is the longest (by words; a tie counts) in at most one of the set's four questions.** The place of the right choice is set by `made.ts` from the id; if it breaks a rule, change the wording, not the place.
10. **The records, in the whole form, as the shape unit of rule 2:** `made/passages/made-2024-s1-p4-2/passage.json` with `made/questions/made-2024-s1-q20-2/` to `q23-2/`, each with `question.json`, `solution.json`, `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family = the parent's id (as the brief gives it); the question's `source` names its brief; note `0207`; version 1; dates. No level, no key field. **No `facts` list yet.**
11. **The old set is taken out** (passage and its four questions), in a commit of its own, before the new set is added. Git keeps it. `checks/made/` is not changed.
12. **`check-made.ts` ends with 0, with the closeness check,** and no longer lists `made-2024-s1-p4-1`. A unit that fails it is written again from the brief, not nudged word by word.
13. **Change nothing else.** Only the old set out, the new set in, and `BANK_STATUS.md`. No brief, other made unit, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in `scratch-0207/`, never in `/tmp`. Run `tsx` from the repo root.
14. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0207-s1p4-afresh`, cut from `main`. One commit takes out the old set; one commit adds the new set; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the four new questions and not the old (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 13's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The subject in three or four words, and its field; its words and paragraphs against the brief's; its likeness by the check and its shared five-word runs; how sure you are.
3. For each question: its kind, whether the right choice is its longest (not which choice is right), and the closest wrong choice's fault, in a line. The set's count of "right longest".
4. Your search words, and the hits (ids and counts). Subjects dropped for real hits.
5. How rule 6 was met: each cause of the story's turns, in a few words, and how sure you are of each.
6. Where rule 7 bit: a count of the places you set a case as a supposition, or left out a fact you were not sure of.
7. How rule 8 was met for `q21-2`.
8. Any brief line you could not follow without knowing the parent: by field.
9. That you opened nothing rule 2 forbids, plainly said.
10. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
