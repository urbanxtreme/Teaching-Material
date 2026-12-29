
import { useState, type FormEvent } from "react";

import { opportunities as initialOpportunities } from "../data/opportunities";
import { customers } from "../data/customers";

import type { Opportunity, OpportunityStage } from "../types/opportunity";

const stages: OpportunityStage[] = [
  "Prospecting",
  "Qualification",
  "Proposal",
  "Negotiation",
  "Won",
  "Lost"
];

const emptyOpportunity: Omit<Opportunity, "id"> = {
  title: "",
  customerId: customers[0]?.id ?? 0,
  amount: 0,
  stage: "Prospecting",
  closingDate: "",
  assignedTo: "Rahul",
  notes: ""
};

function OpportunitiesPage() {
  const [items, setItems] = useState<Opportunity[]>(
    initialOpportunities
  );

  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] =
    useState<Omit<Opportunity, "id">>(emptyOpportunity);
  const [error, setError] = useState("");

  const filteredItems = items.filter((item) => {
    const text = search.toLowerCase();

    const customer = customers.find(
      (customer) => customer.id === item.customerId
    );

    const matchesSearch =
      item.title.toLowerCase().includes(text) ||
      (customer?.name.toLowerCase().includes(text) ?? false);

    const matchesStage =
      stageFilter === "All" || item.stage === stageFilter;

    return matchesSearch && matchesStage;
  });

  const pipelineValue = items
    .filter((item) => !["Won", "Lost"].includes(item.stage))
    .reduce((total, item) => total + item.amount, 0);

  const wonValue = items
    .filter((item) => item.stage === "Won")
    .reduce((total, item) => total + item.amount, 0);

  function openAddForm() {
    setEditingId(null);
    setFormData({
      ...emptyOpportunity,
      customerId: customers[0]?.id ?? 0
    });
    setError("");
    setShowForm(true);
  }

  function openEditForm(item: Opportunity) {
    setEditingId(item.id);
    const { id, ...details } = item;
    setFormData(details);
    setError("");
    setShowForm(true);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!formData.title.trim() || !formData.closingDate) {
      setError("Opportunity title and closing date are required.");
      return;
    }

    if (formData.customerId === 0) {
      setError("Please select a customer.");
      return;
    }

    if (formData.amount <= 0) {
      setError("Deal amount must be greater than zero.");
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
  }

  function deleteOpportunity(id: number) {
    if (!window.confirm("Delete this opportunity?")) return;

    setItems((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }

  function updateStage(id: number, stage: OpportunityStage) {
    setItems((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, stage } : item
      )
    );
  }

  return (
    <section className="crm-page">
      <div className="crm-page-heading">
        <div>
          <h2>Opportunities</h2>
          <p>Track deals and manage your sales pipeline.</p>
        </div>

        <button className="crm-primary-btn" onClick={openAddForm}>
          + Add Opportunity
        </button>
      </div>

      <div className="crm-stats">
        <div className="crm-stat">
          <span>Total Opportunities</span>
          <strong>{items.length}</strong>
        </div>

        <div className="crm-stat">
          <span>Pipeline Value</span>
          <strong>₹{pipelineValue.toLocaleString("en-IN")}</strong>
        </div>

        <div className="crm-stat">
          <span>Won Deals</span>
          <strong>{items.filter((item) => item.stage === "Won").length}</strong>
        </div>

        <div className="crm-stat">
          <span>Won Revenue</span>
          <strong>₹{wonValue.toLocaleString("en-IN")}</strong>
        </div>
      </div>

      <div className="crm-toolbar">
        <input
          placeholder="Search opportunity or customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value)}
        >
          <option value="All">All stages</option>
          {stages.map((stage) => (
            <option key={stage}>{stage}</option>
          ))}
        </select>
      </div>

      {showForm && (
        <div className="crm-form-card">
          <h3>
            {editingId ? "Edit Opportunity" : "Create Opportunity"}
          </h3>

          <form onSubmit={handleSubmit}>
            <div className="crm-form-grid">
              <input
                placeholder="Opportunity title"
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

              <input
                type="number"
                min="1"
                placeholder="Expected amount"
                value={formData.amount || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    amount: Number(e.target.value)
                  })
                }
              />

              <select
                value={formData.stage}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    stage: e.target.value as OpportunityStage
                  })
                }
              >
                {stages.map((stage) => (
                  <option key={stage}>{stage}</option>
                ))}
              </select>

              <input
                type="date"
                value={formData.closingDate}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    closingDate: e.target.value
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
              placeholder="Opportunity notes"
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
            />

            {error && <p className="crm-error">{error}</p>}

            <div className="crm-form-actions">
              <button className="crm-primary-btn" type="submit">
                {editingId ? "Update Opportunity" : "Save Opportunity"}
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

      <div className="crm-table-wrap">
        <table className="crm-table">
          <thead>
            <tr>
              <th>Opportunity</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Closing Date</th>
              <th>Assigned To</th>
              <th>Stage</th>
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
                  <td><strong>{item.title}</strong></td>
                  <td>{customer?.name ?? "Unknown customer"}</td>
                  <td>₹{item.amount.toLocaleString("en-IN")}</td>
                  <td>{item.closingDate}</td>
                  <td>{item.assignedTo}</td>
                  <td>
                    <select
                      className="crm-status-select"
                      value={item.stage}
                      onChange={(e) =>
                        updateStage(
                          item.id,
                          e.target.value as OpportunityStage
                        )
                      }
                    >
                      {stages.map((stage) => (
                        <option key={stage}>{stage}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <div className="crm-actions">
                      <button onClick={() => openEditForm(item)}>Edit</button>
                      <button
                        className="danger"
                        onClick={() => deleteOpportunity(item.id)}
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
                  No opportunities found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default OpportunitiesPage;
