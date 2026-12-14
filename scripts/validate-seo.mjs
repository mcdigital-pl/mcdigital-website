import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "out");
const siteUrl = "https://mcdigital.pl";
const ogImageUrl = `${siteUrl}/images/og-mcdigital.jpg`;

const errors = [];
const warnings = [];

const fail = (message) => errors.push(message);
const warn = (message) => warnings.push(message);

const decode = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const normalizePath = (value) => {
  const [clean] = value.split(/[?#]/);
  if (!clean || clean === "/") return "/";
  const withSlash = clean.startsWith("/") ? clean : `/${clean}`;
  return withSlash.replace(/\/+$/, "") || "/";
};

const routeFile = (route) => {
  const normalized = normalizePath(route);
  if (normalized === "/") return path.join(outDir, "index.html");
  return path.join(outDir, ...normalized.split("/").filter(Boolean), "index.html");
};

const readFileIfExists = async (file) => {
  try {
    return await fs.readFile(file, "utf8");
  } catch {
    return null;
  }
};

const countMatches = (html, pattern) => (html.match(pattern) ?? []).length;

const getMeta = (html, attribute, key) => {
  const pattern = new RegExp(
    `<meta ${attribute}="${key}" content="([^"]*)"`,
    "g",
  );
  return [...html.matchAll(pattern)].map((match) => decode(match[1]));
};

const getCanonical = (html) => {
  const matches = [...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)];
  return matches.map((match) => decode(match[1]));
};

const getTitle = (html) => {
  const matches = [...html.matchAll(/<title>([\s\S]*?)<\/title>/g)];
  return matches.map((match) => decode(match[1]));
};

const getImages = (html) =>
  [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);

const getJsonLd = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(
    (match) => match[1],
  );

const sitemapXml = await readFileIfExists(path.join(outDir, "sitemap.xml"));
if (!sitemapXml) {
  console.error("ERROR out/sitemap.xml is missing. Run npm run build first.");
  process.exit(1);
}

if (!sitemapXml.trimStart().startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
  fail("sitemap.xml is missing the XML declaration");
}
if (!sitemapXml.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"')) {
  fail("sitemap.xml is missing the sitemap namespace");
}
if (!sitemapXml.trimEnd().endsWith("</urlset>")) {
  fail("sitemap.xml is not closed with </urlset>");
}
if (/<lastmod>/.test(sitemapXml)) {
  warn("sitemap.xml contains lastmod values without a verified modification date");
}

const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
  decode(match[1]),
);

if (locs.length === 0) fail("sitemap.xml contains no URLs");

