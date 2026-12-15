import { useCallback, useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { NAV_LINKS } from "../../data/nav";
import { useTheme } from "../../hooks/useTheme";
import MobileNav from "./MobileNav";

function useScrolled(threshold = 8): boolean {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [threshold]);
  return scrolled;
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const { theme, toggleTheme } = useTheme();
  const closeMenu = useCallback(() => setOpen(false), []);

  return (
    <>
      <header className={`site-header fixed top-0 inset-x-0 z-30 flex items-center justify-between h-16 px-4 md:px-12 ${scrolled ? "" : ""}`}>
        <Link
          to="/"
          className="flex items-center group shrink min-w-0"
          aria-label="Gridhouse Digital — home"
        >
          <img
            src="/gridhouse-logo.svg"
            alt=""
            width={2400}
            height={520}
            className="gh-logo-dark h-8 md:h-10 w-auto max-w-none block"
            draggable={false}
          />
          <img
            src="/gridhouse-logo-light.svg"
            alt=""
            width={2400}
            height={520}
            className="gh-logo-light h-8 md:h-10 w-auto max-w-none"
            draggable={false}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
          <NavLink to="/" end className="site-nav-link grid place-items-center w-11 h-11" aria-label="Home">
            <Icon icon="solar:home-2-linear" className="w-[18px] h-[18px]" />
          </NavLink>
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className="site-nav-link text-nav-label py-2.5">
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="hidden lg:inline-flex gh-btn gh-btn-secondary">
            Start a project
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="grid place-items-center w-11 h-11 shrink-0"
            style={{ color: "var(--gh-text)" }}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
          >
            <Icon
              icon={theme === "light" ? "solar:moon-linear" : "solar:sun-2-linear"}
              className="w-[18px] h-[18px]"
            />
          </button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="lg:hidden grid place-items-center w-11 h-11 shrink-0"
            style={{ color: "var(--gh-text)" }}
            aria-label="Open navigation"
          >
            <Icon icon="solar:hamburger-menu-linear" className="w-5 h-5" />
          </button>
        </div>
      </header>
      <div className="h-16" aria-hidden />
      <MobileNav open={open} onClose={closeMenu} />
    </>
  );
}
