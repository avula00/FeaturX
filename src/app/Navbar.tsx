"use client";

import * as React from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Our Approach", href: "#approach" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextIsDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextIsDark);
    try {
      localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  return (
    <header className="fx-header">
      <div className="fx-header-inner">
        <nav aria-label="Primary navigation" className="fx-navbar">
          <Link
            href="#home"
            onClick={() => setMobileOpen(false)}
            className="fx-brand"
            aria-label="FEATURX Home"
          >
            <span>
              FEATUR<span className="fx-brand-accent">X</span>
            </span>
          </Link>

          <ul className="fx-nav-list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="fx-nav-link">
                  <span className="fx-nav-link-text">{item.label}</span>
                  <span className="fx-nav-link-text" aria-hidden="true">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="fx-nav-actions">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="fx-icon-btn"
            >
              <span className="fx-theme-sun" aria-hidden="true">
                <Sun className="h-4 w-4" />
              </span>
              <span className="fx-theme-moon" aria-hidden="true">
                <Moon className="h-4 w-4" />
              </span>
            </button>

            <Link href="#contact" className="fx-contact-cta">
              <span className="fx-roll-wrap">
                <span className="fx-roll-text">Contact</span>
                <span className="fx-roll-text" aria-hidden="true">
                  Contact
                </span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="fx-mobile-toggle"
            >
              {mobileOpen ? "Close" : "Menu"}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div id="mobile-navigation" className="fx-mobile-panel">
            <ul className="fx-mobile-list">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="fx-mobile-link"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="fx-mobile-footer">
              <Link
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="fx-mobile-cta"
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
