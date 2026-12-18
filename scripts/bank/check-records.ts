/**
 * The check of the records of one paper (the bank's note 0002), run by every later note:
 *
 *   npx tsx scripts/bank/check-records.ts --paper 2025-1 [--solved]
 *
 * It ends with 0 only if all of these hold, and with 1 if any fails (each failure is named; no text of a paper is printed):
 *   1. every question the read files have for the paper has its folder and four files, and every passage its two; no folder beyond them;
 *      each file has its fields, no others, with the right types;
 *   2. question.json and passage.json are what the build makes from the read files (text, direction, choices, sentences, passage tie, counts):
 *      so no key is in them; a typed question's numbered sentences, as read, are 1 to n in a row (note 0020), and at least 4 (note 0060);
 *   3. no field named level or time, in any record;
 *   4. metadata: its fields by code; a status past "draft" (solved, validated, active) only with solution.json and css.json filled and
 *      an entry in review; its kind is the css's kind once that is filled; its key (note 0036) is empty (not yet filled), or is exactly
 *      what keyOf in records.ts makes from the paper's key file and the read file: the 2iim key where past_papers/keys/<year>-slot<slot>.json
 *      keys the question (from "2iim"), else the read file's key (from "the kept page"); never official; agrees_with_ours by code.
 *      Where the first site's mark and the 2iim key both exist and differ, nothing is chosen (key.ts refuses the paper): the key may
 *      then only be empty or the read file's, as before. A key file not in shape, or naming a question not of the paper, fails;
 *   5. a filled solution.json: the answer is one of the choices (for a typed order, a full order of the sentence numbers; for the
 *      sentence that does not belong, one of them); every wrong choice has a why_wrong; every way has steps; every skill and knowledge
 *      id is in study/skills.md and study/knowledge.md; sure is set;
 *   6. a filled css.json: a trap for every wrong choice; the measures set; its kind from the list; its ways the solution's;
 *      a filled reading.json: every field set, its parts on paragraphs the passage has;
 *   7. no eight words in a row of any past passage or question (every read file in past_papers/read) in our records
 *      (solution.json, css.json, reading.json) or anywhere in study/ or checks/ (the whole folder; note 0006);
 *   8. with --solved: no record of ours of the paper is still empty, and every metadata has its kind;
 *   9. the rule for "validated" (the planning chat's ruling, 17 Dec; note 0007; mended in note 0053 to from-owner.md entry 3 and the
 *      design copy v1.02, section 1). Two solves of ours that agree are weak proof in VARC: they come from the same reader. So a status
 *      of "validated" (or "active", which rule 11 fails on a past record whatever else) is allowed only when one of these holds:
 *        (a) the record has a key (key.value not null) and key.agrees_with_ours is true, whether the solve is "sure" or "not sure",
 *            and its review holds no entry "re-solved after the key was read"; or
 *        (b) review holds an entry by "person" (a person who settled it), with its note, what and on set.
 *      Otherwise the check fails and names the question. A "not sure" record that is validated keeps its doubt and its rival: rule 5
 *      fails a not sure solve with no doubt said, whatever its status. (a) reads whichever key the record rightly holds (rule 4).
 *      A record whose review holds an entry with what exactly "re-solved after the key was read" (note 0036: its solve was written
 *      after the key was seen) may be validated only by (b), never by code.
 *  10. with --solved, when checks/<year>-slot<slot>/order-pairs.json exists (note 0016): each typed order against the pairs its own
 *      first way fixes. The file is, by question id ("q06"), { pairs: [["a","b"], ...], first?: "a", way: "<the way's name>" }: numbers
 *      and a name only, no text. Every question listed exists, is of kind order-sentences and is solved (its solution filled, with an
 *      answer); every order-sentences question of the paper is listed, with at least one pair; way is the name of its solution's first
 *      way; each pair sits next to each other, in that order, in the answer; first, when given, is the answer's first digit. A problem
 *      names the question and the pair, never a text. No file: nothing more is checked.
  11. (note 0143; the owner, 18 Dec 2026, 1:22 pm: "Yes only our sets are shown") a past record whose status is "active" fails, by
 *      its id: past units are held, for a section of their own not built yet. "active" stays in STATUS, the field's closed list, but no
 *      past record may hold it; rule 9 is still read for it, as for "validated". A past passage has no status, so none is checked.
 * Records left empty by the build pass without --solved.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { metadataCode, passageRecord, questionRecord } from "./build.js";
import {
  ALL_KINDS, CLOSENESS, KEY_FROM, KINDS, READING_NEEDED, RESOLVED_AFTER_KEY, STATUS, SURE, agrees, isEmpty, keyOf, parsePaper, pDir, passagesDir,
  qDir, qid, questionsDir, readJson, readKeyFile, readPaper, toJson, two, walk, type KeyFile, type Paper, type ReadQuestion,
} from "./records.js";

export const SHINGLE = 8;
/** (note 0143) The status no past record may hold: past units are held, for a section of their own not built yet. */
export const STATUS_HELD = "active";
const FORBIDDEN_FIELD = /(^|_)(level|time)(_|$)/i;

