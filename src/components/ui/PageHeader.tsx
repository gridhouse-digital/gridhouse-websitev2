import { useEffect, useRef } from "react";
import gsap from "gsap";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

interface Props {
  label: string;
  title: string;
  description?: string;
  meta?: { label: string; value: string }[];
}

export default function PageHeader({ title, description, meta }: Props) {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !titleRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
      );
    }, titleRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section className="relative border-b px-4 md:px-12 py-12 md:py-20" style={{ borderColor: "var(--gh-line)" }}>
      <div className="relative max-w-rail mx-auto flex flex-col gap-6">
        <h1
          ref={titleRef}
          className="font-display text-display-lg max-w-4xl"
          style={{ color: "var(--gh-text)" }}
        >
          {title}
        </h1>
        {description && (
          <p className="gh-lead">
            {description}
          </p>
        )}
        {meta && meta.length > 0 && (
          <dl className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-6 border-t border-white/10 pt-6">
            {meta.map((m) => (
              <div key={m.label} className="flex flex-col gap-1">
                <dt className="text-mono-label text-white/55">{m.label}</dt>
                <dd className="text-white text-sm font-normal">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
