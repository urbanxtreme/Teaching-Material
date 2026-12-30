
import { useState, type FormEvent } from "react";

import { activities as initialActivities } from "../data/activities";
import { customers } from "../data/customers";

import type { Activity, ActivityType } from "../types";

const emptyActivity: Omit<Activity, "id"> = {
  title: "",
  customerId: customers[0]?.id ?? 0,
  type: "Call",
  description: "",
  scheduledAt: "",
  completed: false,
  assignedTo: "Rahul"
};

function ActivitiesPage() {
  const [items, setItems] = useState<Activity[]>(initialActivities);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] =
    useState<Omit<Activity, "id">>(emptyActivity);
  const [error, setError] = useState("");

  const now = new Date();

  function isOverdue(activity: Activity) {
    return (
      !activity.completed &&
      new Date(activity.scheduledAt) < now
    );
  }

  const filteredItems = items.filter((item) => {
    const customer = customers.find(
      (customer) => customer.id === item.customerId
    );

    const text = search.toLowerCase();

    const matchesSearch =
      item.title.toLowerCase().includes(text) ||
      (customer?.name.toLowerCase().includes(text) ?? false);

    const matchesType =
      typeFilter === "All" || item.type === typeFilter;

    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Completed" && item.completed) ||
      (statusFilter === "Pending" && !item.completed) ||
      (statusFilter === "Overdue" && isOverdue(item));

    return matchesSearch && matchesType && matchesStatus;
  });

  function openAddForm() {
    setEditingId(null);
    setFormData({
      ...emptyActivity,
      customerId: customers[0]?.id ?? 0
    });
    setError("");
    setShowForm(true);
  }

  function openEditForm(item: Activity) {
    setEditingId(item.id);
    const { id, ...details } = item;
    setFormData(details);
    setError("");
    setShowForm(true);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!formData.title.trim() || !formData.scheduledAt) {
      setError("Activity title and date are required.");
      return;
    }

    if (formData.customerId === 0) {
      setError("Please select a customer.");
      return;
    }

    if (editingId !== null) {
      setItems((previous) =>
        previous.map((item) =>
          item.id === editingId ? { ...item, ...formData } : item
        )
      );
    } else {
      setItems((previous) => [
        ...previous,
        { id: Date.now(), ...formData }
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData(emptyActivity);
  }

  function toggleCompleted(id: number) {
    setItems((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  function deleteActivity(id: number) {
    if (!window.confirm("Delete this activity?")) return;

    setItems((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }

  const pendingCount = items.filter(
    (item) => !item.completed
  ).length;

  const completedCount = items.filter(
    (item) => item.completed
  ).length;

  const overdueCount = items.filter(isOverdue).length;

  return (
    <section className="crm-page">
      <div className="crm-page-heading">
        <div>
          <h2>Activities & Follow-ups</h2>
          <p>Manage customer calls, emails and meetings.</p>
        </div>

        <button className="crm-primary-btn" onClick={openAddForm}>
          + Schedule Activity
        </button>
      </div>

      <div className="crm-stats">
        <div className="crm-stat">
          <span>Total Activities</span>
          <strong>{items.length}</strong>
        </div>

        <div className="crm-stat">
          <span>Pending</span>
          <strong>{pendingCount}</strong>
        </div>

        <div className="crm-stat">
          <span>Completed</span>
          <strong>{completedCount}</strong>
        </div>

        <div className="crm-stat">
          <span>Overdue</span>
          <strong>{overdueCount}</strong>
        </div>
      </div>

      {showForm && (
        <div className="crm-form-card">
          <h3>{editingId ? "Edit Activity" : "Schedule Activity"}</h3>

          <form onSubmit={handleSubmit}>
            <div className="crm-form-grid">
              <input
                placeholder="Activity title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />

              <select
                value={formData.customerId}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    customerId: Number(e.target.value)
                  })
                }
              >
                <option value={0}>Select Customer</option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name}
                  </option>
                ))}
              </select>

              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    type: e.target.value as ActivityType
                  })
                }
              >
                <option value="Call">Call</option>
                <option value="Email">Email</option>
                <option value="Meeting">Meeting</option>
              </select>

              <input
                type="datetime-local"
                value={formData.scheduledAt}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    scheduledAt: e.target.value
                  })
                }
              />

              <select
                value={formData.assignedTo}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    assignedTo: e.target.value
                  })
                }
              >
                <option>Rahul</option>
                <option>Akhil</option>
                <option>Anjali</option>
              </select>
            </div>

            <textarea
              placeholder="Activity description"
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value
                })
              }
            />

            {error && <p className="crm-error">{error}</p>}

            <div className="crm-form-actions">
              <button type="submit" className="crm-primary-btn">
                {editingId ? "Update Activity" : "Save Activity"}
              </button>

              <button
                type="button"
                className="crm-secondary-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="crm-toolbar">
        <input
          placeholder="Search activity or customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="All">All activity types</option>
          <option value="Call">Calls</option>
          <option value="Email">Emails</option>
          <option value="Meeting">Meetings</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All statuses</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="Overdue">Overdue</option>
        </select>
      </div>

      <div className="crm-table-wrap">
        <table className="crm-table">
          <thead>
            <tr>
              <th>Activity</th>
              <th>Customer</th>
              <th>Type</th>
              <th>Scheduled Date</th>
              <th>Assigned To</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredItems.map((item) => {
              const customer = customers.find(
                (customer) => customer.id === item.customerId
              );

              return (
                <tr key={item.id}>
                  <td>
                    <strong>{item.title}</strong>
                    <small>{item.description}</small>
                  </td>

                  <td>{customer?.name ?? "Unknown customer"}</td>
                  <td>{item.type}</td>
                  <td>
                    {new Date(item.scheduledAt).toLocaleString("en-IN")}
                  </td>
                  <td>{item.assignedTo}</td>
                  <td>
                    {item.completed ? (
                      <span className="crm-pill completed">Completed</span>
                    ) : isOverdue(item) ? (
                      <span className="crm-pill overdue">Overdue</span>
                    ) : (
                      <span className="crm-pill pending">Pending</span>
                    )}
                  </td>
                  <td>
                    <div className="crm-actions">
                      <button onClick={() => toggleCompleted(item.id)}>
                        {item.completed ? "Reopen" : "Complete"}
                      </button>
                      <button onClick={() => openEditForm(item)}>Edit</button>
                      <button
                        className="danger"
                        onClick={() => deleteActivity(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {filteredItems.length === 0 && (
              <tr>
                <td colSpan={7} className="crm-empty">
                  No activities found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ActivitiesPage;
