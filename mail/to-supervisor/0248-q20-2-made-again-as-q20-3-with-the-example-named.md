# Report on 0248-q20-2-made-again-as-q20-3-with-the-example-named.md

- started: 2026-12-19T05:06:28Z
- finished: 2026-12-19T05:10:24Z
- exit code: 0
- main before: 15f254ca · main after: 53830b04
- permission mode: auto

## The agent's report

# Report: note 0248

## 1. Merged
Yes. `main` is at `53830b04`, and both the branch and `main` are pushed.
- `77bde314`: the old draft `made-2025-s2-q20-2` taken out, in a commit of its own. Before that, I checked that it was on `main` and `"draft"`, that the set was `"draft"`, and that the 0247 line was there (`grep -c` gave 1).
- `b19c5c29`: `made-2025-s2-q20-3` added; the set's `questions` list names it in the same place; set version 1 → 2.
- `bd000c64`: `BANK_STATUS.md`, one line, counts only.

## 2. The stem
"The example in the last paragraph" now names the example as the morning rush's four riders, listing the cleaner, the courier, the visitor and the tenant. The rest of the stem is word for word, and it still ends so that each choice completes it.
- **Counted by code (word diff):** 3 words out and 14 in, with "the" kept.
- **Counted as phrases:** the 4-word place phrase out, a 15-word naming phrase in.
- **Length:** the stem went from 11 to 22 words.

## 3. The wrong choices: why a doubting reader cannot take each
- **The riders asked a year later:** these are not the four riders the stem names, and they are not on that morning. The sentence comes after the adding word, as a further point, so it plainly stands outside what the stem names.
- **The riders' word worth more than the controller:** the text ranks neither way of knowing. Its third paragraph and its last sentence both say neither is worth more.
- **The inspectors judging by riders' accounts:** the inspectors are named once, in an earlier paragraph, with no method at all. They are not part of the example.

## 4. The solution: what changed and why
Only the parts that speak of how the example is found changed. Everything else is word for word.
- **`solution.json`:**
  - Step 1 now finds "the example the stem names, in the last paragraph" instead of "the example in the last paragraph".
  - The `why_wrong` of the year-later choice adds that it speaks of riders asked a year later, not the four the stem names.
  - Choice ids follow `made.ts` for the new id.
  - Still 4 steps.
- **`css.json`:**
  - `entry_point` now starts from the four riders the stem names.
  - `rests_on.in_our_words` adds "on riders asked a year later" to the point that stands outside the example.
  - The traps' choice ids and `best_wrong` follow the new places.
- **Checked by code:** each trap's `parent_choice` and `fault` stay with the same choice text, and the right choice's words are the same as before. The right choice's place moved, as `made.ts` set it.

## 5. How sure I am of the answer
Sure. The four named riders each meet the rush in their own way, and only one choice says that.

## 6. The fact list
Not touched (checked by code). No claim rests on the stem's words: every claim is about lifts, riders or the text's own case. The passage text is the old word for word (checked by code). Only `questions` and `version` changed in `passage.json`; `updated` was already 19 Dec.

## 7. What I opened
Nothing that rule 2 forbids. I opened the brief, the set's passage and its fact list, the old q20-2 records, `made/RULES.md`, and the 0215 commit's metadata for the record's shape. I did not open `checks/made/`, past records, `past_papers/`, `study/notes/`, the live set `p4-1` or any other made unit. No program printed a sentence of a past paper to me.

## 8. Checks
- **`npm test`:** 500 of 500 passed before, and 500 of 500 after. Exit code read from the log, not through a pipe. No failing run.
- **Exit 0 both at the start and at the end:**
  - `npm run types`
  - `check-made.ts`, with the closeness check. The set's likeness is 0.182, unchanged, with 0 shared runs.
  - `check-notes.ts`
  - `lists.ts --check`
  - `pastpapers/check.ts`
  - `pastpapers/check-copy.ts`
- **`npm ci`:** exit 0.
- **`made-blind.ts --draft`:** runs. The sheet holds 1 set of 4 items, with the new stem's words and none of the old stem's. It was not saved in the repo.
- **`made-active.ts --dry`:** 0 units to make active, 0 files written. Counts are 46 active, 0 validated, 1 draft (the set counts as one).
- **`git diff main --stat`:** only rule 10's files.
- **By code:** passage text, paragraphs and fact list are the old word for word, and the four choices are word for word. The stem differs only in the ruling's words.
- **Not run:** no fetch, and no request to any site.

## Not done, and what I need
Nothing is left undone. The set `made-2025-s2-p4-2` stays draft until two new blind readings are done, which needs a later note. No question for the owner.
