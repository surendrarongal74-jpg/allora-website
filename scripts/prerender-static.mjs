// Prerender routes to static HTML for gh-pages / static hosting.
// Usage: node scripts/prerender-static.mjs <outDir>
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve(process.argv[2] || "dist/static");
const ORIGIN = "https://alloraagent.in";
const routes = [
  "/", "/try", "/more/", "/plugins/submit/", "/integrations/", "/terms/", "/privacy/",
  "/supporter/", "/priority-support/", "/docs/self-host/", "/docs/troubleshooting/", "/download/",
  "/free-ai-agent/", "/ai-agent-for-android/", "/manus-alternative/", "/ai-website-builder/", "/ai-app-builder/", "/free-upi-payment-gateway/", "/testers/",
];

const server = (await import(pathToFileURL(path.resolve("dist/server/server.js")).href)).default;
fs.rmSync(outDir, { recursive: true, force: true });
fs.cpSync("dist/client", outDir, { recursive: true });

async function render(p) {
  const res = await server.fetch(new Request(ORIGIN + p), {}, { waitUntil() {}, passThroughOnException() {} });
  return { status: res.status, html: await res.text() };
}
for (const r of routes) {
  const { status, html } = await render(r);
  if (status !== 200) throw new Error(`${r} -> ${status}`);
  const clean = r.replace(/^\/|\/$/g, "");
  const files = clean === "" ? ["index.html"] : [path.join(clean, "index.html")];
  if (clean === "try") files.push("try.html");
  for (const f of files) {
    fs.mkdirSync(path.dirname(path.join(outDir, f)), { recursive: true });
    fs.writeFileSync(path.join(outDir, f), html);
  }
  console.log("rendered", r, status, html.length);
}
// Existing deploys serve the home page as 404.html; keep that behaviour.
// Mark it noindex and drop the canonical so missing URLs never count as copies of the home page.
{
  const home = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
  const notFound = home
    .replace(/<link rel="canonical"[^>]*>/g, "")
    .replace(/<meta name="robots" content="[^"]*"\/?>/g, "")
    .replace("<head>", '<head><meta name="robots" content="noindex, follow"/>');
  fs.writeFileSync(path.join(outDir, "404.html"), notFound);
}
// GitHub Pages: custom domain + serve files as-is (robots.txt, sitemap.xml and the Search
// Console verification file come from public/).
fs.writeFileSync(path.join(outDir, "CNAME"), new URL(ORIGIN).hostname);
fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
for (const f of ["robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt", "googlef9e701bd5d974c1f.html"]) {
  if (!fs.existsSync(path.join(outDir, f))) throw new Error(`missing ${f} in static output`);
}
process.exit(0);