/** keyBeforeFill is for key.ts's guard only (note 0036), never the command line: a key as key.ts wrote it before note 0036 (the read
 *  file's, from the kept page, agrees_with_ours by code) also passes where a key file now keys the question, since that is what key.ts
 *  is about to mend. And (note 0043) a key whose value and from are what rule 4 makes, but whose agrees_with_ours is not what code
 *  finds from the answer (as after a re-solve), is let by, since key.ts is about to set it; a value or from not rule 4's still fails.
 *  Without keyBeforeFill (the command line) a stale agrees_with_ours fails. Every other check is the same. */
export interface CheckOptions extends Paper { solved?: boolean; keyBeforeFill?: boolean }
export interface CheckResult { code: 0 | 1; problems: string[]; counts: { questions: number; passages: number; tied: number; alone: number; typed: number; filled: number; empty: number } }

const words = (s: string): string[] => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
function shingles(w: string[], n = SHINGLE): string[] { const out: string[] = []; for (let i = 0; i + n <= w.length; i++) out.push(w.slice(i, i + n).join(" ")); return out; }

const SKILL_LINE = /^- `(S-[a-z0-9]+(?:-[a-z0-9]+)*)` — (.+?) — (.+?) — rests on: (.*)$/;
const KNOWLEDGE_LINE = /^- `(K-[a-z0-9]+(?:-[a-z0-9]+)*)` — (.+?) — (.+)$/;

/** The two shared lists: their ids, and what is wrong with them. A skill line under the heading `## Habits` of skills.md is a habit
 *  (note 0091): it is read as a skill like any other (a record may name it), and its id is also in habits. */
export function readLists(root: string): { skills: Set<string>; knowledge: Set<string>; habits: Set<string>; problems: string[] } {
  const skills = new Set<string>(), knowledge = new Set<string>(), habits = new Set<string>(), problems: string[] = [];
  const lines = (f: string): string[] | null => { const p = join(root, "study", f); if (!existsSync(p)) { problems.push(`study/${f} is not there`); return null; } return readFileSync(p, "utf8").split("\n"); };
  const rests: [string, string][] = [];
  const kl = lines("knowledge.md");
  if (kl) for (const l of kl) {
    if (!l.startsWith("- ")) continue;
    const m = KNOWLEDGE_LINE.exec(l);
    if (!m) { problems.push(`study/knowledge.md: a line not in the form \`K-id\` — name — what she must know`); continue; }
    if (knowledge.has(m[1])) problems.push(`study/knowledge.md: ${m[1]} twice`);
    knowledge.add(m[1]);
  }
  const sl = lines("skills.md");
  let inHabits = false;
  if (sl) for (const l of sl) {
    const h = /^## (.+?)\s*$/.exec(l);
    if (h) { inHabits = h[1] === "Habits"; continue; }
    if (!l.startsWith("- ")) continue;
    const m = SKILL_LINE.exec(l);
    if (!m) { problems.push(`study/skills.md: a line not in the form \`S-id\` — name — what she can do — rests on: \`K-..\``); continue; }
    if (skills.has(m[1])) problems.push(`study/skills.md: ${m[1]} twice`);
    skills.add(m[1]);
    if (inHabits) habits.add(m[1]);
    const ids = m[4].split(",").map((x) => x.trim()).filter(Boolean);
    if (!ids.length) problems.push(`study/skills.md: ${m[1]} rests on no knowledge`);
    for (const x of ids) { const k = /^`(K-[a-z0-9-]+)`$/.exec(x); if (!k) problems.push(`study/skills.md: ${m[1]} rests on something not a \`K-..\` id`); else rests.push([m[1], k[1]]); }
  }
  for (const [s, k] of rests) if (!knowledge.has(k)) problems.push(`study/skills.md: ${s} rests on ${k}, which is not in study/knowledge.md`);
  return { skills, knowledge, habits, problems };
}

/** Every 8-word run of every past passage and question (and its choices) in the read files. */
export function pastShingles(root: string): Set<string> {
  const out = new Set<string>();
  const base = join(root, "past_papers", "read");
  const visit = (d: string): void => {
    if (!existsSync(d)) return;
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) visit(p);
      else if (f.endsWith(".json")) {
        let v: any; try { v = readJson(p); } catch { continue; }
        const texts: string[] = [];
        if (typeof v.text === "string") texts.push(v.text);
        if (Array.isArray(v.choices)) for (const c of v.choices) if (typeof c?.text === "string") texts.push(c.text);
        for (const t of texts) for (const line of t.split("\n")) for (const s of shingles(words(line))) out.add(s);
        for (const t of texts) for (const s of shingles(words(t))) out.add(s);
      }
    }
  };
  visit(base);
  return out;
}

/** The eight-words test: for a text, how many of its 8-word runs are in a past passage or question. */
export function copiedRuns(root: string): (text: string) => number {
  const past = pastShingles(root);
  return (text: string): number => shingles(words(text)).filter((x) => past.has(x)).length;
}

