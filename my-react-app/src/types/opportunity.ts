
export type OpportunityStage =
  | "Prospecting"
  | "Qualification"
  | "Proposal"
  | "Negotiation"
  | "Won"
  | "Lost";

export interface Opportunity {
  id: number;
  title: string;
  customerId: number;
  amount: number;
  stage: OpportunityStage;
  closingDate: string;
  assignedTo: string;
  notes: string;
}
