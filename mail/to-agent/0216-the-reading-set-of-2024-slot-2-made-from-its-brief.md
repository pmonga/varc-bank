# 0216 — The reading set of CAT 2024 slot 2, made from its brief

## Where this stands

Note 0212 wrote the briefs of CAT 2024 slot 2: one reading set, `2024-s2-p1`, and seven questions that stand alone. The supervisor has read 0212's merge: sound. **This note makes the one set from its brief, blind to the parent,** as note 0199 made slot 1's. It stays `"draft"`. A later note writes its fact list (a fresh session); later notes answer it blind. The seven that stand alone come in a note of their own.

Every made passage is our own writing (kind 1); kinds 2 and 3 are shut (`check-made.ts` rule 14).

**If 0212 is not on `main` (a 0212 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`. This note does not wait for 0213, 0214 or 0215, and needs nothing of theirs.

**On your question in 0212's report (the field name):** you were right to follow the code. A question of a set keeps `parent_doubt`; a question that stands alone keeps `parent_close`, as `check-made.ts` rule 12 and `made/RULES.md` say. Nothing changes.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **You work from the brief, blind to the parent.** You open the brief `made/briefs/2024-s2-p1.json`, `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, the code, and, for the shape of the records only, `made-2025-s2-p4-1` with its four questions. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, `study/notes/`, or any other brief. Running `check-made.ts` is fine: it prints ids and numbers. If any program prints a sentence of a past paper to you, stop and say so.
3. **What is kept from the brief, and what is ours:** as note 0100, rule 3, and `made/RULES.md`. The brief fixes the kind of writing in general, the reading weight, the tone, the features, and for each question its kind, skills and knowledge, steps, form, and the trap and fault of each wrong choice. Everything else is ours: subject, setting, order of the argument, sentences. Words within a tenth of the brief's; paragraphs as the brief's.
4. **The passage is our own writing** (kind 1): `source: "our own writing"`. On a subject such essays treat, written afresh. It follows no one real essay's run of argument and puts no real essay into other words.
5. **The subject is far from its parent's kind of world, and new to the bank.** Do not guess back from a role in the brief to the parent's thing, and do not choose a subject a role's words suggest. **Not on:** the judging of others' work before it is printed, shown or funded; journals, publishing or scholarship's own ways; unpaid service within a profession; the secret records of any panel that vets work. Carry the brief's run (an institution's hidden part, the case to open it, the other side's fears weighed, a lesser opening where full cannot be had) into a world plainly other. Search **by code**, with at least five key words (and their other forms), over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only, never text. Choose a subject with no hit, or only passing ones, and other than every made unit's.
6. **What a text may say** (`made/RULES.md`): no invented study, finding, figure, quotation or person presented as real. The brief's weight names large figures, a cited study and two names: **in ours, each is set in an invented place or body, made up whole (its dates and numbers too), and said to be so; or it is left out.** A made-up case borrows no real name and retells no real event, history or life with the names changed. **Every claim of the real world, in the text and in every choice, right or wrong, is one you are sure is true;** a wrong choice may be false only where its false claim is the very reason it is wrong. Where you are not sure, leave it out or say less.
7. **The answer is fixed first;** one two careful readers agree on, sure. Each wrong choice is wrong for a reason a student can point to in the text.
   - **The brief's question for `q02` has a `parent_doubt`: follow it.** The parent was close because one wrong choice was a motive the text names, but for another act than the task. **In ours, the right choice is plainly absent from the text; and no wrong choice is a motive the text gives for some other act.** Each wrong choice is a motive the text gives, in so many words, for doing the task itself.
   - **The three "which one is not" questions** (for `q01`, `q02`, `q04`): each wrong choice can be put on its line in the text; the right choice is on none. Where the brief's trap has the right choice turn a fear into a shield (for `q04`), the turn is plain on a careful read, not a matter of one word.
   - **Where a paragraph states its purpose in so many words** (the owner's side, entry 11), the right choice of a question on that part carries that purpose, or the question asks something else.
8. **Wrong choices are plain:** each as plain and as likely as the right one, of like length, saying nothing odd. **The right choice is the longest (by words; a tie counts) in at most one of the four questions.** The place of the right choice is set by `made.ts` from the id; if it breaks a rule, change the wording, not the place.
9. **The records, in the whole form, as the shape unit of rule 2:** `made/passages/made-2024-s2-p1-1/passage.json` with `made/questions/made-2024-s2-q01-1/` to `q04-1/`, each with `question.json`, `solution.json`, `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family = the parent's id (as the brief gives it); the question's `source` names its brief; note `0216`; version 1; dates. No level, no key field. **No `facts` list yet.** If `made.ts` or `check-made.ts` does not take these ids, stop and say so; do not change the code in this note.
10. **`check-made.ts` ends with 0, with the closeness check.** A unit that fails it is written again from the brief, not nudged word by word.
11. **Change nothing else.** Only the new set and `BANK_STATUS.md`. No brief, earlier made unit, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in `scratch-0216/`, never in `/tmp`. Run `tsx` from the repo root.
12. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0216-made-2024-s2-set`, cut from `main`. One commit for the set (passage and its four questions); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the four new questions (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 11's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The subject in three or four words, and its field; its words and paragraphs against the brief's; its likeness by the check and its shared five-word runs; how sure you are.
3. For each question: its kind, whether the right choice is its longest (not which choice is right), and the closest wrong choice's fault, in a line. The set's count of "right longest".
4. Your search words, and the hits (ids and counts). Subjects dropped for real hits.
5. Where rule 6 bit: what is invented (in a few words), and a count of the places you set a case as a supposition or left out a fact you were not sure of.
6. How rule 7 was met for `q02-1`.
7. Any brief line you could not follow without knowing the parent: by field.
8. That you opened nothing rule 2 forbids, plainly said.
9. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
