import { Link, useLocation } from "react-router-dom";
import SiteLayout from "@/components/feature/SiteLayout";
import Button from "@/components/base/Button";

export default function NotFound() {
  const location = useLocation();

  return (
    <SiteLayout>
      <section className="relative flex min-h-[70vh] items-center overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/10 blur-[130px]"
        />
        <div className="relative mx-auto w-full max-w-page px-5 py-24 text-center md:px-8">
          <p className="font-heading text-[64px] font-extrabold leading-none tracking-[-0.05em] text-background-300 sm:text-[96px]">
            404
          </p>
          <h1 className="mt-4 font-heading text-[24px] font-semibold tracking-[-0.03em] text-foreground-950 sm:text-[30px]">
            Ta strona nie istnieje
          </h1>
          <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-foreground-600">
            Adres <span className="font-label text-[12.5px] text-foreground-800">{location.pathname}</span>{" "}
            nie został znaleziony. Wróć na stronę główną lub zobacz ofertę.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/" variant="primary" arrow>
              Strona główna
            </Button>
            <Link
              to="/uslugi"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-background-300/70 px-5 py-2.5 font-label text-[13.5px] text-foreground-900 transition-colors duration-300 hover:bg-background-100"
            >
              Zobacz usługi
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}