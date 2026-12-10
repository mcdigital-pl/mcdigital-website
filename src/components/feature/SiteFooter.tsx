import { Link } from "react-router-dom";
import Logo from "@/components/base/Logo";
import { navigation, serviceMenuLinks, legalLinks, siteInfo } from "@/mocks/site";

export default function SiteFooter() {
  return (
    <footer className="bg-background-950 text-foreground-100">
      <div className="mx-auto w-full max-w-page px-5 pb-8 pt-16 md:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 border-b border-foreground-200/25 pb-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:gap-10">
          <div className="max-w-sm">
            <Logo className="text-foreground-50" />
            <p className="mt-3 text-[12.5px] text-foreground-300">{siteInfo.ownerName}</p>
            <p className="mt-5 text-[14px] leading-relaxed text-foreground-200">
              {siteInfo.shortDescription}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-foreground-200/30 px-3 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-500 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary-500" />
              </span>
              <span className="text-[12px] text-foreground-200">{siteInfo.availability}</span>
            </div>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-foreground-300">
              Nawigacja
            </h3>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[14px] text-foreground-100 transition-colors duration-300 hover:text-foreground-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-foreground-300">
              Usługi
            </h3>
            <ul className="mt-5 space-y-3">
              {serviceMenuLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[14px] text-foreground-100 transition-colors duration-300 hover:text-foreground-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-foreground-300">
              Kontakt
            </h3>
            <ul className="mt-5 space-y-3 text-[14px]">
              <li>
                <a
                  href={`mailto:${siteInfo.email}`}
                  className="inline-flex items-center gap-2 text-foreground-100 transition-colors duration-300 hover:text-foreground-50"
                >
                  <i aria-hidden="true" className="ri-mail-line text-[16px] text-foreground-300" />
                  {siteInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={siteInfo.linkedin}
                  className="inline-flex items-center gap-2 text-foreground-100 transition-colors duration-300 hover:text-foreground-50"
                >
                  <i aria-hidden="true" className="ri-linkedin-box-line text-[16px] text-foreground-300" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteInfo.phoneHref}`}
                  className="inline-flex items-center gap-2 text-foreground-100 transition-colors duration-300 hover:text-foreground-50"
                >
                  <i aria-hidden="true" className="ri-phone-line text-[16px] text-foreground-300" />
                  {siteInfo.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-foreground-300">
                <i aria-hidden="true" className="ri-map-pin-line text-[16px]" />
                {siteInfo.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <p className="text-[12.5px] text-foreground-300">{siteInfo.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-[12.5px] text-foreground-300 underline-offset-4 transition-colors duration-300 hover:text-foreground-100 hover:underline"
              >
                {item.label}
              </Link>
            ))}
            <span className="text-[12.5px] text-foreground-300">{siteInfo.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}