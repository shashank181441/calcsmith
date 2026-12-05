// Tiny static server for local preview: npm run dev → http://localhost:8080
import { createServer } from "http";
import { readFileSync, existsSync, statSync } from "fs";
import { dirname, extname, join, resolve } from "path";
import { fileURLToPath, pathToFileURL } from "url";

const DIST = join(dirname(fileURLToPath(import.meta.url)), "dist");
const PORT = process.env.PORT ? Number(process.env.PORT) : 8080;
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".xml": "application/xml", ".txt": "text/plain", ".svg": "image/svg+xml", ".png": "image/png" };

export function createDevServer() {
  return createServer((req, res) => {
    let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let file = join(DIST, path);
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!existsSync(file)) {
      const notFound = join(DIST, "404.html");
      if (!existsSync(notFound)) { res.writeHead(404); res.end("Not found"); return; }
      res.writeHead(404, { "content-type": "text/html" });
      res.end(readFileSync(notFound));
      return;
    }
    res.writeHead(200, { "content-type": MIME[extname(file)] || "application/octet-stream" });
    res.end(readFileSync(file));
  });
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  createDevServer().listen(PORT, () => console.log(`CalcSmith dev server → http://localhost:${PORT}`));
}
