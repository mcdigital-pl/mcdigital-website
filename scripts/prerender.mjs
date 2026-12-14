import { build } from "vite";
import { pathToFileURL } from "node:url";
import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "out");
const ssrOutDir = path.join(root, "node_modules", ".prerender");
const templatePath = path.join(outDir, "index.html");

const SITE_URL = "https://mcdigital.pl";
const SEO_START = "<!--seo:start-->";
const SEO_END = "<!--seo:end-->";

function routeToFile(route) {
  if (route === "/") return path.join(outDir, "index.html");
  return path.join(outDir, ...route.split("/").filter(Boolean), "index.html");
}

async function findServerEntry() {
  const entries = await fs.readdir(ssrOutDir);
  const candidate =
    entries.find((file) => file === "entry-server.js") ??
    entries.find((file) => file.endsWith(".js") && !file.startsWith("chunk"));
  if (!candidate) {
    throw new Error(`SSR entry not found in ${ssrOutDir}`);
  }
  return path.join(ssrOutDir, candidate);
}

async function run() {
  console.log("\n[prerender] 1/3 Building client bundle...");
  await build({ logLevel: "warn" });

  console.log("[prerender] 2/3 Building SSR bundle...");
  await build({
    logLevel: "warn",
    build: {
      ssr: "src/entry-server.tsx",
      outDir: ssrOutDir,
      emptyOutDir: true,
      minify: false,
      sourcemap: false,
      rollupOptions: {
        output: { entryFileNames: "entry-server.js" },
      },
    },
  });

  const serverEntry = await findServerEntry();
  const mod = await import(
    `${pathToFileURL(serverEntry).href}?t=${Date.now()}`
  );

  if (typeof mod.render !== "function" || typeof mod.getPublicRoutes !== "function") {
    throw new Error("SSR bundle must export render() and getPublicRoutes()");
  }

  const template = await fs.readFile(templatePath, "utf8");
  if (!template.includes(SEO_START) || !template.includes(SEO_END)) {
    throw new Error("SEO markers are missing from the built index.html template");
  }

  const routes = mod.getPublicRoutes();
  const titles = new Map();

  console.log(`[prerender] 3/3 Rendering ${routes.length} routes...`);

  for (const route of routes) {
    const { html, head } = mod.render(route);
    if (!html || html.length < 200) {
      throw new Error(`Rendered HTML for ${route} looks empty`);
    }

    const titleMatch = head.match(/<title>(.*?)<\/title>/);
    if (!titleMatch) {
      throw new Error(`Missing title for ${route}`);
    }
    const title = titleMatch[1];
    if (titles.has(title)) {
      throw new Error(
        `Duplicate title "${title}" for ${route} (already used by ${titles.get(title)})`,
      );
    }
    titles.set(title, route);

    let page = template.replace(
      new RegExp(`${SEO_START}[\\s\\S]*?${SEO_END}`),
      () => `${SEO_START}\n    ${head}\n    ${SEO_END}`,
    );

    page = page.replace(/<div id="root"><\/div>/, () => `<div id="root">${html}</div>`);

    const file = routeToFile(route);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, page, "utf8");
    console.log(`  ✓ ${route}`);
  }

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map(
      (route) =>
        `  <url>\n    <loc>${SITE_URL}${route === "/" ? "/" : `${route}/`}</loc>\n  </url>`,
    ),
    "</urlset>",
    "",
  ].join("\n");

  await fs.writeFile(path.join(outDir, "sitemap.xml"), sitemap, "utf8");
  console.log(`[prerender] Wrote sitemap.xml with ${routes.length} URLs`);

  const notFound = mod.render("/404");
  let notFoundPage = template.replace(
    new RegExp(`${SEO_START}[\\s\\S]*?${SEO_END}`),
    () => `${SEO_START}\n    ${notFound.head}\n    ${SEO_END}`,
  );
  notFoundPage = notFoundPage.replace(
    /<div id="root"><\/div>/,
    () => `<div id="root">${notFound.html}</div>`,
  );
  await fs.writeFile(path.join(outDir, "404.html"), notFoundPage, "utf8");
  console.log("[prerender] Wrote noindex 404.html");

  const required = ["robots.txt", "sitemap.xml", "index.html", "favicon.svg", "favicon.ico"];
  for (const file of required) {
    await fs.access(path.join(outDir, file));
  }
  console.log("[prerender] Done.\n");
}

run().catch((error) => {
  console.error("[prerender] Failed:", error);
  process.exitCode = 1;
});
