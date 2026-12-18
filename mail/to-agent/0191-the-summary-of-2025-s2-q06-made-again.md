# 0191 — The summary of CAT 2025 slot 2, `q06`, made again from its brief: `made-2025-s2-q06-2`

## Where this stands

Note 0190 said the brief `made/briefs/2025-s2-q06.json` again, so that its lines together spell out no real story, took out `made-2025-s2-q06-1` (it retold a real history with the names changed), and added a line to `made/RULES.md`: a made-up case is made up whole. **This note makes the unit again, blind to the parent, as `made-2025-s2-q06-2`.** It stays `"draft"`. A later note writes its fact list; later notes answer it blind. It is a copy of note 0186, for this one unit.

**If 0190 is not on `main` (no 0190 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** **If `made/questions/made-2025-s2-q06-1/` or `made-2025-s2-q06-2/` exists on `main`, stop and say so.** Read no other line of `BANK_STATUS.md`.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **You work from the brief, blind to the parent.** You open the brief, `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, the code, and, for the shape of the records only, `made-2025-s1-q10-2` (a summary). **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, `study/notes/`, or the old unit in git's history. Running `check-made.ts` is fine: it prints ids and numbers. If any program prints a sentence of a past paper to you, stop and say so.
3. **What is kept from the brief, and what is ours:** as `made/RULES.md`. The brief fixes the kind, sentences and words, how the lines join, skills and knowledge, steps, form, what is asked, how the right answer stands, and the trap and fault of each wrong choice. Everything else is ours: subject, setting, sentences. Words within a tenth of the brief's.
4. **`parent_close`: not close in the same way.** Keep the trap the brief names, but the right answer must stand clear of it on a mark a student can point to in the text. Before you write, say in a line of your own (in your scratch file, and in the report) what mark settles it in your unit. If you cannot make it clear, do not make the unit; say so.
5. **The text is our own writing** (kind 1): `source: "our own writing"`. Written afresh; it follows no real essay's run and puts none into other words.
6. **A made-up case is made up whole** (`made/RULES.md`, note 0190). The text retells no real event, history, invention, dispute or person's life with the names changed. Do not guess back from the brief to the parent. **After you write, ask yourself plainly: is there a real history, known to you, that this text could be read as, step by step?** If there is, choose another case and write again. Say in the report that you asked, and what you found (no names of real people needed: "none", or "one, so written again").
7. **The subject is far from the parent's kind of world, and new to the bank.** Search **by code**, with at least five key words (and their other forms), over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only, never text. Choose a subject with no hit, or only passing ones; it differs from every made unit's.
8. **What a text may say** (`made/RULES.md`): no invented study, figure, quotation or person presented as real; a case the text needs is plainly a supposition, or set with a made-up place or person borrowing no real name. **Every claim of the real world, in the text and in every choice, is one you are sure is true.**
9. **The answer is fixed first;** one two careful readers agree on, sure. Each wrong choice is wrong for a reason a student can point to in the text.
10. **The summary:** wrong choices plain, each as plain and as likely as the right one, of like length, saying nothing odd. **If the paragraph states its purpose or conclusion in so many words, the right choice carries it** (the planning chat, 18 Dec, entry 11). **The right choice is the longest (by words; a tie counts) in at most one of all the bank's standing-alone questions with choices.** Count it by code on `main` before you start and say the count; if it is already one, the right choice is not the longest. The place of the right choice is set by `made.ts` from the id; if it breaks a rule, change the wording, not the place.
11. **The records, in the whole form, as the shape unit of rule 2:** `made/questions/made-2025-s2-q06-2/`, with `question.json`, `solution.json`, `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family = the parent's id; the question's `source` names its brief; note `0191`; version 1; dates. No level, no key field. **No `facts` list yet.**
12. **`check-made.ts` ends with 0, with the closeness check** and its rule 12 (`parent_close`). A unit that fails it is written again from the brief, not nudged word by word.
13. **Change nothing else.** Only the new unit and `BANK_STATUS.md`. No brief, other made unit, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in `scratch-0191/`, never in `/tmp`. Run `tsx` from the repo root.
14. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them. Print no made unit's text or answer to your own screen beyond what you write.

## The work

Branch `work/0191-made-2025-s2-q06-2`, cut from `main`. One commit for the unit; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs (do not save the sheet in the repo; say how many items it holds); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 13's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The unit: its subject in three or four words, and its field; its words against the brief's; its likeness by the check and its shared five-word runs; how sure you are.
3. The line of rule 4: the mark that settles what made the parent close.
4. Rule 6: that you asked, and what you found.
5. Whether the right choice is its longest (not which choice is right), and the closest wrong choice's fault, in a line. The count of "right longest" over all standing-alone questions with choices, before and after.
6. Your search words, and the hits (ids and counts). Subjects dropped for real hits.
7. Where rule 8 bit: a count of the places you set a case as a supposition, or left out a fact you were not sure of.
8. Any brief line you could not follow without knowing the parent: by field.
9. That you opened nothing rule 2 forbids, plainly said.
10. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