/** The eight-words test over every file of a folder (study/, checks/): one problem for each file that holds a run. */
export function copiedInFolder(root: string, dir: string, hits: (text: string) => number = copiedRuns(root)): string[] {
  const problems: string[] = [];
  const visit = (d: string): void => {
    if (!existsSync(d)) return;
    for (const f of readdirSync(d).sort()) {
      const x = join(d, f);
      if (statSync(x).isDirectory()) visit(x);
      else { const n = hits(readFileSync(x, "utf8")); if (n) problems.push(`${relative(root, x).split("\\").join("/")}: holds eight words in a row of a past paper (${n} runs)`); }
    }
  };
  visit(dir);
  return problems;
}

const isStr = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";
const isInt = (v: unknown): v is number => Number.isInteger(v);
const strOrNull = (v: unknown): boolean => v === null || typeof v === "string";
const intOrNull = (v: unknown): boolean => v === null || Number.isInteger(v);
const isObj = (v: unknown): v is Record<string, any> => !!v && typeof v === "object" && !Array.isArray(v);

/** The fields a record must have, no more, no less. */
function fields(at: string, v: unknown, want: string[], problems: string[]): v is Record<string, any> {
  if (!isObj(v)) { problems.push(`${at}: not an object`); return false; }
  const have = Object.keys(v);
  const missing = want.filter((k) => !have.includes(k)), extra = have.filter((k) => !want.includes(k));
  if (missing.length) problems.push(`${at}: missing ${missing.join(", ")}`);
  if (extra.length) problems.push(`${at}: fields beyond the shape: ${extra.join(", ")}`);
  return !missing.length;
}

