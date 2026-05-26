import { Activity, Stethoscope, CalendarDays, FileText } from "lucide-react";

const STEPS = [
  { Icon: Stethoscope, label: "Analyzing symptoms" },
  { Icon: Activity, label: "Matching specialists" },
  { Icon: CalendarDays, label: "Finding open slots" },
  { Icon: FileText, label: "Composing summary" },
];

export function LoadingState() {
  return (
    <div className="card p-8 text-center">
      <p className="text-sm font-medium text-ink-500">
        Working through your assessment…
      </p>
      <div className="mx-auto mt-6 grid max-w-2xl gap-3 sm:grid-cols-2">
        {STEPS.map(({ Icon, label }, i) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-xl bg-brand-50/60 p-4 ring-1 ring-brand-100"
            style={{ animationDelay: `${i * 200}ms` }}
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-brand-700 ring-1 ring-brand-200">
              <Icon className="h-4 w-4 animate-pulse-slow" aria-hidden />
            </span>
            <span className="text-sm font-medium text-ink-700">{label}</span>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-6 h-1 max-w-md overflow-hidden rounded-full bg-ink-100">
        <div className="h-full w-1/2 animate-[loading_1.4s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-brand-400 to-brand-700" />
      </div>
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
}
