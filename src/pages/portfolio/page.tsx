import SiteLayout from "@/components/feature/SiteLayout";
import PageHero from "@/components/feature/PageHero";
import Reveal from "@/components/base/Reveal";
import ContactCtaSection from "@/pages/home/components/ContactCtaSection";
import ProjectRow from "@/pages/portfolio/components/ProjectRow";
import useDocumentMeta from "@/hooks/useDocumentMeta";
import { projects } from "@/mocks/projects";

export default function PortfolioPage() {
  useDocumentMeta({
    title: "Portfolio — projekty koncepcyjne stron | MCDigital",
    description:
      "Projekty koncepcyjne stron internetowych dla kancelarii prawnej, salonu beauty i warsztatu samochodowego. Zobacz kierunek wizualny i zakres prac.",
    path: "/portfolio",
  });

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Portfolio"
        breadcrumb={[{ label: "Portfolio" }]}
        title={
          <>
            Projekty, które pokazują
            <span className="text-primary-400"> możliwości.</span>
          </>
        }
        description="Poniższe projekty są koncepcjami przygotowanymi na potrzeby tego portfolio. Pokazują sposób myślenia o strukturze, typografii i hierarchii informacji w różnych branżach."
      >
        <p className="mt-4 flex items-start gap-2 rounded-md border border-background-200/70 bg-background-100/50 px-3.5 py-3 text-[12px] leading-relaxed text-foreground-500">
          <i aria-hidden="true" className="ri-information-line mt-0.5 text-[14px] text-accent-500" />
          <span>
            To nie są realizacje dla rzeczywistych klientów. Nie publikuję wymyślonych wyników ani
            opinii.
          </span>
        </p>
      </PageHero>

      <div className="mx-auto w-full max-w-page px-5 md:px-8">
        <div className="border-t border-background-200/60">
          {projects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>

      <section className="bg-background-100/50">
        <div className="mx-auto w-full max-w-page px-5 py-14 md:px-8 lg:py-16">
          <Reveal>
            <div className="grid gap-8 rounded-lg border border-background-200/70 bg-background-50/70 p-6 sm:grid-cols-2 lg:p-9">
              <div>
                <h2 className="font-heading text-[20px] font-semibold text-foreground-950 sm:text-[24px]">
                  Jak powstają te koncepcje?
                </h2>
                <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-foreground-600">
                  Każdy projekt zaczyna się od określenia grupy odbiorców i celu strony. Następnie
                  powstaje struktura treści, kierunek wizualny i dopiero na końcu warstwa
                  techniczna.
                </p>
              </div>
              <ul className="grid gap-3 self-center sm:grid-cols-2">
                {[
                  { icon: "ri-focus-3-line", label: "Cel biznesowy" },
                  { icon: "ri-layout-masonry-line", label: "Struktura treści" },
                  { icon: "ri-palette-line", label: "Kierunek wizualny" },
                  { icon: "ri-code-s-slash-line", label: "Warstwa techniczna" },
                ].map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-md border border-background-200/70 bg-background-100/60 px-3.5 py-2.5"
                  >
                    <i aria-hidden="true" className={`${item.icon} text-[15px] text-primary-400`} />
                    <span className="text-[12.5px] text-foreground-700">{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCtaSection />
    </SiteLayout>
  );
}