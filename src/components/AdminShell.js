"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminShell({ children, active = "services" }) {
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="admin-shell">
      <div className="admin-top">
        <strong>RexCab Admin</strong>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <Link href="/">View site</Link>
          <button type="button" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
      <div className="admin-wrap admin-panel">
        <div className="admin-tabs">
          <Link
            href="/admin"
            className={active === "services" ? "active" : ""}
          >
            Services
          </Link>
          <Link
            href="/admin/contacts"
            className={active === "contacts" ? "active" : ""}
          >
            Contacts
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
