/**
 * A site's robots.txt, read the way RFC 9309 says (note 0134b). The group for our product token if there is one, else the group for
 * `*`; within it the longest rule that matches the path (with its query) wins, and on a tie Allow wins. `*` is any run of characters,
 * `$` the end. No rule that matches: allowed. A Crawl-delay in our group is kept, so the run can wait longer than its own setting.
 */
export interface Robots { rules: { allow: boolean; pattern: string }[]; crawlDelaySeconds: number | null }

/** Nothing disallowed (robots.txt answered 404 or another 4xx but a refusal: RFC 9309, 2.3.1.3). */
export const OPEN: Robots = { rules: [], crawlDelaySeconds: null };

export function parseRobots(text: string, productToken: string): Robots {
  const me = productToken.toLowerCase();
  type Group = { agents: string[]; rules: Robots["rules"]; delay: number | null };
  const groups: Group[] = [];
  let cur: Group | null = null, lastWasAgent = false;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, "").trim();
    const m = /^([A-Za-z-]+)\s*:\s*(.*)$/.exec(line);
    if (!m) continue;
    const key = m[1].toLowerCase(), value = m[2].trim();
    if (key === "user-agent") {
      if (!cur || !lastWasAgent) { cur = { agents: [], rules: [], delay: null }; groups.push(cur); }
      cur.agents.push(value.toLowerCase()); lastWasAgent = true; continue;
    }
    lastWasAgent = false;
    if (!cur) continue;
    if (key === "allow" || key === "disallow") { if (value) cur.rules.push({ allow: key === "allow", pattern: value }); }
    else if (key === "crawl-delay") { const n = Number(value); if (Number.isFinite(n) && n >= 0) cur.delay = n; }
  }
  const mine = groups.filter((g) => g.agents.some((a) => a !== "*" && me.startsWith(a)));
  const chosen = mine.length ? mine : groups.filter((g) => g.agents.includes("*"));
  const delays = chosen.map((g) => g.delay).filter((d): d is number => d !== null);
  return { rules: chosen.flatMap((g) => g.rules), crawlDelaySeconds: delays.length ? Math.max(...delays) : null };
}

const matcher = (pattern: string): RegExp => {
  const end = pattern.endsWith("$"), body = end ? pattern.slice(0, -1) : pattern;
  return new RegExp("^" + body.split("*").map((p) => p.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*") + (end ? "$" : ""));
};

/** May this path (with its query) be fetched? */
export function allowed(robots: Robots, pathAndQuery: string): boolean {
  let best: { allow: boolean; length: number } | null = null;
  for (const r of robots.rules) {
    if (!matcher(r.pattern).test(pathAndQuery)) continue;
    const length = r.pattern.length;
    if (!best || length > best.length || (length === best.length && r.allow)) best = { allow: r.allow, length };
  }
  return best ? best.allow : true;
}
