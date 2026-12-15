type PreviewVariant = "workflow" | "compliance" | "employee" | "records" | "audit";

interface Props {
  variant?: PreviewVariant;
  label?: string;
  className?: string;
}

const PREVIEWS: Record<
  PreviewVariant,
  {
    eyebrow: string;
    title: string;
    status: string;
    stages: { icon: string; label: string; detail: string }[];
    outcomes: string[];
  }
> = {
  workflow: {
    eyebrow: "Representative workflow",
    title: "Credential intake and compliance routing",
    status: "Guardrails active",
    stages: [
      { icon: "solar:document-add-linear", label: "Intake", detail: "Credential received" },
      { icon: "solar:magnifer-linear", label: "Retrieval", detail: "Policy and staff record matched" },
      { icon: "solar:shield-check-linear", label: "Validation", detail: "Requirements checked" },
      { icon: "solar:route-linear", label: "Action", detail: "Record updated or escalated" },
    ],
    outcomes: ["Audit trail written", "Expiry workflow scheduled", "Exception sent for review"],
  },
  compliance: {
    eyebrow: "Representative interface",
    title: "Compliance overview",
    status: "Records synchronized",
    stages: [
      { icon: "solar:users-group-rounded-linear", label: "Workforce", detail: "Active staff profiles" },
      { icon: "solar:check-circle-linear", label: "Current", detail: "Requirements complete" },
      { icon: "solar:clock-circle-linear", label: "Upcoming", detail: "Renewals prioritized" },
      { icon: "solar:danger-triangle-linear", label: "Exceptions", detail: "Human review queue" },
    ],
    outcomes: ["Training status visible", "Renewals grouped by urgency", "Export-ready records"],
  },
  employee: {
    eyebrow: "Representative interface",
    title: "Staff learning workspace",
    status: "Profile current",
    stages: [
      { icon: "solar:user-id-linear", label: "Profile", detail: "Role requirements loaded" },
      { icon: "solar:book-2-linear", label: "Learning", detail: "Assigned courses" },
      { icon: "solar:calendar-linear", label: "Deadlines", detail: "Renewals and due dates" },
      { icon: "solar:medal-ribbons-star-linear", label: "Records", detail: "Completion history" },
    ],
    outcomes: ["Clear next actions", "Self-service progress", "One record of completion"],
  },
  records: {
    eyebrow: "Representative interface",
    title: "Staff record workspace",
    status: "Audit history on",
    stages: [
      { icon: "solar:list-check-linear", label: "Directory", detail: "Filterable staff records" },
      { icon: "solar:folder-with-files-linear", label: "Documents", detail: "Credentials and evidence" },
      { icon: "solar:history-linear", label: "History", detail: "Changes are traceable" },
      { icon: "solar:bell-linear", label: "Follow-up", detail: "Renewals automated" },
    ],
    outcomes: ["Role-based access", "Fast record review", "Missing items surfaced"],
  },
  audit: {
    eyebrow: "Representative interface",
    title: "Audit and reporting",
    status: "Evidence ready",
    stages: [
      { icon: "solar:filter-linear", label: "Scope", detail: "Team and date range" },
      { icon: "solar:verified-check-linear", label: "Validate", detail: "Required evidence checked" },
      { icon: "solar:document-text-linear", label: "Report", detail: "Structured export prepared" },
      { icon: "solar:archive-check-linear", label: "Retain", detail: "Snapshot recorded" },
    ],
    outcomes: ["Traceable activity", "Consistent exports", "Review gaps identified"],
  },
};

export default function ProductUiPreview({
  variant = "workflow",
  label,
  className = "",
}: Props) {
  const preview = PREVIEWS[variant];

  return (
    <div
      className={`gh-panel p-5 sm:p-6 ${className}`}
      role="img"
      aria-label={label ?? `${preview.title}, representative interface`}
    >
      <div aria-hidden="true">
        <div className="flex items-start justify-between gap-4">
          <p className="gh-caption">{preview.eyebrow}</p>
          <p className="gh-caption text-right">Gridhouse / System view</p>
        </div>
        <p className="mt-5 text-sm" style={{ color: "var(--gh-text-secondary)" }}>
          AI + automation layer
        </p>
        <h3 className="mt-1 font-display text-display-sm" style={{ color: "var(--gh-text)" }}>
          {preview.title}
        </h3>
        <p className="mt-3 flex items-center gap-2 text-sm" style={{ color: "var(--gh-success)" }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--gh-success)" }} />
          {preview.status}
        </p>
        <ol className="gh-steps mt-4">
          {preview.stages.map((stage, index) => (
            <li key={stage.label}>
              <span className="gh-caption w-8 shrink-0">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p className="font-semibold" style={{ color: "var(--gh-text)" }}>
                  {stage.label}
                </p>
                <p className="gh-caption">{stage.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-2 pt-4" style={{ borderTop: "1px solid var(--gh-line)" }}>
          <p className="gh-caption">Operational result</p>
          <ul className="mt-2 flex flex-col gap-1">
            {preview.outcomes.map((outcome) => (
              <li key={outcome} className="text-sm" style={{ color: "var(--gh-text-secondary)" }}>
                {outcome}
              </li>
            ))}
          </ul>
          <p className="gh-caption mt-4">Human control</p>
          <p className="mt-1 text-sm" style={{ color: "var(--gh-text-secondary)" }}>
            Defined exceptions pause the workflow and route context to an operator.
          </p>
        </div>
      </div>
    </div>
  );
}
