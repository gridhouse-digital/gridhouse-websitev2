import type { ReactNode } from "react";

interface Props {
  label?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  title,
  description,
  align = "left",
  className = "",
}: Props) {
  const alignClass = align === "center" ? "text-center mx-auto max-w-3xl" : "";
  return (
    <header className={`flex flex-col gap-4 ${alignClass} ${className}`}>
      <h2 className="font-display font-normal text-display-md" style={{ color: "var(--gh-text)" }}>
        {title}
      </h2>
      {description && (
        <p className="gh-lead">{description}</p>
      )}
    </header>
  );
}
