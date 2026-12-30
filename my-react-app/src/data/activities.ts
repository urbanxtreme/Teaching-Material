
import type { Activity } from "../types";

export const activities: Activity[] = [
  {
    id: 1,
    title: "Initial customer call",
    customerId: 1,
    leadId: 1,
    type: "Call",
    description: "Discussed software requirements.",
    scheduledAt: "2026-12-24T15:00",
    completed: true,
    assignedTo: "Rahul"
  },
  {
    id: 2,
    title: "Send project proposal",
    customerId: 2,
    type: "Email",
    description: "Send the pricing and project proposal.",
    scheduledAt: "2026-12-25T11:00",
    completed: false,
    assignedTo: "Akhil"
  },
  {
    id: 3,
    title: "Product demonstration",
    customerId: 3,
    type: "Meeting",
    description: "Demonstrate the CRM software.",
    scheduledAt: "2026-12-26T14:30",
    completed: false,
    assignedTo: "Anjali"
  },
  {
    id: 4,
    title: "Follow-up call",
    customerId: 4,
    type: "Call",
    description: "Check whether the customer is interested.",
    scheduledAt: "2026-12-20T10:00",
    completed: false,
    assignedTo: "Rahul"
  }
];