export function checkRecords(o: CheckOptions): CheckResult {
  const p: Paper = { root: resolve(o.root), year: o.year, slot: o.slot };
  const problems: string[] = [];
  const counts = { questions: 0, passages: 0, tied: 0, alone: 0, typed: 0, filled: 0, empty: 0 };
  const done = (): CheckResult => ({ code: problems.length ? 1 : 0, problems, counts });
  const r = readPaper(p);
  problems.push(...r.problems);
  if (!r.questions.length) { problems.push(`no questions read for ${p.year} slot ${p.slot}`); return done(); }
  counts.questions = r.questions.length; counts.passages = r.passages.length;
  const lists = readLists(p.root);
  problems.push(...lists.problems);
  const kf = readKeyFile(p);
  problems.push(...kf.problems);
  const ids = new Set(r.questions.map((q) => qid(p.year, p.slot, q.number)));
  for (const k of kf.keys.keys()) if (!ids.has(k)) problems.push(`past_papers/keys/${p.year}-slot${p.slot}.json: ${k} is not a question of the paper`);
  const rel = (x: string): string => relative(p.root, x).split("\\").join("/");
  const load = (path: string): { ok: boolean; v: any } => {
    if (!existsSync(path)) { problems.push(`${rel(path)}: not there`); return { ok: false, v: null }; }
    try { return { ok: true, v: readJson(path) }; } catch { problems.push(`${rel(path)}: not readable`); return { ok: false, v: null }; }
  };
  const ours: { at: string; v: unknown }[] = [];
  const typedOrders = new Map<string, { kind: string | null; solution: any | null }>();
  const allRecords: { at: string; v: unknown }[] = [];

  // 1. no folder beyond the read files
  const wantQ = new Set(r.questions.map((q) => `q${two(q.number)}`)), wantP = new Set(r.passages.map((x) => `p${x.n}`));
  if (existsSync(questionsDir(p))) for (const f of readdirSync(questionsDir(p))) if (!wantQ.has(f)) problems.push(`${rel(join(questionsDir(p), f))}: no read question for it`);
  if (existsSync(passagesDir(p))) for (const f of readdirSync(passagesDir(p))) if (!wantP.has(f)) problems.push(`${rel(join(passagesDir(p), f))}: no read passage for it`);

  // the passages
  const paraCount = new Map<string, number>();
  for (const x of r.passages) {
    const d = pDir(p, x.n), at = rel(d);
    const want = passageRecord(p, r, x.n);
    paraCount.set(want.id, want.paragraph_count);
    const ps = load(join(d, "passage.json"));
    if (ps.ok) {
      allRecords.push({ at: `${at}/passage.json`, v: ps.v });
      if (fields(`${at}/passage.json`, ps.v, Object.keys(want), problems))
        for (const k of Object.keys(want)) if (toJson((want as any)[k]) !== toJson(ps.v[k])) problems.push(`${at}/passage.json: its ${k} is not what the read file makes`);
    }
    const rd = load(join(d, "reading.json"));
    if (!rd.ok) continue;
    allRecords.push({ at: `${at}/reading.json`, v: rd.v }); ours.push({ at: `${at}/reading.json`, v: rd.v });
    const g = rd.v, ga = `${at}/reading.json`;
    if (!fields(ga, g, ["subject", "kind_of_writing", "run", "tone"], problems)) continue;
    if (!strOrNull(g.subject) || !strOrNull(g.kind_of_writing) || !strOrNull(g.tone) || !Array.isArray(g.run)) { problems.push(`${ga}: a field of the wrong type`); continue; }
    if (isEmpty(g)) { counts.empty++; if (o.solved) problems.push(`${ga}: still empty`); continue; }
    counts.filled++;
    for (const k of ["subject", "kind_of_writing", "tone"]) if (!isStr(g[k])) problems.push(`${ga}: ${k} not set`);
    if (!g.run.length) problems.push(`${ga}: run is empty`);
    g.run.forEach((part: any, i: number) => {
      if (!fields(`${ga} run[${i}]`, part, ["paragraphs", "what_it_does"], problems)) return;
      if (!Array.isArray(part.paragraphs) || !part.paragraphs.length || part.paragraphs.some((n: unknown) => !isInt(n) || n < 1 || n > want.paragraph_count)) problems.push(`${ga} run[${i}]: paragraphs not a list of the passage's paragraph numbers`);
      if (!isStr(part.what_it_does)) problems.push(`${ga} run[${i}]: what_it_does not set`);
    });
  }

  // the questions
  for (const q of r.questions) {
    const d = qDir(p, q.number), at = rel(d);
    if (q.passage === null) counts.alone++; else counts.tied++;
    if (q.kind === "typed") counts.typed++;
    if (!existsSync(d)) { problems.push(`${at}: no folder`); continue; }
    const want = questionRecord(p, r, q.number);
    // 2. a typed question: the numbered sentences read are 1 to n, in a row (note 0020: a sentence the reader missed shows as a gap)
    // note 0060: and there are at least 4 of them (every typed question of the 20 papers solved before it had 4 or 5; none is a pass)
    if (q.kind === "typed" && want.sentences.length < 4) problems.push(`${at}/question.json: it has ${want.sentences.length} numbered sentences read, fewer than 4 (a sentence was missed by the reader)`);
    if (q.kind === "typed" && want.sentences.length && want.sentences.some((x, i) => x.number !== i + 1)) problems.push(`${at}/question.json: its numbered sentences read are not 1 to ${want.sentences.length} in a row (a sentence was missed by the reader)`);
    const qs = load(join(d, "question.json"));
    if (qs.ok) {
      allRecords.push({ at: `${at}/question.json`, v: qs.v });
      if (fields(`${at}/question.json`, qs.v, Object.keys(want), problems))
        for (const k of Object.keys(want)) if (toJson((want as any)[k]) !== toJson(qs.v[k])) problems.push(`${at}/question.json: its ${k} is not what the read file makes`);
    }
    const sol = load(join(d, "solution.json")), css = load(join(d, "css.json")), meta = load(join(d, "metadata.json"));
    for (const [f, x] of [["solution.json", sol], ["css.json", css], ["metadata.json", meta]] as const) if (x.ok) allRecords.push({ at: `${at}/${f}`, v: x.v });
    if (sol.ok) ours.push({ at: `${at}/solution.json`, v: sol.v });
    if (css.ok) ours.push({ at: `${at}/css.json`, v: css.v });

    const s = sol.ok && checkSolutionShape(`${at}/solution.json`, sol.v, problems) ? sol.v : null;
    const c = css.ok && checkCssShape(`${at}/css.json`, css.v, problems) ? css.v : null;
    const sFilled = !!s && !isEmpty(s), cFilled = !!c && !isEmpty(c);
    for (const [f, rec, filled] of [["solution.json", s, sFilled], ["css.json", c, cFilled]] as const) {
      if (!rec) continue;
      if (filled) counts.filled++; else { counts.empty++; if (o.solved) problems.push(`${at}/${f}: still empty`); }
    }
    const kind: string | null = cFilled && isStr(c!.kind) ? c!.kind : null;
    // the sentence that does not belong: by the css's kind once it is set; before, by the answer's shape (one sentence number)
    const odd = q.kind === "typed" && (kind !== null ? kind === "odd-one-out" : sFilled && typeof s.answer === "string" && want.sentences.some((x) => String(x.number) === s.answer));
    const tq: TheQuestion = { q, want, kind, odd };
    typedOrders.set(`q${two(q.number)}`, { kind, solution: sFilled && isStr(s.answer) ? s : null });
    if (sFilled) checkSolution(`${at}/solution.json`, s, tq, lists, problems);
    if (cFilled) checkCss(`${at}/css.json`, c, tq, sFilled ? s : null, q.passage === null ? null : paraCount.get(want.passage!) ?? null, problems);
    if (meta.ok) checkMetadata(`${at}/metadata.json`, meta.v, p, r, q, kf, !!o.keyBeforeFill, kind, sFilled ? s.answer : null, sFilled ? s.sure : null, !!o.solved, sFilled && cFilled, problems);
  }

  // 10. each typed order against the pairs its own first way fixes (note 0016)
  if (o.solved) checkOrderPairs(p, typedOrders, problems);

  // 3. no level and no time
  for (const { at, v } of allRecords) walk(v, (k, path) => { if (FORBIDDEN_FIELD.test(k)) problems.push(`${at}: a field ${path}: no level and no time in a record`); }, () => {});

  // 7. no eight words in a row of a past passage or question in ours, or in study/ or checks/ (the whole folder)
  const hits = copiedRuns(p.root);
  for (const { at, v } of ours) {
    const where = new Map<string, number>();
    const visit = (x: unknown, path: string): void => {
      if (typeof x === "string") { const n = hits(x); if (n) where.set(path, (where.get(path) ?? 0) + n); }
      else if (Array.isArray(x)) x.forEach((y, i) => visit(y, `${path}[${i}]`));
      else if (isObj(x)) for (const [k, y] of Object.entries(x)) visit(y, path ? `${path}.${k}` : k);
    };
    visit(v, "");
    for (const [path, n] of where) problems.push(`${at}: ${path} holds eight words in a row of a past paper (${n} runs)`);
  }
  for (const d of ["study", "checks"]) problems.push(...copiedInFolder(p.root, join(p.root, d), hits));
  return done();
}

