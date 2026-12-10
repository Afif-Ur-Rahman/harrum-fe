export interface LeadsType {
  _id: string;
  name: string;
  phone: string;
  message: string;
  isContacted: boolean;
  createdAt: string;
}

export interface CreateLeadPayload {
  name: string;
  phone: string;
  message: string;
}

export type LeadResponse = {
  success: boolean;
  message: string;
  data?: LeadsType[];
};
