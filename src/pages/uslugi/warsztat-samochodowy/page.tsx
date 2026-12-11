import SiteLayout from "@/components/feature/SiteLayout";
import PageHero from "@/components/feature/PageHero";
import Reveal from "@/components/base/Reveal";
import ContactCtaSection from "@/pages/home/components/ContactCtaSection";
import useDocumentMeta from "@/hooks/useDocumentMeta";

export default function AutoWorkshopsPage() {
  useDocumentMeta({
    title: "Strony internetowe dla warsztatów samochodowych | MCDigital",
    description:
      "Profesjonalne strony internetowe dla warsztatów samochodowych, mechaników i serwisów auto. Prezentacja usług, formularze wyceny i kontakt lokalny.",
    path: "/uslugi/strony-internetowe-dla-warsztatow-samochodowych",
  });

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Warsztaty Samochodowe"
        breadcrumb={[
          { label: "Usługi", path: "/uslugi" },
          { label: "Strony dla warsztatów" },
        ]}
        title={
          <>
            Strony internetowe
            <span className="text-primary-400"> dla warsztatów samochodowych.</span>
          </>
        }
        description="Konkretne, czytelne i szybkie strony dla mechaników, serwisów aut i specjalistów branży motoryzacyjnej."
      />

      <section className="border-b border-background-200/60 bg-background-50 py-16 lg:py-24">
        <div className="mx-auto w-full max-w-page px-5 md:px-8">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="font-heading text-[28px] font-semibold text-foreground-950 sm:text-[36px]">
                  Więcej klientów szukających naprawy auta w Twojej okolicy
                </h2>
                <p className="mt-4 text-foreground-600 leading-relaxed">
                  Gdy komuś psuje się samochód, szuka serwisu na telefonie. Twoja strona musi w ułamku sekundy podawać numer telefonu, adres, godziny otwarcia i listę specjalizacji.
                </p>
                <div className="mt-8 space-y-4">
                  {[
                    "Szybki kontakt telefoniczny jednym kliknięciem z poziomu smartfona",
                    "Jasny wykaz usług (diagnostyka, geometria, serwis klimatyzacji, mechanika)",
                    "Mapa dojazdu i integracja z wizytówką Google",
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
                  Dlaczego warsztaty wybierają MCDigital?
                </h3>
                <ul className="mt-6 space-y-4 text-[14px] text-foreground-600">
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground-950">01.</span>
                    <span>Prostota i bezpośredniość — brak zbędnych wodotrysków, same konkretne informacje.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground-950">02.</span>
                    <span>Wysoka responsywność na telefonach komórkowych.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground-950">03.</span>
                    <span>Solidne fundamenty SEO lokalne dla kierowców w Twoim regionie.</span>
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
