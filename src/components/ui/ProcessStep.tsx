import type { ProcessPhase } from "../../data/process";
import StatusBadge from "./StatusBadge";

interface Props {
  phase: ProcessPhase;
  isLast?: boolean;
}

export default function ProcessStep({ phase, isLast = false }: Props) {
  return (
    <div className="relative grid grid-cols-[3rem_1fr] gap-6">
      <div className="flex flex-col items-center">
        <div className="w-11 h-11 flex items-center justify-center font-display text-lg" style={{ color: "var(--gh-text)" }}>
          {phase.id}
        </div>
        {!isLast && <div className="flex-1 w-px bg-white/10 my-2" />}
      </div>
      <div className="pb-12">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <h3 className="text-white text-display-sm font-display font-light">
            {phase.name}
          </h3>
          <StatusBadge label={phase.output} variant="muted" />
        </div>
        <p className="text-white/70 text-body-md font-normal max-w-2xl">
          {phase.action}
        </p>
        <p className="mt-4 gh-caption">
          Output <span style={{ color: "var(--gh-text)" }}>{phase.output}</span>
        </p>
      </div>
    </div>
  );
}
