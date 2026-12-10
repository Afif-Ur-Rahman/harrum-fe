import { useEffect, useMemo, useState } from "react";

import { leadsAPI } from "@/api/api-call";
import { usePersistStore } from "@/store/presistStore";
import { showToast } from "@/utils/toast";

export type LeadsTab = "all" | "contacted" | "pending";

const useLeads = () => {
  const { leads, setLeads, updateLead } = usePersistStore();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<LeadsTab>("all");
  const [updatingLeadId, setUpdatingLeadId] = useState<string | null>(null);

  const getLeads = async () => {
    setIsLoading(true);
    const response = await leadsAPI.getAllLeads();
    if (!response.success) {
      showToast("error", response.message || "Failed to fetch leads");
      setIsLoading(false);
      return;
    }

    setLeads(response.data || []);
    setIsLoading(false);
  };

  const handleUpdateLead = async (id: string) => {
    setUpdatingLeadId(id);

    const response = await leadsAPI.updateLead(id);
    if (!response.success) {
      showToast("error", response.message || "Failed to update lead");
      setUpdatingLeadId(null);
      return;
    }

    updateLead(id);
    setUpdatingLeadId(null);
  };

  useEffect(() => {
    (async () => {
      await getLeads();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const counts = useMemo(
    () => ({
      all: leads.length,
      contacted: leads.filter(lead => lead.isContacted).length,
      pending: leads.filter(lead => !lead.isContacted).length,
    }),
    [leads],
  );

  const filteredLeads = useMemo(() => {
    if (activeTab === "contacted") {
      return leads.filter(lead => lead.isContacted);
    }
    if (activeTab === "pending") {
      return leads.filter(lead => !lead.isContacted);
    }
    return leads;
  }, [leads, activeTab]);

  return {
    isLoading,
    leads: filteredLeads,
    totalCount: leads.length,
    activeTab,
    setActiveTab,
    counts,
    handleUpdateLead,
    updatingLeadId,
  };
};

export { useLeads };
