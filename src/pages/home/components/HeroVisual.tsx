export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[28px] bg-primary-500/10 blur-3xl"
      />

      <div className="relative animate-floaty">
        <div className="overflow-hidden rounded-xl border border-background-300/60 bg-background-100/90">
          <div className="flex items-center gap-3 border-b border-background-200/80 px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-background-400/70" />
              <span className="h-2 w-2 rounded-full bg-background-400/50" />
              <span className="h-2 w-2 rounded-full bg-background-400/30" />
            </div>
            <div className="flex h-6 flex-1 items-center justify-center gap-2 rounded-md border border-background-200/80 bg-background-50/70">
              <i aria-hidden="true" className="ri-lock-2-line text-[10px] text-foreground-500" />
              <span className="font-label text-[10.5px] tracking-wide text-foreground-500">
                mcdigital.pl
              </span>
            </div>
            <i aria-hidden="true" className="ri-more-2-fill text-[14px] text-foreground-600" />
          </div>

          <div className="relative aspect-[16/11] w-full overflow-hidden">
            <img
              src="https://readdy.ai/api/search-image?query=Abstract%20premium%20dark%20website%20interface%20design%20with%20deep%20charcoal%20surface%2C%20soft%20blue%20light%20glow%2C%20minimal%20typographic%20layout%20blocks%2C%20subtle%20grid%20lines%2C%20elegant%20editorial%20composition%2C%20no%20readable%20text%2C%20high%20detail%2C%20soft%20studio%20lighting&width=1280&height=880&seq=mcd-hero-browser&orientation=landscape"
              alt="Podgląd nowoczesnego projektu strony internetowej w ciemnej, minimalistycznej stylistyce"
              width={1280}
              height={880}
              fetchPriority="high"
              className="h-full w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-background-50 via-background-50/10 to-transparent"
            />
          </div>
        </div>

        <div className="absolute -right-3 top-16 hidden w-[184px] rounded-lg border border-background-300/60 bg-background-100/95 p-3.5 backdrop-blur-md sm:block">
          <div className="flex items-center justify-between">
            <span className="font-label text-[10px] uppercase tracking-[0.14em] text-foreground-500">
              Wydajność
            </span>
            <i aria-hidden="true" className="ri-speed-up-line text-[13px] text-primary-400" />
          </div>
          <div className="mt-2 flex items-end gap-1">
            <span className="font-heading text-[22px] font-bold leading-none text-foreground-950">98</span>
            <span className="mb-0.5 font-label text-[10px] text-foreground-500">/ 100</span>
          </div>
          <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-background-300/60">
            <div className="h-full w-[92%] rounded-full bg-primary-500" />
          </div>
        </div>

        <div className="absolute -left-4 bottom-10 w-[230px] rounded-lg border border-background-300/60 bg-background-100/95 p-3.5 backdrop-blur-md sm:-left-8">
          <div className="flex items-start gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent-500/15 text-accent-500">
              <i aria-hidden="true" className="ri-mail-check-line text-[14px]" />
            </span>
            <div className="min-w-0">
              <p className="font-label text-[11.5px] font-medium text-foreground-900">
                Nowe zapytanie
              </p>
              <p className="mt-0.5 truncate text-[10.5px] text-foreground-500">
                Formularz kontaktowy · teraz
              </p>
            </div>
          </div>
        </div>

        <div className="absolute -bottom-4 right-6 flex items-center gap-2 rounded-full border border-background-300/60 bg-background-100/95 px-3 py-1.5 backdrop-blur-md">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-500 opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary-500" />
          </span>
          <span className="font-label text-[10.5px] tracking-wide text-foreground-600">
            Responsywna · Mobile first
          </span>
        </div>
      </div>
    </div>
  );
}