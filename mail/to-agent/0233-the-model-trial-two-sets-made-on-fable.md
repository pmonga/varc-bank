# 0233 — The model trial: two reading sets made by fresh sessions on the other model

## Where this stands

The owner wants one small trial (the planning chat, entry 15 of 19 Dec): two past passages that already have a live made set each get **one more set**, made by a fresh session on the other model, **Fable 5.2** (`claude-fable-5-2`). Same brief, same rules as our makers have; our own writing; the maker never sees the live set. The trial sets are kept apart, never in `made/`, never "active". Later notes give each its fact list and two blind readings. The planning chat then reads the two sets of each passage side by side, as A and B, and decides. **Until then the bank stays on its own model.**

**This note:** the two trial sets made, checked by code, kept in `trial/fable/`; and the two blind pairs with their key.

The two passages, and their live sets (which you never open, rule 3):

| Brief | Live set (barred) | Trial set ids |
|---|---|---|
| `made/briefs/2025-s1-p3.json` | `made-2025-s1-p3-3` with `made-2025-s1-q12-3` to `q15-3` | `made-2025-s1-p3-91` with `made-2025-s1-q12-91`, `q13-91`, `q14-91`, `q15-91` |
| `made/briefs/2025-s3-p2.json` | `made-2025-s3-p2-2` with `made-2025-s3-q10-2` to `q13-2` | `made-2025-s3-p2-91` with `made-2025-s3-q10-91`, `q11-91`, `q12-91`, `q13-91` |

**If 0232 is not on `main` (a 0232 line in `BANK_STATUS.md`, by `grep -c` only; read no other line), stop and say so.** If `trial/` already exists on `main`, or any `-91` id exists anywhere in the repo, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The maker is a fresh session on Fable.** For each set, start one fresh sub-agent with the Agent tool, **model `fable`** (Fable 5.2), type general-purpose, not in the background, one after the other (never two at once). It carries none of your context: all it knows is the prompt you give it. **If your session cannot start a sub-agent on that model, stop and say so.** Do not start it any other way (no `claude` command, no other model), and do not make the set yourself.
3. **You and the makers never open the live sets** named above, nor their history, nor `checks/`. You never pass a word of a live set, a past passage or a past question to a maker.
4. **The maker's prompt** is written by you into `trial/fable/prompts/<brief id>.md` and committed, so the planning chat sees what each maker was told. It is the same for both makers but for the brief, the ids and the working root. It gives the maker, in plain words, the same rules our own makers had (the maker note of 0228), which are set out here in full; you do not look for that note:
   - **Blind to the parent:** the maker may open its brief, `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, `docs/What_the_design_says.md`, the code, and, for the shape of the records only, `made-2024-s1-p3-3` with its four questions. It never opens a past passage or question, `passages/`, `questions/`, `past_papers/`, `checks/`, `study/notes/`, any other brief, `trial/`, or any file of the live set of its passage. If a program prints a sentence of a past paper to it, it stops and says so.
   - **What is kept from the brief and what is ours:** as `made/RULES.md`. Words within a tenth of the brief's; paragraphs as the brief's.
   - **Our own writing**, `source: "our own writing"`; no real essay's run of argument.
   - **Another walk of life** than the parent's (entry 13: "a trade, a sport, a kitchen, a court"); the brief names moves, not a cast; who or what fills each move is the maker's. For the 2025-s1-p3 maker only, the subjects barred by note 0228's rule 5, given in full: any art or craft as art (sculpture, painting, music, dance, theatre, film, writing, poetry, design), galleries or their visitors; any learned field, school of thought, university, college or academy; scholars, research or the study of anything; archives, libraries, records or museums; economics, money, markets or trade as a field of study; psychology, the mind, or how people choose; peer review, publishing, a harbour or grand hotels. For both: a search **by code**, at least five key words (and their other forms), over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only, never text; a subject with no hit, or only passing ones.
   - **What a text may say:** no invented study, finding, figure, quotation or person presented as real; anything invented is in an invented place or body, made up whole, and said to be so; every claim of the real world, in the text and in every choice, is one the maker is sure is true (a wrong choice may be false only where that is the very reason it is wrong).
   - **The answer is fixed first;** one two careful readers agree on, sure. Each wrong choice wrong for a reason a student can point to. Where a paragraph states its purpose in so many words, the right choice on that part carries it. The phrase question (if the brief has one): the sense earned from its sentence; the trap that "shares a root or a look" really does.
   - **Wrong choices plain,** of like length; **the right choice the longest (by words; a tie counts) in at most one of the four.** The place of the right choice is set by `made.ts` from the id; to mend a rule, change the wording, not the place.
   - **In a made order or odd-one question** (none here, but said for the rules' sake): at most one join on a pointing word alone.
   - **The records in the whole form,** as the shape unit: `made/passages/<set id>/passage.json` and `made/questions/<q id>/` with `question.json`, `solution.json`, `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family as the brief gives it; note `0233`; version 1; dates. No level, no key field, **no `facts` list.**
   - **It writes only inside its working root** (rule 5), never in the repo itself, and changes nothing else there.
   - **`check-made.ts --root <its working root>` ends with 0, with the closeness check.** A unit that fails is written again from the brief, not nudged word by word.
   - It ends by saying, in a few lines: its subject in three or four words and its walk of life; its words and paragraphs; for each question its kind and whether the right choice is its longest (not which is right); how sure it is; anything it opened outside its list. No answer.
