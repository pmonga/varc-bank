/**
 * The records of a question and a passage (the bank's note 0002): where they are, their shape, and what the build, the check and the
 * key share. The shape is the supervisor's, from docs/What_the_design_says.md, section 4; it stands (the planning chat, 17 Dec 2026).
 *
 *   questions/<year>-slot<slot>/q<NN>/  question.json (code), solution.json (ours), css.json (ours), metadata.json (code; status by the solve)
 *   passages/<year>-slot<slot>/p<n>/    passage.json (code), reading.json (ours)
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const SOURCE = "cracku";
export const SECTION = "varc";

/** The kinds of question, decided by the planning chat on 18 Dec 2026 (note 0091): the 13 that questions of 2017 to 2025 hold;
 *  the one kind that no question held was dropped. A kind added is named in the note's report. */
export const KINDS = {
  RC: ["main-idea", "author-agrees", "inference", "purpose-of-part", "strengthen-weaken", "assumption", "tone", "fact-stated", "meaning-in-context"],
  VA: ["order-sentences", "odd-one-out", "summary", "place-sentence"],
} as const;
export const ALL_KINDS: string[] = [...KINDS.RC, ...KINDS.VA];
export const READING_NEEDED = ["one sentence", "one paragraph", "some paragraphs", "whole passage", "whole paragraph"];
export const CLOSENESS = ["far", "near", "very near"];
export const SURE = ["sure", "not sure"];
/** The states of a record: "solved" once our blind solve fills it (note 0003); "validated" and "active" as the design says. */
export const STATUS = ["draft", "solved", "validated", "active"];
export const KEY_FROM = "the kept page";

export interface Paper { root: string; year: number; slot: number }

/** "2025-1" → year 2025, slot 1. */
export function parsePaper(s: string): { year: number; slot: number } {
  const m = /^(\d{4})-(\d+)$/.exec(s.trim());
  if (!m) throw new Error(`--paper must be <year>-<slot>, as 2025-1; got "${s}"`);
  return { year: Number(m[1]), slot: Number(m[2]) };
}

export const two = (n: number): string => String(n).padStart(2, "0");
export const qid = (year: number, slot: number, n: number): string => `${year}-s${slot}-q${two(n)}`;
export const pid = (year: number, slot: number, n: number): string => `${year}-s${slot}-p${n}`;

export const readDir = (p: Paper): string => join("past_papers", "read", SOURCE, String(p.year), `slot${p.slot}`);
export const questionsDir = (p: Paper): string => join(p.root, "questions", `${p.year}-slot${p.slot}`);
export const passagesDir = (p: Paper): string => join(p.root, "passages", `${p.year}-slot${p.slot}`);
export const qDir = (p: Paper, n: number): string => join(questionsDir(p), `q${two(n)}`);
export const pDir = (p: Paper, n: number): string => join(passagesDir(p), `p${n}`);

export const readJson = (path: string): any => JSON.parse(readFileSync(path, "utf8"));
export const toJson = (v: unknown): string => JSON.stringify(v, null, 2) + "\n";

/** What the read files of a paper hold, as the records need it. */
export interface ReadQuestion { number: number; kind: "choices" | "typed"; direction: string | null; text: string; choices: { id: string; text: string }[]; passage: string | null; key: string | null; file: string }
export interface ReadPassage { n: number; id: string; direction: string | null; text: string; questions: number[]; file: string }
export interface ReadPaper { questions: ReadQuestion[]; passages: ReadPassage[]; problems: string[] }

/** The read files of one paper (by note 0001). The key is read here only for key.ts and the check of the key, never for a record's text. */
export function readPaper(p: Paper): ReadPaper {
  const rel = readDir(p), dir = join(p.root, rel);
  const out: ReadPaper = { questions: [], passages: [], problems: [] };
  const qd = join(dir, SECTION), pd = join(dir, "passages");
  if (!existsSync(qd)) { out.problems.push(`no read files at ${rel}/${SECTION}`); return out; }
  for (const f of readdirSync(qd).filter((x) => /^q\d+\.json$/.test(x)).sort()) {
    const v = readJson(join(qd, f));
    out.questions.push({ number: v.number, kind: v.kind, direction: v.direction ?? null, text: v.text, choices: (v.choices ?? []).map((c: any) => ({ id: c.id, text: c.text })),
      passage: v.passage ?? null, key: v.key ?? null, file: `${rel}/${SECTION}/${f}`.split("\\").join("/") });
  }
  if (existsSync(pd)) for (const f of readdirSync(pd).filter((x) => /^p\d+\.json$/.test(x)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)))) {
    const v = readJson(join(pd, f));
    out.passages.push({ n: parseInt(f.slice(1)), id: v.id, direction: v.direction ?? null, text: v.text, questions: v.questions ?? [], file: `${rel}/passages/${f}`.split("\\").join("/") });
  }
  return out;
}

/** The paragraphs of a passage as the page kept them: the read file's text (the passage's own, its direction line apart: note 0005), split at its line breaks, empty lines left out. */
export const paragraphsOf = (text: string): string[] => text.split("\n").filter((x) => x.trim() !== "");
/** Words, by code: each run of letters or digits between spaces that holds a letter or a digit. */
export const wordCount = (text: string): number => text.split(/\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x)).length;
/** The sentences of a typed question (to put in order, or the one that does not belong), as the paper gave them (notes 0020 and 0060).
 *  A sentence is a line that begins, after any spaces, with a label and then has words: a label is a number of one or two digits, then
 *  ".", ":" or ")", with or without a space after it (and, as one page has it, with spaces before the mark: "N . "). One case more, by
 *  name: a line labelled with the lower-case letter l, then ".", ":" or ")", is read as sentence 1, only where no line is labelled 1 and
 *  a line is labelled 2 (the source's slip for 1). Nothing else: no other letter, no guess by meaning. A label with nothing after it is
 *  not a sentence. */
