import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "@/components/base/Logo";
import { navigation } from "@/mocks/site";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth ${
        scrolled || open
          ? "border-b border-background-200/70 bg-background-50/90 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="flex h-[72px] items-center justify-between px-5 md:px-8 lg:h-[80px] lg:px-12">
        <Logo className="text-foreground-950" />

        <nav aria-label="Nawigacja główna" className="hidden flex-1 items-center justify-center lg:flex">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `relative inline-flex items-center rounded-md px-3.5 py-2 text-[14px] font-label transition-colors duration-300 ${
                      isActive
                        ? "text-foreground-950"
                        : "text-foreground-600 hover:text-foreground-950"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-1 left-1/2 h-[2px] w-[2px] -translate-x-1/2 rounded-full bg-primary-500 transition-all duration-300 ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/kontakt"
            className="group hidden items-center gap-2 whitespace-nowrap rounded-md bg-primary-500 px-5 py-2.5 text-[14px] font-label font-medium text-background-50 transition-all duration-300 hover:bg-primary-600 sm:inline-flex"
          >
            Porozmawiajmy
            <i
              aria-hidden="true"
              className="ri-arrow-right-up-line text-[15px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Zamknij menu" : "Otwórz menu"}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-background-300/70 text-foreground-900 transition-colors duration-300 hover:bg-background-200/60 lg:hidden"
          >
            <i aria-hidden="true" className={`text-[20px] ${open ? "ri-close-line" : "ri-menu-4-line"}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-background-200/70 transition-[max-height,opacity] duration-500 ease-smooth lg:hidden ${
          open ? "max-h-[520px] border-t opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-background-50/95 px-5 pb-6 pt-3 backdrop-blur-xl">
          <ul className="flex flex-col">
            {navigation.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `flex items-center justify-between border-b border-background-200/60 py-3.5 text-[15px] font-label transition-colors ${
                      isActive ? "text-primary-700" : "text-foreground-800"
                    }`
                  }
                >
                  {item.label}
                  <i aria-hidden="true" className="ri-arrow-right-s-line text-[18px] text-foreground-500" />
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to="/kontakt"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-primary-500 px-5 py-3 text-[15px] font-label font-medium text-background-50 transition-colors duration-300 hover:bg-primary-600"
          >
            Porozmawiajmy
            <i aria-hidden="true" className="ri-arrow-right-line text-[16px]" />
          </Link>
        </div>
      </div>
    </header>
  );
}