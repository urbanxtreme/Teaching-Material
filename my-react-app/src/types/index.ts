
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


export type CustomerType = "Individual" | "Business";

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  type: CustomerType;
  location: string;
}