/** The file of a paper's order pairs (note 0016). */
export const orderPairsFile = (p: Paper): string => join(p.root, "checks", `${p.year}-slot${p.slot}`, "order-pairs.json");

/** 10. Each typed order's answer against the pairs its own first way fixes; only when the paper has the file. */
function checkOrderPairs(p: Paper, questions: Map<string, { kind: string | null; solution: any | null }>, problems: string[]): void {
  const path = orderPairsFile(p);
  if (!existsSync(path)) return;
  const at = relative(p.root, path).split("\\").join("/");
  let file: any;
  try { file = readJson(path); } catch { problems.push(`${at}: not readable`); return; }
  if (!isObj(file)) { problems.push(`${at}: not an object`); return; }
  for (const [id, x] of questions) if (x.kind === "order-sentences" && !(id in file)) problems.push(`${at}: ${id}, a typed order, is not listed`);
  for (const [id, e] of Object.entries(file)) {
    const ea = `${at} ${id}`;
    const q = questions.get(id);
    if (!q) { problems.push(`${ea}: no such question in the paper`); continue; }
    if (q.kind !== "order-sentences") { problems.push(`${ea}: not of kind order-sentences (${q.kind ?? "no kind"})`); continue; }
    if (!q.solution) { problems.push(`${ea}: not solved`); continue; }
    if (!isObj(e)) { problems.push(`${ea}: not an object`); continue; }
    const extra = Object.keys(e).filter((k) => !["pairs", "first", "way"].includes(k));
    if (extra.length) problems.push(`${ea}: fields beyond the shape: ${extra.join(", ")}`);
    const answer: string = q.solution.answer;
    const digit = (v: unknown): v is string => typeof v === "string" && v.length === 1 && answer.includes(v);
    if (!isStr(e.way)) problems.push(`${ea}: way not set`);
    else if (e.way !== q.solution.ways[0]?.name) problems.push(`${ea}: way is not the name of its solution's first way`);
    if (!Array.isArray(e.pairs) || !e.pairs.length) { problems.push(`${ea}: no pair`); }
    else e.pairs.forEach((pair: unknown, i: number) => {
      if (!Array.isArray(pair) || pair.length !== 2 || !digit(pair[0]) || !digit(pair[1]) || pair[0] === pair[1]) { problems.push(`${ea} pairs[${i}]: not a pair of two of its sentence numbers`); return; }
      const [a, b] = pair as string[];
      const ia = answer.indexOf(a), ib = answer.indexOf(b);
      if (ib === ia + 1) return;
      problems.push(ib === ia - 1
        ? `${ea}: pair ${a}-${b} is turned round in the answer (${b} comes right before ${a})`
        : `${ea}: pair ${a}-${b} is not next to each other in the answer`);
    });
    if ("first" in e) {
      if (!digit(e.first)) problems.push(`${ea}: first is not one of its sentence numbers`);
      else if (answer[0] !== e.first) problems.push(`${ea}: first ${e.first} is not the answer's first`);
    }
  }
}

function checkSolutionShape(at: string, s: any, problems: string[]): boolean {
  if (!fields(at, s, ["answer", "ways", "wrong", "check", "sure", "doubt"], problems)) return false;
  const bad = [!strOrNull(s.answer) && "answer", !Array.isArray(s.ways) && "ways", !Array.isArray(s.wrong) && "wrong", !strOrNull(s.check) && "check",
    !strOrNull(s.sure) && "sure", !strOrNull(s.doubt) && "doubt"].filter(Boolean);
  if (bad.length) { problems.push(`${at}: of the wrong type: ${bad.join(", ")}`); return false; }
  return true;
}

