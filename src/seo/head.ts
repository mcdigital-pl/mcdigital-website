import {
  DEFAULT_OG_IMAGE,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  getJsonLd,
  type PageSeo,
} from "./config";

const OG_IMAGE_ALT = "MCDigital — strony internetowe dla firm";

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function serializeJsonLd(schema: Record<string, unknown>): string {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export function renderSeoHead(seo: PageSeo): string {
  const canonical = absoluteUrl(seo.path);
  const ogImage = `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  const robots = seo.noindex ? "noindex, follow" : "index, follow";
  const schemas = getJsonLd(seo);

  const lines = [
    `<title>${escapeAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    ...(seo.noindex
      ? []
      : [`<link rel="canonical" href="${escapeAttr(canonical)}" />`]),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pl_PL" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
    ...(seo.noindex
      ? []
      : [`<meta property="og:url" content="${escapeAttr(canonical)}" />`]),
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(OG_IMAGE_ALT)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${escapeAttr(OG_IMAGE_ALT)}" />`,
    ...schemas.map(
      (schema) =>
        `<script type="application/ld+json" data-seo-jsonld>${serializeJsonLd(schema)}</script>`,
    ),
  ];

  return lines.join("\n    ");
}

function upsertMeta(
  selector: string,
  attributeName: string,
  attributeValue: string,
  content: string,
) {
  let element = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attributeName, attributeValue);
    element.setAttribute("data-seo-managed", "true");
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

export function applySeoToDocument(seo: PageSeo): void {
  if (typeof document === "undefined") return;

  const canonical = absoluteUrl(seo.path);
  const ogImage = `${SITE_URL}${DEFAULT_OG_IMAGE}`;

  document.title = seo.title;
  upsertMeta('meta[name="description"]', "name", "description", seo.description);
  upsertMeta(
    'meta[name="robots"]',
    "name",
    "robots",
    seo.noindex ? "noindex, follow" : "index, follow",
  );

  let link = document.head.querySelector(
    'link[rel="canonical"]',
  ) as HTMLLinkElement | null;
  if (seo.noindex) {
    link?.remove();
  } else {
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonical);
  }

  upsertMeta('meta[property="og:type"]', "property", "og:type", "website");
  upsertMeta('meta[property="og:locale"]', "property", "og:locale", "pl_PL");
  upsertMeta('meta[property="og:site_name"]', "property", "og:site_name", SITE_NAME);
  upsertMeta('meta[property="og:title"]', "property", "og:title", seo.title);
  upsertMeta(
    'meta[property="og:description"]',
    "property",
    "og:description",
    seo.description,
  );
  if (seo.noindex) {
    document.head.querySelector('meta[property="og:url"]')?.remove();
  } else {
    upsertMeta('meta[property="og:url"]', "property", "og:url", canonical);
  }
  upsertMeta('meta[property="og:image"]', "property", "og:image", ogImage);
  upsertMeta(
    'meta[property="og:image:width"]',
    "property",
    "og:image:width",
    OG_IMAGE_WIDTH,
  );
  upsertMeta(
    'meta[property="og:image:height"]',
    "property",
    "og:image:height",
    OG_IMAGE_HEIGHT,
  );
  upsertMeta(
    'meta[property="og:image:alt"]',
    "property",
    "og:image:alt",
    OG_IMAGE_ALT,
  );

  upsertMeta(
    'meta[name="twitter:card"]',
    "name",
    "twitter:card",
    "summary_large_image",
  );
  upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", seo.title);
  upsertMeta(
    'meta[name="twitter:description"]',
    "name",
    "twitter:description",
    seo.description,
  );
  upsertMeta('meta[name="twitter:image"]', "name", "twitter:image", ogImage);
  upsertMeta(
    'meta[name="twitter:image:alt"]',
    "name",
    "twitter:image:alt",
    OG_IMAGE_ALT,
  );

  document.head
    .querySelectorAll("script[data-seo-jsonld]")
    .forEach((node) => node.remove());

  getJsonLd(seo).forEach((schema) => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo-jsonld", "true");
    script.textContent = serializeJsonLd(schema);
    document.head.appendChild(script);
  });
}
