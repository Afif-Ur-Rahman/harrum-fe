import { serverAction } from "@/api/server-action";
import { CreateLeadPayload, LeadResponse } from "@/types";

import { LEADS_ENDPOINT } from "../endpoints";

const getAllLeads = async (): Promise<LeadResponse> => {
  const response = await serverAction({
    url: LEADS_ENDPOINT,
    method: "GET",
  });
  if (response.state) {
    return response.data as LeadResponse;
  } else {
    return { success: false, message: response?.error ?? "" };
  }
};

const createLead = async (data: CreateLeadPayload): Promise<LeadResponse | null> => {
  const response = await serverAction({
    url: `${LEADS_ENDPOINT}`,
    method: "POST",
    body: data,
  });

  if (response.state) {
    return response.data as LeadResponse;
  } else {
    return { success: false, message: response?.error ?? "" };
  }
};

const updateLead = async (leadsId: string): Promise<LeadResponse> => {
  const response = await serverAction({
    url: `${LEADS_ENDPOINT}/${leadsId}`,
    method: "PUT",
  });

  if (response.state) {
    return response.data as LeadResponse;
  } else {
    return { success: false, message: response?.error ?? "" };
  }
};

export const leadsAPI = {
  createLead,
  getAllLeads,
  updateLead,
};
