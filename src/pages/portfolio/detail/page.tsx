import { Link, useParams } from "react-router-dom";
import SiteLayout from "@/components/feature/SiteLayout";
import Reveal from "@/components/base/Reveal";
import Button from "@/components/base/Button";
import ContactCtaSection from "@/pages/home/components/ContactCtaSection";
import useDocumentMeta from "@/hooks/useDocumentMeta";
import { projects } from "@/mocks/projects";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = projects.findIndex((item) => item.slug === slug);
  const project = index >= 0 ? projects[index] : undefined;
  const nextProject = projects[(index + 1) % projects.length];

  useDocumentMeta({
    title: project
      ? `${project.name} — projekt koncepcyjny | MCDigital`
      : "Projekt nie znaleziony | MCDigital",
    description: project
      ? project.shortDescription
      : "Wybrany projekt nie został znaleziony.",
    path: project ? `/portfolio/${project.slug}` : "/portfolio",
  });

  if (!project) {
    return (
      <SiteLayout>
        <section className="mx-auto flex min-h-[60vh] w-full max-w-page flex-col items-center justify-center px-5 py-32 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-background-300/60 text-foreground-600">
            <i aria-hidden="true" className="ri-search-line text-[20px]" />
          </span>
          <h1 className="mt-6 font-heading text-[26px] font-semibold text-foreground-950">
            Nie znaleziono projektu
          </h1>
          <p className="mt-3 max-w-sm text-[14px] text-foreground-600">
            Projekt, którego szukasz, mógł zostać przeniesiony. Zobacz pełne portfolio.
          </p>
          <div className="mt-7">
            <Button to="/portfolio" variant="primary" arrow>
              Wróć do portfolio
            </Button>
          </div>
        </section>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="border-b border-background-200/60 pb-12 pt-28 lg:pt-36">
        <div className="mx-auto w-full max-w-page px-5 md:px-8">
          <Reveal>
            <nav aria-label="Ścieżka nawigacji" className="flex flex-wrap items-center gap-2.5 font-label text-[11.5px]">
              <Link to="/" className="text-foreground-500 transition-colors hover:text-foreground-900">
                Strona główna
              </Link>
              <i aria-hidden="true" className="ri-arrow-right-s-line text-[13px] text-foreground-600" />
              <Link to="/portfolio" className="text-foreground-500 transition-colors hover:text-foreground-900">
                Portfolio
              </Link>
              <i aria-hidden="true" className="ri-arrow-right-s-line text-[13px] text-foreground-600" />
              <span className="text-foreground-700">{project.name}</span>
            </nav>
          </Reveal>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
            <div>
              <Reveal>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-accent-500/40 bg-accent-500/10 px-2.5 py-1 font-label text-[10.5px] uppercase tracking-[0.12em] text-accent-400">
                    {project.tag}
                  </span>
                  <span className="rounded-full border border-background-300/60 px-2.5 py-1 font-label text-[10.5px] uppercase tracking-[0.12em] text-foreground-600">
                    {project.industry}
                  </span>
                </div>
              </Reveal>
              <Reveal delay={60}>
                <h1 className="mt-5 font-heading text-[34px] font-semibold leading-[1.05] tracking-[-0.04em] text-foreground-950 sm:text-[46px] lg:text-[56px]">
                  {project.name}
                </h1>
              </Reveal>
            </div>
            <Reveal delay={120}>
              <p className="max-w-md text-[14.5px] leading-relaxed text-foreground-600">
                {project.summary}
              </p>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <div className="mt-10 grid grid-cols-2 gap-5 border-t border-background-200/60 pt-6 sm:grid-cols-4">
              <div>
                <p className="font-label text-[10.5px] uppercase tracking-[0.16em] text-foreground-500">
                  Branża
                </p>
                <p className="mt-1.5 text-[13px] text-foreground-800">{project.industry}</p>
              </div>
              <div>
                <p className="font-label text-[10.5px] uppercase tracking-[0.16em] text-foreground-500">
                  Typ projektu
                </p>
                <p className="mt-1.5 text-[13px] text-foreground-800">Strona firmowa</p>
              </div>
              <div>
                <p className="font-label text-[10.5px] uppercase tracking-[0.16em] text-foreground-500">
                  Zakres
                </p>
                <p className="mt-1.5 text-[13px] text-foreground-800">Koncepcja + UI</p>
              </div>
              <div>
                <p className="font-label text-[10.5px] uppercase tracking-[0.16em] text-foreground-500">
                  Status
                </p>
                <p className="mt-1.5 text-[13px] text-foreground-800">Projekt koncepcyjny</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-page px-5 pt-10 md:px-8 lg:pt-14">
        <Reveal>
          <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-background-200/70 bg-background-100">
            <img
              src={project.desktopPreview}
              alt={`${project.name} — podgląd układu strony na komputerze`}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-page px-5 py-14 md:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div>
              <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-foreground-500">
                <span className="h-px w-8 bg-background-400/60" />
                Cel projektu
              </div>
              <h2 className="mt-5 font-heading text-[24px] font-semibold leading-snug tracking-[-0.03em] text-foreground-950 sm:text-[30px]">
                {project.businessType}
              </h2>
              <p className="mt-4 text-[13.5px] leading-relaxed text-foreground-600">
                {project.overview}
              </p>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="rounded-lg border border-background-200/70 bg-background-100/40 p-6 lg:p-7">
              <h3 className="font-label text-[11px] uppercase tracking-[0.18em] text-foreground-500">
                Założenia projektowe
              </h3>
              <ul className="mt-5 space-y-4">
                {project.objectives.map((objective, objectiveIndex) => (
                  <li key={objective} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-background-300/60 font-label text-[10px] text-primary-400">
                      0{objectiveIndex + 1}
                    </span>
                    <span className="text-[13px] leading-relaxed text-foreground-700">
                      {objective}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-background-200/60 bg-background-100/50">
        <div className="mx-auto w-full max-w-page px-5 py-14 md:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div>
                <h2 className="font-heading text-[24px] font-semibold tracking-[-0.03em] text-foreground-950 sm:text-[30px]">
                  Kierunek wizualny
                </h2>
                <p className="mt-4 text-[13.5px] leading-relaxed text-foreground-600">
                  {project.designDirection}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {project.designNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <i aria-hidden="true" className="ri-check-line mt-0.5 text-[14px] text-primary-400" />
                      <span className="text-[12.5px] leading-relaxed text-foreground-700">{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="rounded-lg border border-background-200/70 bg-background-50 p-6 lg:p-7">
                <div className="flex items-center justify-between">
                  <h3 className="font-label text-[11px] uppercase tracking-[0.18em] text-foreground-500">
                    Paleta projektu
                  </h3>
                  <i aria-hidden="true" className="ri-palette-line text-[16px] text-foreground-500" />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {project.palette.map((swatch) => (
                    <div key={swatch.name}>
                      <div
                        className="h-16 w-full rounded-md border border-background-300/50"
                        style={{ backgroundColor: swatch.value }}
                        aria-hidden="true"
                      />
                      <p className="mt-2 text-[11.5px] text-foreground-700">{swatch.name}</p>
                      <p className="font-label text-[10.5px] uppercase text-foreground-500">
                        {swatch.value}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 border-t border-background-200/70 pt-5">
                  <h3 className="font-label text-[11px] uppercase tracking-[0.18em] text-foreground-500">
                    Typografia
                  </h3>
                  <p className="mt-2 text-[13px] text-foreground-800">{project.typography}</p>
                </div>
                <div className="mt-5 border-t border-background-200/70 pt-5">
                  <h3 className="font-label text-[11px] uppercase tracking-[0.18em] text-foreground-500">
                    Zakres prac
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.scope.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-background-300/60 px-3 py-1 font-label text-[11px] text-foreground-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-page px-5 py-14 md:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <h2 className="font-heading text-[24px] font-semibold tracking-[-0.03em] text-foreground-950 sm:text-[30px]">
              Najważniejsze funkcje
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.features.map((feature, featureIndex) => (
                <li
                  key={feature}
                  className="rounded-lg border border-background-200/70 bg-background-100/40 p-4"
                >
                  <span className="font-label text-[10px] tracking-[0.18em] text-foreground-500">
                    0{featureIndex + 1}
                  </span>
                  <p className="mt-2 text-[13px] leading-relaxed text-foreground-800">{feature}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-background-200/60 bg-background-100/50">
        <div className="mx-auto w-full max-w-page px-5 py-14 md:px-8 lg:py-20">
          <Reveal>
            <h2 className="font-heading text-[24px] font-semibold tracking-[-0.03em] text-foreground-950 sm:text-[30px]">
              Widoki projektu
            </h2>
            <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-foreground-600">
              Układ zaprojektowany równolegle dla komputera i telefonu — z zachowaniem tej samej
              hierarchii informacji.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 lg:grid-cols-[1fr_320px]">
            <Reveal>
              <div className="overflow-hidden rounded-lg border border-background-200/70 bg-background-50">
                <div className="flex items-center gap-2 border-b border-background-200/70 px-4 py-2.5">
                  <i aria-hidden="true" className="ri-computer-line text-[13px] text-foreground-500" />
                  <span className="font-label text-[10.5px] uppercase tracking-[0.14em] text-foreground-500">
                    Desktop
                  </span>
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={project.desktopPreview}
                    alt={`${project.name} — widok desktopowy strony`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="mx-auto w-full max-w-[260px] overflow-hidden rounded-[26px] border border-background-300/70 bg-background-50 p-2">
                <div className="flex justify-center pb-2 pt-1">
                  <span className="h-1 w-10 rounded-full bg-background-400/70" />
                </div>
                <div className="aspect-[9/17] w-full overflow-hidden rounded-[18px]">
                  <img
                    src={project.mobilePreview}
                    alt={`${project.name} — widok mobilny strony`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-page px-5 py-12 md:px-8 lg:py-16">
        <Reveal>
          <Link
            to={`/portfolio/${nextProject.slug}`}
            className="group flex flex-col justify-between gap-6 rounded-lg border border-background-200/70 bg-background-100/40 p-6 transition-colors duration-300 hover:border-primary-400/40 sm:flex-row sm:items-center lg:p-8"
          >
            <div>
              <p className="font-label text-[10.5px] uppercase tracking-[0.16em] text-foreground-500">
                Następny projekt
              </p>
              <p className="mt-2 font-heading text-[22px] font-semibold text-foreground-950 sm:text-[26px]">
                {nextProject.name}
              </p>
              <p className="mt-1 text-[12.5px] text-foreground-600">{nextProject.industry}</p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-background-300/60 text-foreground-800 transition-all duration-300 group-hover:border-primary-400/60 group-hover:text-primary-400">
              <i aria-hidden="true" className="ri-arrow-right-line text-[17px]" />
            </span>
          </Link>
        </Reveal>
      </section>

      <ContactCtaSection />
    </SiteLayout>
  );
}