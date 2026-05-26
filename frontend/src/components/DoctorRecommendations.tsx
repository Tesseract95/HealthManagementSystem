import { Sparkles } from "lucide-react";
import type { DoctorRecommendation } from "@/types/api";
import { DoctorCard } from "@/components/DoctorCard";

interface Props {
  data: DoctorRecommendation;
}

export function DoctorRecommendations({ data }: Props) {
  const confidencePct = Math.round((data.match_score ?? 0) * 100);

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
              <Sparkles className="h-5 w-5" aria-hidden />
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-500">
                Specialty match
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-700">
                {data.specialty_rationale}
              </p>
            </div>
          </div>

          <div className="min-w-[160px]">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
              Match confidence
            </p>
            <div className="mt-2 flex items-center gap-2">
              <div className="h-2 flex-1 rounded-full bg-ink-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-700 transition-all"
                  style={{ width: `${confidencePct}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-brand-700">
                {confidencePct}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {data.recommended_doctors.length === 0 ? (
        <div className="card p-6 text-sm text-ink-500">
          No doctors are available at this time.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data.recommended_doctors.map((d, i) => (
            <DoctorCard key={`${d.name}-${i}`} doctor={d} />
          ))}
        </div>
      )}
    </div>
  );
}
