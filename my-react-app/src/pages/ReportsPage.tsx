
import { useMemo, useState } from "react";

import { leads } from "../data/leads";
import { customers } from "../data/customers";
import { opportunities } from "../data/opportunities";
import { activities } from "../data/activities";

// These types describe the fields used by this report.
// They allow the report to work with the existing sample data.

type ReportLead = {
  id: number;
  name?: string;
  status?: string;
  assignedTo?: string;
};

type ReportOpportunity = {
  id: number;
  title: string;
  amount: number;
  stage: string;
  assignedTo: string;
  closingDate: string;
};

type ReportActivity = {
  id: number;
  title: string;
  type: string;
  assignedTo: string;
  scheduledAt: string;
  completed: boolean;
};

// Adapt the existing data to the fields needed for reporting.
const leadData = leads as ReportLead[];
const opportunityData = opportunities as ReportOpportunity[];
const activityData = activities as ReportActivity[];

const leadStages = [
  "New",
  "Contacted",
  "Interested",
  "Qualified",
  "Converted",
  "Lost"
];

const opportunityStages = [
  "Prospecting",
  "Qualification",
  "Proposal",
  "Negotiation",
  "Won",
  "Lost"
];

function ReportsPage() {
  const [reportType, setReportType] = useState("Overview");

  // Lead statistics
  const totalLeads = leadData.length;

  const convertedLeads = leadData.filter(
    (lead) => lead.status?.toLowerCase() === "converted"
  ).length;

  const lostLeads = leadData.filter(
    (lead) => lead.status?.toLowerCase() === "lost"
  ).length;

  const conversionRate =
    totalLeads > 0
      ? Math.round((convertedLeads / totalLeads) * 100)
      : 0;

  // Opportunity statistics
  const wonOpportunities = opportunityData.filter(
    (item) => item.stage === "Won"
  );

  const openOpportunities = opportunityData.filter(
    (item) => !["Won", "Lost"].includes(item.stage)
  );

  const wonRevenue = wonOpportunities.reduce(
    (total, item) => total + item.amount,
    0
  );

  const pipelineValue = openOpportunities.reduce(
    (total, item) => total + item.amount,
    0
  );

  // Lead stage distribution
  const leadStageCounts = leadStages.map((stage) => ({
    name: stage,
    count: leadData.filter(
      (lead) => lead.status?.toLowerCase() === stage.toLowerCase()
    ).length
  }));

  const maxLeadCount = Math.max(
    1,
    ...leadStageCounts.map((item) => item.count)
  );

  // Opportunity stage distribution
  const opportunityStageCounts = opportunityStages.map((stage) => ({
    name: stage,
    count: opportunityData.filter(
      (item) => item.stage === stage
    ).length,
    amount: opportunityData
      .filter((item) => item.stage === stage)
      .reduce((total, item) => total + item.amount, 0)
  }));

  const maxOpportunityAmount = Math.max(
    1,
    ...opportunityStageCounts.map((item) => item.amount)
  );

  // Activity statistics
  const totalActivities = activityData.length;

  const completedActivities = activityData.filter(
    (item) => item.completed
  ).length;

  const pendingActivities = totalActivities - completedActivities;

  const activityTypes = ["Call", "Email", "Meeting"].map((type) => ({
    name: type,
    count: activityData.filter(
      (item) => item.type === type
    ).length
  }));

  const maxActivityCount = Math.max(
    1,
    ...activityTypes.map((item) => item.count)
  );

  // Employee performance
  const employeeNames = Array.from(
    new Set([
      ...leadData.map((lead) => lead.assignedTo),
      ...opportunityData.map((item) => item.assignedTo),
      ...activityData.map((item) => item.assignedTo)
    ])
  ).filter((name): name is string => Boolean(name));

  const employeePerformance = employeeNames.map((name) => {
    const assignedLeads = leadData.filter(
      (lead) => lead.assignedTo === name
    ).length;

    const wonDeals = wonOpportunities.filter(
      (item) => item.assignedTo === name
    ).length;

    const completedTasks = activityData.filter(
      (item) => item.assignedTo === name && item.completed
    ).length;

    return {
      name,
      assignedLeads,
      wonDeals,
      completedTasks
    };
  });

  // Recent activity list
  const recentActivities = useMemo(
    () =>
      [...activityData]
        .sort(
          (a, b) =>
            new Date(b.scheduledAt).getTime() -
            new Date(a.scheduledAt).getTime()
        )
        .slice(0, 5),
    []
  );

  const currency = (amount: number) =>
    `₹${amount.toLocaleString("en-IN")}`;

  return (
    <section className="report-page">

      {/* Page heading */}
      <div className="report-heading">
        <div>
          <h2>Reports & Analytics</h2>
          <p>
            Monitor sales performance and understand your CRM data.
          </p>
        </div>

        <select
          className="report-filter"
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
        >
          <option value="Overview">Overview</option>
          <option value="Leads">Lead Reports</option>
          <option value="Sales">Sales Reports</option>
          <option value="Activities">Activity Reports</option>
        </select>
      </div>

      {/* Summary cards */}
      {reportType === "Overview" && (
        <>
          <div className="report-stats">

            <div className="report-stat-card">
              <div className="report-stat-icon blue">L</div>
              <span>Total Leads</span>
              <strong>{totalLeads}</strong>
              <small>All recorded leads</small>
            </div>

            <div className="report-stat-card">
              <div className="report-stat-icon purple">C</div>
              <span>Total Customers</span>
              <strong>{customers.length}</strong>
              <small>Registered customers</small>
            </div>

            <div className="report-stat-card">
              <div className="report-stat-icon green">₹</div>
              <span>Won Revenue</span>
              <strong>{currency(wonRevenue)}</strong>
              <small>Revenue from won deals</small>
            </div>

            <div className="report-stat-card">
              <div className="report-stat-icon orange">%</div>
              <span>Conversion Rate</span>
              <strong>{conversionRate}%</strong>
              <small>Converted leads / total leads</small>
            </div>

          </div>

          <div className="report-secondary-stats">
            <div>
              <span>Open Pipeline</span>
              <strong>{currency(pipelineValue)}</strong>
            </div>

            <div>
              <span>Total Opportunities</span>
              <strong>{opportunityData.length}</strong>
            </div>

            <div>
              <span>Completed Activities</span>
              <strong>{completedActivities}</strong>
            </div>

            <div>
              <span>Pending Activities</span>
              <strong>{pendingActivities}</strong>
            </div>
          </div>
        </>
      )}

      {/* Lead reports */}
      {(reportType === "Overview" || reportType === "Leads") && (
        <div className="report-card">
          <div className="report-card-heading">
            <div>
              <h3>Lead Analytics</h3>
              <p>Distribution of leads across different stages.</p>
            </div>

            <span className="report-tag">
              {totalLeads} Leads
            </span>
          </div>

          <div className="report-bar-list">
            {leadStageCounts.map((item) => (
              <div className="report-bar-item" key={item.name}>
                <div className="report-bar-label">
                  <span>{item.name}</span>
                  <strong>{item.count}</strong>
                </div>

                <div className="report-bar-track">
                  <div
                    className="report-bar-fill lead-fill"
                    style={{
                      width: `${(item.count / maxLeadCount) * 100}%`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="report-insight">
            <strong>Lead summary:</strong>
            {convertedLeads} converted and {lostLeads} lost out of{" "}
            {totalLeads} total leads.
          </div>
        </div>
      )}

      {/* Sales reports */}
      {(reportType === "Overview" || reportType === "Sales") && (
        <div className="report-card">
          <div className="report-card-heading">
            <div>
              <h3>Sales Pipeline</h3>
              <p>Opportunity value grouped by sales stage.</p>
            </div>

            <span className="report-tag">
              {currency(pipelineValue)} Open
            </span>
          </div>

          <div className="report-bar-list">
            {opportunityStageCounts.map((item) => (
              <div className="report-bar-item" key={item.name}>
                <div className="report-bar-label">
                  <span>{item.name}</span>
                  <strong>{currency(item.amount)}</strong>
                </div>

                <div className="report-bar-track">
                  <div
                    className={`report-bar-fill sales-fill ${
                      item.name === "Won" ? "won-fill" : ""
                    }`}
                    style={{
                      width: `${(item.amount / maxOpportunityAmount) * 100}%`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="report-insight">
            <strong>Sales summary:</strong>
            {wonOpportunities.length} won deals generated{" "}
            {currency(wonRevenue)} in revenue.
          </div>
        </div>
      )}

      {/* Activity reports */}
      {(reportType === "Overview" || reportType === "Activities") && (
        <div className="report-card">
          <div className="report-card-heading">
            <div>
              <h3>Activity Analytics</h3>
              <p>Calls, emails and meetings recorded by employees.</p>
            </div>

            <span className="report-tag">
              {totalActivities} Activities
            </span>
          </div>

          <div className="report-bar-list">
            {activityTypes.map((item) => (
              <div className="report-bar-item" key={item.name}>
                <div className="report-bar-label">
                  <span>{item.name}</span>
                  <strong>{item.count}</strong>
                </div>

                <div className="report-bar-track">
                  <div
                    className="report-bar-fill activity-fill"
                    style={{
                      width: `${(item.count / maxActivityCount) * 100}%`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="report-activity-summary">
            <div>
              <span>Completed</span>
              <strong>{completedActivities}</strong>
            </div>

            <div>
              <span>Pending</span>
              <strong>{pendingActivities}</strong>
            </div>
          </div>
        </div>
      )}

      {/* Employee performance */}
      {reportType === "Overview" && (
        <div className="report-card">
          <div className="report-card-heading">
            <div>
              <h3>Employee Performance</h3>
              <p>Compare assignments, won deals and completed activities.</p>
            </div>
          </div>

          <div className="report-table-wrap">
            <table className="report-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Assigned Leads</th>
                  <th>Won Deals</th>
                  <th>Completed Activities</th>
                </tr>
              </thead>

              <tbody>
                {employeePerformance.map((employee) => (
                  <tr key={employee.name}>
                    <td><strong>{employee.name}</strong></td>
                    <td>{employee.assignedLeads}</td>
                    <td>{employee.wonDeals}</td>
                    <td>{employee.completedTasks}</td>
                  </tr>
                ))}

                {employeePerformance.length === 0 && (
                  <tr>
                    <td colSpan={4} className="report-empty">
                      No employee data available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Recent activities */}
      {(reportType === "Overview" || reportType === "Activities") && (
        <div className="report-card">
          <div className="report-card-heading">
            <div>
              <h3>Recent Activities</h3>
              <p>Latest scheduled customer interactions.</p>
            </div>
          </div>

          <div className="report-recent-list">
            {recentActivities.map((activity) => (
              <div className="report-recent-item" key={activity.id}>
                <div className="report-recent-icon">
                  {activity.type === "Call"
                    ? "☎"
                    : activity.type === "Email"
                    ? "✉"
                    : "▣"}
                </div>

                <div className="report-recent-info">
                  <strong>{activity.title}</strong>
                  <span>
                    {activity.type} · {activity.assignedTo}
                  </span>
                </div>

                <span
                  className={`report-status ${
                    activity.completed ? "done" : "waiting"
                  }`}
                >
                  {activity.completed ? "Completed" : "Pending"}
                </span>
              </div>
            ))}

            {recentActivities.length === 0 && (
              <p className="report-empty">
                No activities recorded yet.
              </p>
            )}
          </div>
        </div>
      )}

    </section>
  );
}

export default ReportsPage;
