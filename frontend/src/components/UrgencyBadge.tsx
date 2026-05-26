import { AlertTriangle, AlertCircle, Activity, CheckCircle2 } from "lucide-react";
import { classNames } from "@/lib/format";

interface Props {
  level: string;
  className?: string;
}

const STYLES: Record<
  string,
  { label: string; pill: string; Icon: typeof AlertTriangle }
> = {
  emergency: {
    label: "Emergency",
    pill: "bg-red-100 text-red-700 ring-1 ring-red-200",
    Icon: AlertTriangle,
  },
  high: {
    label: "High urgency",
    pill: "bg-orange-100 text-orange-700 ring-1 ring-orange-200",
    Icon: AlertCircle,
  },
  medium: {
    label: "Medium urgency",
    pill: "bg-amber-100 text-amber-800 ring-1 ring-amber-200",
    Icon: Activity,
  },
  low: {
    label: "Low urgency",
    pill: "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200",
    Icon: CheckCircle2,
  },
};

export function UrgencyBadge({ level, className }: Props) {
  const key = level?.toLowerCase?.() ?? "medium";
  const style = STYLES[key] ?? STYLES.medium;
  const Icon = style.Icon;
  return (
    <span className={classNames("pill", style.pill, className)}>
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {style.label}
    </span>
  );
}
