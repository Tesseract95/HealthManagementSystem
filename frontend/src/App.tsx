import { useEffect, useState } from "react";
import {
  Activity,
  AlertOctagon,
  CalendarDays,
  ClipboardCheck,
  Download,
  FileText,
  RotateCcw,
  Stethoscope,
} from "lucide-react";
import { checkHealth, runAssessment, ApiError } from "@/api/client";
import type {
  HealthAssessmentRequest,
  HealthAssessmentResponse,
} from "@/types/api";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { SymptomForm } from "@/components/SymptomForm";
import { LoadingState } from "@/components/LoadingState";
import { Tabs, TabDef } from "@/components/Tabs";
import { SymptomAnalysis } from "@/components/SymptomAnalysis";
import { DoctorRecommendations } from "@/components/DoctorRecommendations";
import { Scheduling } from "@/components/Scheduling";
import { HealthSummaryView } from "@/components/HealthSummaryView";

const TABS: TabDef[] = [
  { id: "symptoms", label: "Symptoms", icon: <Stethoscope className="h-4 w-4" /> },
  { id: "doctors", label: "Doctors", icon: <Activity className="h-4 w-4" /> },
  {
    id: "scheduling",
    label: "Scheduling",
    icon: <CalendarDays className="h-4 w-4" />,
  },
  { id: "summary", label: "Summary", icon: <FileText className="h-4 w-4" /> },
];

export default function App() {
  const [apiReady, setApiReady] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<HealthAssessmentResponse | null>(null);
  const [activeTab, setActiveTab] = useState<string>("symptoms");

  useEffect(() => {
    let alive = true;
    checkHealth()
      .then(() => alive && setApiReady(true))
      .catch(() => alive && setApiReady(false));
    return () => {
      alive = false;
    };
  }, []);

  async function handleSubmit(payload: HealthAssessmentRequest) {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await runAssessment(payload);
      setResult(data);
      setActiveTab("symptoms");
      setApiReady(true);
    } catch (err) {
      const msg =
        err instanceof ApiError
          ? err.message
          : "Something went wrong. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  function handleDownload() {
    if (!result) return;
    const blob = new Blob([JSON.stringify(result, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `health_assessment_${result.request_id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function handleReset() {
    setResult(null);
    setError(null);
    setActiveTab("symptoms");
  }

  return (
    <div className="min-h-screen">
      <Header apiReady={apiReady} />

      <main className="mx-auto max-w-6xl px-6 py-8 lg:py-12">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Smart symptom assessment in seconds
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-ink-500">
            Describe what's bothering you. We'll analyze the symptoms, suggest the
            right specialist, and pull up open appointment times.
          </p>
        </div>

        {apiReady === false && (
          <div className="mb-6 flex gap-3 rounded-2xl bg-red-50 p-4 text-sm text-red-800 ring-1 ring-red-200">
            <AlertOctagon
              className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
              aria-hidden
            />
            <div>
              <p className="font-semibold">Cannot reach the HealthLink API.</p>
              <p className="mt-1 text-red-700">
                Start the backend with{" "}
                <code className="rounded bg-red-100 px-1.5 py-0.5 font-mono text-xs">
                  python main.py
                </code>{" "}
                from the project root, then refresh.
              </p>
            </div>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            {!result && (
              <SymptomForm
                onSubmit={handleSubmit}
                loading={loading}
                disabled={apiReady === false}
              />
            )}

            {loading && <LoadingState />}

            {error && !loading && (
              <div className="flex gap-3 rounded-2xl bg-red-50 p-4 text-sm text-red-800 ring-1 ring-red-200">
                <AlertOctagon
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                  aria-hidden
                />
                <p>{error}</p>
              </div>
            )}

            {result && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    <ClipboardCheck className="h-3.5 w-3.5" aria-hidden />
                    Assessment ready
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleDownload}
                      className="btn-ghost"
                    >
                      <Download className="h-4 w-4" aria-hidden /> Download JSON
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn-ghost"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden /> New assessment
                    </button>
                  </div>
                </div>

                <Tabs tabs={TABS} active={activeTab} onChange={setActiveTab} />

                <section role="tabpanel" aria-labelledby={activeTab}>
                  {activeTab === "symptoms" && (
                    <SymptomAnalysis data={result.symptom_analysis} />
                  )}
                  {activeTab === "doctors" && (
                    <DoctorRecommendations data={result.doctor_recommendations} />
                  )}
                  {activeTab === "scheduling" && (
                    <Scheduling data={result.scheduling_options} />
                  )}
                  {activeTab === "summary" && (
                    <HealthSummaryView data={result.health_summary} />
                  )}
                </section>
              </div>
            )}
          </div>

          <Sidebar />
        </div>

        <footer className="mt-16 border-t border-ink-100 pt-6 text-center text-xs text-ink-500">
          HealthLink — educational project. Not a substitute for professional
          medical advice.
        </footer>
      </main>
    </div>
  );
}
