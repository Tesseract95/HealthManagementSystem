import { HeartPulse, ShieldCheck } from "lucide-react";

interface Props {
  apiReady: boolean | null;
}

export function Header({ apiReady }: Props) {
  return (
    <header className="border-b border-ink-100/80 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-white shadow-card">
            <HeartPulse className="h-5 w-5" aria-hidden />
          </div>
          <div>
            <p className="text-base font-semibold tracking-tight">HealthLink</p>
            <p className="text-xs text-ink-500">Smart Health Assessment</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span
            className={
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium ring-1 " +
              (apiReady === null
                ? "bg-ink-100 text-ink-500 ring-ink-300/50"
                : apiReady
                  ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                  : "bg-red-50 text-red-700 ring-red-200")
            }
          >
            <span
              className={
                "h-1.5 w-1.5 rounded-full " +
                (apiReady === null
                  ? "bg-ink-500 animate-pulse-slow"
                  : apiReady
                    ? "bg-emerald-500"
                    : "bg-red-500")
              }
            />
            {apiReady === null
              ? "Checking API…"
              : apiReady
                ? "API connected"
                : "API offline"}
          </span>
          <span className="hidden items-center gap-1 rounded-full bg-brand-50 px-3 py-1 font-medium text-brand-700 ring-1 ring-brand-200 sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> Educational use only
          </span>
        </div>
      </div>
    </header>
  );
}
