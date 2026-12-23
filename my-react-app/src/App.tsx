
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import LeadsPage from "./pages/LeadsPage";

import { leads as initialLeads } from "./data/leads";
import type { Lead } from "./types";

function App() {
  const [leadList, setLeadList] = useState<Lead[]>(
    initialLeads
  );

  const totalLeads = leadList.length;

  const newLeads = leadList.filter(
    (lead) => lead.status === "New"
  ).length;

  const interestedLeads = leadList.filter(
    (lead) => lead.status === "Interested"
  ).length;

  const convertedLeads = leadList.filter(
    (lead) => lead.status === "Converted"
  ).length;

  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Header />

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

        <LeadsPage
          leads={leadList}
          setLeads={setLeadList}
        />
      </main>
    </div>
  );
}

export default App;
