# 0200 — The three made order questions of CAT 2025 made again, each join but one earned by sense

## Where this stands

The three made order questions now live (`made-2025-s1-q19-4`, `made-2025-s2-q24-1`, `made-2025-s3-q06-1`) are pure chains: each join after the opener rests on a pointing word alone, so the order falls out with no reading for sense. CAT's own give one such join at most (the owner's side, 18 Dec, entry 12). 0198 set the rule in `made/RULES.md` and said, in each order brief, how the parent makes each join and how many rest on a pointing word alone (`pointer_joins`).

**This note makes the three again, from the mended briefs, blind to the parents.** The new ones stay `"draft"`. **The three old ones stay `"active"` and are not touched here:** they are true questions, and are shown until their new ones are active. A later note writes the fact lists, later notes answer them blind, and the note that makes a new one active takes its old one out.

**If 0198 is not on `main` (a 0198 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **You work from the briefs, blind to the parents.** You open the three briefs (`made/briefs/2025-s1-q19.json`, `2025-s2-q24.json`, `2025-s3-q06.json`), `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, the code, and, for the shape of the records only, `made-2025-s1-q19-4`. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, `study/notes/`, nor the question or solution of `made-2025-s2-q24-1` or `made-2025-s3-q06-1`. Running `check-made.ts` is fine. If any program prints a sentence of a past paper to you, stop and say so.
3. **What is kept from the brief, and what is ours:** as note 0100, rule 3, and `made/RULES.md`. The brief fixes the kind, the sentences and words, how the lines join and how each join is made, skills and knowledge, steps, form, what is asked, how the right answer stands, and the trap and fault of each wrong order. Everything else is ours: subject, setting, sentences. Words within a tenth of the brief's.
4. **The pointing-word rule** (`made/RULES.md`, 0198): **at most one join rests on a pointing word alone**, and no more than the brief's `pointer_joins`. Every other join is earned by the sense the brief names. Then test it yourself: take out or blank every pointing word (this, that, these, those, such, it, they, and a "the" that names a thing just said); can the order still be found, and only one order? It must be. And with the pointing words alone, and no reading for sense, can the order be found? It must not be. Say in the report how each join is made.
5. **The text is our own writing** (kind 1): `source: "our own writing"`. Written afresh; it follows no real essay's run and puts none into other words.
6. **Each subject is far from its parent's kind of world, new to the bank, and other than the old made one's** (a choir and where its piano stands; sand on a beach; the names a club gives its members: none of these, nor near them). Search **by code**, with at least five key words (and their other forms) for each, over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only, never text. Choose a subject with no hit, or only passing ones. The three subjects differ from each other and from every made unit's.
7. **What a text may say** (`made/RULES.md`): no invented study, finding, figure, quotation or person presented as real; a case the text needs is plainly a supposition, or set with a made-up place or person borrowing no real name. A made-up case is made up whole, its dates and numbers too. **Every claim of the real world is one you are sure is true.** Where you are not sure, leave it out or say less.
8. **The answer is fixed first;** one order two careful readers agree on, sure. Each of the brief's traps is kept: a wrong order a reader may choose for the brief's reason, ruled out by a mark a student can point to.
9. **The records, in the whole form, as the shape unit of rule 2:** `made/questions/made-2025-s1-q19-5/`, `made-2025-s2-q24-2/`, `made-2025-s3-q06-2/`, each with `question.json`, `solution.json` (with `right_order`), `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family = the parent's id; the question's `source` names its brief; note `0200`; version 1; dates. No level, no key field. **No `facts` list yet.** The order of the numbered sentences is set by `made.ts` from the id.
10. **`check-made.ts` ends with 0, with the closeness check.** A unit that fails it is written again from the brief, not nudged word by word.
11. **Change nothing else.** Only the three new units and `BANK_STATUS.md`. No brief, earlier made unit (the three old ones least of all), past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in `scratch-0200/`, never in `/tmp`. Run `tsx` from the repo root.
12. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0200-order-questions-made-again`, cut from `main`. One commit for each unit; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the three new questions (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 11's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each unit: its subject in three or four words, and its field; its words against the brief's; its likeness by the check and its shared five-word runs; how sure you are.
3. For each unit: its joins, each by how it is made (a pointing word alone, or the kind of sense), and the count by a pointing word alone against the brief's `pointer_joins`. The result of rule 4's two tests.
4. For each trap: the mark that rules the wrong order out.
5. Your search words for each subject, and the hits (ids and counts). Subjects dropped for real hits.
6. Where rule 7 bit: a count.
7. Any brief line you could not follow without knowing the parent: by brief and field.
8. That you opened nothing rule 2 forbids, plainly said.
9. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
