import { useMemo, useState, useEffect } from "react";
import PageHeader from "../components/ui/PageHeader";
import InsightCard from "../components/ui/InsightCard";
import PageCTA from "../components/ui/PageCTA";
import { INSIGHTS, INSIGHT_CATEGORIES, type Insight } from "../data/insights";
import { sanityClient, insightsQuery } from "../lib/sanity";

export default function InsightsPage() {
  const [active, setActive] = useState<string | null>(null);
  const [posts, setPosts] = useState<Insight[]>(INSIGHTS as Insight[]);

  useEffect(() => {
    sanityClient
      .fetch<Insight[]>(insightsQuery)
      .then((data) => {
        if (!data || data.length === 0) return;

        const merged = INSIGHTS.map((local) => {
          const remote = data.find(
            (item) =>
              (item.slug && item.slug === local.slug) ||
              item.title === local.title,
          );
          return remote ? { ...local, ...remote } : local;
        });
        const localTitles = new Set(INSIGHTS.map((item) => item.title));
        const remoteOnly = data.filter((item) => !localTitles.has(item.title));

        setPosts([...merged, ...remoteOnly]);
      })
      .catch(() => {
        // silently fall back to static data
      });
  }, []);

  const filtered = useMemo(() => {
    if (!active) return posts;
    return posts.filter((i) => i.category === active);
  }, [active, posts]);

  return (
    <>
      <PageHeader
        label="INSIGHTS / RESEARCH"
        title="Notes on AI, operations, and digital systems."
        description="Working notes, drafts, and research threads from the build queue. Most pieces are unfinished — published when they're useful, not before."
        meta={[
          { label: "Items", value: String(posts.length).padStart(2, "0") },
          { label: "Categories", value: String(INSIGHT_CATEGORIES.length).padStart(2, "0") },
          { label: "Cadence", value: "Irregular" },
          { label: "Format", value: "Notes / drafts" },
        ]}
      />
      <section className="px-4 sm:px-6 md:px-12 py-8 sm:py-10 md:py-12 border-b border-white/10">
        <div className="max-w-rail mx-auto flex flex-wrap gap-2">
          <FilterPill
            label="All"
            active={active === null}
            onClick={() => setActive(null)}
          />
          {INSIGHT_CATEGORIES.map((c) => (
            <FilterPill
              key={c}
              label={c}
              active={active === c}
              onClick={() => setActive(c)}
            />
          ))}
        </div>
      </section>
      <section className="px-4 sm:px-6 md:px-12 py-10 sm:py-12 md:py-16">
        <div className="max-w-rail mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((i) => (
            <InsightCard key={i.id ?? i.slug} insight={i} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="max-w-rail mx-auto mt-8 text-white/50 text-sm font-normal">
            No notes published in this category yet.
          </p>
        )}
      </section>
      <PageCTA
        headline="Want to talk through any of these topics?"
        subtext="Most of what we write about, we build. If a piece connects to a problem you're working on, let's talk."
        primaryLabel="Start a conversation"
        primaryTo="/contact"
      />
    </>
  );
}

function FilterPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-11 px-4 text-sm border"
      style={
        active
          ? { background: "var(--gh-accent)", color: "var(--gh-on-accent)", borderColor: "var(--gh-accent)" }
          : { background: "transparent", color: "var(--gh-text)", borderColor: "var(--gh-text)", borderWidth: "1.5px" }
      }
    >
      {label}
    </button>
  );
}
