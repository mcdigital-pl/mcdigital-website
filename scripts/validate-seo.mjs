import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "out");
const siteUrl = "https://mcdigital.pl";

const errors = [];
const warnings = [];

const sitemap = await fs.readFile(path.join(outDir, "sitemap.xml"), "utf8");
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
  match[1].replace(siteUrl, "") || "/",
);

const decode = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const titles = new Map();
const descriptions = new Map();
const links = new Set();
const htmlByRoute = new Map();

function routeFile(route) {
  if (route === "/") return path.join(outDir, "index.html");
  return path.join(outDir, ...route.split("/").filter(Boolean), "index.html");
}

for (const route of routes) {
  let html;
  try {
    html = await fs.readFile(routeFile(route), "utf8");
  } catch {
    errors.push(`Missing prerendered file for ${route}`);
    continue;
  }
  htmlByRoute.set(route, html);

  const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1] ?? "");
  const description = decode(
    html.match(/<meta name="description" content="(.*?)"/)?.[1] ?? "",
  );
  const canonical = html.match(/<link rel="canonical" href="(.*?)"/)?.[1] ?? "";
  const robots = html.match(/<meta name="robots" content="(.*?)"/)?.[1] ?? "";
  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  const body = html.match(/<div id="root">([\s\S]*)<\/div>/)?.[1] ?? "";

  if (!title) errors.push(`${route}: missing title`);
  if (!description) errors.push(`${route}: missing description`);
  if (!canonical) errors.push(`${route}: missing canonical`);
  if (canonical !== `${siteUrl}${route}`) {
    errors.push(`${route}: canonical mismatch (${canonical})`);
  }
  if (robots !== "index, follow") errors.push(`${route}: robots is "${robots}"`);
  if (!body || body.length < 1500) errors.push(`${route}: body content looks empty`);
  if (h1Count !== 1) warnings.push(`${route}: ${h1Count} h1 elements found`);

  if (title) {
    if (titles.has(title)) errors.push(`${route}: duplicate title "${title}"`);
    titles.set(title, route);
  }
  if (description) {
    if (descriptions.has(description)) {
      errors.push(`${route}: duplicate description`);
    }
    descriptions.set(description, route);
  }

  const jsonLdBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  if (jsonLdBlocks.length === 0) errors.push(`${route}: no JSON-LD`);
  for (const [, block] of jsonLdBlocks) {
    try {
      JSON.parse(block);
    } catch (error) {
      errors.push(`${route}: invalid JSON-LD (${error.message})`);
    }
  }

  for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
    const href = decode(match[1]).split("#")[0];
    if (!href || href.startsWith("/assets/") || href === "/") continue;
    if (/\.(svg|png|jpe?g|webp|avif|ico|txt|xml)$/.test(href)) continue;
    links.add(href);
  }
}

for (const link of [...links].sort()) {
  try {
    await fs.access(routeFile(link));
  } catch {
    errors.push(`Internal link points to missing page: ${link}`);
  }
}

const home = htmlByRoute.get("/") ?? "";
if (home.includes("/vite.svg")) errors.push("Home HTML still references /vite.svg");
if (!home.includes('lang="pl"')) errors.push("Home HTML is missing lang=\"pl\"");

for (const asset of [
  "robots.txt",
  "sitemap.xml",
  "favicon.svg",
  "favicon.ico",
  "images/og-mcdigital.jpg",
  "404.html",
]) {
  try {
    await fs.access(path.join(outDir, asset));
  } catch {
    errors.push(`Missing asset: ${asset}`);
  }
}

try {
  const notFoundPage = await fs.readFile(path.join(outDir, "404.html"), "utf8");
  if (!notFoundPage.includes('content="noindex, follow"')) {
    errors.push("404.html is missing noindex robots directive");
  }
} catch {
  errors.push("Could not read 404.html");
}

const robotsTxt = await fs.readFile(path.join(outDir, "robots.txt"), "utf8");
if (!robotsTxt.includes(`${siteUrl}/sitemap.xml`)) {
  errors.push("robots.txt does not reference the sitemap");
}

console.log(`Checked ${routes.length} prerendered routes.`);
for (const warning of warnings) console.log(`WARN  ${warning}`);
for (const error of errors) console.log(`ERROR ${error}`);

if (errors.length > 0) {
  console.log(`\nSEO validation failed with ${errors.length} error(s).`);
  process.exitCode = 1;
} else {
  console.log("\nSEO validation passed.");
}
