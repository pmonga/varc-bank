/**
 * One paper's page read into its questions, by the paths a source names in config/pastpapers.json (note 0134b). Only these are read:
 * the question, its number, its text, its choices, the typed-answer box, the key the page marks, the passage it belongs to, the
 * section it is in, and the addresses of its pictures. Nothing else on the page is read: not the site's solution, explanation, video,
 * hints, or its own words around the question. A path is a CSS selector; `selector@attr` reads an attribute, `@attr` one of the node
 * itself.
 */
import { parse, type HTMLElement } from "node-html-parser";

export interface ReadPaths {
  /** Each question's node. */ question: string;
  /** Its number on the paper, from the question's node. */ number: string;
  /** Its text, inside the question's node. */ text: string;
  /** Each choice, inside the question's node; `choice_id` and `choice_text` inside a choice. */ choice: string; choice_id: string; choice_text: string;
  /** The box for a typed answer, inside the question's node. */ typed: string;
  /** The key, where the page marks it, inside the question's node. */ key: string;
  /** A passage, or a set's shared words: it belongs to the questions after it, up to the next. */ passage: string;
  /** Each section's block in the page's own list of questions; `section_label` and `section_numbers` inside a block. */ section: string; section_label: string; section_numbers: string;
  /** A picture inside a text, a choice or a passage: its address. */ picture: string;
}
/** What a page asks that is not open to us: a mark on the page (a sign-in form, a pay wall). */
export interface Gate { marks: string[] }

export interface Choice { id: string; text: string; html: string; pictures: string[] }
export interface ReadQuestion {
  number: number; sectionLabel: string | null; kind: "choices" | "typed" | null;
  text: string; html: string; pictures: string[]; choices: Choice[]; key: string | null; passage: number | null;
}
export interface ReadPassage { index: number; text: string; html: string; pictures: string[] }
export interface ReadPage { questions: ReadQuestion[]; passages: ReadPassage[]; gated: boolean }

const split = (path: string): [string, string | null] => {
  const at = path.lastIndexOf("@");
  return at < 0 ? [path, null] : [path.slice(0, at), path.slice(at + 1)];
};
/** Each value a path finds inside `root`: an attribute's, or a node's. */
const all = (root: HTMLElement, path: string): (HTMLElement | string)[] => {
  const [sel, attr] = split(path);
  const nodes = sel ? root.querySelectorAll(sel) : [root];
  return attr ? nodes.map((n) => n.getAttribute(attr)).filter((v): v is string => v !== undefined && v !== "") : nodes;
};
const one = (root: HTMLElement, path: string): HTMLElement | string | null => all(root, path)[0] ?? null;
const str = (v: HTMLElement | string | null): string | null => v === null ? null : typeof v === "string" ? v : v.text.trim();
const pics = (n: HTMLElement | null, path: string): string[] => n ? all(n, path).map((v) => typeof v === "string" ? v : "").filter(Boolean) : [];

export function readPage(html: string, p: ReadPaths, gate: Gate): ReadPage {
  const d = parse(html);
  const gated = gate.marks.some((m) => d.querySelector(m) !== null);
  const sectionOf = new Map<number, string>();
  for (const block of d.querySelectorAll(p.section)) {
    const label = str(one(block, p.section_label));
    if (!label) continue;
    for (const n of all(block, p.section_numbers)) {
      const num = Number(str(n));
      if (Number.isInteger(num) && !sectionOf.has(num)) sectionOf.set(num, label);
    }
  }
  const questions: ReadQuestion[] = [], passages: ReadPassage[] = [];
  const qSel = split(p.question)[0], pSel = split(p.passage)[0];
  const passageNodes = new Set(d.querySelectorAll(pSel));
  for (const n of d.querySelectorAll(`${qSel}, ${pSel}`)) {
    if (passageNodes.has(n)) {
      passages.push({ index: passages.length + 1, text: n.text.trim(), html: n.innerHTML, pictures: pics(n, p.picture) });
      continue;
    }
    const number = Number(str(one(n, p.number)));
    const textNode = one(n, p.text);
    const t = typeof textNode === "string" || textNode === null ? null : textNode;
    const choices: Choice[] = all(n, p.choice).filter((c): c is HTMLElement => typeof c !== "string").map((c) => {
      const body = one(c, p.choice_text), b = typeof body === "string" || body === null ? null : body;
      return { id: str(one(c, p.choice_id)) ?? "", text: b?.text.trim() ?? "", html: b?.innerHTML ?? "", pictures: pics(b, p.picture) };
    });
    const typed = all(n, p.typed).length > 0;
    questions.push({
      number: Number.isInteger(number) ? number : NaN, sectionLabel: sectionOf.get(number) ?? null,
      kind: choices.length ? "choices" : typed ? "typed" : null,
      text: t?.text.trim() ?? "", html: t?.innerHTML ?? "", pictures: pics(t, p.picture), choices,
      key: str(one(n, p.key)), passage: passages.length ? passages.length : null,
    });
  }
  return { questions, passages, gated };
}
