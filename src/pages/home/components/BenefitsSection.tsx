import Reveal from "@/components/base/Reveal";
import SectionHeading from "@/components/base/SectionHeading";
import { benefits } from "@/mocks/industries";

export default function BenefitsSection() {
  return (
    <section>
      <div className="mx-auto w-full max-w-page px-5 py-16 md:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Współpraca"
                title={
                  <>
                    Dlaczego warto ze mną
                    <br className="hidden lg:block" /> współpracować?
                  </>
                }
                description="Pracujesz z jedną osobą, która odpowiada za całość projektu — od koncepcji po wdrożenie."
              />
              <div className="mt-8 inline-flex items-center gap-3 rounded-lg border border-background-200/70 bg-background-100/50 px-4 py-3">
                <i aria-hidden="true" className="ri-quote-text text-[18px] text-accent-500" />
                <p className="max-w-[220px] text-[12.5px] leading-relaxed text-foreground-600">
                  Mniej pośredników, krótsza droga od pomysłu do wdrożenia.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
            {benefits.map((benefit, index) => (
              <Reveal key={benefit.title} delay={index * 80}>
                <article className="h-full rounded-lg border border-background-200/70 bg-background-100/40 p-6 transition-colors duration-500 hover:border-primary-400/35">
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-background-200/70 text-primary-400">
                      <i aria-hidden="true" className={`${benefit.icon} text-[17px]`} />
                    </span>
                    <span className="font-label text-[10.5px] tracking-[0.18em] text-foreground-500">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-[16px] font-semibold text-foreground-950">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-foreground-600">
                    {benefit.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}