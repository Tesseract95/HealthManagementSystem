import { Sparkles, ShieldAlert } from "lucide-react";

const STEPS = [
  "Describe your symptoms in detail",
  "Get AI-powered analysis & urgency",
  "Receive doctor recommendations",
  "Choose a scheduling slot",
];

export function Sidebar() {
  return (
    <aside className="space-y-4">
      <div className="card p-5">
        <div className="flex items-center gap-2 text-brand-700">
          <Sparkles className="h-4 w-4" aria-hidden />
          <h3 className="text-sm font-semibold">About HealthLink</h3>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink-700">
          HealthLink uses AI to analyze symptoms and recommend the right
          healthcare provider — powered by Gemini and a curated medical knowledge
          base.
        </p>
      </div>

      <div className="card p-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-500">
          How it works
        </h3>
        <ol className="mt-3 space-y-2.5">
          {STEPS.map((s, i) => (
            <li key={s} className="flex gap-3 text-sm text-ink-700">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">
                {i + 1}
              </span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex gap-2 rounded-2xl bg-amber-50 p-4 text-xs text-amber-900 ring-1 ring-amber-200">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden />
        <p>
          Not a substitute for professional medical advice. Seek care from a
          licensed provider for medical concerns.
        </p>
      </div>
    </aside>
  );
}
