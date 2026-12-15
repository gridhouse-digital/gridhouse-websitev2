import type { Industry } from "../../data/industries";

interface Props {
  industry: Industry;
}

export default function IndustryPanel({ industry }: Props) {
  const featured = industry.featured;
  return (
    <article
      className="border p-5 sm:p-6 md:p-8"
      style={{
        borderColor: "var(--gh-line)",
        background: featured ? "var(--gh-band-bg)" : "var(--gh-surface)",
        borderRadius: "var(--gh-radius-lg)",
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-3 flex flex-col gap-3">
          <h3 className="text-display-sm font-display leading-tight" style={{ color: "var(--gh-text)" }}>
            {industry.name}
          </h3>
        </div>
        <div className="lg:col-span-4 flex flex-col gap-2">
          <span className="gh-caption">Pain points</span>
          <ul className="flex flex-col gap-1.5">
            {industry.painPoints.map((p) => (
              <li key={p} className="text-sm" style={{ color: "var(--gh-text-secondary)" }}>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div>
            <span className="gh-caption">Gridhouse fit</span>
            <p className="mt-2 text-body-sm font-normal" style={{ color: "var(--gh-text)" }}>
              {industry.gridhouseFit}
            </p>
          </div>
          <p className="gh-caption">{industry.mappedOfferings.join(", ")}</p>
          <ul className="mt-2 flex flex-col gap-1.5">
            {industry.useCases.map((u) => (
              <li key={u} className="text-sm" style={{ color: "var(--gh-text-secondary)" }}>
                {u}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
