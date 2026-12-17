/**
 * A made-up site for tests/pastpapers.test.ts (note 0134b), started by the test as a process group of its own and stopped by its
 * saved id. `node --import tsx tests/pastpapers_site.ts <folder>`: it serves what <folder>/routes.json says (read again at each
 * request, so a test can change it between runs: path with query → status, type, headers, a file in the folder or words), answers 404
 * to the rest, notes each request in <folder>/requests.jsonl (path, user agent, cookie), and prints its port.
 */
import { appendFileSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { join } from "node:path";

interface Route { status?: number; type?: string; headers?: Record<string, string>; file?: string; body?: string }
const folder = process.argv[2];
const server = createServer((req, res) => {
  const path = req.url ?? "/";
  appendFileSync(join(folder, "requests.jsonl"), JSON.stringify({ path, agent: req.headers["user-agent"] ?? null, cookie: req.headers.cookie ?? null }) + "\n");
  const routes = JSON.parse(readFileSync(join(folder, "routes.json"), "utf8")) as Record<string, Route>;
  const r = routes[path];
  if (!r) { res.writeHead(404, { "content-type": "text/plain" }); res.end("not here"); return; }
  const body = r.file ? readFileSync(join(folder, r.file)) : Buffer.from(r.body ?? "");
  res.writeHead(r.status ?? 200, { "content-type": r.type ?? "text/html; charset=utf-8", "set-cookie": "sessionid=made-up", ...(r.headers ?? {}) });
  res.end(body);
});
server.listen(0, "127.0.0.1", () => {
  const a = server.address();
  process.stdout.write(`${typeof a === "object" && a ? a.port : 0}\n`);
});
process.on("SIGTERM", () => server.close(() => process.exit(0)));
