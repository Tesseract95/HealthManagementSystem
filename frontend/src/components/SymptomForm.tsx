import { FormEvent, useState } from "react";
import { Stethoscope, Calendar, User, Loader2 } from "lucide-react";
import type { HealthAssessmentRequest } from "@/types/api";
import { todayIso } from "@/lib/format";

interface Props {
  onSubmit: (payload: HealthAssessmentRequest) => Promise<void> | void;
  loading: boolean;
  disabled?: boolean;
}

const PLACEHOLDER =
  "Example: I've had a severe throbbing headache for 3 days along with a low fever (101°F) and sensitivity to light. Sleep has been poor and over-the-counter painkillers haven't helped.";

const EXAMPLES = [
  "Persistent dry cough and chest tightness for a week, worse at night",
  "Sharp lower back pain after lifting; numbness in left leg",
  "Recurring migraines with nausea, 2-3 times per week",
];

export function SymptomForm({ onSubmit, loading, disabled }: Props) {
  const [userInput, setUserInput] = useState("");
  const [userId, setUserId] = useState("");
  const [preferredDate, setPreferredDate] = useState(todayIso());
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (userInput.trim().length < 10) {
      setError("Please describe your symptoms in at least 10 characters.");
      return;
    }
    setError(null);
    await onSubmit({
      user_input: userInput.trim(),
      user_id: userId.trim() || null,
      preferred_date: preferredDate || null,
    });
  }

  const charCount = userInput.length;
  const charHelper =
    charCount === 0
      ? "Aim for 1–3 sentences with symptoms, duration, and severity."
      : charCount < 10
        ? `${10 - charCount} more characters to submit`
        : `${charCount} characters`;

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
      <div className="flex items-center gap-2 text-brand-700">
        <Stethoscope className="h-5 w-5" aria-hidden />
        <h2 className="text-lg font-semibold">Tell us about your health concern</h2>
      </div>
      <p className="mt-1 text-sm text-ink-500">
        Describe what you're feeling. We'll analyze symptoms, suggest specialists,
        and surface scheduling options.
      </p>

      <div className="mt-6">
        <label
          htmlFor="symptoms"
          className="block text-sm font-medium text-ink-700"
        >
          Symptoms
        </label>
        <textarea
          id="symptoms"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder={PLACEHOLDER}
          rows={5}
          className="input-base mt-2 resize-y leading-relaxed"
          disabled={loading || disabled}
        />
        <div className="mt-1.5 flex items-center justify-between text-xs text-ink-500">
          <span>{charHelper}</span>
          <span aria-live="polite" className="font-mono">
            {charCount}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setUserInput(ex)}
              className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-100"
              disabled={loading || disabled}
            >
              {ex.length > 60 ? ex.slice(0, 57) + "…" : ex}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="user_id"
            className="block text-sm font-medium text-ink-700"
          >
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4" aria-hidden /> Your ID
              <span className="text-ink-500 font-normal">(optional)</span>
            </span>
          </label>
          <input
            id="user_id"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="user123"
            className="input-base mt-2"
            disabled={loading || disabled}
          />
        </div>
        <div>
          <label
            htmlFor="preferred_date"
            className="block text-sm font-medium text-ink-700"
          >
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden /> Preferred date
              <span className="text-ink-500 font-normal">(optional)</span>
            </span>
          </label>
          <input
            id="preferred_date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="input-base mt-2"
            disabled={loading || disabled}
          />
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700 ring-1 ring-red-200"
        >
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-500">
          By submitting, you agree this tool does not replace medical advice.
        </p>
        <button
          type="submit"
          className="btn-primary"
          disabled={loading || disabled}
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Analyzing…
            </>
          ) : (
            <>Get assessment</>
          )}
        </button>
      </div>
    </form>
  );
}
