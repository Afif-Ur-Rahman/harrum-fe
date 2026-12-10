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
    <div className="inline-flex max-w-200 items-center gap-1 rounded-2xl border border-white/10 bg-white/8 p-1 backdrop-blur-xl">
      {TABS.map(tab => {
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex cursor-pointer items-center gap-2 rounded-xl px-2 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "bg-[#DAB025] text-[#09113F] shadow-lg shadow-[#DAB025]/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {tab.label}
            <span
              className={`rounded-full px-1.5 py-0.5 text-xs ${
                isActive ? "bg-[#09113F]/15 text-[#09113F]" : "bg-white/10 text-slate-400"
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
