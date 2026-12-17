# Report on 0086-the-lists-proposed-kinds-skills-knowledge-modules.md

- started: 2026-12-17T20:47:47Z
- finished: 2026-12-17T20:57:24Z
- exit code: 0
- main before: e133150 · main after: 8d084bc
- permission mode: auto

## The agent's report

# Report: note 0086, the lists proposed

The lists are counted by code and proposed in four files in `study/`. The work is merged to `main` with a merge commit and pushed. No record changed, `skills.md` and `knowledge.md` were not touched, and no request went to any site.

## 1. Merged, and the commits
- `3b8b872`: `scripts/bank/lists.ts` and `tests/lists.test.ts` (11 tests). The test was run before `lists.ts` existed, and it failed.
- `0fa0909`: `study/counts.json`, `study/kinds.md`, `study/modules.md`, `study/lists-proposal.md`.
- `1e13d7c`: the `BANK_STATUS.md` line.
- `8d084bc`: the merge. 0082 and 0085 were both on `main` before I started.

## 2. The kinds (count; share in all; share in the last three years, 2023–25)
- `fact-stated` 118; 18.4%; 19.4%. Keep.
- `inference` 112; 17.4%; 16.2%. Keep.
- `summary` 66; 10.3%; 9.7%. Keep.
- `order-sentences` 63; 9.8%; 5.6%. Keep. CAT asks it less now: none in 2024.
- `main-idea` 49; 7.6%; 4.6%. Keep, with its description widened to cover the author's-conclusion question 0076 put here.
- `odd-one-out` 48; 7.5%; 8.3%. Keep.
- `strengthen-weaken` 41; 6.4%; 6.0%. Keep.
- `purpose-of-part` 40; 6.2%; 8.3%. Keep.
- `meaning-in-context` 37; 5.8%; 4.2%. Keep, widened to cover a phrase as well as a word.
- `author-agrees` 34; 5.3%; 5.6%. Keep, taught with `inference`.
- `place-sentence` 27; 4.2%; 9.7%. Keep. It is new: none before 2022.
- `tone` 4; 0.6%; 1.4%. Keep, taught with `purpose-of-part`.
- `assumption` 3; 0.5%; 0.9%. Keep, taught with `strengthen-weaken`.
- `complete-paragraph` 0. Proposed dropped, since no paper asks it.
- In all: reading 438 (68.2%), verbal ability 204 (31.8%).

## 3. Skills and knowledge
**Use counts** (in any way / in the first way):
- Skills: eliminate 570/9, locate-and-read 287/241, supported-or-not 205/117, untangle-stem 149/144, main-point 145/125, sentence-links 140/140, map-argument 109/95, judge-summary 73/69, order-sentences 63/63, apply-idea 54/50, odd-sentence 48/48, test-argument 44/43, word-in-context 43/43, place-sentence 27/27, read-tone 13/12.
- Knowledge (in any way): choice-faults 486, question-stems 261, paragraph-roles 198, negative-stems 150, reference-words 128, signal-words 112, summary-tests 92, paragraph-unity 73, context-clues 52, argument-support 49, figurative-language 22, academic-vocabulary 18, tone-words 11, ethics-terms 1.
- No id is missing from a list, and no list entry is unused.

**Changes proposed:**
- `S-eliminate` becomes a habit, not a skill. It is used by 570 questions but is the first way in only 9. It keeps its id, so no record changes.
- `S-order-sentences`, `S-odd-sentence` and `S-place-sentence` merge into one skill, `S-build-paragraph`. Each is the whole work of one kind, which makes it a module's name. 138 records would change.
- `K-ethics-terms` is dropped: it is the content of one passage's subject, not of reading. `K-academic-vocabulary` is widened to cover what it held. 1 record would change.
- Nothing is proposed for adding.

## 4. The modules
There are 9 modules in 2 sections, and `lists.ts --check` ends with 0.

**Reading a passage:**
- `M-stated-detail` (fact-stated): 18.4%.
- `M-inference` (inference, author-agrees): 22.7%.
- `M-main-idea` (main-idea): 7.6%.
- `M-purpose-and-tone` (purpose-of-part, tone): 6.9%.
- `M-meaning-in-context` (meaning-in-context): 5.8%.
- `M-argument` (strengthen-weaken, assumption): 6.9%.

**Paragraphs and sentences:**
- `M-summary` (summary): 10.3%.
- `M-sentence-order` (order-sentences): 9.8%.
- `M-paragraph-fit` (odd-one-out, place-sentence, complete-paragraph): 11.7%.

## 5. The read of rule 5 (41 questions)
**The ids read:**
- 2017: s1-q01, q02, q03, q05, q07, q08, q10, q19, q23; s2-q26.
- 2019: s2-q28.
- 2020: s2-q17; s3-q07.
- 2021: s1-q04, q11, q16, q20; s2-q04, q21; s3-q05, q08, q12, q23.
- 2022: s1-q01, q05.
- 2024: s1-q10, q16; s3-q11, q24.
- 2025: s1-q23; s3-q06, q10, q12, q14, q15, q16, q18, q21, q22, q23, q24.

I would change 12 of these 41 records:
- 10 are the order, odd-one-out and place questions, which would follow the `S-build-paragraph` merge.
- 2025 slot 3 q10 would follow the drop of `K-ethics-terms`.
- 2017 slot 1 q23 uses `S-apply-idea`, but the passage itself names the case. `S-supported-or-not` fits it better.

No kind was wrong for any question read. For the passage, I read only the paragraphs each question rests on, not whole passages.

## 6. Unsure, for the planning chat
- Whether to merge `author-agrees` into `inference`.
- The boundary between `fact-stated` and `inference` is loose; there is no rule for it.
- `S-build-paragraph`: merge the three skills, or keep them as named routines.
- `S-judge-summary` comes close to a module's name: 66 of its 73 uses are the summary kind.
- `S-eliminate`: kept as a skill or made a habit.
- How many of the 54 `S-apply-idea` uses fit its line is not counted; only 3 were read.

## 7. Checks
**At the start and at the gate, all passed:**
- `npm ci` and `npm run types`.
- `npm test`: 227 at the start, 238 at the gate.
- `check.ts` 0 and `check-copy.ts` 0.
- `check-records --solved` 0 for all 24 papers. This includes the eight-words test over `study/`.

**At the gate only, also passed:**
- `lists.ts --check` 0.
- `lists.ts` run twice gives the same bytes.
- `git diff main --stat -- questions passages checks past_papers` is empty.

**Not run:** nothing named in the note was left out.

My scratch folder `.scratch-0086/` stays on the box. It is untracked, and kept out of git only through the local `.git/info/exclude`, not `.gitignore`.

## What I need
A decision from the planning chat on the proposals. The records and the two lists are then mended in a later note.