function checkCssShape(at: string, c: any, problems: string[]): boolean {
  if (!fields(at, c, ["asks", "kind", "rests_on", "entry_point", "ways", "traps", "measures"], problems)) return false;
  let ok = true;
  const bad = (what: string): void => { problems.push(`${at}: ${what} of the wrong type`); ok = false; };
  if (!strOrNull(c.asks)) bad("asks");
  if (!strOrNull(c.kind)) bad("kind");
  if (!strOrNull(c.entry_point)) bad("entry_point");
  if (!Array.isArray(c.ways) || c.ways.some((x: unknown) => typeof x !== "string")) bad("ways");
  if (!Array.isArray(c.traps)) bad("traps");
  if (fields(`${at} rests_on`, c.rests_on, ["paragraphs", "in_our_words"], problems)) {
    if (!Array.isArray(c.rests_on.paragraphs) || !strOrNull(c.rests_on.in_our_words)) bad("rests_on");
  } else ok = false;
  if (fields(`${at} measures`, c.measures, ["steps", "reading_needed", "best_wrong"], problems)) {
    if (!intOrNull(c.measures.steps) || !strOrNull(c.measures.reading_needed)) bad("measures");
    if (fields(`${at} measures.best_wrong`, c.measures.best_wrong, ["choice", "closeness"], problems)) {
      if (!strOrNull(c.measures.best_wrong.choice) || !strOrNull(c.measures.best_wrong.closeness)) bad("measures.best_wrong");
    } else ok = false;
  } else ok = false;
  return ok;
}

interface TheQuestion { q: ReadQuestion; want: ReturnType<typeof questionRecord>; kind: string | null; odd: boolean }

/** For a typed question: what a full order is, and what one sentence is. */
const numbersOf = (t: TheQuestion): string[] => t.want.sentences.map((x) => String(x.number));
const isOrder = (t: TheQuestion, a: unknown): boolean => {
  if (typeof a !== "string") return false;
  const n = numbersOf(t);
  return n.length > 0 && n.every((x) => x.length === 1) && a.length === n.length && [...a].sort().join("") === [...n].sort().join("");
};
const isSentence = (t: TheQuestion, a: unknown): boolean => typeof a === "string" && numbersOf(t).includes(a);
const oddOneOut = (t: TheQuestion): boolean => t.odd;

/** The wrong answers of a question, given ours: the other choices, or the other sentences (odd one out); null for a typed order. */
function wrongOnes(t: TheQuestion, answer: string): string[] | null {
  if (t.q.kind !== "typed") return t.want.choices.map((c) => c.id).filter((x) => x !== answer);
  if (oddOneOut(t)) return numbersOf(t).filter((x) => x !== answer);
  return null;
}

function checkSolution(at: string, s: any, t: TheQuestion, lists: { skills: Set<string>; knowledge: Set<string> }, problems: string[]): void {
  const typed = t.q.kind === "typed";
  if (typed && !t.want.sentences.length) problems.push(`${at}: a typed question with no numbered sentences read: the answer cannot be checked`);
  let answerOk = false;
  if (!isStr(s.answer)) problems.push(`${at}: no answer`);
  else if (!typed) { answerOk = t.want.choices.some((c) => c.id === s.answer); if (!answerOk) problems.push(`${at}: the answer is not one of the choices`); }
  else if (oddOneOut(t)) { answerOk = isSentence(t, s.answer); if (!answerOk) problems.push(`${at}: the answer is not one of the sentence numbers`); }
  else { answerOk = isOrder(t, s.answer); if (!answerOk) problems.push(`${at}: the answer is not a full order of the sentence numbers`); }

  if (!s.ways.length) problems.push(`${at}: no way`);
  const names = new Set<string>();
  s.ways.forEach((w: any, i: number) => {
    const wa = `${at} ways[${i}]`;
    if (!fields(wa, w, ["name", "steps", "skills", "knowledge"], problems)) return;
    if (!isStr(w.name)) problems.push(`${wa}: no name`); else if (names.has(w.name)) problems.push(`${wa}: a name used twice`); else names.add(w.name);
    if (!Array.isArray(w.steps) || !w.steps.length || w.steps.some((x: unknown) => !isStr(x))) problems.push(`${wa}: no steps, or an empty step`);
    for (const [k, list] of [["skills", lists.skills], ["knowledge", lists.knowledge]] as const) {
      if (!Array.isArray(w[k])) { problems.push(`${wa}: ${k} not a list`); continue; }
      for (const id of w[k]) if (typeof id !== "string" || !list.has(id)) problems.push(`${wa}: ${k} id ${String(id)} is not in study/${k === "skills" ? "skills" : "knowledge"}.md`);
    }
  });

  const seen: string[] = [];
  s.wrong.forEach((x: any, i: number) => {
    const xa = `${at} wrong[${i}]`;
    if (!fields(xa, x, ["choice", "why_wrong"], problems)) return;
    if (!isStr(x.why_wrong)) problems.push(`${xa}: no why_wrong`);
    if (typeof x.choice !== "string") { problems.push(`${xa}: choice not a string`); return; }
    seen.push(x.choice);
  });
  if (answerOk) {
    const want = wrongOnes(t, s.answer);
    if (want) {
      const missing = want.filter((x) => !seen.includes(x)), extra = seen.filter((x) => !want.includes(x));
      if (missing.length) problems.push(`${at}: no why_wrong for ${missing.length === 1 ? "choice" : "choices"} ${missing.join(", ")}`);
      if (extra.length) problems.push(`${at}: a why_wrong for ${extra.join(", ")}, which is not a wrong choice`);
      if (new Set(seen).size !== seen.length) problems.push(`${at}: a wrong choice named twice`);
    } else {
      if (!seen.length) problems.push(`${at}: a typed order with no nearest other order and why it fails`);
      for (const x of seen) if (!isOrder(t, x) || x === s.answer) problems.push(`${at}: wrong ${x} is not another full order`);
    }
  }
  if (!isStr(s.check)) problems.push(`${at}: no check`);
  if (!SURE.includes(s.sure)) problems.push(`${at}: sure is not set to "sure" or "not sure"`);
  if (s.sure === "not sure" && !isStr(s.doubt)) problems.push(`${at}: not sure, with no doubt said`);
}

