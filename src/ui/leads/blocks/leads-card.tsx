import { Mail, Phone, MessageSquare, CheckCircle2, Circle, Loader2 } from "lucide-react";
import { useMemo, useState, useEffect } from "react";

import { LeadsType } from "@/types/leads";
import { getRelativeTime } from "@/utils";

interface LeadCardProps {
  leads: LeadsType[];
  leadId: string | null;
  handleUpdateLead: (id: string) => void;
}

const useColumnCount = () => {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      if (width < 640)
        setCount(1); // default
      else if (width < 1024)
        setCount(2); // sm
      else setCount(3); // lg
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return count;
};

export const LeadCard = ({ leads, leadId, handleUpdateLead }: LeadCardProps) => {
  const numColumns = useColumnCount();

  const columnData = useMemo(() => {
    const cols: LeadsType[][] = Array.from({ length: numColumns }, () => []);

    leads.forEach((lead, index) => {
      const colIndex = index % numColumns;
      cols[colIndex].push(lead);
    });

    return cols;
  }, [leads, numColumns]);

  const isUpdating = (id: string) => leadId === id;

  const renderLead = (lead: LeadsType) => (
    <div key={lead._id} className="mb-4">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/8 p-5 shadow-2xl shadow-black/20 transition-all hover:border-[#DAB025] hover:bg-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(218,176,37,0.10),transparent_32%)]" />

        <div className="relative z-10">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold text-white">{lead.name}</h3>
              <p className="text-xs text-slate-400">{getRelativeTime(lead.createdAt)}</p>
            </div>

            <button
              onClick={() => handleUpdateLead(lead._id)}
              disabled={isUpdating(lead._id)}
              className={`flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
                lead.isContacted
                  ? "border-[#DAB025]/20 bg-[#DAB025]/10 text-[#DAB025] hover:bg-[#DAB025]/20"
                  : "border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {isUpdating(lead._id) ? (
                <Loader2 size={14} className="animate-spin" />
              ) : lead.isContacted ? (
                <CheckCircle2 size={14} />
              ) : (
                <Circle size={14} />
              )}
              {lead.isContacted ? "Contacted" : "Pending"}
            </button>
          </div>

          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <Mail size={14} className="shrink-0 text-[#DAB025]" />
              <span className="truncate">{lead.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={14} className="shrink-0 text-[#DAB025]" />
              <span>{lead.phone}</span>
            </div>
            {lead.message && (
              <div className="flex items-start gap-2 border-t border-white/10 pt-3">
                <MessageSquare size={14} className="mt-0.5 shrink-0 text-[#DAB025]" />
                <p className="max-h-48 overflow-y-auto text-slate-400">{lead.message}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {columnData.map((column, index) => (
        <div key={index} className="flex flex-col">
          {column.map(renderLead)}
        </div>
      ))}
    </div>
  );
};