export function sentencesOf(text: string): { number: number; text: string }[] {
  const lines = text.split("\n");
  const numbered = lines.map((line) => /^\s*(\d{1,2})\s*[.:)]\s*(.*\S)\s*$/.exec(line));
  const labels = new Set(numbered.filter((m) => m !== null).map((m) => Number(m![1])));
  const slip = !labels.has(1) && labels.has(2);
  const out: { number: number; text: string }[] = [];
  lines.forEach((line, i) => {
    const m = numbered[i];
    if (m) { out.push({ number: Number(m[1]), text: m[2] }); return; }
    const l = slip ? /^\s*l[.:)]\s*(.*\S)\s*$/.exec(line) : null;
    if (l) out.push({ number: 1, text: l[1] });
  });
  return out;
}

/** The empty records of ours, as the build writes them. */
export const emptySolution = () => ({ answer: null, ways: [], wrong: [], check: null, sure: null, doubt: null });
export const emptyCss = () => ({ asks: null, kind: null, rests_on: { paragraphs: [], in_our_words: null }, entry_point: null, ways: [], traps: [],
  measures: { steps: null, reading_needed: null, best_wrong: { choice: null, closeness: null } } });
export const emptyReading = () => ({ subject: null, kind_of_writing: null, run: [], tone: null });
export const emptyKey = () => ({ value: null, from: null, official: false, agrees_with_ours: null });

/** A record of ours is empty when every value in it is null or an empty list (as the build wrote it). */
export function isEmpty(v: unknown): boolean {
  if (v === null) return true;
  if (Array.isArray(v)) return v.length === 0;
  if (typeof v === "object") return Object.values(v as object).every(isEmpty);
  return false;
}

/** Whether our answer agrees with the page's key: the same choice id, or the same typed digits. */
export const agrees = (ours: unknown, key: string): boolean => String(ours).replace(/\s+/g, "") === key.replace(/\s+/g, "");

/** Every string in a JSON value, and every key, walked. */
export function walk(v: unknown, onKey: (k: string, path: string) => void, onString: (s: string) => void, path = ""): void {
  if (typeof v === "string") onString(v);
  else if (Array.isArray(v)) v.forEach((x, i) => walk(x, onKey, onString, `${path}[${i}]`));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) { onKey(k, `${path}.${k}`); walk(x, onKey, onString, `${path}.${k}`); }
}

/** The second site's key (note 0036): its key file, its name in metadata.key.from, and the review entry that bars validation by code. */
export const KEY_FROM_2IIM = "2iim";
export const RESOLVED_AFTER_KEY = "re-solved after the key was read";
export const keyFilePath = (p: Paper): string => join(p.root, "past_papers", "keys", `${p.year}-slot${p.slot}.json`);
export interface Key { value: string | null; from: string | null; official: false; agrees_with_ours: boolean | null }
export interface KeyFile { present: boolean; keys: Map<string, string | null>; problems: string[] }

/** The key file of a paper, if there is one: by question id, the 2iim key or null. A file not in shape is named in problems. */
export function readKeyFile(p: Paper): KeyFile {
  const out: KeyFile = { present: false, keys: new Map(), problems: [] };
  const path = keyFilePath(p), at = `past_papers/keys/${p.year}-slot${p.slot}.json`;
  if (!existsSync(path)) return out;
  out.present = true;
  let kf: any;
  try { kf = readJson(path); } catch { out.problems.push(`${at} is not JSON`); return out; }
  if (!kf || typeof kf !== "object" || kf.source !== KEY_FROM_2IIM || kf.official !== false || !kf.questions || typeof kf.questions !== "object" || Array.isArray(kf.questions)) {
    out.problems.push(`${at}: not a key file of the second site (source 2iim, official false, questions by id)`); return out;
  }
  for (const [k, v] of Object.entries<any>(kf.questions)) {
    if (!v || typeof v !== "object" || !(v.key === null || (typeof v.key === "string" && v.key.trim() !== ""))) out.problems.push(`${at}: ${k}: key is neither a value nor null`);
    else out.keys.set(k, v.key);
  }
  return out;
}

/**
 * Which key a record holds (note 0036, rule 4): the 2iim key where the key file keys the question; else the read file's key, from the
 * kept page; else empty. agrees_with_ours by code (null while there is no answer). Where the first site's mark and the 2iim key both
 * exist and differ, nothing is chosen: clash is true and key is null.
 */
export function keyOf(p: Paper, q: ReadQuestion, kf: KeyFile, answer: unknown): { key: Key | null; clash: boolean } {
  const two = kf.keys.get(qid(p.year, p.slot, q.number)) ?? null, first = q.key;
  const by = (v: string): boolean | null => (typeof answer === "string" && answer ? agrees(answer, v) : null);
  if (two !== null && first !== null && !agrees(first, two)) return { key: null, clash: true };
  if (two !== null) return { key: { value: two, from: KEY_FROM_2IIM, official: false, agrees_with_ours: by(two) }, clash: false };
  if (first !== null) return { key: { value: first, from: KEY_FROM, official: false, agrees_with_ours: by(first) }, clash: false };
  return { key: { value: null, from: null, official: false, agrees_with_ours: null }, clash: false };
}
