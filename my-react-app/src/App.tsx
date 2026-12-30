
import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import DashboardPage from "./pages/DashboardPage";
import LeadsPage from "./pages/LeadsPage";
import OpportunitiesPage from "./pages/OpportunitiesPage";
import ActivitiesPage from "./pages/ActivitiesPage";
import CustomersPage from "./pages/CustomersPage";
import ReportsPage from "./pages/ReportsPage";

import { leads as initialLeads } from "./data/leads";

import type { Lead } from "./types";

function App() {
  const [leadList, setLeadList] = useState<Lead[]>(
    initialLeads
  );

  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Header />

        <Routes>
          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          <Route
            path="/dashboard"
            element={
              <DashboardPage leads={leadList} />
            }
          />

          <Route
            path="/leads"
            element={
              <LeadsPage
                leads={leadList}
                setLeads={setLeadList}
              />
            }
          />

          <Route
            path="/customers"
            element={<CustomersPage />}
          />

          <Route
            path="/opportunities"
            element={<OpportunitiesPage />}
          />

          <Route
            path="/activities"
            element={<ActivitiesPage />}
          />

          <Route
            path="/reports"
            element={
              <ReportsPage leads={leadList} />
            }
          />
          <Route
            path="*"
            element={<h2>404 - Page Not Found</h2>}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
