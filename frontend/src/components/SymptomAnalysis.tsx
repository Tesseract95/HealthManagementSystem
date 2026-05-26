import { Info, Clock } from "lucide-react";
import type { SymptomExtraction } from "@/types/api";
import { UrgencyBadge } from "@/components/UrgencyBadge";
import { classNames } from "@/lib/format";

interface Props {
  data: SymptomExtraction;
}

function severityStyle(severity: string): string {
  const s = severity.toLowerCase();
  if (s.includes("severe")) return "bg-red-50 text-red-700 ring-red-200";
  if (s.includes("moderate")) return "bg-amber-50 text-amber-700 ring-amber-200";
  return "bg-emerald-50 text-emerald-700 ring-emerald-200";
}

export function SymptomAnalysis({ data }: Props) {
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
              Primary complaint
            </p>
            <p className="mt-1 text-xl font-semibold text-ink-900">
              {data.primary_complaint}
            </p>
          </div>
          <UrgencyBadge level={data.urgency_level} />
        </div>

        {data.additional_context && (
          <div className="mt-4 flex gap-2 rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-900 ring-1 ring-brand-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden />
            <p>{data.additional_context}</p>
          </div>
        )}
      </div>

      <div className="card p-6">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-500">
          Identified symptoms
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {data.symptoms.map((s, i) => (
            <li
              key={`${s.name}-${i}`}
              className="rounded-xl border border-ink-100 bg-ink-100/40 p-4 transition hover:border-brand-200 hover:bg-brand-50/50"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-medium text-ink-900">{s.name}</p>
                <span
                  className={classNames(
                    "pill ring-1 capitalize",
                    severityStyle(s.severity),
                  )}
                >
                  {s.severity}
                </span>
              </div>
              {s.duration && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-ink-500">
                  <Clock className="h-3.5 w-3.5" aria-hidden /> {s.duration}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
