import { Link } from "react-router-dom";

const PLATFORM_LINKS = [
  { label: "Compliance", to: "/products/compliance-training" },
  { label: "Capabilities", to: "/services" },
  { label: "Products", to: "/products" },
  { label: "Work", to: "/work" },
];

const SYSTEMS_LINKS = [
  { label: "Industries", to: "/industries" },
  { label: "Process", to: "/process" },
  { label: "Insights", to: "/insights" },
  { label: "Company", to: "/about" },
];

const CONNECT_LINKS = [
  { label: "Contact", to: "/contact" },
  { label: "hello@gridhouse.digital", href: "mailto:hello@gridhouse.digital" },
];

export default function SiteFooter() {
  return (
    <footer className="theme-fixed-dark border-t px-4 md:px-12 py-12 md:py-16" style={{ borderColor: "var(--gh-line)" }}>
      <div className="max-w-rail mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
        <div className="md:col-span-5 flex flex-col items-start gap-4">
          <img
            src="/gridhouse-logo.svg"
            alt="Gridhouse Digital"
            width={2400}
            height={720}
            className="gh-logo-dark h-10 md:h-14 w-auto max-w-none block"
            draggable={false}
          />
          <img
            src="/gridhouse-logo-light.svg"
            alt="Gridhouse Digital"
            width={2400}
            height={720}
            className="gh-logo-light h-10 md:h-14 w-auto max-w-none"
            draggable={false}
          />
          <p className="text-sm font-normal max-w-md" style={{ color: "var(--gh-dark-text-secondary)" }}>
            AI-native operational systems for regulated and workflow-heavy
            businesses — digital products, automation, and intelligent agents
            designed around the work.
          </p>
          <span className="gh-caption" style={{ color: "var(--gh-dark-text-muted)" }}>
            Canada / remote — worldwide
          </span>
          <a
            href="https://www.jotform.com/partnership/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block"
          >
            <img
              src="/jotform-partner-badge.png"
              alt="Jotform Partner"
              width={342}
              height={222}
              className="h-16 md:h-20 w-auto"
              draggable={false}
            />
          </a>
        </div>
        <FooterColumn title="Platform" items={PLATFORM_LINKS} />
        <FooterColumn title="Systems" items={SYSTEMS_LINKS} />
        <FooterColumn title="Connect" items={CONNECT_LINKS} />
      </div>
      <div className="max-w-rail mx-auto mt-12 pt-6 flex flex-col md:flex-row justify-between gap-4" style={{ borderTop: "1px solid var(--gh-line)" }}>
        <span className="gh-caption" style={{ color: "var(--gh-dark-text-muted)" }}>
          © 2026 Gridhouse Digital. All rights reserved.
        </span>
        <span className="gh-caption" style={{ color: "var(--gh-dark-text-muted)" }}>
          Designed and engineered by Gridhouse
        </span>
      </div>
    </footer>
  );
}

interface ColumnLink {
  label: string;
  to?: string;
  href?: string;
}

function FooterColumn({ title, items }: { title: string; items: ColumnLink[] }) {
  return (
    <div className="md:col-span-2 flex flex-col gap-3">
      <span className="text-sm font-semibold" style={{ color: "var(--gh-dark-text)" }}>
        {title}
      </span>
      <ul className="flex flex-col gap-1">
        {items.map((item) => (
          <li key={item.label}>
            {item.to ? (
              <Link to={item.to} className="gh-footer-link inline-flex items-center min-h-11 text-sm">
                {item.label}
              </Link>
            ) : (
              <a href={item.href} className="gh-footer-link inline-flex items-center min-h-11 text-sm">
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
