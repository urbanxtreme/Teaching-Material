import { customers as initialCustomers } from "../data/customers";

import type { Customer, CustomerType } from "../types";


import {
  useState,
  type ChangeEvent,
  type FormEvent
} from "react";

const emptyCustomer: Omit<Customer, "id"> = {
  name: "",
  email: "",
  phone: "",
  company: "",
  type: "Individual",
  location: ""
};

function CustomersPage() {
  const [customerList, setCustomerList] = useState<Customer[]>(
    initialCustomers
  );

  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] = useState<number | null>(null);

  const [formData, setFormData] =
    useState<Omit<Customer, "id">>(emptyCustomer);

  const [error, setError] = useState("");

  // Search customers
  const filteredCustomers = customerList.filter((customer) => {
    const searchText = search.toLowerCase();

    return (
      customer.name.toLowerCase().includes(searchText) ||
      customer.company.toLowerCase().includes(searchText) ||
      customer.email.toLowerCase().includes(searchText)
    );
  });

  // Open form for adding a customer
  function openAddForm() {
    setEditingId(null);
    setFormData(emptyCustomer);
    setError("");
    setShowForm(true);
  }

  // Open form for editing a customer
  function openEditForm(customer: Customer) {
    setEditingId(customer.id);

    const { id, ...customerDetails } = customer;

    setFormData(customerDetails);
    setError("");
    setShowForm(true);
  }

  // Handle input changes
  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        name === "type"
          ? (value as CustomerType)
          : value
    }));
  }

  // Add or update customer
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      setError("Name, email and phone are required.");
      return;
    }

    const emailExists = customerList.some(
      (customer) =>
        customer.email.toLowerCase() === formData.email.toLowerCase() &&
        customer.id !== editingId
    );

    if (emailExists) {
      setError("A customer with this email already exists.");
      return;
    }

    if (editingId !== null) {
      setCustomerList((previous) =>
        previous.map((customer) =>
          customer.id === editingId
            ? { ...customer, ...formData }
            : customer
        )
      );
    } else {
      const newCustomer: Customer = {
        id: Date.now(),
        ...formData
      };

      setCustomerList((previous) => [
        ...previous,
        newCustomer
      ]);
    }

    setFormData(emptyCustomer);
    setEditingId(null);
    setShowForm(false);
  }

  // Delete customer
  function deleteCustomer(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmed) return;

    setCustomerList((previous) =>
      previous.filter((customer) => customer.id !== id)
    );
  }

  return (
    <div className="customers-page">
      <div className="page-heading">
        <div>
          <h2>Customer Management</h2>
          <p>Manage your business customers.</p>
        </div>

        <button
          className="primary-button"
          onClick={openAddForm}
        >
          + Add Customer
        </button>
      </div>

      <div className="customer-toolbar">
        <input
          type="text"
          placeholder="Search customers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <span>
          Total Customers: {customerList.length}
        </span>
      </div>

      {showForm && (
        <div className="customer-form-container">
          <h3>
            {editingId !== null
              ? "Edit Customer"
              : "Add New Customer"}
          </h3>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <input
                name="name"
                placeholder="Customer Name"
                value={formData.name}
                onChange={handleChange}
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
              />

              <input
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
              />

              <input
                name="company"
                placeholder="Company Name"
                value={formData.company}
                onChange={handleChange}
              />

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="Individual">Individual</option>
                <option value="Business">Business</option>
              </select>

              <input
                name="location"
                placeholder="Location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            {error && (
              <p className="form-error">{error}</p>
            )}

            <div className="form-actions">
              <button type="submit" className="primary-button">
                {editingId !== null
                  ? "Update Customer"
                  : "Save Customer"}
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() => {
                  setShowForm(false);
                  setError("");
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Company</th>
              <th>Phone</th>
              <th>Type</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.map((customer) => (
              <tr key={customer.id}>
                <td>
                  <strong>{customer.name}</strong>
                  <small>{customer.email}</small>
                </td>

                <td>{customer.company}</td>
                <td>{customer.phone}</td>
                <td>{customer.type}</td>
                <td>{customer.location}</td>

                <td>
                  <div className="action-buttons">
                    <button
                      className="edit-button"
                      onClick={() => openEditForm(customer)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => deleteCustomer(customer.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredCustomers.length === 0 && (
              <tr>
                <td colSpan={6} className="empty-message">
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CustomersPage;
