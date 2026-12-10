import Reveal from "@/components/base/Reveal";
import Button from "@/components/base/Button";
import { siteInfo } from "@/mocks/site";

const principles = [
  { icon: "ri-layout-masonry-line", label: "Design i technologia w jednym procesie" },
  { icon: "ri-chat-smile-2-line", label: "Bezpośrednia komunikacja, bez pośredników" },
  { icon: "ri-file-list-3-line", label: "Jasno opisany zakres i etapy prac" },
];

export default function AboutSection() {
  return (
    <section className="bg-background-950">
      <div className="mx-auto w-full max-w-page px-5 py-16 md:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <div>
              <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-foreground-300">
                <span className="h-px w-8 bg-foreground-200/50" />
                Studio
              </div>
              <h2 className="mt-5 max-w-xl text-balance font-heading text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] text-foreground-50 sm:text-[32px] lg:text-[40px]">
                Technologia, design i praktyczne podejście do biznesu.
              </h2>
              <div className="mt-6 max-w-xl space-y-4 text-[14.5px] leading-relaxed text-foreground-200">
                <p>
                  Nazywam się Maksym Chepurnyi i prowadzę MCDigital — niezależne studio
                  projektowania i tworzenia stron internetowych. Łączę doświadczenie w
                  programowaniu z dbałością o design i potrzeby biznesowe klientów.
                </p>
                <p>
                  Współpracując ze mną, masz bezpośredni kontakt z osobą odpowiedzialną za
                  realizację Twojego projektu — od pierwszej rozmowy po uruchomienie strony.
                </p>
              </div>
              <div className="mt-8">
                <Button to="/o-mnie" variant="solid-dark" size="lg" arrow>
                  Poznaj mnie
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-lg border border-foreground-200/25 bg-background-50 p-6 lg:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-heading text-[18px] font-extrabold tracking-[-0.04em] text-foreground-950">
                    MC<span className="font-medium opacity-50">Digital</span>
                  </p>
                  <p className="mt-1.5 text-[11.5px] uppercase tracking-[0.16em] text-foreground-400">
                    {siteInfo.tagline}
                  </p>
                  <p className="mt-2 text-[12.5px] text-foreground-800">{siteInfo.ownerName}</p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-background-300/60 text-primary-400">
                  <i aria-hidden="true" className="ri-sparkling-2-line text-[16px]" />
                </span>
              </div>

              <ul className="mt-7 space-y-4">
                {principles.map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-background-200 text-primary-400">
                      <i aria-hidden="true" className={`${item.icon} text-[13px]`} />
                    </span>
                    <span className="text-[13px] leading-relaxed text-foreground-700">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex items-center justify-between border-t border-background-300/50 pt-5">
                <span className="font-label text-[11px] uppercase tracking-[0.14em] text-foreground-400">
                  {siteInfo.location}
                </span>
                <span className="flex items-center gap-1.5 font-label text-[11.5px] text-foreground-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
                  Otwarte na projekty
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}