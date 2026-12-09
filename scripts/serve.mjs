/**
 * Local static server that mimics Cloudflare Pages: gzip + brotli, immutable
 * assets, no-cache HTML. Used for Lighthouse runs before deploy.
 *   node scripts/serve.mjs [port]
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync, brotliCompressSync } from "node:zlib";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "out");
const port = Number(process.argv[2] || 4322);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".ics": "text/calendar",
};
const COMPRESSIBLE = new Set([".html", ".js", ".css", ".json", ".xml", ".txt", ".svg"]);

async function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]);
  const candidates = clean.endsWith("/")
    ? [join(root, clean, "index.html")]
    : [join(root, clean), join(root, clean + ".html"), join(root, clean, "index.html")];
  for (const c of candidates) {
    try {
      const s = await stat(c);
      if (s.isFile()) return { file: c, size: s.size };
    } catch {}
  }
  return null;
}

createServer(async (req, res) => {
  let found = await resolveFile(req.url || "/");
  let status = 200;
  if (!found) {
    found = await resolveFile("/404.html");
    status = 404;
  }
  if (!found) {
    res.writeHead(404).end("not found");
    return;
  }
  const ext = extname(found.file);
  const body = await readFile(found.file);
  const headers = {
    "content-type": TYPES[ext] || "application/octet-stream",
    "x-content-type-options": "nosniff",
    vary: "accept-encoding",
  };
  if (found.file.includes("/_next/static/")) {
    headers["cache-control"] = "public, max-age=31536000, immutable";
  } else {
    headers["cache-control"] = "public, max-age=0, must-revalidate";
  }

  const accept = String(req.headers["accept-encoding"] || "");
  let payload = body;
  if (COMPRESSIBLE.has(ext) && body.length > 512) {
    if (accept.includes("br")) {
      payload = brotliCompressSync(body);
      headers["content-encoding"] = "br";
    } else if (accept.includes("gzip")) {
      payload = gzipSync(body, { level: 9 });
      headers["content-encoding"] = "gzip";
    }
  }
  headers["content-length"] = String(payload.length);
  res.writeHead(status, headers);
  res.end(payload);
}).listen(port, "127.0.0.1", () => console.log(`serving out/ on http://127.0.0.1:${port}`));
