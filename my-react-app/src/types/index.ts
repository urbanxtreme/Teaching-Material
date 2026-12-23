
export type LeadStatus =
  | "New"
  | "Contacted"
  | "Interested"
  | "Qualified"
  | "Converted"
  | "Lost";

export interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: LeadStatus;
  assignedTo: string;
}
