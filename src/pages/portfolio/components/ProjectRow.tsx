import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import type { Project } from "@/mocks/projects";

type ProjectRowProps = {
  project: Project;
  index: number;
};

export default function ProjectRow({ project, index }: ProjectRowProps) {
  const reversed = index % 2 === 1;

  return (
    <Reveal>
      <article className="group grid items-center gap-8 border-b border-background-200/60 py-12 lg:grid-cols-2 lg:gap-14 lg:py-16">
        <Link
          to={`/portfolio/${project.slug}`}
          className={`block overflow-hidden rounded-lg border border-background-200/70 bg-background-100 ${
            reversed ? "lg:order-2" : ""
          }`}
          aria-label={`Zobacz projekt koncepcyjny ${project.name}`}
        >
          <div className="relative aspect-[16/11] w-full overflow-hidden">
            <img
              src={project.coverImage}
              alt={`${project.name} — podgląd projektu koncepcyjnego strony dla branży ${project.industry.toLowerCase()}`}
              width={1200}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-smooth group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-background-50/40 via-transparent to-transparent"
            />
            <span className="absolute left-4 top-4 rounded-full border border-background-300/60 bg-background-50/85 px-2.5 py-1 font-label text-[10.5px] uppercase tracking-[0.12em] text-foreground-700 backdrop-blur-sm">
              {project.tag}
            </span>
          </div>
        </Link>

        <div className={reversed ? "lg:order-1" : ""}>
          <div className="flex items-center gap-3 font-label text-[11px] uppercase tracking-[0.16em] text-foreground-500">
            <span className="text-foreground-600">0{index + 1}</span>
            <span className="h-px w-6 bg-background-400/60" />
            {project.industry}
          </div>

          <h2 className="mt-4 font-heading text-[26px] font-semibold tracking-[-0.03em] text-foreground-950 sm:text-[32px]">
            {project.name}
          </h2>
          <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-foreground-600">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.scope.map((item) => (
              <span
                key={item}
                className="rounded-full border border-background-300/60 bg-background-100/60 px-3 py-1.5 font-label text-[11.5px] text-foreground-700"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link
              to={`/portfolio/${project.slug}`}
              className="group/link inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-background-300/70 px-5 py-2.5 font-label text-[13.5px] text-foreground-900 transition-all duration-300 hover:border-primary-400/60 hover:bg-background-100"
            >
              Zobacz projekt
              <i
                aria-hidden="true"
                className="ri-arrow-right-line text-[15px] transition-transform duration-300 group-hover/link:translate-x-1"
              />
            </Link>
            <span className="inline-flex items-center gap-1.5 font-label text-[11.5px] text-foreground-500">
              <i aria-hidden="true" className="ri-information-line text-[13px]" />
              Projekt koncepcyjny
            </span>
          </div>
        </div>
      </article>
    </Reveal>
  );
}