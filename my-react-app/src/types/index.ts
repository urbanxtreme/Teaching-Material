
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
  source: string;
  createdAt: string;
  notes: string;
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

export type ActivityType = "Call" | "Email" | "Meeting";

export interface Activity {
  id: number;
  title: string;
  customerId: number;
  leadId?: number;
  type: ActivityType;
  description: string;
  scheduledAt: string;
  completed: boolean;
  assignedTo: string;
}
