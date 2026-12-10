import { LeadsTab } from "../useLeads";

interface LeadsTabsProps {
  activeTab: LeadsTab;
  setActiveTab: (tab: LeadsTab) => void;
  counts: Record<LeadsTab, number>;
}

const TABS: { key: LeadsTab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "contacted", label: "Contacted" },
  { key: "pending", label: "Pending" },
];

export const LeadsTabs = ({ activeTab, setActiveTab, counts }: LeadsTabsProps) => {
  return (
    <div className="inline-flex w-full items-center gap-1 rounded-2xl border border-white/10 bg-white/8 p-1 backdrop-blur-xl sm:w-auto">
      {TABS.map(tab => {
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all sm:flex-none ${
              isActive
                ? "bg-linear-to-r from-cyan-500 via-blue-500 to-fuchsia-500 text-white shadow-lg shadow-cyan-950/30"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            {tab.label}
            <span
              className={`rounded-full px-1.5 py-0.5 text-xs font-semibold ${
                isActive ? "bg-white/20 text-white" : "bg-white/10 text-slate-400"
              }`}
            >
              {counts[tab.key]}
            </span>
          </button>
        );
      })}
    </div>
  );
};
