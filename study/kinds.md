# Kinds of question (VARC)

**A proposal, until the planning chat decides it.** Written in note 0086 from `study/counts.json` (by `scripts/bank/lists.ts`) and a read of the questions by a rule (note 0086, rule 5). Our own words only. The kind ids below are the ones the records hold (`scripts/bank/records.ts`); a rename or a merge proposed here changes no record until a later note.

## What the counts say

- 642 questions in 24 papers, 2017 to 2025. Reading (RC) 438, 68.2%; verbal ability (VA) 204, 31.8%.
- Each year: RC 48 (54 in 2020), VA 20 a year to 2019 and 24 a year from 2020.
- "Last three years" below is 2023 to 2025: 216 questions.
- What CAT has started asking: **place-sentence**, none to 2021, then 6 to 9 a year (9.7% of the last three years).
- What it asks less: **order-sentences**, 8 or 9 a year to 2022, then 6, none in 2024, 6 in 2025. **main-idea** swings: 11 in 2017, 1 in 2019 and 1 in 2023.
- What it has not asked at all in these papers: **complete-paragraph**.

## The kinds

### `fact-stated`

- Area: RC
- What it asks: what the passage says on a point, found in the lines and matched to a choice; often turned round, as "all of these but one".
- Count: 118. Share: 18.4% in all; 19.4% in the last three years.
- Proposal: **keep.** The largest kind and steady every year. 69 of the 118 carry a turned stem (they use `S-untangle-stem`), so the module teaches the turned stem with it.

### `inference`

- Area: RC
- What it asks: what follows from the passage without being said, or what an idea of the passage means for a case it does not name.
- Count: 112. Share: 17.4% in all; 16.2% in the last three years.
- Proposal: **keep.** The line between this kind and `fact-stated` is where the fits are loosest (both use `S-locate-and-read` and `S-supported-or-not` heavily); taught side by side, the line need not be sharp for a student.

### `author-agrees`

- Area: RC
- What it asks: which view the writer would accept, or reject.
- Count: 34. Share: 5.3% in all; 5.6% in the last three years.
- Proposal: **keep the kind, teach it with `inference`.** Its skills are those of `inference` (`S-supported-or-not` 26, `S-apply-idea` 9); the stem is its own, so the records keep it apart. A merge into `inference` is the other choice (see the last section).

### `main-idea`

- Area: RC
- What it asks: what the whole passage, or a stretch of it, is about and builds to: the central idea, a title, a set of key words, the author's conclusion.
- Count: 49. Share: 7.6% in all; 4.6% in the last three years.
- Proposal: **keep, with its description widened** to the four forms above. Note 0076 put an author's-conclusion question here; that fits the widened description, and no other kind would hold it better. The read found two key-word sets (2021-s3-q05, 2025-s3-q21); both fit.

### `purpose-of-part`

- Area: RC
- What it asks: why the writer puts a part where it is: an example, a quotation, a paragraph, a turn.
- Count: 40. Share: 6.2% in all; 8.3% in the last three years.
- Proposal: **keep.**

### `tone`

- Area: RC
- What it asks: the writer's attitude, in a line, a paragraph or the whole.
- Count: 4. Share: 0.6% in all; 1.4% in the last three years (3 of the 4 in 2024).
- Proposal: **keep the kind, teach it with `purpose-of-part`.** All four read (2020-s2-q17, 2024-s1-q16, 2024-s3-q11, 2024-s3-q24) are cleanly a tone question; none would sit well under another kind. Its skill, `S-read-tone`, is used by 13 questions, 9 of them in other kinds (4 of those a part's purpose), so the two kinds share their work.

### `strengthen-weaken`

- Area: RC
- What it asks: which fact, if true, would add to or take from a claim of the passage; often turned, as "all but one would weaken".
- Count: 41. Share: 6.4% in all; 6.0% in the last three years.
- Proposal: **keep.**

### `assumption`

- Area: RC
- What it asks: what a claim of the passage must take for granted.
- Count: 3. Share: 0.5% in all; 0.9% in the last three years (2 of the 3 in 2025).
- Proposal: **keep the kind, teach it with `strengthen-weaken`.** All three read (2017-s2-q26, 2025-s1-q23, 2025-s3-q12) are cleanly a needed-premise question. It uses the same skill (`S-test-argument`) and knowledge (`K-argument-support`) as `strengthen-weaken`; one module teaches both. A merge of the two kind ids into one (`argument`) is possible but would lose a stem a student meets in its own words.

### `meaning-in-context`

- Area: RC
- What it asks: the sense a word or a phrase has where the passage uses it; once, its opposite.
- Count: 37. Share: 5.8% in all; 4.2% in the last three years.
- Proposal: **keep, with its description widened to a word or a phrase.** Note 0076 put a word's meaning here: that is this kind. One loose fit in the read: 2025-s3-q10 asks for the case furthest from a named theory; it is closer to applying an idea than to a word's sense, but CAT frames it as a word's meaning and no other kind holds it better. Keep it here.

### `summary`

- Area: VA
- What it asks: the best short summary of a paragraph that stands alone.
- Count: 66. Share: 10.3% in all; 9.7% in the last three years.
- Proposal: **keep.** Asked every year (6 to 9).

### `order-sentences`

- Area: VA
- What it asks: the order of four or five sentences that make a paragraph; the answer is typed.
- Count: 63. Share: 9.8% in all; 5.6% in the last three years.
- Proposal: **keep.** Fewer now (none in 2024), but asked again in 2025.

### `odd-one-out`

- Area: VA
- What it asks: which of five sentences does not belong with the other four; the answer is typed.
- Count: 48. Share: 7.5% in all; 8.3% in the last three years.
- Proposal: **keep.** Six a year, except none in 2022.

### `place-sentence`

- Area: VA
- What it asks: in which of four gaps of a paragraph a given sentence fits.
- Count: 27. Share: 4.2% in all; 9.7% in the last three years.
- Proposal: **keep.** New from 2022 and now as common as a summary.

### `complete-paragraph`

- Area: VA
- What it asks: which sentence best ends, or completes, a paragraph.
- Count: 0. Share: 0% in all and in the last three years.
- Proposal: **drop from the list,** since no paper of 2017 to 2025 asks it. If a later paper does, it is close work to `place-sentence` (what the lines before a gap need), and its module takes it. Until the planning chat decides, `study/modules.md` keeps it in that module so that the check holds every kind of the list.

## Unsure

- **`author-agrees` into `inference`:** both are taught together either way. Keeping them apart costs nothing in the records; merging them makes the RC list shorter and ends a boundary that is not sharp. A choice for the planning chat.
- **`fact-stated` and `inference`:** the boundary is loose in the records (a stated point found by a short step of reasoning goes either way). A rule for it (for one: "if a line says it in other words, it is stated") would make the counts steadier; none is proposed here.
- **Turned stems as a kind?** 149 questions carry a turned stem across six kinds. It is kept as a skill (`S-untangle-stem`), not a kind, since the turn sits on top of what is asked.
