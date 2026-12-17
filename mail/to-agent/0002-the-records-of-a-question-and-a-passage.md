# 0002 — The records of a question and a passage: their shape, the code that makes them, and its check. CAT 2025 slot 1 only. No solve.

## Where this stands

Note 0001 reads the VARC section out of the kept pages into `past_papers/read/cracku/<year>/slot<slot>/` (a file for each question, `varc/q<NNN>.json`, and one for each passage, `passages/p<n>.json`), with `scripts/pastpapers/check.ts`.

The next step is the solve, every question, blind, a paper at a time, in the whole form (`docs/What_the_design_says.md`, section 4). CAT 2025 slot 1 is the sample. **This note builds the empty records and their check. It solves nothing.** The solve is note 0003.

**If note 0001 is not merged on `main` (`past_papers/read/` and `scripts/pastpapers/check.ts` there, and the check ends with 0), stop and say so.**

## The shape, a proposal

This is the supervisor's proposal from the design copy, section 4. The planning chat reads it with the sample paper and may change it. Build it as written; where it cannot work, say so in the report and do the nearest thing.

**Folders.**
- `questions/<year>-slot<slot>/q<NN>/` for each question, `NN` its number in the VARC section, two digits (as the read file numbers it). Four files: `question.json`, `solution.json`, `css.json`, `metadata.json`.
- `passages/<year>-slot<slot>/p<n>/` for each passage, held once, `n` as 0001 numbered it. Two files: `passage.json` (by code) and `reading.json` (ours).

**`question.json`** (by code, from the read file): `id` (`2025-s1-q01`), `year`, `slot`, `number`, `answer_form` (`"choice"` or `"typed"`), `text`, `choices` (`[{id, text}]`, empty when typed), `passage` (the passage's id, or `null`), `from` (the read file's path). **No key. Nothing of the site's solution.** For sentences to put in order, the sentences as the paper gave them, in its order.

**`passage.json`** (by code): `id` (`2025-s1-p1`), `year`, `slot`, `text` exactly as in the read file, `paragraphs` (the text split into paragraphs as the page kept them), `questions` (the ids that point to it), `word_count` and `paragraph_count` by code, `from`.

**`reading.json`** (ours, filled by the solve): `subject`, `kind_of_writing`, `run` (a list, one for each part: `{paragraphs: [..], what_it_does}`), `tone`. All in our own words.

**`solution.json`** (ours): `answer`; `ways` (shortest sound way first; each `{name, steps: [..], skills: [ids], knowledge: [ids]}`); `wrong` (for each wrong choice `{choice, why_wrong}`, one line each; for a typed order, the nearest other order and why it fails; for the sentence that does not belong, why each other sentence does belong); `check` (one line: how the answer was checked); `sure` (`"sure"` or `"not sure"`) and `doubt` (why, or `null`).

**`css.json`** (ours): `asks` (what is asked, in a line); `kind` (from the kinds below); `rests_on` (`{paragraphs: [..], in_our_words}`: where the answer rests, never copied); `entry_point`; `ways` (the names, as in the solution); `traps` (for each wrong choice, `{choice, why_tempting}`); `measures`: `steps` (a number, on the shortest way), `reading_needed` (`"one sentence"`, `"one paragraph"`, `"some paragraphs"` or `"whole passage"`; for a question that stands alone, `"whole paragraph"` is the norm), `best_wrong` (`{choice, closeness: "far" | "near" | "very near"}`). **No level and no time, anywhere.**

**`metadata.json`** (by code, and the status by the solve): `id`, `section: "VARC"`, `area` (`"RC"` or `"VA"`), `kind`, `source` (`{exam: "CAT", year, slot, number, site: "cracku", read_file}`), `key` (`{value: null, from: null, official: false, agrees_with_ours: null}`: **left empty in this note**; filled by code only after the solve is committed, in 0003), `status: "draft"`, `review: []`, `made: "taken as it is"`, `created`, `updated`, `version: 1`.

**The kinds, a first list** (correct it from the papers; it is a proposal): RC: `main-idea`, `author-agrees`, `inference`, `purpose-of-part`, `strengthen-weaken`, `tone`, `fact-stated`, `meaning-in-context`. VA: `order-sentences`, `odd-one-out`, `summary`, `place-sentence`, `complete-paragraph`. A kind may be added; a new one is named in the report.

**The shared lists:** `study/skills.md` and `study/knowledge.md`. One entry a line, in a form the check can read:
`- \`S-<kebab-id>\` — <name> — <what she can do, one line> — rests on: \`K-..\`, \`K-..\``
`- \`K-<kebab-id>\` — <name> — <what she must know, one line>`
Start each with a header that says it is a draft, a proposal, until the planning chat decides it. Leave the lists empty in this note: the solve fills them.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`: all pass before you change anything.
2. **No request to any site.** Nothing is fetched in this note.
3. **The build, by code:** `scripts/bank/build.ts --paper 2025-1` writes, for that paper only, every `question.json`, `passage.json` and `metadata.json`, and empty `solution.json`, `css.json` and `reading.json` (the fields there, empty). Run again, it changes nothing that is filled (it never wipes a solve).
4. **The key stays out of every record in this note.** The read file holds the key the page marks; the build does not copy it. Write `scripts/bank/key.ts --paper 2025-1` now, for 0003 to run after the solve: it fills `metadata.key` from the read file (`from: "the kept page"`, `official: false`) and sets `agrees_with_ours` by code. Do not run it on the real paper in this note.
5. **The check, by code, run by every later note:** `scripts/bank/check-records.ts --paper <year>-<slot>` ends with 0 only if:
   - every question the read file has for the paper has its folder and four files, and every passage its two; each file has the fields above with the right types;
   - `question.json` and `passage.json` match the read files (text, choices, passage tie);
   - no `level` or `time` field anywhere;
   - in a filled `solution.json`: the answer is one of the choices, or for a typed order a full order of the sentence numbers; every wrong choice has a `why_wrong`; every way has steps; every skill and knowledge id is in the lists; `sure` is set;
   - in a filled `css.json`: a trap for every wrong choice; the measures set;
   - **no eight words in a row of any past passage or question** in any of our fields (`solution`, `css`, `reading`) or anywhere in `study/`;
   - a flag `--solved` that also fails if any record of the paper is still empty.
   Unfilled records pass without `--solved`.
6. **A passage's text is in `past_papers/` and in its own `passage.json` only.** Not in a test, the report, `BANK_STATUS.md` or a commit message. Tests use made-up text.
7. Do not open the site's solution, explanation or hints in the kept page or a read file. You do not need them.

## The work

Branch `work/0002-records`, cut from `main`.

**Proof.** Tests on made-up papers: (a) the build writes the shape above and never copies the key; (b) a second build leaves a filled solve as it was; (c) `check-records.ts` ends with 1 on each broken case of rule 5 (one test each) and 0 on a sound made-up paper; (d) `key.ts` fills the key and sets `agrees_with_ours` true and false rightly. Each test fails before its code.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/bank/check-records.ts --paper 2025-1` ends with 0 (without `--solved`); `BANK_STATUS.md` (one line under "Notes"); merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commit.
2. For 2025 slot 1: questions, passages, questions tied to a passage, standing alone, typed. Same as 0001's counts or not.
3. Where the proposed shape did not fit, and what you did instead.
4. The tests added, by name, and the count before and after.
5. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
