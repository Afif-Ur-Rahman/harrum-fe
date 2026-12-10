"use client";

import { UserPlus } from "lucide-react";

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

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        {isLoading ? (
          <LeadsHeaderSkeleton />
        ) : (
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/8 shadow-lg shadow-[#DAB025]/10 backdrop-blur-xl">
              <UserPlus className="h-5 w-5 text-[#DAB025]" />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Leads</h1>
            </div>
          </div>
        )}

        {isLoading ? (
          <LeadsTabsSkeleton />
        ) : (
          <LeadsTabs activeTab={activeTab} setActiveTab={setActiveTab} counts={counts} />
        )}
      </div>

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
