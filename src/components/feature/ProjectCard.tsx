import { Link } from "react-router-dom";
import type { Project } from "@/mocks/projects";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
};

export default function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    <article className="group h-full overflow-hidden rounded-lg border border-background-200/70 bg-background-100/40 transition-colors duration-500 hover:border-primary-400/40">
      <Link to={`/portfolio/${project.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/12] w-full overflow-hidden bg-background-200">
          <img
            src={project.coverImage}
            alt={`${project.name} — projekt koncepcyjny strony dla branży ${project.industry.toLowerCase()}`}
            width={1200}
            height={900}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-smooth group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-background-100/70 via-transparent to-transparent opacity-80"
          />
          <span className="absolute left-4 top-4 rounded-full border border-background-300/60 bg-background-50/85 px-2.5 py-1 font-label text-[10.5px] uppercase tracking-[0.12em] text-foreground-700 backdrop-blur-sm">
            {project.tag}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 lg:p-6">
          <div className="flex items-center gap-2 font-label text-[11px] uppercase tracking-[0.14em] text-foreground-500">
            <span className="h-1 w-1 rounded-full bg-accent-500" />
            {project.industry}
          </div>
          <h3 className="mt-2.5 font-heading text-[19px] font-semibold text-foreground-950">
            {project.name}
          </h3>
          <p className="mt-2 flex-1 text-[13px] leading-relaxed text-foreground-600">
            {project.shortDescription}
          </p>
          <span className="mt-5 inline-flex items-center gap-1.5 font-label text-[12.5px] font-medium text-foreground-800 transition-colors duration-300 group-hover:text-primary-400">
            Zobacz projekt
            <i
              aria-hidden="true"
              className="ri-arrow-right-line text-[14px] transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}