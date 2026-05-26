import { Star, MapPin, Briefcase, Clock3 } from "lucide-react";
import type { Doctor } from "@/types/api";

interface Props {
  doctor: Doctor;
}

function initials(name: string): string {
  const parts = name.replace(/^Dr\.?\s+/i, "").split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts[parts.length - 1]?.[0] ?? "";
  return (first + last).toUpperCase();
}

export function DoctorCard({ doctor }: Props) {
  return (
    <article className="card flex flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-semibold text-white shadow-card">
          {initials(doctor.name) || "DR"}
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="truncate text-base font-semibold">Dr. {doctor.name}</h4>
          <p className="truncate text-sm text-brand-700">{doctor.specialty}</p>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
          <Star className="h-3.5 w-3.5 fill-current" aria-hidden />
          {doctor.rating.toFixed(1)}
        </div>
      </div>

      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex items-center gap-2 text-ink-500">
          <Briefcase className="h-4 w-4 text-ink-500" aria-hidden />
          <dt className="sr-only">Experience</dt>
          <dd>
            <span className="font-medium text-ink-900">
              {doctor.experience_years}
            </span>{" "}
            years experience
          </dd>
        </div>
        <div className="flex items-center gap-2 text-ink-500">
          <Clock3 className="h-4 w-4 text-ink-500" aria-hidden />
          <dt className="sr-only">Availability</dt>
          <dd className="text-ink-700">{doctor.availability}</dd>
        </div>
        {doctor.location && (
          <div className="flex items-center gap-2 text-ink-500">
            <MapPin className="h-4 w-4 text-ink-500" aria-hidden />
            <dt className="sr-only">Location</dt>
            <dd className="text-ink-700">{doctor.location}</dd>
          </div>
        )}
      </dl>
    </article>
  );
}
