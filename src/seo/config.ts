import { projects } from "@/mocks/projects";
import { siteInfo } from "@/mocks/site";

export const SITE_URL = "https://mcdigital.pl";
export const SITE_NAME = "MCDigital";
export const DEFAULT_OG_IMAGE = "/images/og-mcdigital.jpg";
export const OG_IMAGE_WIDTH = "1200";
export const OG_IMAGE_HEIGHT = "630";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export type ServiceSchema = {
  name: string;
  description: string;
};

export type PageSeo = {
  path: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  service?: ServiceSchema;
  noindex?: boolean;
};

const homeCrumb: BreadcrumbItem = { name: "Strona główna", path: "/" };

type StaticPageSeo = Omit<PageSeo, "path">;

const staticPages: Record<string, StaticPageSeo> = {
  "/": {
    title: "Tworzenie stron internetowych dla firm | MCDigital",
    description:
      "Projektuję nowoczesne strony internetowe dla firm. Strony firmowe, landing pages i rozwiązania dopasowane do potrzeb Twojego biznesu. MCDigital.",
  },
  "/uslugi": {
    title: "Usługi — strony internetowe, landing pages, SEO | MCDigital",
    description:
      "Landing pages, strony firmowe, custom web solutions, SEO, integracje i opieka techniczna. Sprawdź zakres usług i dowiedz się, jak pracuję.",
    breadcrumbs: [homeCrumb, { name: "Usługi", path: "/uslugi" }],
  },
  "/uslugi/strony-internetowe-dla-kancelarii": {
    title: "Strony internetowe dla kancelarii prawnych | MCDigital",
    description:
      "Profesjonalne strony internetowe dla kancelarii prawnych i adwokatów. Nowoczesny design, prezentacja usług i wygodny kontakt z klientami.",
    breadcrumbs: [
      homeCrumb,
      { name: "Usługi", path: "/uslugi" },
      {
        name: "Strony dla kancelarii prawnych",
        path: "/uslugi/strony-internetowe-dla-kancelarii",
      },
    ],
    service: {
      name: "Strony internetowe dla kancelarii prawnych",
      description:
        "Projektowanie i tworzenie stron internetowych dla kancelarii prawnych, adwokatów i radców prawnych, z naciskiem na wiarygodny wizerunek i bezpieczny kontakt.",
    },
  },
  "/uslugi/strony-internetowe-dla-salonow-kosmetycznych": {
    title: "Strony internetowe dla salonów kosmetycznych | MCDigital",
    description:
      "Nowoczesne strony internetowe dla salonów kosmetycznych i branży beauty. Prezentacja usług, cennik, portfolio i kontakt online.",
    breadcrumbs: [
      homeCrumb,
      { name: "Usługi", path: "/uslugi" },
      {
        name: "Strony dla salonów kosmetycznych",
        path: "/uslugi/strony-internetowe-dla-salonow-kosmetycznych",
      },
    ],
    service: {
      name: "Strony internetowe dla salonów kosmetycznych",
      description:
        "Projektowanie i tworzenie stron internetowych dla salonów kosmetycznych i branży beauty, z czytelnym cennikiem, galerią i łatwym kontaktem.",
    },
  },
  "/uslugi/strony-internetowe-dla-warsztatow-samochodowych": {
    title: "Strony internetowe dla warsztatów samochodowych | MCDigital",
    description:
      "Profesjonalne strony internetowe dla warsztatów samochodowych. Prezentacja usług, formularze kontaktowe i pozyskiwanie nowych klientów.",
    breadcrumbs: [
      homeCrumb,
      { name: "Usługi", path: "/uslugi" },
      {
        name: "Strony dla warsztatów samochodowych",
        path: "/uslugi/strony-internetowe-dla-warsztatow-samochodowych",
      },
    ],
    service: {
      name: "Strony internetowe dla warsztatów samochodowych",
      description:
        "Projektowanie i tworzenie stron internetowych dla warsztatów samochodowych i serwisów, z przejrzystym zakresem usług i szybkim kontaktem.",
    },
  },
  "/portfolio": {
    title: "Portfolio — projekty koncepcyjne stron | MCDigital",
    description:
      "Projekty koncepcyjne stron internetowych dla kancelarii prawnej, salonu beauty i warsztatu samochodowego. Zobacz kierunek wizualny i zakres prac.",
    breadcrumbs: [homeCrumb, { name: "Portfolio", path: "/portfolio" }],
  },
  "/o-mnie": {
    title: "O mnie — niezależne studio digital | MCDigital",
    description:
      "MCDigital to niezależne studio tworzenia stron internetowych. Bezpośrednia współpraca, jasny zakres prac i połączenie designu z technologią.",
    breadcrumbs: [homeCrumb, { name: "O mnie", path: "/o-mnie" }],
  },
  "/kontakt": {
    title: "Kontakt — porozmawiajmy o Twoim projekcie | MCDigital",
    description:
      "Opowiedz mi o swojej firmie i celu strony internetowej. Odpowiem i wspólnie ustalimy najlepszy kierunek działania.",
    breadcrumbs: [homeCrumb, { name: "Kontakt", path: "/kontakt" }],
  },
  "/polityka-prywatnosci": {
    title: "Polityka prywatności | MCDigital",
    description:
      "Zasady przetwarzania danych osobowych i wykorzystania plików cookies w serwisie MCDigital.",
    breadcrumbs: [
      homeCrumb,
      { name: "Polityka prywatności", path: "/polityka-prywatnosci" },
    ],
  },
};

