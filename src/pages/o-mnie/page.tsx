import SiteLayout from "@/components/feature/SiteLayout";
import PageHero from "@/components/feature/PageHero";
import Reveal from "@/components/base/Reveal";
import Button from "@/components/base/Button";
import ContactCtaSection from "@/pages/home/components/ContactCtaSection";
import useDocumentMeta from "@/hooks/useDocumentMeta";
import { siteInfo } from "@/mocks/site";

const approach = [
  {
    number: "01",
    title: "Najpierw cel, potem wygląd",
    description:
      "Zanim powstanie pierwszy ekran, ustalamy, do czego strona ma służyć: pozyskiwać zapytania, prezentować ofertę, wspierać sprzedaż. Wygląd jest efektem tych decyzji.",
  },
  {
    number: "02",
    title: "Struktura, którą da się czytać",
    description:
      "Porządkuję treści tak, aby odwiedzający w kilka sekund zrozumiał, czym się zajmujesz i jak może się z Tobą skontaktować.",
  },
  {
    number: "03",
    title: "Jeden proces, jedna odpowiedzialność",
    description:
      "Projekt i kod powstają w jednym procesie. Nie musisz koordynować kilku wykonawców ani tłumaczyć założeń między nimi.",
  },
];

const expertise = [
  { icon: "ri-code-s-slash-line", label: "Frontend development", detail: "React, TypeScript, Tailwind" },
  { icon: "ri-speed-up-line", label: "Wydajność", detail: "Core Web Vitals, optymalizacja obrazów" },
  { icon: "ri-search-eye-line", label: "SEO techniczne", detail: "Semantyka, metadane, dane strukturalne" },
  { icon: "ri-links-line", label: "Integracje", detail: "Formularze, API, płatności, kalendarze" },
  { icon: "ri-smartphone-line", label: "Responsywność", detail: "Desktop, tablet, telefon" },
  { icon: "ri-eye-line", label: "Dostępność", detail: "Kontrast, nawigacja klawiaturą, semantyka" },
];

const principles = [
  "Jasno opisany zakres prac przed startem",
  "Regularne informowanie o postępach",
  "Jeden punkt kontaktu przez cały projekt",
  "Dostęp do wszystkich materiałów i kodu po wdrożeniu",
];

const placeholders = [
  { label: "Imię i nazwisko", value: siteInfo.ownerName },
  { label: "Adres e-mail", value: siteInfo.email },
  { label: "Telefon", value: siteInfo.phone },
  { label: "LinkedIn", value: "linkedin.com/in/maksym--chepurnyi" },
];

