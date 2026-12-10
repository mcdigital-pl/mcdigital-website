import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  breadcrumb: { label: string; path?: string }[];
  children?: ReactNode;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-background-200/60 pb-14 pt-28 lg:pb-20 lg:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-primary-500/[0.09] blur-[130px]"
      />
      <div className="relative mx-auto w-full max-w-page px-5 md:px-8">
        <Reveal>
          <nav aria-label="Ścieżka nawigacji" className="mb-8 flex flex-wrap items-center gap-2.5 font-label text-[11.5px]">
            <Link to="/" className="text-foreground-500 transition-colors hover:text-foreground-900">
              Strona główna
            </Link>
            {breadcrumb.map((item) => (
              <span key={item.label} className="flex items-center gap-2.5">
                <i aria-hidden="true" className="ri-arrow-right-s-line text-[13px] text-foreground-600" />
                {item.path ? (
                  <Link
                    to={item.path}
                    className="text-foreground-500 transition-colors hover:text-foreground-900"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-foreground-700">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <div>
            <Reveal>
              <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-foreground-500">
                <span className="h-px w-8 bg-background-400/60" />
                {eyebrow}
              </div>
            </Reveal>
            <Reveal delay={70}>
              <h1 className="mt-5 text-balance font-heading text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground-950 sm:text-[42px] lg:text-[52px]">
                {title}
              </h1>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <div className="max-w-md text-[14.5px] leading-relaxed text-foreground-600 lg:pb-2">
              {description}
              {children}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}