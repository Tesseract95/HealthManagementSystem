import { CheckCircle2, ListChecks, AlertTriangle } from "lucide-react";
import type { HealthSummary } from "@/types/api";
import { UrgencyBadge } from "@/components/UrgencyBadge";

interface Props {
  data: HealthSummary;
}

export function HealthSummaryView({ data }: Props) {
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-500">
            Assessment summary
          </h3>
          <UrgencyBadge level={data.urgency_assessment} />
        </div>
        <p className="mt-3 whitespace-pre-line leading-relaxed text-ink-900">
          {data.summary}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card p-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-ink-500">
            <ListChecks className="h-4 w-4 text-brand-600" aria-hidden />
            Key findings
          </h3>
          <ul className="mt-4 space-y-2.5">
            {data.key_findings.map((f, i) => (
              <li key={i} className="flex gap-2 text-sm text-ink-700">
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
                />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-ink-500">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden />
            Recommended actions
          </h3>
          <ul className="mt-4 space-y-2.5">
            {data.recommended_actions.map((a, i) => (
              <li key={i} className="flex gap-2 text-sm text-ink-700">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden
                />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex gap-3 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200">
        <AlertTriangle
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
          aria-hidden
        />
        <p>
          <span className="font-semibold">Disclaimer.</span> {data.disclaimer}
        </p>
      </div>
    </div>
  );
}
