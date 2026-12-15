import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import PageHeader from "../components/ui/PageHeader";
import ServiceCard from "../components/ui/ServiceCard";
import PageCTA from "../components/ui/PageCTA";
import { SERVICES, type Service } from "../data/services";
import { mergeServices } from "../lib/mergeRemote";
import { sanityClient, servicesQuery } from "../lib/sanity";

const STARTER_PACKAGES = [
  {
    label: "Compliance Modernisation",
    description: "Replace credential spreadsheets and ad-hoc training with an auditable LMS + workflow layer.",
    modules: ["05", "03"],
    moduleCodes: ["COMPLIANCE", "AUTO"],
    icon: "solar:shield-check-linear",
  },
  {
    label: "Portal + Automation",
    description: "A client or staff portal with auth, roles, and the automation pipelines connecting it to your ops.",
    modules: ["02", "03"],
    moduleCodes: ["PORTAL", "AUTO"],
    icon: "solar:widget-linear",
  },
  {
    label: "AI Triage Pilot",
    description: "A retrieval-augmented agent handling tier-1 support questions, triaging tickets, and escalating the rest.",
    modules: ["04", "03"],
    moduleCodes: ["AGT", "AUTO"],
    icon: "solar:cpu-bolt-linear",
  },
] as const;

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>(SERVICES as Service[]);

  useEffect(() => {
    sanityClient
      .fetch<Service[]>(servicesQuery)
      .then((data) => {
        if (data && data.length > 0) setServices(mergeServices(SERVICES, data));
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <PageHeader
        label="CAPABILITIES"
        title="Product, automation, and AI capabilities."
        description="Start with one operational bottleneck or compose the full system — websites, portals, workflow automation, intelligent agents, infrastructure, and training platforms."
        meta={[
          { label: "Active modules", value: "08" },
          { label: "Primary focus", value: "Operational systems" },
          { label: "Sector depth", value: "Healthcare" },
          { label: "Delivery", value: "Remote / Worldwide" },
        ]}
      />

      {/* Where to start */}
      <section className="px-4 sm:px-6 md:px-12 py-10 border-b border-white/10 bg-white/[0.01]">
        <div className="max-w-rail mx-auto flex flex-col gap-6">
          <h2 className="font-display text-display-md" style={{ color: "var(--gh-text)" }}>Where to start</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
            {STARTER_PACKAGES.map((pkg) => (
              <Link
                key={pkg.label}
                to="/contact"
                className="group bg-ink p-6 flex flex-col gap-4 hover:bg-white/[0.03] transition-colors relative overflow-hidden"
              >
                <Icon icon={pkg.icon} className="w-7 h-7" style={{ color: "var(--gh-link)" }} aria-hidden />
                <h3 className="text-white text-base font-display font-light leading-snug">
                  {pkg.label}
                </h3>
                <p className="text-white/50 text-sm font-normal flex-1">{pkg.description}</p>
                <p className="gh-caption pt-2 border-t" style={{ borderColor: "var(--gh-line)" }}>
                  {pkg.moduleCodes.join(", ")}
                </p>
                <span className="gh-link inline-flex items-center min-h-11 w-fit">
                  Scope this package
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 md:px-12 py-12">
        <div className="max-w-rail mx-auto">
          <div className="flex items-baseline justify-between gap-4 mb-8">
            <h2 className="font-display text-display-md" style={{ color: "var(--gh-text)" }}>Full module inventory</h2>
            <span className="gh-caption">08 active</span>
          </div>
          <header className="grid grid-cols-12 gap-8 pb-4 mb-2 border-b border-white/20">
            <span className="col-span-3 text-mono-label text-white/55">Module</span>
            <span className="col-span-5 text-mono-label text-white/55">Description</span>
            <span className="col-span-4 text-mono-label text-white/55">Details</span>
          </header>
          <div className="flex flex-col gap-4">
            {services.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </div>
      </section>
      <PageCTA
        headline="Not sure which modules you need?"
        subtext="Tell us about your operation and the problems you're trying to solve. We'll identify the right combination and scope it within 24 hours."
        primaryLabel="Start a project"
        primaryTo="/contact"
        secondaryLabel="See our process"
        secondaryTo="/process"
      />
    </>
  );
}
