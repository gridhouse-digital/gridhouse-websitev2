import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import type { CaseStudy } from "../../data/caseStudies";
import StatusBadge from "./StatusBadge";
import { urlFor } from "../../lib/sanity";
import type { SanityImageSource } from "@sanity/image-url";

interface Props {
  caseStudy: CaseStudy;
}

export default function CaseStudyCard({ caseStudy }: Props) {
  const className = "gh-panel group flex flex-col";

  const inner = (
    <>
      <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 bg-ink-deep">
        <span className="gh-caption">{caseStudy.kind}</span>
        <span className="gh-caption">
          {caseStudy.displayId ? caseStudy.displayId : "Case study"}
        </span>
      </div>
      <div className="aspect-video relative flex items-center justify-center border-b overflow-hidden" style={{ background: "var(--gh-band-bg)", borderColor: "var(--gh-line)" }}>
        {caseStudy.coverImage ? (
          <img
            src={urlFor(caseStudy.coverImage as SanityImageSource).width(800).height(450).fit("crop").auto("format").url()}
            alt={caseStudy.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <p className="gh-caption">Input, system, outcome</p>
        )}
      </div>
      <div className="p-6 flex flex-col gap-4 flex-1">
        {caseStudy.clientLabel && (
          <span className="gh-caption">{caseStudy.clientLabel}</span>
        )}
        <h3 className="text-white text-lg font-display font-light leading-snug">
          {caseStudy.title}
        </h3>
        <p className="text-white/70 text-body-sm font-normal">{caseStudy.problem}</p>
        {caseStudy.evidenceBasis && (
          <p className="text-sm font-normal" style={{ color: "var(--gh-text-secondary)" }}>
            <span className="block gh-caption">Basis</span>
            {caseStudy.evidenceBasis}
          </p>
        )}
        {caseStudy.outcomes && caseStudy.outcomes.length > 0 ? (
          <ul className="flex flex-col gap-1.5">
            {caseStudy.outcomes.map((o) => (
              <li key={o} className="text-sm font-normal" style={{ color: "var(--gh-text-secondary)" }}>
                {o}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-body-sm font-normal" style={{ color: "var(--gh-text-secondary)" }}>
            {caseStudy.solution}
          </p>
        )}
        <div className="mt-auto flex flex-col gap-3">
          <p className="gh-caption">{caseStudy.stack.join(", ")}</p>
          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <StatusBadge label={caseStudy.status} variant="active" />
            <Icon
              icon={caseStudy.slug ? "solar:arrow-right-linear" : "solar:arrow-right-up-linear"}
              className="w-4 h-4 text-white/40 group-hover:text-accent transition-colors"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </>
  );

  if (caseStudy.slug) {
    return (
      <Link to={`/work/${caseStudy.slug}`} className={className}>
        {inner}
      </Link>
    );
  }

  return (
    <article className={className}>
      {inner}
    </article>
  );
}
