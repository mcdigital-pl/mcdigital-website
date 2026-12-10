import Reveal from "@/components/base/Reveal";
import Button from "@/components/base/Button";
import HeroVisual from "@/pages/home/components/HeroVisual";

const highlights = [
  { icon: "ri-user-star-line", label: "Bezpośredni kontakt z twórcą" },
  { icon: "ri-flashlight-line", label: "Szybkie, lekkie strony" },
  { icon: "ri-search-eye-line", label: "Techniczne SEO w standardzie" },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 lg:pb-28 lg:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] animate-drift rounded-full bg-primary-500/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 h-[400px] w-[400px] rounded-full bg-accent-500/[0.05] blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-page px-5 md:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12">
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-background-300/70 bg-background-100/60 px-3.5 py-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-500 opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary-500" />
                </span>
                <span className="font-label text-[11.5px] uppercase tracking-[0.16em] text-foreground-600">
                  Niezależne studio digital · Polska
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 max-w-[620px] text-balance font-heading text-[34px] font-semibold leading-[1.06] tracking-[-0.035em] text-foreground-950 sm:text-[42px] lg:text-[50px] xl:text-[56px]">
                Twoja firma zasługuje na{" "}
                <span className="text-primary-400">lepszą obecność w internecie.</span>
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-foreground-600 sm:text-[16.5px]">
                Projektuję i tworzę nowoczesne strony internetowe, które budują zaufanie,
                przyciągają klientów i pomagają rozwijać biznes.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button to="/kontakt" variant="primary" size="lg" arrow>
                  Porozmawiajmy o Twoim projekcie
                </Button>
                <Button to="/portfolio" variant="outline" size="lg">
                  Zobacz realizacje
                </Button>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-background-200/70 pt-6">
                {highlights.map((item) => (
                  <li key={item.label} className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-background-200/70 text-primary-400">
                      <i aria-hidden="true" className={`${item.icon} text-[13px]`} />
                    </span>
                    <span className="font-label text-[12.5px] text-foreground-600">{item.label}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={180} className="lg:pl-4">
            <HeroVisual />
          </Reveal>
        </div>
      </div>
    </section>
  );
}