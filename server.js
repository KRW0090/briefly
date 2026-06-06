import { existsSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const root = process.argv[2] === "dist" ? join(import.meta.dir, "dist") : import.meta.dir;
const port = Number(process.env.PORT || 4173);
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json",
};

Bun.serve({
  port,
  fetch(request) {
    const url = new URL(request.url);
    const relative = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
    const path = normalize(join(root, relative));

    if (!path.startsWith(root) || !existsSync(path)) {
      return new Response("Not found", { status: 404 });
    }

    return new Response(Bun.file(path), {
      headers: { "content-type": types[extname(path)] || "application/octet-stream" },
    });
  },
});

console.log(`Briefly running at http://localhost:${port}`);
