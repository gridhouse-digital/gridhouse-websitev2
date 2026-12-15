import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import CTAButton from "../components/ui/CTAButton";
import StatusBadge from "../components/ui/StatusBadge";
import SectionHeader from "../components/ui/SectionHeader";
import HeroTicker from "../components/visuals/HeroTicker";
import ProductUiPreview from "../components/visuals/ProductUiPreview";
import ProductSystemPanel from "../components/ui/ProductSystemPanel";
import { SERVICES } from "../data/services";
import { INDUSTRIES } from "../data/industries";
import { PRODUCTS } from "../data/products";
import { COMPLIANCE_DEMO_PATH } from "../data/naming";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const HERO_LINES = [
  { text: "Turn complex operations", color: "text-white" },
  { text: "into systems", color: "text-white" },
  { text: "that move.", color: "text-accent-display" },
];

const BUYER_PROOF = [
  {
    label: "Production engagement",
    value: "Gridhouse Compliance",
    to: "/products/compliance-training",
  },
  {
    label: "Operational change",
    value: "Credential tracking moved from spreadsheets to auditable records",
    to: "/work/healthcare-compliance-training-platform",
  },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const subCopyRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const visualRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduced || !heroRef.current) return;
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>("[data-hero-line]");
      gsap.fromTo(
        lines,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0,
          ease: "power2.out",
        },
      );
      const fadeTargets = [subCopyRef.current, ctaRef.current, visualRef.current].filter(Boolean);
      if (fadeTargets.length) {
        gsap.fromTo(
          fadeTargets,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
            stagger: 0,
            delay: 0.15,
          },
        );
      }
    }, heroRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <>
      <div className="flex min-h-[calc(100svh-60px)] flex-col sm:min-h-[calc(100svh-72px)]">
        <section
          ref={heroRef}
          className="relative flex flex-1 flex-col border-b"
          style={{ borderColor: "var(--gh-line)" }}
        >
          <div className="relative z-10 flex flex-1 items-center px-4 py-12 md:px-12 md:py-16">
            <div className="mx-auto grid w-full max-w-rail items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6 xl:col-span-5">
                <h1 className="font-display text-display-hero mb-5" style={{ color: "var(--gh-text)" }}>
                  {HERO_LINES.map((line, i) => (
                    <span
                      key={i}
                      data-hero-line
                      className={`block ${line.color}`}
                    >
                      {line.text}
                    </span>
                  ))}
                </h1>
                <p ref={subCopyRef} className="gh-lead mb-6">
                  Gridhouse designs digital products, automation, and intelligent
                  agents around the way regulated and workflow-heavy teams
                  actually work — with deep experience in healthcare operations.
                </p>
                <div ref={ctaRef} className="flex flex-wrap items-center gap-4 mb-5">
                  <CTAButton variant="primary" to="/contact" icon="solar:arrow-right-linear">
                    Start a project
                  </CTAButton>
                  <CTAButton variant="secondary" to="/work">
                    View selected work
                  </CTAButton>
                </div>
                <p className="gh-caption text-base">
                  Product engineering · Workflow automation · Intelligent agents
                </p>
              </div>
              <div ref={visualRef} className="lg:col-span-6 xl:col-span-7">
                <ProductUiPreview variant="workflow" />
              </div>
            </div>
          </div>
        </section>
      </div>

      <section
        aria-label="Featured product"
        className="border-b bg-ink-deep"
        style={{ borderColor: "var(--gh-line)" }}
      >
        <div className="mx-auto grid max-w-rail items-center gap-8 px-4 py-12 md:px-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="flex max-w-3xl flex-col gap-4">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <h2 className="font-display text-display-md" style={{ color: "var(--gh-text)" }}>
                Gridhouse Compliance: training compliance for Pennsylvania ODP providers.
              </h2>
              <p className="gh-caption">Featured product</p>
            </div>
            <p className="gh-lead">
              Track required staff training, issue certificates, catch overdue staff before inspections, and see it all on one dashboard.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <CTAButton variant="primary" to={COMPLIANCE_DEMO_PATH} icon="solar:arrow-right-linear">
              Book a demo
            </CTAButton>
            <CTAButton variant="secondary" to="/products/compliance-training">
              See the platform
            </CTAButton>
          </div>
        </div>
      </section>

      <section
        aria-label="Delivery proof"
        className="border-b border-white/10 bg-ink-deep"
      >
        <div className="mx-auto grid max-w-rail grid-cols-1 divide-y divide-white/10 md:grid-cols-2 md:divide-x md:divide-y-0">
            {BUYER_PROOF.map((proof) => (
              <Link
                key={proof.label}
                to={proof.to}
                className="group flex min-h-[72px] items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-white/[0.025] sm:px-6"
              >
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="gh-caption">
                    {proof.label}
                  </span>
                  <span className="text-sm font-normal leading-snug text-white/75 transition-colors group-hover:text-white">
                    {proof.value}
                  </span>
                </span>
                <Icon
                  icon="solar:arrow-right-linear"
                  className="h-4 w-4 shrink-0 text-white/35 transition-colors group-hover:text-accent"
                  aria-hidden
                />
              </Link>
            ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="relative px-4 sm:px-6 md:px-12 py-12 sm:py-16 md:py-20">
        <div className="max-w-rail mx-auto flex flex-col gap-10">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <SectionHeader
              label="CAPABILITIES / 01"
              title="One partner across product, automation, and AI."
              description="Start with one operational bottleneck or compose the full system — digital products, portals, automations, agents, and the infrastructure connecting them."
            />
            <Link
              to="/services"
              className="gh-link inline-flex items-center gap-2 min-h-11"
            >
              View all capabilities <Icon icon="solar:arrow-right-linear" className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="flex flex-col">
            {SERVICES.slice(0, 4).map((s, index) => (
              <Link
                key={s.id}
                to="/services"
                className="group grid gap-2 border-t py-6 md:grid-cols-12 md:items-baseline"
                style={{ borderColor: "var(--gh-line)" }}
              >
                <h3
                  className={`font-display md:col-span-4 ${index === 0 ? "text-display-sm" : "text-xl"}`}
                  style={{ color: "var(--gh-text)" }}
                >
                  {s.title}
                </h3>
                <p className="text-sm md:col-span-8" style={{ color: "var(--gh-text-secondary)" }}>
                  {s.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES PREVIEW */}
      <section className="relative px-4 md:px-12 py-12 md:py-24 border-t" style={{ borderColor: "var(--gh-line)" }}>
        <div className="max-w-rail mx-auto flex flex-col gap-10">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <SectionHeader
              title="Built for operators in five sectors."
              description="Healthcare is our deepest engagement; the rest follow the same operational pattern — replace manual work with designed systems."
            />
            <Link to="/industries" className="gh-link inline-flex items-center gap-2 min-h-11">
              View all sectors <Icon icon="solar:arrow-right-linear" className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {INDUSTRIES.slice(0, 1).map((i) => (
              <Link
                key={i.id}
                to="/industries"
                className="gh-panel lg:w-[42%] p-8 md:p-10 flex flex-col gap-4"
              >
                <h3 className="text-display-md font-display" style={{ color: "var(--gh-text)" }}>
                  {i.name}
                </h3>
                <p className="text-body-md font-normal max-w-md" style={{ color: "var(--gh-text-secondary)" }}>
                  {i.gridhouseFit}
                </p>
                <p className="gh-caption">{i.mappedOfferings.join(", ")}</p>
                <span className="gh-caption mt-auto pt-4">
                  {i.painPoints.length} pain points · {i.useCases.length} use cases
                </span>
              </Link>
            ))}

            <div className="lg:w-[58%] grid grid-cols-1 sm:grid-cols-2 gap-6">
              {INDUSTRIES.slice(1).map((i) => (
                <Link key={i.id} to="/industries" className="gh-panel p-6 flex flex-col gap-3">
                  <h3 className="text-lg font-display" style={{ color: "var(--gh-text)" }}>
                    {i.name}
                  </h3>
                  <p className="text-sm font-normal" style={{ color: "var(--gh-text-secondary)" }}>
                    {i.gridhouseFit}
                  </p>
                  <span className="mt-auto gh-caption">
                    {i.mappedOfferings.slice(0, 2).join(" · ")}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS PREVIEW */}
      <section className="relative px-4 sm:px-6 md:px-12 py-12 sm:py-16 md:py-20 border-t border-white/10">
        <div className="max-w-rail mx-auto flex flex-col gap-10">
          <SectionHeader
            label="SYSTEMS / 03"
            title="Internal products and platforms."
            description="HOMS, Gridhouse Compliance, AI agent systems, and an automation template library — the systems we ship and the ones powering our client work."
          />
          <div className="grid grid-cols-1 gap-6">
            {PRODUCTS.slice(0, 2).map((p) => (
              <ProductSystemPanel key={p.id} product={p} />
            ))}
          </div>
          <Link
            to="/products"
            className="self-start gh-link inline-flex items-center gap-2 min-h-11"
          >
            View all products <Icon icon="solar:arrow-right-linear" className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* PROOF / OUTCOMES */}
      <section className="relative px-4 md:px-12 py-12 md:py-24 border-t bg-ink-deep" style={{ borderColor: "var(--gh-line)" }}>
        <div className="max-w-rail mx-auto flex flex-col gap-8">
          <h2 className="font-display text-display-md" style={{ color: "var(--gh-text)" }}>
            Delivered workflow changes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                sector: "Healthcare",
                headline: "Spreadsheet credentialing replaced with auditable records",
                detail: "A home care agency moved staff training and credential tracking from email chains into a structured LMS with automated expiry reminders and AI-assisted intake.",
              },
              {
                sector: "Operations",
                headline: "Tier-1 support handled by an AI agent before staff see it",
                detail: "A retrieval-augmented intake agent answers policy and how-to questions directly, escalating only real issues — with full conversational context attached.",
              },
              {
                sector: "Training",
                headline: "Hours of unused video turned into published courses",
                detail: "An AI-assisted production pipeline converted unedited lecture and SOP recordings into structured, captioned LMS courses in weeks rather than months.",
              },
            ].map((o) => (
              <div key={o.sector} className="flex flex-col gap-3">
                <span className="gh-caption">{o.sector}</span>
                <h3 className="font-display text-display-sm" style={{ color: "var(--gh-text)" }}>
                  {o.headline}
                </h3>
                <p className="text-body-sm font-normal leading-relaxed" style={{ color: "var(--gh-text-secondary)" }}>{o.detail}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between flex-wrap gap-4 pt-2 border-t" style={{ borderColor: "var(--gh-line)" }}>
            <p className="max-w-2xl text-sm font-normal leading-relaxed" style={{ color: "var(--gh-text-muted)" }}>
              Client identities and sensitive metrics are withheld where
              required. The workflow changes shown reflect delivered or
              validated systems.
            </p>
            <Link to="/work" className="gh-link inline-flex items-center gap-2 min-h-11">
              View all engagements <Icon icon="solar:arrow-right-linear" className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <HeroTicker />

      {/* CTA SECTION */}
      <section className="relative px-4 md:px-12 py-16 md:py-24 border-t" style={{ borderColor: "var(--gh-line)" }}>
        <div className="max-w-rail mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <h2 className="text-display-md font-display leading-tight" style={{ color: "var(--gh-text)" }}>
              Bring us the operation that should work better.
            </h2>
            <p className="gh-lead">
              We map the workflow, identify where software, automation, and AI
              create leverage, then return with a structured next step.
            </p>
            <div className="flex flex-wrap gap-4 mt-2">
              <CTAButton variant="primary" to="/contact" icon="solar:arrow-right-linear">
                Start a project
              </CTAButton>
              <CTAButton variant="secondary" to="/process">
                See our process
              </CTAButton>
            </div>
          </div>
          <div className="gh-panel p-8 flex flex-col gap-4">
            <StatusBadge label="Accepting selected projects" />
            <p className="text-body-md font-normal" style={{ color: "var(--gh-text-secondary)" }}>
              We take on engagements where we can ship a real system — not just
              a deliverable. Healthcare, regulated organizations, and
              workflow-heavy teams are the strongest fit.
            </p>
            <div className="pt-4 flex justify-between items-center gap-4" style={{ borderTop: "1px solid var(--gh-line)" }}>
              <span className="gh-caption">Channel</span>
              <a className="gh-link min-h-11 inline-flex items-center" href="mailto:hello@gridhouse.digital">
                hello@gridhouse.digital
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