export default function AboutPage() {
  useDocumentMeta({
    title: "O mnie — niezależne studio digital | MCDigital",
    description:
      "MCDigital to niezależne studio tworzenia stron internetowych. Bezpośrednia współpraca, jasny zakres prac i połączenie designu z technologią.",
    path: "/o-mnie",
  });

  return (
    <SiteLayout>
      <PageHero
        eyebrow="O mnie"
        breadcrumb={[{ label: "O mnie" }]}
        title={
          <>
            Technologia, design i praktyczne
            <span className="text-primary-400"> podejście do biznesu.</span>
          </>
        }
        description="MCDigital to niezależne studio projektowania i tworzenia stron internetowych. Pracujesz bezpośrednio z osobą, która realizuje cały projekt."
      />

      <section className="mx-auto w-full max-w-page px-5 py-14 md:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <div className="space-y-5 text-[14.5px] leading-relaxed text-foreground-700">
              <p className="text-[16px] leading-relaxed text-foreground-800">
                Nazywam się Maksym Chepurnyi i prowadzę MCDigital — niezależne studio projektowania
                i tworzenia stron internetowych. Łączę doświadczenie w programowaniu z dbałością o
                design i potrzeby biznesowe klientów.
              </p>
              <p>
                Współpracując ze mną, masz bezpośredni kontakt z osobą odpowiedzialną za realizację
                Twojego projektu — od pierwszej rozmowy po uruchomienie strony. Bez account
                managerów, bez przekazywania zadań między działami i bez informacji gubiących się w
                drodze.
              </p>
              <p>
                Nie wierzę w strony, które wyglądają dobrze tylko na prezentacji. Dobry projekt musi
                działać: ładować się szybko, być czytelny na telefonie i prowadzić ludzi do kontaktu.
                Dlatego każdy element ma uzasadnienie — nie tylko estetyczne.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {["Design", "Frontend", "SEO techniczne", "Integracje", "Opieka"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-background-300/60 bg-background-100/60 px-3 py-1.5 font-label text-[11.5px] text-foreground-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="rounded-lg border border-background-200/70 bg-background-100/50 p-6 lg:p-7">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-heading text-[19px] font-extrabold tracking-[-0.04em] text-foreground-950">
                    MC<span className="font-medium opacity-50">Digital</span>
                  </p>
                  <p className="mt-1.5 font-label text-[11px] uppercase tracking-[0.16em] text-foreground-500">
                    {siteInfo.tagline}
                  </p>
                  <p className="mt-2 text-[12.5px] text-foreground-800">{siteInfo.ownerName}</p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-background-300/60 text-primary-400">
                  <i aria-hidden="true" className="ri-sparkling-2-line text-[16px]" />
                </span>
              </div>

              <div className="mt-7 space-y-3.5">
                {placeholders.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 border-b border-background-200/60 pb-2.5 last:border-0 last:pb-0"
                  >
                    <span className="font-label text-[11.5px] uppercase tracking-[0.1em] text-foreground-500">
                      {item.label}
                    </span>
                    <span className="truncate font-label text-[12px] text-foreground-800">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-6 flex items-start gap-2 rounded-md border border-accent-500/25 bg-accent-500/[0.06] px-3 py-2.5 text-[11.5px] leading-relaxed text-foreground-600">
                <i aria-hidden="true" className="ri-information-line mt-0.5 text-[13px] text-accent-500" />
                Kontakt trafia bezpośrednio do mnie — projekt realizuje ta sama osoba, z którą
                rozmawiasz.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-background-200/60 bg-background-100/50">
        <div className="mx-auto w-full max-w-page px-5 py-14 md:px-8 lg:py-20">
          <Reveal>
            <div className="max-w-xl">
              <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-foreground-500">
                <span className="h-px w-8 bg-background-400/60" />
                Podejście
              </div>
              <h2 className="mt-5 font-heading text-[26px] font-semibold leading-tight tracking-[-0.03em] text-foreground-950 sm:text-[32px]">
                Jak pracuję nad projektem
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-3 lg:gap-5">
            {approach.map((item, index) => (
              <Reveal key={item.number} delay={index * 80}>
                <article className="h-full rounded-lg border border-background-200/70 bg-background-50/80 p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-[11px] tracking-[0.18em] text-primary-400">
                      {item.number}
                    </span>
                    <span className="h-px flex-1 translate-x-3 bg-background-300/60" />
                  </div>
                  <h3 className="mt-5 font-heading text-[16.5px] font-semibold text-foreground-950">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-foreground-600">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-page px-5 py-14 md:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div>
              <h2 className="font-heading text-[26px] font-semibold leading-tight tracking-[-0.03em] text-foreground-950 sm:text-[32px]">
                Kompetencje techniczne
              </h2>
              <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-foreground-600">
                Zakres prac, który realizuję samodzielnie — od projektu interfejsu po konfigurację
                wdrożenia.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {expertise.map((item, index) => (
              <Reveal key={item.label} delay={index * 60}>
                <div className="flex h-full items-start gap-3 rounded-lg border border-background-200/70 bg-background-100/40 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-background-200/70 text-primary-400">
                    <i aria-hidden="true" className={`${item.icon} text-[15px]`} />
                  </span>
                  <div>
                    <p className="text-[13px] font-medium text-foreground-900">{item.label}</p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-foreground-500">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-background-200/60 bg-background-100/50">
        <div className="mx-auto w-full max-w-page px-5 py-14 md:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <div>
                <h2 className="font-heading text-[26px] font-semibold leading-tight tracking-[-0.03em] text-foreground-950 sm:text-[32px]">
                  Zasady współpracy
                </h2>
                <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-foreground-600">
                  Przejrzystość jest częścią projektu. Wiesz, co się dzieje, kiedy i dlaczego.
                </p>
                <div className="mt-6">
                  <Button to="/kontakt" variant="primary" arrow>
                    Porozmawiajmy
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {principles.map((principle) => (
                  <li
                    key={principle}
                    className="flex items-start gap-2.5 rounded-lg border border-background-200/70 bg-background-50/80 p-4"
                  >
                    <i aria-hidden="true" className="ri-check-double-line mt-0.5 text-[15px] text-primary-400" />
                    <span className="text-[12.5px] leading-relaxed text-foreground-700">
                      {principle}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </SiteLayout>
  );
}