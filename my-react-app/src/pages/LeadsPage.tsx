import {
  useState,
  type FormEvent,
  type Dispatch,
  type SetStateAction
} from "react";

import type { Lead, LeadStatus } from "../types";

const emptyLead: Omit<Lead, "id"> = {
  name: "",
  email: "",
  phone: "",
  company: "",
  status: "New",
  assignedTo: "Rahul",
  source: "Website",
  createdAt: new Date().toISOString().slice(0, 10),
  notes: ""
};

const statuses: LeadStatus[] = [
  "New",
  "Contacted",
  "Interested",
  "Qualified",
  "Converted",
  "Lost"
];

interface LeadsPageProps {
  leads: Lead[];
  setLeads: Dispatch<SetStateAction<Lead[]>>;
}

function LeadsPage({ leads, setLeads }: LeadsPageProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [formData, setFormData] =
    useState<Omit<Lead, "id">>(emptyLead);
  const [error, setError] = useState("");

  const filteredLeads = leads.filter((lead) => {
    const text = search.toLowerCase();

    const matchesSearch =
      lead.name.toLowerCase().includes(text) ||
      lead.email.toLowerCase().includes(text) ||
      lead.company.toLowerCase().includes(text);

    const matchesStatus =
      statusFilter === "All" || lead.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  function openAddForm() {
    setEditingId(null);
    setFormData(emptyLead);
    setError("");
    setShowForm(true);
  }

  function openEditForm(lead: Lead) {
    setEditingId(lead.id);
    const { id, ...details } = lead;
    setFormData(details);
    setError("");
    setShowForm(true);
    setSelectedLead(null);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      setError("Name and email are required.");
      return;
    }

    if (
      leads.some(
        (lead) =>
          lead.email.toLowerCase() === formData.email.toLowerCase() &&
          lead.id !== editingId
      )
    ) {
      setError("This email already exists.");
      return;
    }

    if (editingId !== null) {
      setLeads((previous) =>
        previous.map((lead) =>
          lead.id === editingId ? { ...lead, ...formData } : lead
        )
      );
    } else {
      setLeads((previous) => [
        ...previous,
        { id: Date.now(), ...formData }
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData(emptyLead);
  }

  function deleteLead(id: number) {
    if (!window.confirm("Delete this lead?")) return;

    setLeads((previous) =>
      previous.filter((lead) => lead.id !== id)
    );

    setSelectedLead(null);
  }

  function updateStatus(id: number, status: LeadStatus) {
    setLeads((previous) =>
      previous.map((lead) =>
        lead.id === id ? { ...lead, status } : lead
      )
    );
  }

  function updateField(
    field: keyof Omit<Lead, "id">,
    value: string
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value
    }));
  }

  const countByStatus = (status: LeadStatus) =>
    leads.filter((lead) => lead.status === status).length;

  return (
    <section className="crm-page">
      <div className="crm-page-heading">
        <div>
          <h2>Leads Management</h2>
          <p>Track, manage and convert potential customers.</p>
        </div>

        <button className="crm-primary-btn" onClick={openAddForm}>
          + Add Lead
        </button>
      </div>

      <div className="crm-stats">
        <div className="crm-stat">
          <span>Total Leads</span>
          <strong>{leads.length}</strong>
        </div>
        <div className="crm-stat">
          <span>New</span>
          <strong>{countByStatus("New")}</strong>
        </div>
        <div className="crm-stat">
          <span>Interested</span>
          <strong>{countByStatus("Interested")}</strong>
        </div>
        <div className="crm-stat">
          <span>Converted</span>
          <strong>{countByStatus("Converted")}</strong>
        </div>
      </div>

      <div className="crm-toolbar">
        <input
          placeholder="Search name, email or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>

      {showForm && (
        <div className="crm-form-card">
          <h3>{editingId ? "Edit Lead" : "Add New Lead"}</h3>

          <form onSubmit={handleSubmit}>
            <div className="crm-form-grid">
              <input
                placeholder="Full name"
                value={formData.name}
                onChange={(e) => updateField("name", e.target.value)}
              />
              <input
                type="email"
                placeholder="Email address"
                value={formData.email}
                onChange={(e) => updateField("email", e.target.value)}
              />
              <input
                placeholder="Phone number"
                value={formData.phone}
                onChange={(e) => updateField("phone", e.target.value)}
              />
              <input
                placeholder="Company"
                value={formData.company}
                onChange={(e) => updateField("company", e.target.value)}
              />
              <select
                value={formData.status}
                onChange={(e) =>
                  updateField("status", e.target.value)
                }
              >
                {statuses.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
              <select
                value={formData.assignedTo}
                onChange={(e) =>
                  updateField("assignedTo", e.target.value)
                }
              >
                <option>Rahul</option>
                <option>Akhil</option>
                <option>Anjali</option>
              </select>
              <select
                value={formData.source}
                onChange={(e) => updateField("source", e.target.value)}
              >
                <option>Website</option>
                <option>Referral</option>
                <option>Social Media</option>
                <option>Advertisement</option>
                <option>Other</option>
              </select>
              <input
                type="date"
                value={formData.createdAt}
                onChange={(e) =>
                  updateField("createdAt", e.target.value)
                }
              />
            </div>

            <textarea
              placeholder="Notes about this lead"
              value={formData.notes}
              onChange={(e) => updateField("notes", e.target.value)}
            />

            {error && <p className="crm-error">{error}</p>}

            <div className="crm-form-actions">
              <button className="crm-primary-btn" type="submit">
                {editingId ? "Update Lead" : "Save Lead"}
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

      {selectedLead && (
        <div className="crm-form-card">
          <div className="crm-detail-heading">
            <h3>Lead Details</h3>
            <button
              className="crm-secondary-btn"
              onClick={() => setSelectedLead(null)}
            >
              Close
            </button>
          </div>

          <div className="crm-detail-grid">
            <p><strong>Name:</strong> {selectedLead.name}</p>
            <p><strong>Email:</strong> {selectedLead.email}</p>
            <p><strong>Phone:</strong> {selectedLead.phone}</p>
            <p><strong>Company:</strong> {selectedLead.company}</p>
            <p><strong>Source:</strong> {selectedLead.source}</p>
            <p><strong>Assigned to:</strong> {selectedLead.assignedTo}</p>
            <p><strong>Created:</strong> {selectedLead.createdAt}</p>
            <p><strong>Notes:</strong> {selectedLead.notes || "No notes"}</p>
          </div>
        </div>
      )}

      <div className="crm-table-wrap">
        <table className="crm-table">
          <thead>
            <tr>
              <th>Lead</th>
              <th>Company</th>
              <th>Assigned To</th>
              <th>Source</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.map((lead) => (
              <tr key={lead.id}>
                <td>
                  <strong>{lead.name}</strong>
                  <small>{lead.email}</small>
                </td>
                <td>{lead.company}</td>
                <td>{lead.assignedTo}</td>
                <td>{lead.source}</td>
                <td>
                  <select
                    className="crm-status-select"
                    value={lead.status}
                    onChange={(e) =>
                      updateStatus(lead.id, e.target.value as LeadStatus)
                    }
                  >
                    {statuses.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </td>
                <td>
                  <div className="crm-actions">
                    <button onClick={() => setSelectedLead(lead)}>View</button>
                    <button onClick={() => openEditForm(lead)}>Edit</button>
                    <button
                      className="danger"
                      onClick={() => deleteLead(lead.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredLeads.length === 0 && (
              <tr>
                <td colSpan={6} className="crm-empty">
                  No leads found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default LeadsPage;