const seenLocs = new Set();
for (const loc of locs) {
  if (seenLocs.has(loc)) fail(`sitemap.xml contains duplicate URL ${loc}`);
  seenLocs.add(loc);

  if (!loc.startsWith(`${siteUrl}/`)) {
    fail(`sitemap.xml URL is not on the canonical domain: ${loc}`);
  }
  if (loc.includes("www.")) fail(`sitemap.xml URL uses www: ${loc}`);
  if (/[?#]/.test(loc)) fail(`sitemap.xml URL contains query/hash: ${loc}`);

  const route = loc.replace(siteUrl, "") || "/";
  if (route !== "/" && !route.endsWith("/")) {
    fail(`sitemap.xml URL must use a trailing slash: ${loc}`);
  }
  if (/^\/404\/?$/.test(route)) fail(`sitemap.xml contains a 404 page: ${loc}`);
}

if (!seenLocs.has(`${siteUrl}/`)) fail("sitemap.xml does not include the homepage");

const routes = locs.map((loc) => normalizePath(loc.replace(siteUrl, "") || "/"));

const titles = new Map();
const descriptions = new Map();
const canonicals = new Map();
const htmlByRoute = new Map();

const allowedSchemaTypes = new Set([
  "Organization",
  "WebSite",
  "Service",
  "BreadcrumbList",
  "ListItem",
  "Person",
  "Country",
]);

for (const route of routes) {
  const file = routeFile(route);
  const html = await readFileIfExists(file);
  if (!html) {
    fail(`${route}: missing prerendered file`);
    continue;
  }
  htmlByRoute.set(route, html);

  if (html.includes("/vite.svg")) fail(`${route}: references /vite.svg`);
  if (!html.includes('<html lang="pl"')) fail(`${route}: missing lang="pl"`);
  if (!/<meta charset="UTF-8"/i.test(html)) fail(`${route}: missing charset`);
  if (!/<meta name="viewport"/.test(html)) fail(`${route}: missing viewport`);
  if (!/<link rel="icon"/.test(html)) fail(`${route}: missing favicon link`);

  const pageTitles = getTitle(html);
  if (pageTitles.length !== 1) fail(`${route}: expected 1 <title>, found ${pageTitles.length}`);
  const title = pageTitles[0] ?? "";

  const metaDescriptions = getMeta(html, "name", "description");
  if (metaDescriptions.length !== 1) {
    fail(`${route}: expected 1 meta description, found ${metaDescriptions.length}`);
  }
  const description = metaDescriptions[0] ?? "";

  const robots = getMeta(html, "name", "robots");
  if (robots.length !== 1) fail(`${route}: expected 1 robots meta, found ${robots.length}`);
  if (robots[0] !== "index, follow") fail(`${route}: robots is "${robots[0]}"`);

  const canonicalTags = getCanonical(html);
  if (canonicalTags.length !== 1) {
    fail(`${route}: expected 1 canonical, found ${canonicalTags.length}`);
  }
  const canonical = canonicalTags[0] ?? "";
  const expectedCanonical = `${siteUrl}${route === "/" ? "/" : `${route}/`}`;
  if (canonical !== expectedCanonical) {
    fail(`${route}: canonical mismatch (${canonical}, expected ${expectedCanonical})`);
  }

  if (title) {
    if (titles.has(title)) fail(`${route}: duplicate title (${titles.get(title)})`);
    titles.set(title, route);
  }
  if (description) {
    if (descriptions.has(description)) {
      fail(`${route}: duplicate description (${descriptions.get(description)})`);
    }
    descriptions.set(description, route);
  }
  if (canonical) {
    if (canonicals.has(canonical)) {
      fail(`${route}: duplicate canonical (${canonicals.get(canonical)})`);
    }
    canonicals.set(canonical, route);
  }

  if (title.length < 20 || title.length > 65) {
    warn(`${route}: title length ${title.length} is outside 20-65 characters`);
  }
  if (description.length < 70 || description.length > 165) {
    warn(`${route}: description length ${description.length} is outside 70-165 characters`);
  }

  const ogTitle = getMeta(html, "property", "og:title");
  const ogDescription = getMeta(html, "property", "og:description");
  const ogUrl = getMeta(html, "property", "og:url");
  const ogImage = getMeta(html, "property", "og:image");
  const ogImageWidth = getMeta(html, "property", "og:image:width");
  const ogImageHeight = getMeta(html, "property", "og:image:height");
  const ogLocale = getMeta(html, "property", "og:locale");
  const ogSiteName = getMeta(html, "property", "og:site_name");
  const ogType = getMeta(html, "property", "og:type");

  if (ogType.length !== 1) fail(`${route}: expected 1 og:type, found ${ogType.length}`);
  if (ogLocale[0] !== "pl_PL") fail(`${route}: og:locale must be pl_PL`);
  if (ogSiteName[0] !== "MCDigital") fail(`${route}: og:site_name must be MCDigital`);
  if (ogTitle.length !== 1 || ogTitle[0] !== title) fail(`${route}: og:title mismatch`);
  if (ogDescription.length !== 1 || ogDescription[0] !== description) {
    fail(`${route}: og:description mismatch`);
  }
  if (ogUrl.length !== 1 || ogUrl[0] !== canonical) fail(`${route}: og:url mismatch`);
  if (ogImage.length !== 1 || ogImage[0] !== ogImageUrl) fail(`${route}: og:image mismatch`);
  if (ogImageWidth[0] !== "1200") fail(`${route}: og:image:width must be 1200`);
  if (ogImageHeight[0] !== "630") fail(`${route}: og:image:height must be 630`);

  const twitterCard = getMeta(html, "name", "twitter:card");
  const twitterTitle = getMeta(html, "name", "twitter:title");
  const twitterDescription = getMeta(html, "name", "twitter:description");
  const twitterImage = getMeta(html, "name", "twitter:image");

  if (twitterCard.length !== 1 || twitterCard[0] !== "summary_large_image") {
    fail(`${route}: twitter:card must be summary_large_image`);
  }
  if (twitterTitle.length !== 1 || twitterTitle[0] !== title) {
    fail(`${route}: twitter:title mismatch`);
  }
  if (twitterDescription.length !== 1 || twitterDescription[0] !== description) {
    fail(`${route}: twitter:description mismatch`);
  }
  if (twitterImage.length !== 1 || twitterImage[0] !== ogImageUrl) {
    fail(`${route}: twitter:image mismatch`);
  }

  const h1Count = countMatches(html, /<h1[\s>]/g);
  if (h1Count === 0) fail(`${route}: missing h1`);
  if (h1Count > 1) warn(`${route}: ${h1Count} h1 elements found`);
  if (!/<main[\s>]/.test(html)) warn(`${route}: no <main> landmark`);

  for (const image of getImages(html)) {
    if (!/\balt=/.test(image)) {
      warn(`${route}: content image without alt attribute`);
    }
    const src = image.match(/\bsrc="([^"]*)"/)?.[1] ?? "";
    if (src.startsWith("/")) {
      const assetFile = path.join(outDir, ...src.split("?")[0].split("/").filter(Boolean));
      if (!(await fs.access(assetFile).then(() => true).catch(() => false))) {
        fail(`${route}: local image is missing (${src})`);
      }
    }
  }

  const scripts = getJsonLd(html);
  if (scripts.length === 0) fail(`${route}: no JSON-LD blocks`);

  const types = [];
  const schemaById = new Map();
  for (const block of scripts) {
    let schema;
    try {
      schema = JSON.parse(block);
    } catch (error) {
      fail(`${route}: invalid JSON-LD (${error.message})`);
      continue;
    }
    if (schema["@context"] !== "https://schema.org") {
      fail(`${route}: JSON-LD @context must be https://schema.org`);
    }
    const type = schema["@type"];
    if (!allowedSchemaTypes.has(type)) {
      fail(`${route}: unexpected JSON-LD type "${type}"`);
    }
    types.push(type);
    if (schema["@id"]) {
      if (!String(schema["@id"]).startsWith(`${siteUrl}/`) && !String(schema["@id"]).startsWith(siteUrl)) {
        fail(`${route}: JSON-LD @id is not absolute (${schema["@id"]})`);
      }
      schemaById.set(schema["@id"], schema);
    }
  }

  const organization = [...schemaById.values()].find((schema) => schema["@type"] === "Organization");
  const website = [...schemaById.values()].find((schema) => schema["@type"] === "WebSite");

  if (!organization) fail(`${route}: missing Organization JSON-LD`);
  if (!website) fail(`${route}: missing WebSite JSON-LD`);

  if (organization) {
    if (!organization.name || !organization.url) {
      fail(`${route}: Organization requires name and url`);
    }
    if (website) {
      const publisherId = website.publisher?.["@id"];
      const organizationId = organization["@id"];
      if (!publisherId || publisherId !== organizationId) {
        fail(`${route}: WebSite publisher must reference Organization @id`);
      }
    }
  }

  if (route.startsWith("/uslugi/strony-internetowe-")) {
    const service = [...schemaById.values()].find((schema) => schema["@type"] === "Service");
    if (!service) fail(`${route}: missing Service JSON-LD`);
    else if (!service.name || !service.provider?.["@id"]) {
      fail(`${route}: Service requires name and provider @id`);
    }
  }

  if (route !== "/") {
    const breadcrumb = [...schemaById.values()].find(
      (schema) => schema["@type"] === "BreadcrumbList",
    );
    if (!breadcrumb) {
      fail(`${route}: missing BreadcrumbList JSON-LD`);
    } else {
      const items = breadcrumb.itemListElement ?? [];
      if (items.length < 2) fail(`${route}: BreadcrumbList needs at least 2 items`);
      items.forEach((item, index) => {
        if (item.position !== index + 1) {
          fail(`${route}: BreadcrumbList positions must be sequential`);
        }
        if (!item.name || !String(item.item).startsWith(`${siteUrl}/`)) {
          fail(`${route}: BreadcrumbList item ${index + 1} is invalid`);
        }
      });
    }
  }

  for (const match of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const raw = decode(match[1]);
    const clean = raw.split(/[?#]/)[0];
    if (!clean || clean === "/") continue;
    const assetFile = path.join(outDir, ...clean.split("/").filter(Boolean));
    const isPageLink = !/\.[a-z0-9]+$/i.test(clean);
    if (isPageLink) {
      if (!(await fs.access(routeFile(clean)).then(() => true).catch(() => false))) {
        fail(`${route}: internal link points to a missing page (${raw})`);
      }
    } else if (!(await fs.access(assetFile).then(() => true).catch(() => false))) {
      fail(`${route}: local resource is missing (${raw})`);
    }
  }
}

for (const route of locs.map((loc) => loc.replace(siteUrl, "") || "/")) {
  const html = htmlByRoute.get(route);
  if (!html) continue;
  const robots = getMeta(html, "name", "robots")[0];
  if (robots !== "index, follow") fail(`${route}: sitemap URL is not indexable`);
}

const notFoundHtml = await readFileIfExists(path.join(outDir, "404.html"));
if (!notFoundHtml) {
  fail("404.html is missing");
} else {
  if (!notFoundHtml.includes('content="noindex, follow"')) {
    fail("404.html must contain a noindex robots directive");
  }
  if (getCanonical(notFoundHtml).length > 0) {
    fail("404.html must not declare a canonical URL");
  }
  if (getMeta(notFoundHtml, "property", "og:url").length > 0) {
    fail("404.html must not declare og:url");
  }
  if (getTitle(notFoundHtml).length !== 1) fail("404.html must contain exactly one title");
  if (!/<h1[\s>]/.test(notFoundHtml)) fail("404.html must contain an h1");
}

const robotsTxt = await readFileIfExists(path.join(outDir, "robots.txt"));
if (!robotsTxt) {
  fail("robots.txt is missing");
} else {
  if (!/User-agent:\s*\*/i.test(robotsTxt)) fail("robots.txt is missing User-agent: *");
  if (!/Allow:\s*\//i.test(robotsTxt)) fail("robots.txt is missing Allow: /");
  if (/Disallow:\s*\/\s*$/im.test(robotsTxt)) fail("robots.txt blocks the whole site");
  if (/Disallow:\s*\/(assets|_next|static)/i.test(robotsTxt)) {
    fail("robots.txt blocks CSS/JS assets");
  }
  if (!robotsTxt.includes(`${siteUrl}/sitemap.xml`)) {
    fail("robots.txt does not reference the sitemap");
  }
}

for (const asset of ["favicon.svg", "images/og-mcdigital.jpg"]) {
  const assetFile = path.join(outDir, asset);
  const exists = await fs.stat(assetFile).then((stat) => stat.size > 0).catch(() => false);
  if (!exists) fail(`Missing or empty asset: ${asset}`);
}

const sourceIndex = await readFileIfExists(path.join(root, "index.html"));
if (sourceIndex?.includes("/vite.svg")) fail("index.html still references /vite.svg");

console.log(`Checked ${routes.length} prerendered routes from sitemap.xml.`);
for (const warning of warnings) console.log(`WARN  ${warning}`);
for (const error of errors) console.log(`ERROR ${error}`);

if (errors.length > 0) {
  console.log(`\nSEO validation failed with ${errors.length} error(s).`);
  process.exitCode = 1;
} else {
  console.log(
    `\nSEO validation passed${warnings.length ? ` with ${warnings.length} warning(s)` : ""}.`,
  );
}
