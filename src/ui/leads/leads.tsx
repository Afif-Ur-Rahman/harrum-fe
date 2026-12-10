"use client";

import { UserPlus, Users, Clock, CheckCircle2 } from "lucide-react";

import { NoData } from "@/components";

import {
  LeadCard,
  LeadsSkeleton,
  LeadsTabs,
  LeadsHeaderSkeleton,
  LeadsTabsSkeleton,
} from "./blocks";
import { useLeads } from "./useLeads";

export const Leads = () => {
  const {
    leads,
    isLoading,
    totalCount,
    activeTab,
    setActiveTab,
    counts,
    handleUpdateLead,
    updatingLeadId,
  } = useLeads();

  const stats = [
    { label: "Total Leads", value: counts.all, icon: Users, accent: "text-white" },
    { label: "Pending", value: counts.pending, icon: Clock, accent: "text-cyan-300" },
    { label: "Contacted", value: counts.contacted, icon: CheckCircle2, accent: "text-fuchsia-300" },
  ];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        {isLoading ? (
          <LeadsHeaderSkeleton />
        ) : (
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10 shadow-lg shadow-cyan-950/30 backdrop-blur-xl">
              <UserPlus className="h-5 w-5 text-cyan-300" />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Leads</h1>
              <p className="mt-0.5 text-sm text-slate-400">
                Track every customer inquiry in one place.
              </p>
            </div>
          </div>
        )}

        {isLoading ? (
          <LeadsTabsSkeleton />
        ) : (
          <LeadsTabs activeTab={activeTab} setActiveTab={setActiveTab} counts={counts} />
        )}
      </div>

      {!isLoading && totalCount > 0 && (
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {stats.map(({ label, value, icon: Icon, accent }) => (
            <div
              key={label}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/8 p-4 backdrop-blur-xl"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.10),transparent_45%)]" />
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
                    {label}
                  </p>
                  <p className={`mt-1 text-2xl font-bold ${accent}`}>{value}</p>
                </div>
                <Icon className="h-6 w-6 text-cyan-300/40" />
              </div>
            </div>
          ))}
        </div>
      )}

      {isLoading ? (
        <LeadsSkeleton />
      ) : !totalCount ? (
        <NoData
          icon={UserPlus}
          heading="No Leads Found"
          description="New leads will show up here once they come in."
        />
      ) : leads.length ? (
        <LeadCard leads={leads} handleUpdateLead={handleUpdateLead} leadId={updatingLeadId} />
      ) : (
        <NoData
          icon={UserPlus}
          heading={`No ${activeTab === "contacted" ? "Contacted" : "Pending"} Leads`}
          description="Try switching tabs to see other leads."
        />
      )}
    </div>
  );
};