function checkCss(at: string, c: any, t: TheQuestion, s: any | null, paragraphs: number | null, problems: string[]): void {
  const typed = t.q.kind === "typed", area = t.q.passage === null ? "VA" : "RC";
  if (!isStr(c.asks)) problems.push(`${at}: asks not set`);
  if (!isStr(c.kind) || !ALL_KINDS.includes(c.kind)) problems.push(`${at}: kind not one of the kinds`);
  else if (!(KINDS[area] as readonly string[]).includes(c.kind)) problems.push(`${at}: kind ${c.kind} is not a kind of ${area}`);
  if (!c.rests_on.paragraphs.length || c.rests_on.paragraphs.some((n: unknown) => !isInt(n) || n < 1 || (paragraphs !== null && n > paragraphs))) problems.push(`${at}: rests_on.paragraphs not a list of paragraph numbers ${paragraphs !== null ? "the passage has" : ""}`.trim());
  if (!isStr(c.rests_on.in_our_words)) problems.push(`${at}: rests_on.in_our_words not set`);
  if (!isStr(c.entry_point)) problems.push(`${at}: entry_point not set`);
  if (!c.ways.length) problems.push(`${at}: no ways`);
  if (s && toJson(c.ways) !== toJson(s.ways.map((w: any) => w?.name))) problems.push(`${at}: its ways are not the solution's, by name and in order`);

  const answer = s && isStr(s.answer) ? s.answer : null;
  const trapped: string[] = [];
  c.traps.forEach((x: any, i: number) => {
    const xa = `${at} traps[${i}]`;
    if (!fields(xa, x, ["choice", "why_tempting"], problems)) return;
    if (!isStr(x.why_tempting)) problems.push(`${xa}: no why_tempting`);
    if (typeof x.choice === "string") trapped.push(x.choice); else problems.push(`${xa}: choice not a string`);
  });
  if (new Set(trapped).size !== trapped.length) problems.push(`${at}: a choice trapped twice`);
  const isWrongOne = (x: string): boolean => {
    if (!typed) return t.want.choices.some((y) => y.id === x) && x !== answer;
    if (oddOneOut(t)) return isSentence(t, x) && x !== answer;
    return isOrder(t, x) && x !== answer;
  };
  for (const x of trapped) if (!isWrongOne(x)) problems.push(`${at}: a trap on ${x}, which is not a wrong choice`);
  if (!typed) {
    const want = answer !== null ? t.want.choices.map((y) => y.id).filter((x) => x !== answer) : null;
    if (want) { const missing = want.filter((x) => !trapped.includes(x)); if (missing.length) problems.push(`${at}: no trap for ${missing.length === 1 ? "choice" : "choices"} ${missing.join(", ")}`); }
    else if (trapped.length < t.want.choices.length - 1) problems.push(`${at}: traps for ${trapped.length} choices, fewer than the wrong ones`);
  } else if (!trapped.length) problems.push(`${at}: no trap`);

  const m = c.measures;
  if (!isInt(m.steps) || m.steps < 1) problems.push(`${at}: measures.steps not set`);
  else if (s && Array.isArray(s.ways[0]?.steps) && s.ways[0].steps.length !== m.steps) problems.push(`${at}: measures.steps is not the count of steps on the solution's first (shortest) way`);
  if (!READING_NEEDED.includes(m.reading_needed)) problems.push(`${at}: measures.reading_needed not set to one of ${READING_NEEDED.join(", ")}`);
  if (!isStr(m.best_wrong.choice) || !isWrongOne(m.best_wrong.choice)) problems.push(`${at}: measures.best_wrong.choice not set to a wrong choice`);
  if (!CLOSENESS.includes(m.best_wrong.closeness)) problems.push(`${at}: measures.best_wrong.closeness not set to one of ${CLOSENESS.join(", ")}`);
}

