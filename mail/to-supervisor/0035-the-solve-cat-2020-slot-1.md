# Report on 0035-the-solve-cat-2020-slot-1.md

- started: 2026-12-17T14:49:33Z
- finished: 2026-12-17T14:58:28Z
- exit code: 0
- main before: 95a4042 · main after: 816ac9c
- permission mode: auto

## The agent's report

# Report on note 0035: CAT 2020 slot 1, solved blind

**1. Merged.** The paper is merged to `main` with a merge commit (`816ac9c`), and both the branch and `main` are pushed. The commits, each on its own:
- the build: `cafcbc3`
- the solve: `353395d`
- the key: `0acf878`
- `BANK_STATUS.md`: `417dea9`

Note 0016 is on `main`, and so are notes 0031 to 0034. No request was made to any site.

**2. The paper.** 26 questions and 4 passages: 18 questions tied to a passage, 8 alone, 5 typed. Of the typed ones, 3 are orders (q03, q21, q26) and 2 are the sentence that does not belong (q13, q14). The build and the check fitted this paper with no change to the code.

**3. The count.** All 26 are solved: 21 sure, 5 not sure (under a quarter). All 26 have two ways.

**4. The key the page marks.** It marks 1 question: 0 agree, 1 differs (q01: ours 1, the page 4). Both stand, for a person. 25 have no key.

**5. Not sure:**
- **q06**, rival 4: the noun-and-verb core runs through three paragraphs and could be taken as the main concern.
- **q10**, rival 4: neither of the two words is used of supply either.
- **q12**, rival 4: the passage gives change only for today's money, so change may not be a shared feature either.
- **q15**, rival 4: choice 4 is cut short in our read file, so its full claim cannot be judged.
- **q21**, rival 1324: sentence 3's new germ science could be the "dangers" of sentence 2.

**6. The kinds.**

| Kind | Count |
|---|---|
| inference | 8 |
| fact-stated | 4 |
| summary | 3 |
| order-sentences | 3 |
| main-idea | 3 |
| odd-one-out | 2 |
| strengthen-weaken | 1 |
| author-agrees | 1 |
| meaning-in-context | 1 |

No kind was added. Three fit only loosely:
- q05: find the parallel case, filed as inference.
- q23: what condition would have kept the dialects, filed as inference.
- q24: sum up the history of the calls, filed as main-idea.

**7. The lists.** Nothing was added: 15 skills and 14 knowledge entries before and after. Questions of this paper using each skill:

| Skill | Questions |
|---|---|
| S-eliminate | 24 |
| S-locate-and-read | 11 |
| S-supported-or-not | 10 |
| S-main-point | 8 |
| S-untangle-stem | 7 |
| S-apply-idea | 5 |
| S-map-argument | 5 |
| S-sentence-links | 5 |
| S-judge-summary | 3 |
| S-order-sentences | 3 |
| S-odd-sentence | 2 |
| S-test-argument | 2 |
| S-word-in-context | 1 |
| S-place-sentence | 0 |
| S-read-tone | 0 |

**8. Answers by choice (21 choice questions).** 1: 8, 2: 3, 3: 4, 4: 6.

**9. The order pairs.** 3 typed orders, 3 pairs each, all fit. I wrote the pairs after the answers, read off the steps of each first way. Rule 8 caught nothing, and nothing was mended.

**10. Sample:**

| Question | Kind | Skill ids | Best wrong, closeness |
|---|---|---|---|
| q04 | strengthen-weaken | S-untangle-stem, S-test-argument, S-eliminate | 3, near |
| q09 | inference | S-locate-and-read, S-apply-idea, S-eliminate | 2, near |
| q14 | odd-one-out | S-odd-sentence, S-sentence-links, S-eliminate | 2, near |
| q19 | main-idea | S-main-point, S-map-argument, S-eliminate | 4, near |
| q24 | main-idea | S-main-point, S-map-argument, S-eliminate, S-supported-or-not | 1, near |

**11. Checks.**
- At the start, all passed: `npm ci`, `npm run types`, `npm test` (161 tests), `check.ts`, and `check-records --solved` for all 15 earlier papers.
- `check-records --paper 2020-1` on the empty records: passed.
- `check-records --paper 2020-1 --solved`, with the pairs and before the solve was committed: it first failed twice for eight words in a row (a q18 `asks` line and a q20 step). I rewrote both in my own words; it then passed, and still passes after the key and on `main`.
- At the gate, all passed: `npm run types`, `npm test` (161), `check.ts`, `check-copy.ts`, and `--solved` for all 16 papers.

What was not run: no second solve, and no compare with the second site's key (not this note's work).

**Blind.** I solved from `question.json`, `passage.json`, `study/skills.md` and `study/knowledge.md` only. To see the layout of a filled record I opened the four files of 2025 slot 3 q01, and nothing else of any other paper: no pairs file, no `reading.json`, no key file, no kept page. I also read the code of `records.ts` and `check-records.ts` for the shape.

**What did not fit the shape.** In the read files, q15's choice 4 and q21's sentence 4 both stop part way. I left them as they are; q15 is marked not sure for this reason. Neither is a wrong tie or a wrong paragraph split, so nothing falls under rule 14.

**What I need.** A person to:
- look at the q01 difference;
- look at the two cut-off texts (q15 choice 4, q21 sentence 4);
- settle the 5 not-sure questions.
