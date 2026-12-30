// Shows the app at http://localhost:4600 (or PORT).
import http from "node:http"; import { readFile } from "node:fs/promises"; import { extname } from "node:path";
const type = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png" }, port = process.env.PORT || 4600;
http.createServer(async (q, r) => {
  const p = new URL(q.url, "http://x").pathname; if (p.includes("..") || p.includes("/.")) return r.writeHead(404).end();
  try { const b = await readFile("." + (p === "/" ? "/index.html" : p)); r.writeHead(200, { "content-type": type[extname(p)] || "text/html" }).end(b); } catch { r.writeHead(404).end("Not found"); }
}).listen(port, "127.0.0.1", () => console.log(`Team Tasks is at http://localhost:${port}`));
