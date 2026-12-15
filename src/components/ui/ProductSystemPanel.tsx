import { Link } from "react-router-dom";
import type { Product } from "../../data/products";
import StatusBadge from "./StatusBadge";

interface Props {
  product: Product;
  cta?: { label: string; to: string };
}

const LIFECYCLE_VARIANT: Record<Product["lifecycle"], "active" | "muted" | "accent"> = {
  Production: "active",
  Beta: "accent",
  Development: "muted",
};

export default function ProductSystemPanel({ product, cta }: Props) {
  return (
    <article className="gh-panel">
      <header className="flex items-center justify-between border-b px-6 py-3" style={{ borderColor: "var(--gh-line)" }}>
        <div className="flex items-center gap-3">
          {product.code ? <span className="gh-caption">{product.code}</span> : null}
        </div>
        <StatusBadge label={product.status} variant={LIFECYCLE_VARIANT[product.lifecycle]} />
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
        <div className="bg-ink p-5 sm:p-6 md:p-8 flex flex-col gap-4">
          <h3 className="text-white text-display-sm font-display font-light leading-tight">
            {product.name}
          </h3>
          {product.tagline ? (
            <p className="text-sm font-normal text-white/60">{product.tagline}</p>
          ) : null}
          <p className="text-white/50 text-body-md font-normal">
            {product.description}
          </p>
          <dl className={`mt-2 grid gap-4 border-t border-white/10 pt-4 ${product.code ? "grid-cols-2" : "grid-cols-1"}`}>
            <div>
              <dt className="text-mono-label text-white/55">Lifecycle</dt>
              <dd className="text-white text-sm font-normal">{product.lifecycle}</dd>
            </div>
            {product.code ? (
              <div>
                <dt className="text-mono-label text-white/55">Code</dt>
                <dd className="text-white text-sm font-normal">{product.code}</dd>
              </div>
            ) : null}
          </dl>
        </div>
        <div className="bg-ink p-5 sm:p-6 md:p-8 flex flex-col gap-6">
          <div>
            <span className="text-mono-label text-accent">Capabilities</span>
            <ul className="mt-3 flex flex-col gap-2">
              {product.capabilities.map((c) => (
                <li key={c} className="text-sm" style={{ color: "var(--gh-text)" }}>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="gh-caption">Integrations</span>
            <p className="mt-2 text-sm" style={{ color: "var(--gh-text)" }}>
              {product.integrations.join(", ")}
            </p>
          </div>
        </div>
      </div>
      {cta && (
        <div className="border-t border-white/10 px-6 py-4 flex items-center justify-between">
          <Link to={cta.to} className="gh-link inline-flex items-center min-h-11">
            {cta.label}
          </Link>
        </div>
      )}
    </article>
  );
}
