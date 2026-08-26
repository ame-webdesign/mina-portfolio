import { copyFile, cp, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const projectRoot = process.cwd();
const clientDir = path.join(projectRoot, "dist", "client");
const workerEntry = path.join(projectRoot, "dist", "server", "index.js");
const outDir = path.join(projectRoot, "out");

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

async function assetResponse(request) {
  const pathname = decodeURIComponent(new URL(request.url).pathname).replace(/^\/+/, "");
  const requestedPath = path.resolve(clientDir, pathname || "index.html");
  const relativePath = path.relative(clientDir, requestedPath);

  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    return new Response("Not found", { status: 404 });
  }

  try {
    const fileStat = await stat(requestedPath);
    if (!fileStat.isFile()) return new Response("Not found", { status: 404 });
    const body = await readFile(requestedPath);
    const contentType = contentTypes[path.extname(requestedPath).toLowerCase()] ?? "application/octet-stream";
    return new Response(body, { headers: { "content-type": contentType } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
await cp(clientDir, outDir, { recursive: true });

const { default: worker } = await import(pathToFileURL(workerEntry).href);
const pending = [];
const context = {
  waitUntil(promise) { pending.push(Promise.resolve(promise)); },
  passThroughOnException() {},
};
const routes = [
  { pathname: "/", output: "index.html", marker: "MINA AMENOMIYA" },
  { pathname: "/about", output: path.join("about", "index.html"), marker: "mina-kibune.webp" },
  { pathname: "/contact", output: path.join("contact", "index.html"), marker: "data-netlify=\"true\"" },
];

for (const route of routes) {
  const response = await worker.fetch(
    new Request(`https://netlify-static.local${route.pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: assetResponse } },
    context,
  );

  if (!response.ok) {
    throw new Error(`Static rendering failed for ${route.pathname} with status ${response.status}`);
  }

  const html = await response.text();
  if (!html.includes("<html") || !html.includes(route.marker)) {
    throw new Error(`Static rendering did not produce the expected HTML for ${route.pathname}`);
  }

  const outputPath = path.join(outDir, route.output);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, "utf8");
}
await Promise.allSettled(pending);

// Netlify uses this file to keep the generated asset headers from the build.
const headersSource = path.join(clientDir, "_headers");
try {
  await copyFile(headersSource, path.join(outDir, "_headers"));
} catch {}

console.log(`Netlify static export created: ${outDir}`);
