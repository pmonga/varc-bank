# 0111 — What a made text says of the real world: the fact lists, the rule, the check

## Where this stands

Six made units are in `made/` (two reading sets, four that stand alone), all `"draft"`. The planning chat has read the first set and set **one new rule** (design copy v1.03, section 6, last but four lines; read it): **what a made passage says of the real world must be true.** Before a made unit is "validated", a fresh session lists every claim in it that could be checked (a name, a date, an event, a number, who did what) and marks each: true, not sure, false, from what it knows. Nothing is fetched. A claim not marked true is cut, or said so that it claims less. The list stays in the unit's record. Or the text is plainly about a made-up place or person, and then it borrows no real name.

This note does it for the six units on `main`, puts the rule in one page of makers' rules, and adds it to `check-made.ts`. You are a fresh session for this: you made none of the six.

**If 0108 is not on `main` (units ending `-3` for `q19` and `q11`, none ending `q19-2` or `q11-2`), stop and say so.** 0109 and 0110 may or may not be merged; either way is fine. If `checks/made/blind-3.json` or `blind-4.json` is not yet on `main` when you start, stop and say so: the blind readings must come before any made text changes.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Which texts.** Every made text that says something of the world: each made passage (`made/passages/*/passage.json`), and each made question that stands alone (its paragraph or numbered sentences, in `question.json`). Choices too, where a choice states a fact of the world as true. (Decided by the supervisor, the owner's to overrule: a standing-alone paragraph teaches facts as a passage does.)
3. **The list.** Read the text whole. List **every** claim that could be checked: a person's name with what is said of them, a date, a place, an event, a number, a finding of a field, who did what. Leave out the writer's views and plain suppositions ("suppose a town ..."), but list a view that is put in a real person's mouth. Each claim is one short line **in our own words** (the made text is ours, so a short phrase of it is fine), with its mark: `"true"`, `"not sure"` or `"false"`, and a line of why, from what you know. **Nothing is fetched; no web, by any tool.** Mark "true" only where you would stake the bank's name on it. If you hesitate, it is "not sure".
4. **What is done with a claim not marked true:** it is cut, or said so that it claims less (a date made a century, a number made "many", a name dropped for "one historian"), and the new wording is listed and marked in its turn. **But first look at what the unit's questions rest on** (`rests_on`, the steps, the right choice's line, the wrong choices' lines; for an order or gap question, every sentence). **If the change would touch a sentence a question rests on, or a word a choice turns on, do not change it:** leave the text, keep the claim marked as it is, and list the unit for the supervisor. A question is never mended by a fact change; it is made again in a later note.
5. **Where the list lives,** in the unit's record: for a reading set, `facts` in `passage.json`; for a standing-alone question, `facts` in its `metadata.json`. Its shape:
   `{ "checked_by": "fresh session", "note": "0111", "on": "<date>", "made_up": false, "claims": [ { "claim": "...", "mark": "true", "why": "...", "done": "kept" } ] }`
   - `done` is `"kept"`, `"cut"` or `"said less"`. A claim cut or said less keeps its first mark (so the record shows what was found); the new wording is a claim of its own after it, with its own mark and `"done": "kept"`.
   - A text plainly about a made-up place or person has `"made_up": true` and its `claims` may be empty; it must name no real person, and that is your read to make, not the code's.
   - A text with no checkable claim at all has `"made_up": false` and empty `claims`, and a line `"none": "<why>"`.
   - Any text you change: its `word_count`, `version` (+1) and `updated` change with it, and `check-made.ts`'s closeness check still passes.
6. **The check, in `check-made.ts`.** Tests first, on the made-up bank, each failing before its change:
   - A `facts` list, where there is one, must have the shape above. It fails on a claim marked `"not sure"` or `"false"` whose `done` is `"kept"`: a doubted claim is never left standing.
   - A unit whose status is `"validated"` or `"active"` without a `facts` list fails.
   - A `"draft"` unit without a list passes, but the check prints, as a count with ids, the made units that have no list yet. (Decided by the supervisor, the owner's to overrule: the maker of a unit is not the fresh session the rule asks for, so a new unit is made first and its list is written by another session before its blind readings.)
   - Every message names ids and numbers only, never a word of a text.
   - No test loosened or removed; no `.skip`, `.only` or `.todo`.
7. **The makers' rules, in one page: `made/RULES.md`.** Today they are spread over notes 0095, 0099, 0100, 0108 and the design copy, section 6. Gather them, in short plain lines, each with where it comes from (the design copy, a note number, or the planning chat's entry of 18 Dec): made from a brief only, blind to the parent; what is kept from the parent and what is changed wholly; the subject far from the parent's world, and new against the bank (search by code, ids and counts only); what a text may say (no invented study, figure, quotation or person presented as real; the new fact rule, with the list by a fresh session); the answer first; each wrong choice on its parent's trap, wrong for a reason a student can see in the text; **a wrong choice as plain and as likely as the right one: about the same length, saying nothing odd** (the planning chat, 18 Dec; no rule by code); the right choice longest in at most one question of a set, and of the standing-alone questions; for an order or a gap, every other order or gap ruled out on a mark in the text; the place of the right choice set by `made.ts`; the records, ids and statuses; two blind sessions; a question two readers part on, or one marked not sure, is made again, not mended; nothing "validated" without the planning chat's or the supervisor's gate, nothing "active" without the owner's word. Our words only; no text of a past passage or question in it. **This page is a gathering, not a new rule:** where you find two notes that disagree, write both and say so in the report; do not pick.
8. **The reader page** (`docs/For_the_reader.md`): one line for the `facts` field and what its marks mean. Its test as 0095's rule 12, if a test needs it.
9. **The blind files stay as they are.** No file of `checks/made/` changes. If a change of yours touched a unit's text at all, say so by unit in the report, with the old and new claim in a few words, so the supervisor can judge whether its blind readings still stand.
10. **Change nothing else.** Only the six units' `facts` (and their text where rule 4 allows), `check-made.ts`, its tests and made-up bank, `made/RULES.md`, the reader page and `BANK_STATUS.md`. No brief, past record, list, note, key, `checks/`, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count. `main` is pushed only after a whole run you saw pass.
12. **No answer of a made question in `BANK_STATUS.md` or a commit message:** later blind sessions read both.

## The work

Branch `work/0111-fact-lists`, cut from `main`. One commit for the tests and the check; one for the six lists (and any change of text, each unit named in the message); one for `made/RULES.md` and the reader page; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 and prints no unit without a list; `made-blind.ts` runs; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the files rule 10 allows; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each of the six units, by id: its count of claims, and how many marked true, not sure, false; how many cut, how many said less. Whether it is `made_up`.
3. Each claim not marked true: the unit, the claim in a few words, its mark, why, and what was done. Each one left standing by rule 4, and the question it touches.
4. Each unit whose text changed, and whether the change touches anything a question rests on (it must not).
5. `made/RULES.md`: its count of lines, and each place two notes disagreed.
6. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