5. **The working root.** For each maker, a fresh root in your scratch folder: `scratch-0233/root-<brief id>/`, filled by `git archive main | tar -x -C` that folder. The maker writes its set into that root's `made/` and runs `npx tsx scripts/bank/check-made.ts --root scratch-0233/root-<brief id>` from the repo root.
6. **After each maker.** You copy only its new set's files (one `passage.json` and four question folders) into `trial/fable/made/passages/` and `trial/fable/made/questions/`, unchanged. Then, by code: the set's files are exactly those (17); a fresh root as rule 5 with this set copied in passes `check-made.ts --root` with 0; and the maker wrote nothing else in its root (`diff -r` against a fresh archive, names only). **If a maker's set fails, or the maker wrote elsewhere, keep nothing of it and say so;** do not mend it and do not start a third maker.
7. **You never change a word of a trial set.** Not to pass a check, not for style.
8. **The blind pairs,** one for each passage: `trial/fable/pair-2025-s1-p3.md` and `trial/fable/pair-2025-s3-p2.md`. Each holds "Set A" and "Set B": the passage, then each question's text with its choices, in the order the passage lists them. Nothing else: no id, answer, way, wrong line, trap, kind, skill, family, model, note or status. Built by a script you write in `scratch-0233/` (not committed), reading the records by code. **Which set is A is decided by code** (`crypto.randomInt(2)` for each pair, run once), and written only in `trial/fable/key.json`: `{ "<brief id>": { "A": "<set id>", "B": "<set id>" } }`. The live set's text is read by your script only; you do not open it.
9. **The time and the tokens of each maker,** as the Agent tool gives them (time from start to end; tokens, if shown), into `trial/fable/makers.json`: `{ "<brief id>": { "model": as the tool reports it, "minutes", "tokens" or "not shown" } }`.
10. **Nothing of the trial is a made unit.** No file in `made/` changes. No status "validated" or "active". `check-made.ts` on the repo still ends with 0 and looks at the same 46 units.
11. **Change nothing else.** Only `trial/fable/` (the two sets, the two prompts, the two pairs, `key.json`, `makers.json`) and `BANK_STATUS.md`. No code, test, config, brief, made unit, record, list, note, `checks/` or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0233/`, never in `/tmp`. Run `tsx` from the repo root.
12. **No answer of a trial or made question, and no choice's words, in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.
13. **Never pipe `npm test` into another command** in a gate run.

## The work

Branch `work/0233-fable-trial`, cut from `main`. Commits: the two prompts; each trial set, alone, as it is made; the pairs with `key.json` and `makers.json`; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (46 units, as before); rule 6's check of each trial set ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0 (say whether it looks in `trial/`; do not change it); `npx tsx scripts/bank/made-active.ts --dry` changes no file (46 active, 0 validated, 0 draft); `git diff main --stat` shows only rule 11's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each maker: started on which model (as the tool reports it); minutes; tokens or "not shown"; whether its set passed; what it said of its subject (three or four words, walk of life), words and paragraphs, "right longest" count, how sure.
3. Rule 6's checks, by set: files, `check-made` on the fresh root, the `diff -r` names.
4. That `key.json` was written by code and that you did not choose A or B by hand. Not which is which.
5. That you and the makers opened nothing rule 3 and 4 forbid, as far as you can tell; what each maker said it opened.
6. The tests, before and after; each check and its result; what was not run; any failing run, by name. The counts of made units by status after.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
