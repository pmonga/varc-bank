# Report on 0074-the-2019-questions-that-differ-from-the-key.md

- started: 2026-12-17T19:33:02Z
- finished: 2026-12-17T19:39:51Z
- exit code: 0
- main before: 11c51b5 · main after: 26a6906
- permission mode: auto

## The agent's report

# Report: note 0074, the 5 questions of 2019 where our answer and the key differ

## 1. What happened
The branch `work/0074-differs-2019` is merged to `main` with a merge commit, and both are pushed. Note 0073 was on `main` before I started. The list in the files matched the note: 5 questions differed, and 2019 has no question without a key.

Commits:
- `46b60f9`: the 5 records, and the pairs file for 2019-2 q18.
- `bf1921a`: the key run and the two compare files.
- `af0f59a`: `BANK_STATUS.md`.
- `26a6906`: the merge.

My first merge command failed because git could not read the message from stdin, and it changed nothing. I ran it again with `-m` and it worked.

## 2. Each of the 5
- **2019-1 q09** (sentence that does not belong): ours 1 → key 2. **(b) not persuaded.** Sure → not sure.
  - Ours: sentence 5 states the belief, 2 is its marked example, 3 is a second case, and 4 points back to "this prejudice". Without 1, the four read whole.
  - The key's: the pronoun at the start of 1 can only mean the person named in 4, so 4 and 1 must stand together. Sentence 2 is about speech, not about the exclusion that 4 refers back to. Without 2, the four read whole too.
- **2019-1 q20** (sentence that does not belong): ours 5 → key 2. **(b) not persuaded.** Not sure → not sure.
  - Ours: 2 can follow the "control" suffix that ends 1, and its idea of managing everything grows from that control. Sentence 5 repeats the shield image of 3.
  - The key's: three sentences call the suffix a symbol (4), a shield (3) and an emblem (5), which makes one chain. Sentence 2 leaves the suffixes to describe a whole cultural mode.
  - Each four reads whole.
- **2019-2 q18** (order): ours 4231 → key 2431. **(a) persuaded.** Not sure → not sure.
  - What our first solve missed: the explanation inside sentence 2 explains 2's own new term; it does not restate 4. So 4 unpacks 2 and comes after it, and each pair then runs claim first, detail second.
  - `checks/2019-slot2/order-pairs.json` is mended to 2→4 and 3→1, with 2 first. The order check passes.
- **2019-2 q30** (summary): ours 2 → key 1. **(a) persuaded.** Sure → not sure.
  - What our first solve missed: the paragraph grants that language is unique, then turns with "however" to its real point: language is a bundle of traits, and its linguistic parts build on old primate abilities such as memory.
  - Choice by choice:
    - Choice 1 keeps that point and drops the uniqueness.
    - Choice 2, ours before, keeps the uniqueness and names memory, but loses why memory matters.
    - Choice 3 adds that the change was linguistic only.
    - Choice 4 keeps only the opening.
- **2019-2 q33** (sentence that does not belong): ours 3 → key 1. **(a) persuaded.** Not sure → not sure.
  - What our first solve missed: sentence 2 opens on an "it" that suggests a method. Only the research in 3 can be that "it"; without 3, sentence 2 points back to nothing. The four 4, 3, 2, 5 then read whole.

Each of the 5 has one review entry ("re-solved after the key was read", note 0074), its version raised by one, and status `solved`. None is validated.

## 3. Counts
- Persuaded: 3. Not persuaded: 2.
- Of the 3 persuaded, 1 had been marked "sure" (2019-2 q30).

## 4. The kind of slip, for the persuaded
- 2019-2 q18: order
- 2019-2 q30: scope
- 2019-2 q33: link

## 5. What was opened and run
- No explanation and no kept key page was opened. No request was made to any site.
- Every tool was run from the repo root. Nothing was installed.

## 6. Checks
All of these pass, at the start and at the end:
- `npm ci`, and `npm run types`.
- `npm test`: 227 of 227 pass.
- `check.ts` and `check-copy.ts`: both end with 0.
- `check-records.ts --paper <p> --solved`: ends with 0 for all 23 solved papers.

Between the two commits, `check-records --solved` failed on one field only, `agrees_with_ours`, in 2019-2 q18, q30 and q33. That field is set by `key.ts`. After `key.ts` ran (note 0074), it passed.

After the change:
- `key.ts` marked 0 questions newly validated.
- `key-compare`: 2019 slot 1 has 32 agree and 2 differ; slot 2 has 34 agree and 0 differ.
- Over the 23 keyed papers: 565 agree, 36 differ, 7 with no key; 537 validated.
- `git diff main --stat -- questions` showed only the 5 question folders, and `passages/` is unchanged.

Not run: nothing the note asked for was skipped.

## Not done, and what is needed
A person needs to decide **2019-1 q09** and **2019-1 q20**. In each, the sentence passage bears both readings.
