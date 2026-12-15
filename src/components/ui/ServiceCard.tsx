import { Link } from "react-router-dom";
import type { Service } from "../../data/services";
import CTAButton from "./CTAButton";

interface Props {
  service: Service;
}

export default function ServiceCard({ service }: Props) {
  const featured = service.featured ?? false;

  return (
    <article
      className="border-t px-6 py-10"
      style={{ borderColor: "var(--gh-line)", background: featured ? "var(--gh-band-bg)" : undefined }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-3 flex flex-col gap-3">
          <h3 className="text-display-sm font-display leading-tight" style={{ color: "var(--gh-text)" }}>
            {service.title}
          </h3>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <p className="text-white/50 text-body-md font-normal">
            {service.description}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {featured ? (
              <CTAButton variant="secondary" to="/contact" icon="solar:arrow-right-linear">
                Request scope
              </CTAButton>
            ) : (
              <Link to="/contact" className="gh-link inline-flex items-center min-h-11">
                Request scope
              </Link>
            )}
            {service.learnMoreTo && (
              <Link to={service.learnMoreTo} className="gh-link inline-flex items-center min-h-11">
                See live systems
              </Link>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 grid grid-cols-1 gap-6">
          <DetailBlock label="Solves" items={service.problemsSolved} />
          <DetailBlock label="Deliverables" items={service.deliverables} />
          <DetailBlock label="Best fit" items={service.bestFitClients} />
        </div>
      </div>
    </article>
  );
}

function DetailBlock({
  label,
  items,
}: {
  label: string;
  items: string[];
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-mono-label text-white/55">{label}</span>
      <ul className="flex flex-col gap-1.5">
        {items.map((item) => (
          <li key={item} className="text-sm font-normal" style={{ color: "var(--gh-text)" }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
