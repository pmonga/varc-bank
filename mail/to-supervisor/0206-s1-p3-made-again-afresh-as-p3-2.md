# Report on 0206-s1-p3-made-again-afresh-as-p3-2.md

- started: 2026-12-18T15:08:15Z
- finished: 2026-12-18T15:19:34Z
- exit code: 0
- main before: d36ce81 · main after: d5448d3
- permission mode: auto

## The agent's report

## Report: note 0206, `made-2024-s1-p3-1` made again afresh as `made-2024-s1-p3-2`

**1. Merged to `main` and pushed**, as a merge commit (`d5448d3`). The commits on branch `work/0206-s1p3-afresh`:
- `125e329`: the old set taken out (its passage and four questions). Git keeps them.
- `76cf4d6`: the new set added. That is `made-2024-s1-p3-2` and `made-2024-s1-q15-2` to `q18-2`, all four record files each. Status draft, no facts list.
- `7ec6c30`: one line in `BANK_STATUS.md`, counts only.

Before starting: 0202 is on `main` (`grep -c` gave 1). The old passage was on `main` and was `"draft"`.

**2. The subject:** a closed archive school borrowing. The field is archival science (the study of archives and their readers), set in an invented university.
- 538 words against the brief's 507 (+6%). 5 paragraphs, as the brief.
- Closeness check: likeness 0.199 (limit 0.23), no shared five-word runs.
- I am fairly sure of the set: the answers are plain from the text and each wrong choice fails on a line a student can point to. The blind readings will test it.

**3. The questions.** The right choice is the longest in **0 of 4**.

| Question | Kind | Right choice longest? | Closest wrong choice and its fault |
|---|---|---|---|
| q15-2 | meaning in context | no | adds that the model reader cares nothing for others; the text never says it (outside the text) |
| q16-2 | tone | no | keeps the paragraph's content but sets the writer against the borrowing, which the fourth paragraph welcomes (twist) |
| q17-2 | fact stated | no | turns leaving the go-betweens out into calling them obstacles (too strong) |
| q18-2 | purpose of part | no | both halves of the paragraph, the wrong way round (twist) |

**4. The search.** Run by code over `passages/`, `questions/`, `study/notes/` and `made/`, ids and counts only.
- **Words for the subject I used:** archive (3 hits in 2 past files, passing), record office (0), finding aid (0), reading room (0), request slip (0), provenance (2 in 1 file, passing), lost property (0).
- **Words for my invented names and images:** Orvane, Solm, Marrens, Hennaby, Dravel, lector, envoy, garrison (0 each).
- **Subjects dropped for real hits:**
  - library: 2023-slot2/q05 and 10 hits in `study/notes`.
  - museum: 77 hits in 16 files.
  - for the field that lends: theatre (it is in the made units p1-2 and 2025-s3-p1-1), music, drama and poetry.
- **Words I left out for hits:** clerk, ledger and wards (hits in made units), admiralty (made-2025-s1-p1-3).
- **Left in, though it has hits:** novel (77 hits in 12 files; a 2023 slot 1 passage is on novels). The scholars of the novel are only the doubting, lending side, named three times, not the subject.

**5. Rule 6.**
- **Invented whole:** the university of Orvane (the text says it "exists only in this essay"), its archive school, its century-long proud age, and its people: Solm, Marrens, Hennaby, Dravel. Also its textbook figure and the Latin name for him, its scholars of the novel and its record societies.
- **Claims about real fields** (all I am sure are true):
  - lector certus is Latin;
  - archives have finding aids, numbered series, reading rooms and request slips;
  - architects study how a room's shape steers movement and sight;
  - the novel is studied in seminars.
- Nothing is said about the history or standard model of real archival science.

**6. Rule 7 bit about 7 times.**
- I narrowed claims to the invented school: "no Orvane archivist had claimed before"; Solm's colleagues; Orvane's scholars of the novel; Dravel "an Orvane archivist".
- I left out real archival principles I would otherwise have named.
- I gave no translation of the Latin name.
- The wrong choice about fire and flood speaks only of the invented school.

**7. q16-2 (rule 8).**
- The quoted line mocks the fall of a school that could put the whole world in order. The paragraph shows its heirs as envoys of a fallen empire, borrowing from neighbours they once ignored.
- Two wrong choices name causes the paragraph never mentions: foresight, and a crisis.
- The third sets the writer against borrowing that the fourth paragraph says the school "is right to listen" to.

**8. Brief lines I could not follow without knowing the parent:** none. I filled the "borrowed term", "images of war and empire", "chain of three links" and "go-betweens" in my own way.

**9.** I opened nothing rule 2 forbids. I touched the old set only by `git rm` and its file names. I opened no past record, `past_papers/`, `checks/` or `study/notes/`. No program printed me a past sentence.

**10. Tests and checks.**
- Tests: 500 passed before and 500 after. `npm run types` passed both times.
- At the start, `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0. At the end all five ended with 0 again. `check-made` no longer lists p3-1.
- `made-blind --draft` ran. The sheet holds the four new questions (found by their own words) and is kept in scratch only. I could not look for the old set on it by its words, since I never opened it. Its files are gone from the tree, so the sheet cannot hold it.
- `made-active --dry` would write 0 files.
- `git diff main --stat` showed only the files rule 13 allows.
- I did not rerun tests on `main` after the merge; there were no new commits on `main` in between. No run failed.

**Not done, as the note says:** the facts list and the two blind readings.

**Needed:** nothing from the owner.
