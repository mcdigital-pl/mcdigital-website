import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import SectionHeading from "@/components/base/SectionHeading";
import ProjectCard from "@/components/feature/ProjectCard";
import { projects } from "@/mocks/projects";

export default function FeaturedWorkSection() {
  return (
    <section className="relative">
      <div className="mx-auto w-full max-w-page px-5 py-16 md:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Portfolio"
              title="Wybrane projekty"
              description="Poznaj przykładowe projekty pokazujące, jak może wyglądać nowoczesna obecność Twojej firmy w internecie."
            />
            <Link
              to="/portfolio"
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-label text-[13.5px] text-foreground-700 transition-colors duration-300 hover:text-foreground-950"
            >
              Całe portfolio
              <i
                aria-hidden="true"
                className="ri-arrow-right-line text-[15px] transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 80}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <p className="mt-8 flex items-start gap-2.5 rounded-lg border border-background-200/70 bg-background-100/40 px-4 py-3.5 text-[12.5px] leading-relaxed text-foreground-500">
            <i aria-hidden="true" className="ri-information-line mt-0.5 text-[15px] text-accent-500" />
            <span>
              Wszystkie projekty w portfolio są projektami koncepcyjnymi przygotowanymi jako
              demonstracja możliwości projektowych i technicznych. Nie są to realizacje dla
              rzeczywistych klientów.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}