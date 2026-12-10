import Reveal from "@/components/base/Reveal";
import Button from "@/components/base/Button";
import type { Service } from "@/mocks/services";

export default function ServiceBlock({ service }: { service: Service }) {
  return (
    <section
      id={service.slug}
      className="scroll-mt-32 border-b border-background-200/60 py-14 lg:py-20"
    >
      <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <Reveal>
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-md border border-background-300/60 bg-background-100 text-primary-400">
                <i aria-hidden="true" className={`${service.icon} text-[19px]`} />
              </span>
              <span className="font-label text-[11px] tracking-[0.2em] text-foreground-500">
                {service.index}
              </span>
            </div>

            <h2 className="mt-6 font-heading text-[24px] font-semibold leading-tight tracking-[-0.03em] text-foreground-950 sm:text-[30px]">
              {service.title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-foreground-800">{service.lead}</p>
            <p className="mt-3.5 text-[13.5px] leading-relaxed text-foreground-600">
              {service.description}
            </p>

            <div className="mt-7">
              <Button to="/kontakt#formularz" variant="outline" arrow>
                {service.ctaLabel}
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="space-y-4">
            <div className="rounded-lg border border-background-200/70 bg-background-100/40 p-5 lg:p-6">
              <h3 className="font-label text-[11px] uppercase tracking-[0.18em] text-foreground-500">
                Co zyskujesz
              </h3>
              <ul className="mt-4 space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <i
                      aria-hidden="true"
                      className="ri-check-line mt-0.5 text-[15px] text-primary-400"
                    />
                    <span className="text-[13px] leading-relaxed text-foreground-700">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-background-200/70 bg-background-100/40 p-5 lg:p-6">
              <h3 className="font-label text-[11px] uppercase tracking-[0.18em] text-foreground-500">
                Co zawiera realizacja
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent-500" />
                    <span className="text-[12.5px] leading-relaxed text-foreground-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-background-200/70 bg-background-100/40 p-5 lg:p-6">
              <h3 className="font-label text-[11px] uppercase tracking-[0.18em] text-foreground-500">
                Typowe zastosowania
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {service.useCases.map((useCase) => (
                  <span
                    key={useCase}
                    className="rounded-full border border-background-300/60 bg-background-50 px-3 py-1.5 font-label text-[11.5px] text-foreground-700"
                  >
                    {useCase}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}