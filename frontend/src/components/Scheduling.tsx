import { useMemo, useState } from "react";
import { CalendarCheck2, CalendarDays, ChevronDown, Clock } from "lucide-react";
import type { SchedulingRecommendation, TimeSlot } from "@/types/api";
import { classNames, formatDate } from "@/lib/format";

interface Props {
  data: SchedulingRecommendation;
}

function groupByDoctor(slots: TimeSlot[]): Record<string, TimeSlot[]> {
  return slots.reduce<Record<string, TimeSlot[]>>((acc, s) => {
    (acc[s.doctor_name] ||= []).push(s);
    return acc;
  }, {});
}

export function Scheduling({ data }: Props) {
  const recommended = data.recommended_slot;
  const grouped = useMemo(
    () => groupByDoctor(data.available_slots?.slice(0, 30) ?? []),
    [data.available_slots],
  );
  const doctorNames = Object.keys(grouped);
  const [open, setOpen] = useState<string | null>(doctorNames[0] ?? null);

  return (
    <div className="space-y-6">
      {recommended && (
        <div className="card overflow-hidden p-0">
          <div className="bg-gradient-to-r from-brand-600 to-brand-700 p-6 text-white">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15 ring-1 ring-white/25">
                  <CalendarCheck2 className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
                    Recommended appointment
                  </p>
                  <p className="mt-1 text-xl font-semibold">
                    Dr. {recommended.doctor_name}
                  </p>
                  <p className="mt-1 text-sm text-white/80">
                    {formatDate(recommended.date)} · {recommended.time} ·{" "}
                    {recommended.duration_minutes} min
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold ring-1 ring-white/25">
                Best match
              </span>
            </div>
          </div>
          {data.scheduling_notes && (
            <p className="border-t border-ink-100 bg-brand-50/50 px-6 py-3 text-sm text-brand-900">
              {data.scheduling_notes}
            </p>
          )}
        </div>
      )}

      {doctorNames.length > 0 && (
        <div className="card divide-y divide-ink-100">
          <div className="flex items-center gap-2 px-6 py-4">
            <CalendarDays className="h-4 w-4 text-ink-500" aria-hidden />
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-500">
              Other available slots
            </h3>
          </div>
          {doctorNames.map((name) => {
            const slots = grouped[name].slice(0, 6);
            const isOpen = open === name;
            return (
              <div key={name}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : name)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-6 py-4 text-left transition hover:bg-brand-50/40"
                >
                  <div>
                    <p className="font-medium text-ink-900">Dr. {name}</p>
                    <p className="text-xs text-ink-500">{slots.length} open slots</p>
                  </div>
                  <ChevronDown
                    aria-hidden
                    className={classNames(
                      "h-4 w-4 text-ink-500 transition-transform",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                {isOpen && (
                  <ul className="grid gap-2 px-6 pb-5 sm:grid-cols-2 lg:grid-cols-3">
                    {slots.map((slot) => (
                      <li
                        key={slot.slot_id}
                        className="flex items-center gap-2 rounded-xl bg-ink-100/60 px-3 py-2 text-sm text-ink-900"
                      >
                        <Clock className="h-3.5 w-3.5 text-ink-500" aria-hidden />
                        <span className="font-medium">{formatDate(slot.date)}</span>
                        <span className="ml-auto font-mono text-ink-700">
                          {slot.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
