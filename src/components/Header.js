"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#home", label: "Home" },
    { href: "#fleet", label: "Fleet" },
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#home" className="brand">
          <span className="brand-mark">R</span>
          <span className="brand-text">
            Rex<span>Cab</span>
          </span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav ${open ? "open" : ""}`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Link href="/admin/login" className="nav-admin" onClick={() => setOpen(false)}>
            Admin
          </Link>
          <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>
            Book a Ride
          </a>
        </nav>
      </div>
    </header>
  );
}
