
import StatCard from "../components/StatCard";

import type { Lead, Activity } from "../types";
import { customers } from "../data/customers";
import { opportunities } from "../data/opportunities";
import { activities } from "../data/activities";
interface DashboardPageProps {
  leads: Lead[];
}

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

function DashboardPage({ leads }: DashboardPageProps) {
  // --------------------------------
  // LEAD STATISTICS
  // --------------------------------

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

  const lostLeads = leads.filter(
    (lead) => lead.status === "Lost"
  ).length;

  const conversionRate =
    totalLeads > 0
      ? Math.round((convertedLeads / totalLeads) * 100)
      : 0;

  // --------------------------------
  // OPPORTUNITY STATISTICS
  // --------------------------------

  const wonOpportunities = opportunities.filter(
    (item) => item.stage === "Won"
  );

  const openOpportunities = opportunities.filter(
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

  // --------------------------------
  // ACTIVITY STATISTICS
  // --------------------------------

  const now = new Date();

  const completedActivities = activities.filter(
    (activity) => activity.completed
  );

  const pendingActivities = activities.filter(
    (activity) => !activity.completed
  );

  const overdueActivities = pendingActivities.filter(
    (activity) => new Date(activity.scheduledAt) < now
  );

  const upcomingActivities = pendingActivities.filter(
    (activity) => new Date(activity.scheduledAt) >= now
  );

  // --------------------------------
  // LEAD PIPELINE
  // --------------------------------

  const leadPipeline = leadStages.map((stage) => {
    const count = leads.filter(
      (lead) => lead.status === stage
    ).length;

    const percentage =
      totalLeads > 0
        ? Math.round((count / totalLeads) * 100)
        : 0;

    return {
      stage,
      count,
      percentage
    };
  });

  // --------------------------------
  // OPPORTUNITY PIPELINE
  // --------------------------------

  const opportunityPipeline = opportunityStages.map((stage) => {
    const stageOpportunities = opportunities.filter(
      (item) => item.stage === stage
    );

    const amount = stageOpportunities.reduce(
      (total, item) => total + item.amount,
      0
    );

    return {
      stage,
      count: stageOpportunities.length,
      amount
    };
  });

  // --------------------------------
  // EMPLOYEE PERFORMANCE
  // --------------------------------

  const employeeNames = Array.from(
    new Set([
      ...leads.map((lead) => lead.assignedTo),
      ...opportunities.map((item) => item.assignedTo),
      ...activities.map((activity) => activity.assignedTo)
    ])
  ).filter(Boolean);

  const employeePerformance = employeeNames.map((name) => {
    const assignedLeads = leads.filter(
      (lead) => lead.assignedTo === name
    ).length;

    const wonDeals = wonOpportunities.filter(
      (item) => item.assignedTo === name
    ).length;

    const completedTasks = completedActivities.filter(
      (activity) => activity.assignedTo === name
    ).length;

    return {
      name,
      assignedLeads,
      wonDeals,
      completedTasks
    };
  });

  // --------------------------------
  // RECENT LEADS
  // --------------------------------

  const recentLeads = [...leads]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  // --------------------------------
  // RECENT ACTIVITIES
  // --------------------------------

  const recentActivities = [...activities]
    .sort(
      (a, b) =>
        new Date(b.scheduledAt).getTime() -
        new Date(a.scheduledAt).getTime()
    )
    .slice(0, 5);

  // --------------------------------
  // HELPER FUNCTIONS
  // --------------------------------

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  const getActivityStatus = (activity: Activity) => {
    if (activity.completed) {
      return "Completed";
    }

    if (new Date(activity.scheduledAt) < now) {
      return "Overdue";
    }

    return "Upcoming";
  };

  // --------------------------------
  // DASHBOARD UI
  // --------------------------------

  return (
    <section className="dashboard">

      {/* PAGE HEADING */}

      <div className="dashboard-heading">
        <div>
          <h2>Dashboard Overview</h2>
          <p>
            Here's what's happening with your business today.
          </p>
        </div>

        <div className="dashboard-date">
          <span>Today</span>
          <strong>
            {now.toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric"
            })}
          </strong>
        </div>
      </div>

      {/* MAIN STATISTICS */}

      <div className="stats-grid">

        <StatCard
          title="Total Leads"
          value={totalLeads}
          description="All recorded leads"
        />

        <StatCard
          title="Total Customers"
          value={customers.length}
          description="Registered customers"
        />

        <StatCard
          title="Opportunities"
          value={opportunities.length}
          description="All sales opportunities"
        />

        <StatCard
          title="Overdue Activities"
          value={overdueActivities.length}
          description="Require attention"
        />

      </div>

      {/* REVENUE SUMMARY */}

      <div className="dashboard-revenue-grid">

        <div className="dashboard-revenue-card">
          <div className="revenue-card-icon green-icon">₹</div>
          <div>
            <span>Won Revenue</span>
            <h3>{formatCurrency(wonRevenue)}</h3>
            <small>Revenue from successful deals</small>
          </div>
        </div>

        <div className="dashboard-revenue-card">
          <div className="revenue-card-icon blue-icon">↗</div>
          <div>
            <span>Open Pipeline Value</span>
            <h3>{formatCurrency(pipelineValue)}</h3>
            <small>Value of ongoing opportunities</small>
          </div>
        </div>

        <div className="dashboard-revenue-card">
          <div className="revenue-card-icon purple-icon">%</div>
          <div>
            <span>Lead Conversion Rate</span>
            <h3>{conversionRate}%</h3>
            <small>Converted leads out of total leads</small>
          </div>
        </div>

      </div>

      {/* LEAD PIPELINE AND ACTIVITY SUMMARY */}

      <div className="dashboard-two-column">

        <div className="dashboard-panel">

          <div className="dashboard-panel-heading">
            <div>
              <h3>Lead Pipeline</h3>
              <p>Track leads through their sales journey.</p>
            </div>
          </div>

          <div className="pipeline-list">

            {leadPipeline.map((item) => (
              <div className="pipeline-item" key={item.stage}>

                <div className="pipeline-label">
                  <span>{item.stage}</span>
                  <strong>
                    {item.count}
                    <small> ({item.percentage}%)</small>
                  </strong>
                </div>

                <div className="pipeline-track">
                  <div
                    className={`pipeline-fill stage-${item.stage.toLowerCase()}`}
                    style={{
                      width: `${item.percentage}%`
                    }}
                  />
                </div>

              </div>
            ))}

          </div>

          <div className="pipeline-footer">
            <div>
              <span>Converted</span>
              <strong>{convertedLeads}</strong>
            </div>

            <div>
              <span>Lost</span>
              <strong>{lostLeads}</strong>
            </div>

            <div>
              <span>Interested</span>
              <strong>{interestedLeads}</strong>
            </div>
          </div>

        </div>

        <div className="dashboard-panel">

          <div className="dashboard-panel-heading">
            <div>
              <h3>Activity Overview</h3>
              <p>Current customer interaction status.</p>
            </div>
          </div>

          <div className="activity-overview">

            <div className="activity-overview-item">
              <div className="activity-overview-icon completed-icon">
                ✓
              </div>
              <div>
                <span>Completed Activities</span>
                <strong>{completedActivities.length}</strong>
              </div>
            </div>

            <div className="activity-overview-item">
              <div className="activity-overview-icon pending-icon">
                ◷
              </div>
              <div>
                <span>Pending Activities</span>
                <strong>{pendingActivities.length}</strong>
              </div>
            </div>

            <div className="activity-overview-item">
              <div className="activity-overview-icon overdue-icon">
                !
              </div>
              <div>
                <span>Overdue Activities</span>
                <strong>{overdueActivities.length}</strong>
              </div>
            </div>

            <div className="activity-overview-item">
              <div className="activity-overview-icon upcoming-icon">
                ↗
              </div>
              <div>
                <span>Upcoming Activities</span>
                <strong>{upcomingActivities.length}</strong>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* SALES PIPELINE */}

      <div className="dashboard-panel">

        <div className="dashboard-panel-heading">
          <div>
            <h3>Sales Opportunities</h3>
            <p>Value and number of opportunities at each stage.</p>
          </div>
        </div>

        <div className="opportunity-summary-grid">

          {opportunityPipeline.map((item) => (
            <div
              className="opportunity-summary-item"
              key={item.stage}
            >
              <span>{item.stage}</span>
              <h3>{item.count}</h3>
              <strong>{formatCurrency(item.amount)}</strong>
            </div>
          ))}

        </div>

      </div>

      {/* RECENT LEADS AND ACTIVITIES */}

      <div className="dashboard-two-column">

        <div className="dashboard-panel">

          <div className="dashboard-panel-heading">
            <div>
              <h3>Recent Leads</h3>
              <p>Latest leads added to your CRM.</p>
            </div>
          </div>

          <div className="dashboard-table-wrap">
            <table className="dashboard-table">

              <thead>
                <tr>
                  <th>Lead</th>
                  <th>Assigned To</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {recentLeads.map((lead) => (
                  <tr key={lead.id}>

                    <td>
                      <strong>{lead.name}</strong>
                      <small>{lead.company}</small>
                    </td>

                    <td>{lead.assignedTo}</td>

                    <td>
                      <span
                        className={`dashboard-status status-${lead.status.toLowerCase()}`}
                      >
                        {lead.status}
                      </span>
                    </td>

                  </tr>
                ))}

                {recentLeads.length === 0 && (
                  <tr>
                    <td colSpan={3} className="dashboard-empty">
                      No leads available.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>
          </div>

        </div>

        <div className="dashboard-panel">

          <div className="dashboard-panel-heading">
            <div>
              <h3>Recent Activities</h3>
              <p>Latest customer interactions.</p>
            </div>
          </div>

          <div className="dashboard-activity-list">

            {recentActivities.map((activity) => (
              <div
                className="dashboard-activity-item"
                key={activity.id}
              >

                <div className="dashboard-activity-icon">
                  {activity.type === "Call"
                    ? "☎"
                    : activity.type === "Email"
                    ? "✉"
                    : "▣"}
                </div>

                <div className="dashboard-activity-info">
                  <strong>{activity.title}</strong>
                  <span>
                    {activity.type} · {activity.assignedTo}
                  </span>
                  <small>{formatDate(activity.scheduledAt)}</small>
                </div>

                <span
                  className={`dashboard-status activity-${getActivityStatus(activity).toLowerCase()}`}
                >
                  {getActivityStatus(activity)}
                </span>

              </div>
            ))}

            {recentActivities.length === 0 && (
              <p className="dashboard-empty">
                No activities available.
              </p>
            )}

          </div>

        </div>

      </div>

      {/* EMPLOYEE PERFORMANCE */}

      <div className="dashboard-panel">

        <div className="dashboard-panel-heading">
          <div>
            <h3>Employee Performance</h3>
            <p>Overview of employee assignments and activity.</p>
          </div>
        </div>

        <div className="dashboard-table-wrap">

          <table className="dashboard-table">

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

                  <td>
                    <strong>{employee.name}</strong>
                  </td>

                  <td>{employee.assignedLeads}</td>

                  <td>{employee.wonDeals}</td>

                  <td>{employee.completedTasks}</td>

                </tr>
              ))}

              {employeePerformance.length === 0 && (
                <tr>
                  <td colSpan={4} className="dashboard-empty">
                    No employee data available.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}

export default DashboardPage;
