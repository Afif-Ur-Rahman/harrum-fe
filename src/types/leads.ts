export interface LeadsType {
  _id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  isContacted: boolean;
  createdAt: string;
}

export type LeadResponse = {
  success: boolean;
  message: string;
  data?: LeadsType[];
};
