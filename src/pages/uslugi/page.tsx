import SiteLayout from "@/components/feature/SiteLayout";
import PageHero from "@/components/feature/PageHero";
import Reveal from "@/components/base/Reveal";
import ContactCtaSection from "@/pages/home/components/ContactCtaSection";
import ServiceBlock from "@/pages/uslugi/components/ServiceBlock";
import useDocumentMeta from "@/hooks/useDocumentMeta";
import { services, quoteNote } from "@/mocks/services";

export default function ServicesPage() {
  useDocumentMeta({
    title: "Usługi — strony internetowe, landing pages, SEO | MCDigital",
    description:
      "Landing pages, strony firmowe, custom web solutions, SEO, integracje i opieka techniczna. Sprawdź zakres usług i dowiedz się, jak pracuję.",
    path: "/uslugi",
  });

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Usługi"
        breadcrumb={[{ label: "Usługi" }]}
        title={
          <>
            Usługi, które pomagają firmie
            <span className="text-primary-400"> rosnąć w internecie.</span>
          </>
        }
        description="Zakres dopasowany do etapu, na którym jest Twoja firma — od pierwszej strony po stałe wsparcie techniczne i rozwój."
      />

      <div className="sticky top-[72px] z-30 border-b border-background-200/60 bg-background-50/90 backdrop-blur-xl lg:top-[80px]">
        <div className="mx-auto flex w-full max-w-page gap-2 overflow-x-auto px-5 py-3 md:px-8">
          {services.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="whitespace-nowrap rounded-full border border-background-200/70 px-3.5 py-1.5 font-label text-[12px] text-foreground-600 transition-colors duration-300 hover:border-primary-400/50 hover:text-foreground-950"
            >
              {service.shortTitle}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-page px-5 md:px-8">
        {services.map((service) => (
          <ServiceBlock key={service.slug} service={service} />
        ))}
      </div>

      <section className="border-b border-background-200/60 bg-background-100/50">
        <div className="mx-auto w-full max-w-page px-5 py-16 md:px-8 lg:py-20">
          <Reveal>
            <div className="grid gap-8 rounded-lg border border-background-200/70 bg-background-50/70 p-6 lg:grid-cols-[1fr_0.9fr] lg:gap-14 lg:p-10">
              <div>
                <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-foreground-500">
                  <span className="h-px w-8 bg-background-400/60" />
                  Wycena
                </div>
                <h2 className="mt-5 max-w-md font-heading text-[24px] font-semibold leading-snug tracking-[-0.03em] text-foreground-950 sm:text-[30px]">
                  {quoteNote.title}
                </h2>
                <p className="mt-4 max-w-lg text-[13.5px] leading-relaxed text-foreground-600">
                  {quoteNote.description}
                </p>
              </div>
              <ul className="space-y-3 self-center">
                {quoteNote.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 rounded-md border border-background-200/70 bg-background-100/50 px-4 py-3"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-500/15 text-primary-400">
                      <i aria-hidden="true" className="ri-check-line text-[13px]" />
                    </span>
                    <span className="text-[13px] text-foreground-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCtaSection />
    </SiteLayout>
  );
}