const notFoundSeo: StaticPageSeo = {
  title: "Strona nie znaleziona | MCDigital",
  description:
    "Podany adres nie istnieje. Wróć na stronę główną MCDigital lub sprawdź ofertę usług.",
  noindex: true,
};

export function normalizePath(pathname: string): string {
  const [clean] = (pathname || "/").split(/[?#]/);
  if (!clean || clean === "/") return "/";
  const withLeadingSlash = clean.startsWith("/") ? clean : `/${clean}`;
  return withLeadingSlash.replace(/\/+$/, "") || "/";
}

export function absoluteUrl(path: string): string {
  const normalized = normalizePath(path);
  if (normalized === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${normalized}/`;
}

function portfolioSeo(path: string): PageSeo | undefined {
  const prefix = "/portfolio/";
  if (!path.startsWith(prefix)) return undefined;
  const slug = path.slice(prefix.length);
  const project = projects.find((item) => item.slug === slug);
  if (!project) return undefined;
  return {
    path,
    title: `${project.name} — projekt koncepcyjny | MCDigital`,
    description: project.shortDescription,
    breadcrumbs: [
      homeCrumb,
      { name: "Portfolio", path: "/portfolio" },
      { name: project.name, path },
    ],
  };
}

export function getSeo(pathname: string): PageSeo {
  const path = normalizePath(pathname);
  const staticPage = staticPages[path];
  if (staticPage) return { ...staticPage, path };

  const detail = portfolioSeo(path);
  if (detail) return detail;

  return { ...notFoundSeo, path };
}

export function getPublicRoutes(): string[] {
  return [
    ...Object.keys(staticPages),
    ...projects.map((project) => `/portfolio/${project.slug}`),
  ];
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: "MCDigital — niezależne studio digital",
    url: `${SITE_URL}/`,
    description:
      "Niezależne studio projektowania i tworzenia nowoczesnych stron internetowych dla małych i średnich firm w Polsce.",
    email: siteInfo.email,
    telephone: siteInfo.phone,
    founder: {
      "@type": "Person",
      name: siteInfo.ownerName,
    },
    areaServed: {
      "@type": "Country",
      name: "Polska",
    },
    knowsLanguage: "pl",
    sameAs: [siteInfo.linkedin],
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description:
      "Niezależne studio tworzenia nowoczesnych stron internetowych dla firm w Polsce.",
    inLanguage: "pl-PL",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(items[items.length - 1]?.path ?? "/")}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function getServiceSchema(seo: PageSeo) {
  if (!seo.service) return undefined;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(seo.path)}#service`,
    name: seo.service.name,
    description: seo.service.description,
    url: absoluteUrl(seo.path),
    serviceType: seo.service.name,
    areaServed: {
      "@type": "Country",
      name: "Polska",
    },
    provider: { "@id": `${SITE_URL}/#organization` },
  };
}

export function getJsonLd(seo: PageSeo): Record<string, unknown>[] {
  const schemas: Record<string, unknown>[] = [
    getOrganizationSchema(),
    getWebSiteSchema(),
  ];

  const service = getServiceSchema(seo);
  if (service) schemas.push(service);

  if (seo.breadcrumbs && seo.breadcrumbs.length > 0) {
    schemas.push(getBreadcrumbSchema(seo.breadcrumbs));
  }

  return schemas;
}
