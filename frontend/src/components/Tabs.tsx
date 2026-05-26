import type { ReactNode } from "react";
import { classNames } from "@/lib/format";

export interface TabDef {
  id: string;
  label: string;
  icon?: ReactNode;
}

interface Props {
  tabs: TabDef[];
  active: string;
  onChange: (id: string) => void;
}

export function Tabs({ tabs, active, onChange }: Props) {
  return (
    <div
      role="tablist"
      className="flex gap-1 overflow-x-auto rounded-2xl bg-white p-1 shadow-card ring-1 ring-ink-100"
    >
      {tabs.map((t) => {
        const isActive = t.id === active;
        return (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(t.id)}
            className={classNames(
              "flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition",
              isActive
                ? "bg-brand-600 text-white shadow-card"
                : "text-ink-500 hover:bg-brand-50 hover:text-brand-700",
            )}
          >
            {t.icon}
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
