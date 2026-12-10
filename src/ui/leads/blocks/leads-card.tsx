import { Phone, MessageSquare, CheckCircle2, Circle, Loader2 } from "lucide-react";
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
      if (width < 640) setCount(1);
      else if (width < 1024) setCount(2);
      else setCount(3);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return count;
};

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? "")
    .join("");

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
      <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/8 shadow-2xl shadow-black/20 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.10),transparent_38%)]" />
        <div className="pointer-events-none absolute top-0 bottom-0 left-0 w-1 bg-linear-to-b from-cyan-500 via-blue-500 to-fuchsia-500" />

        <div className="relative z-10 p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-400/10 text-sm font-bold text-cyan-300">
                {getInitials(lead.name)}
              </div>
              <div>
                <h3 className="font-semibold text-white">{lead.name}</h3>
                <p className="text-xs text-slate-400">{getRelativeTime(lead.createdAt)}</p>
              </div>
            </div>

            <button
              onClick={() => handleUpdateLead(lead._id)}
              disabled={isUpdating(lead._id)}
              className={`flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
                lead.isContacted
                  ? "border-cyan-300/20 bg-cyan-400/10 text-cyan-300 hover:bg-cyan-400/20"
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

          <div className="mt-4 space-y-3 text-sm">
            <div>
              <p className="mb-1 text-[0.65rem] font-medium tracking-wider text-slate-500 uppercase">
                Phone
              </p>
              <a
                href={`tel:${lead.phone}`}
                className="flex items-center gap-2 text-slate-200 transition hover:text-cyan-300"
              >
                <Phone size={14} className="shrink-0 text-cyan-300" />
                <span>{lead.phone}</span>
              </a>
            </div>

            {lead.message && (
              <div className="border-t border-white/10 pt-3">
                <p className="mb-1 text-[0.65rem] font-medium tracking-wider text-slate-500 uppercase">
                  Message
                </p>
                <div className="flex items-start gap-2">
                  <MessageSquare size={14} className="mt-0.5 shrink-0 text-cyan-300" />
                  <p className="max-h-40 overflow-y-auto text-slate-400">{lead.message}</p>
                </div>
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
