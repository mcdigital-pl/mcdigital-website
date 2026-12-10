import Reveal from "@/components/base/Reveal";
import Button from "@/components/base/Button";
import { siteInfo } from "@/mocks/site";

export default function ContactCtaSection() {
  return (
    <section className="relative overflow-hidden border-t border-background-200/60">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-field opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/12 blur-[140px]"
      />

      <div className="relative mx-auto w-full max-w-page px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="font-label text-[11px] uppercase tracking-[0.22em] text-foreground-500">
              Zacznijmy od rozmowy
            </p>
            <h2 className="mt-5 text-balance font-heading text-[28px] font-semibold leading-[1.12] tracking-[-0.035em] text-foreground-950 sm:text-[36px] lg:text-[46px]">
              Masz pomysł na nową stronę internetową?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-foreground-600">
              Opowiedz mi o swoim projekcie. Wspólnie znajdziemy rozwiązanie dopasowane do Twojej
              firmy.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button to="/kontakt" variant="primary" size="lg" arrow>
                Porozmawiajmy o projekcie
              </Button>
              <a
                href={`mailto:${siteInfo.email}`}
                className="group inline-flex items-center gap-2 whitespace-nowrap font-label text-[13.5px] text-foreground-700 transition-colors duration-300 hover:text-foreground-950"
              >
                lub napisz na e-mail
                <i
                  aria-hidden="true"
                  className="ri-arrow-right-up-line text-[15px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="mx-auto mt-10 flex max-w-md flex-col items-center gap-2 border-t border-background-200/70 pt-6 sm:flex-row sm:justify-center sm:gap-6">
              <a
                href={`mailto:${siteInfo.email}`}
                className="font-label text-[12px] text-foreground-600 transition-colors duration-300 hover:text-foreground-950"
              >
                {siteInfo.email}
              </a>
              <span className="hidden h-1 w-1 rounded-full bg-background-400 sm:block" />
              <a
                href={`tel:${siteInfo.phoneHref}`}
                className="font-label text-[12px] text-foreground-600 transition-colors duration-300 hover:text-foreground-950"
              >
                {siteInfo.phone}
              </a>
              <span className="hidden h-1 w-1 rounded-full bg-background-400 sm:block" />
              <span className="font-label text-[12px] text-foreground-500">
                Odpowiadam zwykle w ciągu 1–2 dni roboczych
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}