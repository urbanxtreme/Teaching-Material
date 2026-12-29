
import type { Opportunity } from "../types/opportunity";

export const opportunities: Opportunity[] = [
  {
    id: 1,
    title: "Website Development Project",
    customerId: 1,
    amount: 150000,
    stage: "Proposal",
    closingDate: "2027-01-15",
    assignedTo: "Rahul",
    notes: "Customer requested a detailed proposal."
  },
  {
    id: 2,
    title: "CRM Software Subscription",
    customerId: 2,
    amount: 85000,
    stage: "Negotiation",
    closingDate: "2027-01-20",
    assignedTo: "Akhil",
    notes: "Negotiating annual subscription."
  },
  {
    id: 3,
    title: "Mobile Application",
    customerId: 3,
    amount: 250000,
    stage: "Qualification",
    closingDate: "2027-02-10",
    assignedTo: "Anjali",
    notes: "Discussing application requirements."
  },
  {
    id: 4,
    title: "Digital Marketing Package",
    customerId: 4,
    amount: 45000,
    stage: "Won",
    closingDate: "2026-12-20",
    assignedTo: "Rahul",
    notes: "Successfully closed."
  }
];
