import SiteLayout from "@/components/feature/SiteLayout";
import PageHero from "@/components/feature/PageHero";
import Reveal from "@/components/base/Reveal";
import ContactCtaSection from "@/pages/home/components/ContactCtaSection";
import useDocumentMeta from "@/hooks/useDocumentMeta";

export default function LawFirmsPage() {
  useDocumentMeta({
    title: "Strony internetowe dla kancelarii prawnych | MCDigital",
    description:
      "Profesjonalne strony internetowe dla kancelarii prawnych i adwokatów. Nowoczesny design, prezentacja usług, RODO i bezpieczny kontakt z klientami w Katowicach i Polsce.",
    path: "/uslugi/strony-internetowe-dla-kancelarii",
  });

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Kancelarie Prawne"
        breadcrumb={[
          { label: "Usługi", path: "/uslugi" },
          { label: "Strony dla kancelarii" },
        ]}
        title={
          <>
            Strony internetowe
            <span className="text-primary-400"> dla kancelarii prawnych.</span>
          </>
        }
        description="Tworzę eleganckie, godne zaufania i w pełni responsywne witryny dla adwokatów, radców prawnych i kancelarii."
      />

      <section className="border-b border-background-200/60 bg-background-50 py-16 lg:py-24">
        <div className="mx-auto w-full max-w-page px-5 md:px-8">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="font-heading text-[28px] font-semibold text-foreground-950 sm:text-[36px]">
                  Wizerunek, który buduje zaufanie od pierwszego kliknięcia
                </h2>
                <p className="mt-4 text-foreground-600 leading-relaxed">
                  Klient szukający pomocy prawnej oczekuje profesjonalizmu, dyskrecji i pewności. Strona internetowa kancelarii to cyfrowa wizytówka, która musi natychmiast rozwiewać wątpliwości i ułatwiać kontakt w pilnych sprawach.
                </p>
                <div className="mt-8 space-y-4">
                  {[
                    "Przejrzysty podział na specjalizacje (prawo cywilne, karne, gospodarcze, rodzinne)",
                    "Dyskretne, bezpieczne formularze kontaktowe z szyfrowaniem SSL",
                    "Dopasowanie do urządzeń mobilnych — klienci często szukają pomocy w nagłych sytuacjach na telefonie",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-500/15 text-primary-400">
                        <i aria-hidden="true" className="ri-check-line text-[12px]" />
                      </span>
                      <span className="text-[14px] text-foreground-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-background-200/70 bg-background-100/60 p-8 lg:p-10">
                <h3 className="font-heading text-[20px] font-semibold text-foreground-950">
                  Dlaczego kancelarie wybierają MCDigital?
                </h3>
                <ul className="mt-6 space-y-4 text-[14px] text-foreground-600">
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground-950">01.</span>
                    <span>Brak szablonów — unikalny projekt odzwierciedlający powagę i styl Twojego zespołu.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground-950">02.</span>
                    <span>Optymalizacja techniczna SEO — widoczność w wyszukiwarce na lokalne frazy prawne.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground-950">03.</span>
                    <span>Wsparcie techniczne i bezpieczeństwo danych osobowych (RODO).</span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCtaSection />
    </SiteLayout>
  );
}
