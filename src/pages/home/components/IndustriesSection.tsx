import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import SectionHeading from "@/components/base/SectionHeading";
import { industries } from "@/mocks/industries";

export default function IndustriesSection() {
  return (
    <section className="border-y border-background-200/60 bg-background-100/50">
      <div className="mx-auto w-full max-w-page px-5 py-16 md:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Branże"
            title="Rozwiązania dopasowane do Twojej branży."
            description="Każda branża ma inne oczekiwania wobec strony. Projektuję z myślą o tym, jak klienci faktycznie szukają usług."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {industries.map((industry, index) => {
            const card = (
              <article className="group relative h-full overflow-hidden rounded-lg border border-background-200/70 bg-background-50">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={industry.image}
                    alt={`Wizualizacja kierunku projektowego dla branży: ${industry.title}`}
                    width={900}
                    height={700}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-smooth group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-background-50 via-background-50/35 to-transparent"
                  />
                  <span className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-md border border-background-300/60 bg-background-50/80 text-primary-400 backdrop-blur-sm">
                    <i aria-hidden="true" className={`${industry.icon} text-[14px]`} />
                  </span>
                </div>
                <div className="-mt-6 relative p-5">
                  <h3 className="font-heading text-[15.5px] font-semibold leading-snug text-foreground-950">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-foreground-600">
                    {industry.description}
                  </p>
                  <p className="mt-3 font-label text-[10.5px] uppercase tracking-[0.14em] text-foreground-500">
                    {industry.meta}
                  </p>
                </div>
              </article>
            );

            return (
              <Reveal key={industry.slug} delay={index * 70}>
                {industry.landingPath ? (
                  <Link
                    to={industry.landingPath}
                    className="block h-full rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
                    aria-label={`${industry.title} — zobacz ofertę stron internetowych`}
                  >
                    {card}
                  </Link>
                ) : (
                  card
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
