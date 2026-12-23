
import StatCard from "../components/StatCard";
import type { Lead } from "../types";

interface DashboardPageProps {
  leads: Lead[];
}

function DashboardPage({ leads }: DashboardPageProps) {
  const totalLeads = leads.length;

  const newLeads = leads.filter(
    (lead) => lead.status === "New"
  ).length;

  const interestedLeads = leads.filter(
    (lead) => lead.status === "Interested"
  ).length;

  const convertedLeads = leads.filter(
    (lead) => lead.status === "Converted"
  ).length;

  return (
    <section className="dashboard">
      <h2>Overview</h2>

      <div className="stats-grid">
        <StatCard
          title="Total Leads"
          value={totalLeads}
          description="All assigned leads"
        />

        <StatCard
          title="New Leads"
          value={newLeads}
          description="Recently added"
        />

        <StatCard
          title="Interested Leads"
          value={interestedLeads}
          description="Potential customers"
        />

        <StatCard
          title="Converted Leads"
          value={convertedLeads}
          description="Successfully converted"
        />
      </div>
    </section>
  );
}

export default DashboardPage;
