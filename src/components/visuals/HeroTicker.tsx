import { HOMEPAGE_TECH_STACK } from "../../data/heroTicker";

export default function HeroTicker() {
  const names = HOMEPAGE_TECH_STACK.map((item) => item.name).join(" / ");

  return (
    <div className="w-full border-y px-4 md:px-12 py-4" style={{ borderColor: "var(--gh-line)", background: "var(--gh-band-bg)" }}>
      <p className="max-w-rail mx-auto gh-caption">
        <span style={{ color: "var(--gh-text)" }}>Selected stack</span>
        {": "}
        {names}
      </p>
    </div>
  );
}
