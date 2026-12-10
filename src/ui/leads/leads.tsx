"use client";

import { UserPlus } from "lucide-react";

import { NoData } from "@/components";
import { PageLayout } from "@/components/layout";

import { LeadCard, LeadsSkeleton, LeadsFilters } from "./blocks";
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
    <PageLayout>
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/8">
          <UserPlus className="h-5 w-5 text-cyan-300" />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">Leads</h1>
          <p className="mt-1 text-xs text-slate-400">
            {totalCount} lead{totalCount !== 1 ? "s" : ""}
            {activeTab !== "all" ? ` · ${counts[activeTab]} shown` : ""}
          </p>
        </div>
      </div>

      {!isLoading && totalCount > 0 && (
        <LeadsFilters activeTab={activeTab} setActiveTab={setActiveTab} counts={counts} />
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
          description="Try selecting another card to see other leads."
        />
      )}
    </PageLayout>
  );
};
