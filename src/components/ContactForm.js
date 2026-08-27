"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");

      setStatus({
        type: "ok",
        text: "Message sent. We will call you shortly.",
      });
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setStatus({
        type: "err",
        text: err.message || "Could not send. Try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-grid">
        <div className="contact-info">
          <h2>Book a cab / contact us</h2>
          <p>
            Tell us pickup, drop, and time—we will confirm a fare and send a
            driver.
          </p>
          <div className="contact-details">
            <p>
              <strong>Phone</strong>
              <br />
              +91 98765 43210
            </p>
            <p>
              <strong>Email</strong>
              <br />
              book@rexcab.com
            </p>
            <p>
              <strong>Dispatch</strong>
              <br />
              Open 24 hours
            </p>
          </div>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <label>
            Name
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              required
              placeholder="Your name"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              required
              placeholder="you@email.com"
            />
          </label>
          <label>
            Phone
            <input
              name="phone"
              value={form.phone}
              onChange={onChange}
              placeholder="+91 ..."
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              required
              rows={4}
              placeholder="Pickup, drop, date & time"
            />
          </label>

          {status.text && (
            <p className={`form-status ${status.type}`}>{status.text}</p>
          )}

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Sending..." : "Send request"}
          </button>
        </form>
      </div>
    </section>
  );
}
