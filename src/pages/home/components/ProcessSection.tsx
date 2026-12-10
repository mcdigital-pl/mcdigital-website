import Reveal from "@/components/base/Reveal";
import SectionHeading from "@/components/base/SectionHeading";
import { processSteps } from "@/mocks/industries";

export default function ProcessSection() {
  return (
    <section className="border-y border-background-200/60 bg-background-100/50">
      <div className="mx-auto w-full max-w-page px-5 py-16 md:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Proces"
            title="Od pomysłu do gotowej strony."
            description="Cztery jasne etapy. Wiesz, co dzieje się na każdym z nich i czego możesz się spodziewać."
          />
        </Reveal>

        <div className="relative mt-12 lg:mt-16">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[17px] top-2 w-px bg-background-300/60 lg:left-0 lg:right-0 lg:top-[18px] lg:h-px lg:w-auto lg:bg-gradient-to-r lg:from-transparent lg:via-background-300/60 lg:to-transparent"
          />

          <ol className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, index) => (
              <li key={step.number} className="relative pl-14 lg:pl-0">
                <span className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-background-300/70 bg-background-50 font-label text-[11px] tracking-[0.06em] text-primary-400 lg:static lg:mb-6">
                  {step.number}
                </span>
                <Reveal delay={index * 90}>
                  <h3 className="font-heading text-[17px] font-semibold text-foreground-950 lg:text-[18px]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-foreground-600">
                    {step.description}
                  </p>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-foreground-500">
                    {step.detail}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}