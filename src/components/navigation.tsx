"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Highlights", href: "#highlights" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Credentials", href: "#credentials" },
  { label: "Research", href: "#research" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const sections = links
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Harshak V P, back to top">
          <span className="brand-mark">H<span>V</span></span>
          <span className="brand-copy">
            <strong>HARSHAK V P</strong>
            <small>ENGINEERING PORTFOLIO</small>
          </span>
        </a>

        <nav className={`desktop-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map((item) => {
            const id = item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={active === id ? "nav-link active" : "nav-link"}
                aria-current={active === id ? "location" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <a className="nav-contact" href="#contact">
          Let&apos;s talk <ArrowUpRight size={15} strokeWidth={1.8} />
        </a>

        <button
          type="button"
          className="mobile-menu-button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && <button className="mobile-menu-backdrop" aria-label="Close menu" onClick={closeMenu} />}
    </header>
  );
}
