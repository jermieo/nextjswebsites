"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/AdminShell";

export default function AdminContactsPage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/contact");
        const data = await res.json();
        if (res.ok) setContacts(data.contacts || []);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <AdminShell active="contacts">
      <h2>Contact requests</h2>
      {loading ? (
        <p>Loading...</p>
      ) : contacts.length === 0 ? (
        <p>No messages yet.</p>
      ) : (
        contacts.map((c) => (
          <article key={c._id} className="contact-item">
            <h3>{c.name}</h3>
            <p>
              {c.email}
              {c.phone ? ` · ${c.phone}` : ""}
            </p>
            <p>{c.message}</p>
            <p style={{ fontSize: "0.82rem" }}>
              {c.createdAt
                ? new Date(c.createdAt).toLocaleString()
                : ""}
            </p>
          </article>
        ))
      )}
    </AdminShell>
  );
}
