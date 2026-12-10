import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import SectionHeading from "@/components/base/SectionHeading";
import { services } from "@/mocks/services";

export default function ServicesSection() {
  return (
    <section className="relative">
      <div className="mx-auto w-full max-w-page px-5 py-16 md:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Usługi"
              title="Co mogę dla Ciebie zrobić?"
              description="Od pojedynczego landing page po rozbudowane rozwiązania i stałą opiekę techniczną."
            />
            <Link
              to="/uslugi"
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-label text-[13.5px] text-foreground-700 transition-colors duration-300 hover:text-foreground-950"
            >
              Wszystkie usługi
              <i
                aria-hidden="true"
                className="ri-arrow-right-line text-[15px] transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 3) * 80}>
              <Link
                to={`/uslugi#${service.slug}`}
                className="group flex h-full flex-col rounded-lg border border-background-200/70 bg-background-100/40 p-6 transition-all duration-500 ease-smooth hover:-translate-y-1 hover:border-primary-400/40 hover:bg-background-100/90"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md border border-background-300/60 bg-background-50 text-primary-400 transition-colors duration-500 group-hover:border-primary-400/40 group-hover:text-primary-400">
                    <i aria-hidden="true" className={`${service.icon} text-[18px]`} />
                  </span>
                  <span className="font-label text-[11px] tracking-[0.16em] text-foreground-500">
                    {service.index}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-[17.5px] font-semibold text-foreground-950">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-foreground-600">
                  {service.short}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 font-label text-[12.5px] text-foreground-500 transition-colors duration-300 group-hover:text-primary-400">
                  Dowiedz się więcej
                  <i
                    aria-hidden="true"
                    className="ri-arrow-right-up-line text-[13px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}