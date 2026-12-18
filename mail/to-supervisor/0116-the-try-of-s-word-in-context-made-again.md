# Report on 0116-the-try-of-s-word-in-context-made-again.md

- started: 2026-12-18T05:24:29Z
- finished: 2026-12-18T05:33:53Z
- exit code: 0
- main before: b42bcb5 · main after: c1246ec
- permission mode: auto

## The agent's report

# Report: note 0116. The try of `S-word-in-context` is made again, on a new subject

## 1. Merged
Yes. `work/0116-word-in-context-try-again` is merged to `main` with a merge commit (`c1246ec`), and both the branch and `main` are pushed.
- `2277318`: the note. Only the try changed. The status went from `validated` back to `draft`, and the `note` line is now `0116`.
- `8b9e8a5`: the line in `BANK_STATUS.md` (counts only).
- `5fa597c`: a fix to that line. The number of words searched first read 15; it is 18. I fixed it with a new commit, because the branch was already pushed.

Before starting I checked that 0114 is on `main`: `checks/notes/S-word-in-context-blind.json` is there.

## 2. The new try
- **Subject:** standard-form contracts and consent.
- **Length:** 216 words by the check's count, in 3 paragraphs.
- **Stem:** "When the passage calls … '…', it means that the customer". It asks what a figurative phrase means.
- **Phrase asked about:** "a Hobson's choice". It is a set phrase used figuratively. Its loose everyday sense, a hard choice between two bad options, is the trap. The lines want the stricter sense.
- **What settles it:** a contrast (the firms say the customer is free; the writer answers) and a restatement in the next sentence.
- **Longest choice:** the right choice is not the longest.
- **Close wrong choice:** choice 4, which says only one firm offers the service. It fits the sentence read alone. It fails on the last sentence of that paragraph, which names a rival whose lawyers write much the same pages. Its fault is "outside the text".
- **The other two wrong choices:**
  - Choice 1 is the everyday sense ("true but not what is asked"). A line saying that going without is costly pulls towards it.
  - Choice 2 is the bargain of the first paragraph turned round ("twist or reversal").
- **How sure I am:** sure.
- It keeps the same five steps of the routine, in the same order, as the examples.

## 3. The subject search
I searched by code over `past_papers/read/`, `study/notes/` and `made/`, with each word's plural and other forms. Each result is the number of files with a hit, in read / notes / made.

| Word | read | notes | made | Where the hits are |
|---|---|---|---|---|
| contract | 4 | 1 | 0 | Contract teachers (2018 s2 p5); the social contract (2018 s2 q28); dam contracts (2025 s3 p4 and its q21); one line in the tone note |
| consent | 2 | 0 | 1 | Passing words in 2021 s2 q06, 2022 s3 q10 and one made passage |
| standard form | 0 | 0 | 0 | |
| terms and conditions / terms of service | 0 | 0 | 0 | |
| fine print / small print | 0 | 0 | 0 | |
| clause | 2 | 0 | 1 | Grammar clauses (2020 s1 p1 and its q06); one brief in `made/briefs/` |
| Hobson | 0 | 0 | 0 | |
| click | 4 | 0 | 0 | Passing words in passages on malls and software, and in an order item on social media |
| privacy | 7 | 0 | 0 | Open-plan offices, utopia, AI and freedom, open data. None is on contracts. |
| bargain | 1 | 1 | 0 | Collective bargaining (2025 s3 q16); the tipping example in the main-point note |
| agreement | 3 | 0 | 0 | A Canada–US passage, stock exchange, rights to digital music |
| signature | 3 | 3 | 0 | Key signature, a frog's call, a painting; in the notes, ink and a second signature |
| seller | 0 | 0 | 0 | |
| customer | 10 | 2 | 0 | Passing words |
| insurance | 0 | 2 | 0 | Both in the untangle-stem note, about hoarding |
| bank | 8 | 2 | 13 | A bank logo, river banks, bank fraud, online banking, Northern Rock, a run on banks. The made and notes hits are "the bank" meaning this repo. |
| haggle | 0 | 1 | 0 | The only hit is the new try itself |
| lawyer | 3 | 2 | 1 | Law and medicine (2025 s1 p1 and q03); a line on apologies in a note; `made/RULES.md` |

No past passage or question, other note, made passage or example is on this subject. Every hit is a passing word in a passage on another subject.

Before this subject, I searched words for three others and dropped them:
- **Music tuning** (tune, temperament, piano, octave, interval, pitch, keyboard, semitone, white lie): past papers touch music (2019 s2 q17, 2022 s2 p4, 2025 s1 p3).
- **Maps** (map, projection, cartography, globe): 21 past files hit.
- **Rails** (rail, sleeper, weld, expansion): only passing hits, including railway sleepers in 2025 s3 p3, which is on forests. I set it aside because I found no fitting set phrase for it.

I also searched chess, referee, library and bell and did not use them.

## 4. Facts of the world the new try states
- A contract is usually pictured as two parties bargaining, with consent at its heart.
- The terms of a bank account or an insurance policy are drafted once by the firm and offered to all customers in the same words. A clerk cannot strike out a clause.
- Rival firms' terms are much the same.
- A bank could not haggle with each customer, and uniform terms help keep its services cheap. This is put as the writer's view.

There is no invented study, figure, quotation or person. "Hobson" appears only inside the set phrase, and the passage says nothing of where the phrase comes from.

## 5. Mistake pointers
None changed. The new try shows the same three faults at the same choice numbers as the old one: choice 1 the everyday sense, choice 2 the reversal, choice 4 outside the text. The answer id is used once across the four items. By code, the idea, `know`, the three examples, the mistakes and the shape are the same as on `main` before.

## 6. Checks
- **At the start:** `npm ci`, `npm run types` and `npm test` (445 of 445, in 16 files) passed. `check-notes`, `check-made`, `check.ts`, `check-copy` and `lists.ts --check` all ended with 0.
- **Gate on the branch:** types 0; `npm test` 445 of 445 passed, exit 0; `check-notes` 0 over 9 notes; `notes-blind.ts --skill S-word-in-context` runs, and its sheet shows the new try with no answer or steps; `check-made`, `check.ts`, `check-copy` and `lists.ts --check` all 0.
- **After the merge, before pushing `main`:** types, `npm test` (445, all pass) and `check-notes` passed again.
- `git diff main --stat` showed only the note and `BANK_STATUS.md`.
- **My own eight-word check** (a scratch script) found 0 runs against past papers, `past_papers/keys`, `past_papers/raw-keys`, `made/`, the other notes and this note's other pieces. A first draft had one routine sentence in its steps that matched another note's steps; I reworded it.
- No test run failed.
- **Not run:** `check-records --solved`, because the note did not name it.

## Not done / needed
- `checks/notes/` is unchanged, as the note said, so the note is `draft` until a later note answers it blind again.
- No question for the owner.
