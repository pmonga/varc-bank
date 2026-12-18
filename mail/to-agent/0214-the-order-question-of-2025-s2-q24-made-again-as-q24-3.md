# 0214 — The order question of `2025-s2-q24` made again, as `made-2025-s2-q24-3`

## Where this stands

Note 0200 made `made-2025-s2-q24-2` (an order of four) from the brief `made/briefs/2025-s2-q24.json`, to replace the old `made-2025-s2-q24-1`, a pure chain of pointing words. Blind sessions 22 and 23 (0210, 0211) **both** keyed the same other order, both "not sure", and the supervisor, solving it before reading the record, keyed that other order too. So it is not one order two careful readers agree on. The fault, said by its kind: **a pointing phrase that opens one sentence can reach back to two earlier sentences that both name the thing it points to, so the last two sentences can stand either way round.** It also had two joins resting on a pointing word, where the rule allows one.

`made/RULES.md`: a `"draft"` unit is not mended; it is made again under a new id. **This one is made afresh from the brief, on a new subject.** The old active `made-2025-s2-q24-1` stays active until the new one is validated; a later note takes it out then.

**If 0211 is not on `main` (a 0211 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`. If `made/questions/made-2025-s2-q24-2/` is not on `main`, or is not `"draft"`, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **You work from the brief, blind to the parent.** You open the brief `made/briefs/2025-s2-q24.json`, `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, the code, and, for the shape of the records only, the `metadata.json` and `css.json` of `made-2025-s2-q24-2`. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, `study/notes/`, nor the `question.json` or `solution.json` of `made-2025-s2-q24-1` or `made-2025-s2-q24-2`. Running `check-made.ts` is fine. If any program prints a sentence of a past paper to you, stop and say so.
3. **What is kept from the brief, and what is ours:** as `made/RULES.md`. The brief fixes the kind, the sentences and words, how the lines join and the work each join does, skills and knowledge, steps, form, what is asked, how the right answer stands, and the trap and fault of each wrong order. Everything else is ours: subject, setting, sentences. Words within a tenth of the brief's.
4. **The pointing-word rule** (`made/RULES.md`, 0198): **at most one join rests on a pointing word alone, never more than one,** even where the brief's `pointer_joins` is higher. Every other join is earned by sense. Then test it yourself, and say the results in the report:
   - Blank every pointing word (this, that, these, those, such, it, they, "of these", and a "the" that names a thing just said): can the order still be found, and only one order? It must be.
   - With the pointing words alone, and no reading for sense, can the order be found? It must not be.
5. **No pointing word with two homes.** For every pointing word or phrase, and every word a sentence picks up from another: list each earlier sentence it could reach back to. If any could reach two, write it again until it reaches one. Then, for **every** order other than yours that keeps the opener first (five of them), say the mark a student can point to that rules it out. If you cannot name one for an order, the question is written again.
6. **The text is our own writing** (kind 1): `source: "our own writing"`. Written afresh; it follows no real essay's run.
7. **The subject is far from the parent's kind of world, new to the bank, and other than both old made ones'** (a candle or any light, flame or heat; and the old first unit's subject, which you do not open: so take a subject from a field none of the made order questions has used). Search **by code**, with at least five key words (and their other forms), over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only, never text. Choose a subject with no hit, or only passing ones.
8. **What a text may say** (`made/RULES.md`): no invented study, finding, figure, quotation or person presented as real; a made-up case is made up whole, its dates and numbers too. **Every claim of the real world is one you are sure is true.** Where you are not sure, leave it out or say less.
9. **The answer is fixed first;** one order two careful readers agree on, sure. Each of the brief's traps is kept: a wrong order a reader may choose for the brief's reason, ruled out by a mark a student can point to.
10. **The old draft taken out first.** `made/questions/made-2025-s2-q24-2/`, all its files, by `git rm`, in a commit of its own, after you confirm by code that it is `"draft"`. Git keeps it. `made-2025-s2-q24-1` is not touched. `checks/made/` is not changed.
11. **The records, in the whole form, as the shape unit of rule 2:** `made/questions/made-2025-s2-q24-3/` with `question.json`, `solution.json` (with `right_order`), `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family = the parent's id; the question's `source` names its brief; note `0214`; version 1; dates. No level, no key field. **No `facts` list yet:** a fresh session writes it in a later note. The order of the numbered sentences is set by `made.ts` from the id.
12. **`check-made.ts` ends with 0, with the closeness check.** A unit that fails it is written again from the brief, not nudged word by word.
13. **Change nothing else.** Only the old draft out, the new unit in, and `BANK_STATUS.md`. No brief, other made unit, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in `scratch-0214/`, never in `/tmp`. Run `tsx` from the repo root.
14. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0214-s2q24-again`, cut from `main`. One commit takes out the old draft; one adds the new unit; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the new question and not `q24-2` (do not save the sheet in the repo; say how many items it holds); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 13's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The unit: its subject in three or four words, and its field; its words against the brief's; its likeness by the check and its shared five-word runs; how sure you are.
3. Its joins, each by how it is made (a pointing word alone, or the kind of sense); the count by a pointing word alone. The results of rule 4's two tests.
4. Rule 5: each pointing word and its one home; for each of the other orders that keep the opener first, the kind of mark that rules it out (in your words, no text).
5. For each trap: the mark that rules the wrong order out.
6. Your search words, and the hits (ids and counts). Subjects dropped for real hits.
7. Where rule 8 bit: a count.
8. That you opened nothing rule 2 forbids, plainly said.
9. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
