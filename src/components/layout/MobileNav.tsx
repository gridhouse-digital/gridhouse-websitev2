import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { Icon } from "@iconify/react";
import { NAV_LINKS } from "../../data/nav";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MobileNav({ open, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!open}
      inert={open ? undefined : true}
    >
      <button
        type="button"
        className="absolute inset-0"
        style={{ background: "rgba(15, 15, 15, 0.4)" }}
        onClick={onClose}
        aria-label="Close navigation"
      />
      <div
        ref={panelRef}
        className="absolute top-0 right-0 bottom-0 w-[85%] max-w-sm flex flex-col border-l"
        style={{ background: "var(--gh-bg)", color: "var(--gh-text)", borderColor: "var(--gh-line)" }}
      >
        <header className="flex items-center justify-between px-4 h-16 border-b" style={{ borderColor: "var(--gh-line)" }}>
          <span className="text-base">Menu</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid place-items-center w-11 h-11"
            aria-label="Close navigation"
          >
            <Icon icon="solar:close-square-linear" className="w-5 h-5" />
          </button>
        </header>
        <nav className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-1">
          <NavLink to="/" end onClick={onClose} className="site-nav-link flex items-center gap-3 min-h-11 py-2 text-base border-b" style={{ borderColor: "var(--gh-line)" }}>
            <Icon icon="solar:home-2-linear" className="w-[18px] h-[18px] shrink-0" aria-hidden />
            Home
          </NavLink>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={onClose}
              className="site-nav-link flex items-center min-h-11 py-2 text-base border-b"
              style={{ borderColor: "var(--gh-line)" }}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/contact" onClick={onClose} className="gh-btn gh-btn-primary mt-5">
            <span>Start a project</span>
            <Icon icon="solar:arrow-right-linear" className="w-4 h-4" aria-hidden />
          </NavLink>
        </nav>
      </div>
    </div>
  );
}
