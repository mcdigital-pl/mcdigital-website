import SiteLayout from "@/components/feature/SiteLayout";
import PageHero from "@/components/feature/PageHero";
import Reveal from "@/components/base/Reveal";
import ContactForm from "@/pages/kontakt/components/ContactForm";
import useDocumentMeta from "@/hooks/useDocumentMeta";
import { siteInfo } from "@/mocks/site";

// Test

const nextSteps = [
  {
    icon: "ri-mail-send-line",
    title: "Zapoznanie się z zapytaniem",
    description: "Czytam opis projektu i sprawdzam, czy mam wszystko, czego potrzebuję.",
  },
  {
    icon: "ri-chat-3-line",
    title: "Krótka rozmowa",
    description: "Dopytuję o cele i oczekiwania. Możemy porozmawiać online lub mailowo.",
  },
  {
    icon: "ri-file-list-3-line",
    title: "Oferta z zakresem",
    description: "Otrzymujesz propozycję zakresu prac, etapów i wyceny.",
  },
];

const contactItems = [
  { icon: "ri-mail-line", label: "E-mail", value: siteInfo.email, href: `mailto:${siteInfo.email}` },
  { icon: "ri-phone-line", label: "Telefon", value: siteInfo.phone, href: `tel:${siteInfo.phoneHref}` },
  { icon: "ri-linkedin-box-line", label: "LinkedIn", value: "Profil zawodowy", href: siteInfo.linkedin },
];

export default function ContactPage() {
  useDocumentMeta({
    title: "Kontakt — porozmawiajmy o Twoim projekcie | MCDigital",
    description:
      "Opowiedz mi o swojej firmie i celu strony internetowej. Odpowiem i wspólnie ustalimy najlepszy kierunek działania.",
    path: "/kontakt",
  });

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Kontakt"
        breadcrumb={[{ label: "Kontakt" }]}
        title={
          <>
            Porozmawiajmy o Twoim
            <span className="text-primary-400"> projekcie.</span>
          </>
        }
        description="Opowiedz mi, czego potrzebuje Twoja firma. Odpowiem i wspólnie ustalimy najlepszy kierunek działania."
      >
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="inline-flex items-center gap-2 font-label text-[12px] text-foreground-700">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-500 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary-500" />
            </span>
            {siteInfo.availability}
          </span>
          <span className="font-label text-[12px] text-foreground-500">
            Odpowiedź zwykle w 1–2 dni robocze
          </span>
        </div>
      </PageHero>

      <section id="formularz" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-page px-5 py-14 md:px-8 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10">
            <Reveal>
              <ContactForm />
            </Reveal>

            <div className="space-y-4">
              <Reveal delay={80}>
                <div className="rounded-lg border border-background-200/70 bg-background-100/40 p-5 lg:p-6">
                  <h2 className="font-label text-[11px] uppercase tracking-[0.18em] text-foreground-500">
                    Bezpośredni kontakt
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {contactItems.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          className="group flex items-center gap-3 rounded-md border border-background-200/70 bg-background-50 px-3.5 py-3 transition-colors duration-300 hover:border-primary-400/40"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-background-200/70 text-primary-400">
                            <i aria-hidden="true" className={`${item.icon} text-[15px]`} />
                          </span>
                          <span className="min-w-0">
                            <span className="block font-label text-[10.5px] uppercase tracking-[0.12em] text-foreground-500">
                              {item.label}
                            </span>
                            <span className="block truncate text-[12.5px] text-foreground-800">
                              {item.value}
                            </span>
                          </span>
                          <i
                            aria-hidden="true"
                            className="ri-arrow-right-up-line ml-auto text-[14px] text-foreground-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[11.5px] leading-relaxed text-foreground-500">
                    Odpisuję osobiście na każdą wiadomość — bez pośredników i automatycznych
                    odpowiedzi.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={140}>
                <div className="rounded-lg border border-background-200/70 bg-background-100/40 p-5 lg:p-6">
                  <h2 className="font-label text-[11px] uppercase tracking-[0.18em] text-foreground-500">
                    Co dalej?
                  </h2>
                  <ol className="mt-4 space-y-4">
                    {nextSteps.map((step, index) => (
                      <li key={step.title} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-background-300/60 text-primary-400">
                          <i aria-hidden="true" className={`${step.icon} text-[13px]`} />
                        </span>
                        <div>
                          <p className="flex items-center gap-2 text-[12.5px] font-medium text-foreground-900">
                            <span className="font-label text-[10px] text-foreground-500">
                              0{index + 1}
                            </span>
                            {step.title}
                          </p>
                          <p className="mt-1 text-[11.5px] leading-relaxed text-foreground-500">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="flex items-start gap-2.5 rounded-lg border border-background-200/70 bg-background-50 px-4 py-3.5">
                  <i aria-hidden="true" className="ri-shield-check-line mt-0.5 text-[15px] text-primary-400" />
                  <p className="text-[11.5px] leading-relaxed text-foreground-600">
                    Formularz jest zabezpieczony przed spamem. Twoje dane nie są przekazywane
                    podmiotom trzecim w celach marketingowych.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-background-200/60 bg-background-100/50">
        <div className="mx-auto w-full max-w-page px-5 py-14 md:px-8 lg:py-16">
          <Reveal>
            <div className="grid gap-8 sm:grid-cols-3">
              {[
                { value: "Bezpłatna konsultacja", label: "Pierwsza rozmowa bez zobowiązań" },
                { value: "Jasny zakres", label: "Wiesz, co obejmuje wycena" },
                { value: "Jedna osoba", label: "Kontakt bezpośrednio z wykonawcą" },
              ].map((item) => (
                <div key={item.value} className="border-l border-background-300/60 pl-4">
                  <p className="font-heading text-[15px] font-semibold text-foreground-950">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-foreground-500">{item.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
