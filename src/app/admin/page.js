"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/AdminShell";

const emptyForm = {
  title: "",
  description: "",
  price: "",
  image: "",
  features: "",
  order: 0,
  active: true,
};

export default function AdminServicesPage() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/services");
      const data = await res.json();
      if (res.ok) setServices(data.services || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const payload = {
      ...form,
      order: Number(form.order) || 0,
      features: form.features,
    };

    const url = editingId ? `/api/services/${editingId}` : "/api/services";
    const method = editingId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (!res.ok) {
      setMessage(data.error || "Save failed");
      return;
    }

    setMessage(editingId ? "Service updated." : "Service added.");
    resetForm();
    load();
  };

  const startEdit = (service) => {
    setEditingId(service._id);
    setForm({
      title: service.title || "",
      description: service.description || "",
      price: service.price || "",
      image: service.image || "",
      features: (service.features || []).join(", "),
      order: service.order ?? 0,
      active: service.active !== false,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!confirm("Delete this service?")) return;
    const res = await fetch(`/api/services/${id}`, { method: "DELETE" });
    if (res.ok) {
      setMessage("Service deleted.");
      if (editingId === id) resetForm();
      load();
    }
  };

  return (
    <AdminShell active="services">
      <h2>{editingId ? "Edit service" : "Add service"}</h2>

      <form className="service-form" onSubmit={onSubmit}>
        <div className="row">
          <label>
            Title
            <input
              name="title"
              value={form.title}
              onChange={onChange}
              required
            />
          </label>
          <label>
            Price
            <input
              name="price"
              value={form.price}
              onChange={onChange}
              placeholder="From ₹499"
            />
          </label>
        </div>
        <label>
          Description
          <textarea
            name="description"
            value={form.description}
            onChange={onChange}
            rows={3}
            required
          />
        </label>
        <label>
          Image URL
          <input
            name="image"
            value={form.image}
            onChange={onChange}
            placeholder="https://..."
          />
        </label>
        <div className="row">
          <label>
            Features (comma separated)
            <input
              name="features"
              value={form.features}
              onChange={onChange}
              placeholder="AC, Tracking, Fixed fare"
            />
          </label>
          <label>
            Display order
            <input
              type="number"
              name="order"
              value={form.order}
              onChange={onChange}
            />
          </label>
        </div>
        <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <input
            type="checkbox"
            name="active"
            checked={form.active}
            onChange={onChange}
          />
          Active on website
        </label>
        <div className="service-actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? "Update service" : "Add service"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm}>
              Cancel edit
            </button>
          )}
        </div>
        {message && <p className="form-status ok">{message}</p>}
      </form>

      <h2>All services</h2>
      {loading ? (
        <p>Loading...</p>
      ) : services.length === 0 ? (
        <p>No services yet.</p>
      ) : (
        services.map((service) => (
          <article key={service._id} className="service-item">
            <div className="service-top">
              <h3>{service.title}</h3>
              <span>{service.price || "—"}</span>
            </div>
            <p>{service.description}</p>
            <p style={{ fontSize: "0.85rem" }}>
              Order: {service.order} · {service.active ? "Active" : "Hidden"}
            </p>
            <div className="service-actions">
              <button type="button" onClick={() => startEdit(service)}>
                Edit
              </button>
              <button
                type="button"
                className="danger"
                onClick={() => remove(service._id)}
              >
                Delete
              </button>
            </div>
          </article>
        ))
      )}
    </AdminShell>
  );
}
