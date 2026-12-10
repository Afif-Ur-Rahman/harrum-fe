import { Users, Clock, CheckCircle2 } from "lucide-react";

import { LeadsTab } from "../useLeads";

interface LeadsFiltersProps {
  activeTab: LeadsTab;
  setActiveTab: (tab: LeadsTab) => void;
  counts: Record<LeadsTab, number>;
}

const FILTERS: { key: LeadsTab; label: string; icon: React.ElementType; accent: string }[] = [
  { key: "all", label: "Total Leads", icon: Users, accent: "text-white" },
  { key: "pending", label: "Pending", icon: Clock, accent: "text-cyan-300" },
  { key: "contacted", label: "Contacted", icon: CheckCircle2, accent: "text-fuchsia-300" },
];

export const LeadsFilters = ({ activeTab, setActiveTab, counts }: LeadsFiltersProps) => {
  return (
    <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {FILTERS.map(({ key, label, icon: Icon, accent }) => {
        const isActive = activeTab === key;
        return (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            aria-pressed={isActive}
            className={`relative cursor-pointer overflow-hidden rounded-2xl border p-4 text-left backdrop-blur-xl transition-all hover:-translate-y-0.5 ${
              isActive
                ? "border-cyan-400/50 bg-white/12 ring-1 ring-cyan-400/20"
                : "border-white/10 bg-white/8 hover:border-white/20 hover:bg-white/10"
            }`}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.10),transparent_45%)]" />
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
                  {label}
                </p>
                <p className={`mt-1 text-2xl font-bold ${accent}`}>{counts[key]}</p>
              </div>
              <Icon className={`h-6 w-6 ${isActive ? "text-cyan-300" : "text-cyan-300/40"}`} />
            </div>
          </button>
        );
      })}
    </div>
  );
};