function checkMetadata(at: string, m: any, p: Paper, r: ReturnType<typeof readPaper>, q: ReadQuestion, kf: KeyFile, keyBeforeFill: boolean, kind: string | null, answer: unknown, sure: unknown, solved: boolean, filled: boolean, problems: string[]): void {
  const want = ["id", "section", "area", "kind", "source", "key", "status", "review", "made", "created", "updated", "version"];
  if (!fields(at, m, want, problems)) return;
  const code = metadataCode(p, r, q.number, kind);
  for (const k of ["id", "section", "area", "source"] as const) if (toJson(code[k]) !== toJson(m[k])) problems.push(`${at}: its ${k} is not what the read file makes`);
  if (m.kind !== null && (typeof m.kind !== "string" || !ALL_KINDS.includes(m.kind))) problems.push(`${at}: kind not one of the kinds`);
  if (kind !== null && m.kind !== kind) problems.push(`${at}: kind is not the css's kind (run the build)`);
  if (solved && m.kind === null) problems.push(`${at}: no kind`);
  if (!STATUS.includes(m.status)) problems.push(`${at}: status not one of ${STATUS.join(", ")}`);
  if (!Array.isArray(m.review)) problems.push(`${at}: review not a list`);
  else if (STATUS.includes(m.status) && m.status !== "draft") {
    if (!filled) problems.push(`${at}: status ${m.status}, but its solution.json and css.json are not both filled`);
    if (!m.review.length) problems.push(`${at}: status ${m.status}, with no entry in review`);
    if (m.status === "validated" || m.status === "active") {
      // 9. (a) a key that agrees, sure or not sure, and not re-solved after the key; or (b) settled by a person
      const k = m.key;
      const resolved = m.review.some((e: any) => !!e && typeof e === "object" && e.what === RESOLVED_AFTER_KEY);
      const byKey = !resolved && !!k && typeof k === "object" && k.value !== null && k.value !== undefined && k.agrees_with_ours === true;
      const byPerson = m.review.some((e: any) => !!e && typeof e === "object" && e.by === "person" && isStr(e.note) && isStr(e.what) && isStr(e.on));
      if (!byKey && !byPerson) problems.push(resolved
        ? `${at}: status ${m.status}, but it was re-solved after the key was read and no person settled it (an entry by "person" with note, what and on)`
        : `${at}: status ${m.status}, but it has neither a key that agrees with our solve nor an entry by "person" with note, what and on`);
    }
    // 11. (note 0143) past units are held: a past record is never "active"
    if (m.status === STATUS_HELD) problems.push(`${at}: status active, but a past record is never "active" (note 0143: past units are held)`);
  }
  if (m.made !== "taken as it is") problems.push(`${at}: made is not "taken as it is"`);
  for (const k of ["created", "updated"]) if (typeof m[k] !== "string" || !/^\d{4}-\d{2}-\d{2}/.test(m[k])) problems.push(`${at}: ${k} not a date`);
  if (!isInt(m.version) || m.version < 1) problems.push(`${at}: version not a whole number from 1`);
  const k = m.key;
  if (!fields(`${at} key`, k, ["value", "from", "official", "agrees_with_ours"], problems)) return;
  if (k.official !== false) problems.push(`${at}: key not marked not official`);
  if (k.value === null) {
    if (k.from !== null || k.agrees_with_ours !== null) problems.push(`${at}: an empty key with a from or an agrees_with_ours`);
    return;
  }
  const rule4 = keyOf(p, q, kf, answer);
  const by = typeof answer === "string" && answer ? agrees(answer, String(k.value)) : null;
  // as before note 0036: the read file's key, from the kept page; allowed where rule 4 chooses nothing, and for key.ts's guard
  const asBefore = { value: q.key, from: KEY_FROM, official: false, agrees_with_ours: q.key === null ? null : by };
  if ((rule4.clash || keyBeforeFill) && toJson(k) === toJson(asBefore)) return;
  if (rule4.clash) { problems.push(`${at}: the first site's mark and the 2iim key differ, so the key may only be empty or the read file's, from "${KEY_FROM}"`); return; }
  const w = rule4.key!;
  if (k.value !== w.value) problems.push(`${at}: key.value is not the key rule 4 makes (${w.from === null ? "no key" : `the key from "${w.from}"`})`);
  else if (k.from !== w.from) problems.push(`${at}: key.from is not "${w.from}"`);
  // note 0043: under keyBeforeFill only, a stale agrees_with_ours on rule 4's value and from is let by; key.ts sets it
  if (k.agrees_with_ours !== by && !(keyBeforeFill && k.value === w.value && k.from === w.from)) problems.push(`${at}: key.agrees_with_ours is not what code finds`);
}

function main(): void {
  const { values } = parseArgs({ options: { paper: { type: "string" }, root: { type: "string", default: "." }, solved: { type: "boolean", default: false } } });
  if (!values.paper) { console.log("give --paper <year>-<slot>, as 2025-1"); process.exitCode = 1; return; }
  const { year, slot } = parsePaper(values.paper);
  const r = checkRecords({ root: values.root!, year, slot, solved: values.solved });
  const c = r.counts;
  console.log(`${year} slot ${slot}: ${c.questions} questions, ${c.passages} passages, ${c.tied} tied to a passage, ${c.alone} standing alone, ${c.typed} typed; records of ours: ${c.filled} filled, ${c.empty} empty${values.solved ? " (--solved)" : ""}`);
  for (const x of r.problems) console.log(`FAIL ${x}`);
  console.log(r.code === 0 ? "all checks pass" : `${r.problems.length} problems`);
  process.exitCode = r.code;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
