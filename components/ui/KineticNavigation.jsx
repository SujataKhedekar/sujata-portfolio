"use client";

import { useEffect, useState } from "react";
import { EMAIL } from "@/lib/data";

const LINKS = [
  ["#work", "Stack", "01"],
  ["#about", "About", "02"],
  ["#projects", "Work", "03"],
  [`mailto:${EMAIL}`, "Contact", "04"],
];

export default function KineticNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <nav className="kinetic-header" aria-label="Main navigation">
        <a className="kinetic-logo" href="#hero" onClick={close} aria-label="Sujata Khedekar, home">
          SK<span>✦</span>
        </a>
        <button
          className={`kinetic-toggle${isOpen ? " is-open" : ""}`}
          type="button"
          aria-expanded={isOpen}
          aria-controls="kinetic-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span>{isOpen ? "Close" : "Menu"}</span>
          <span className="kinetic-toggle-icon" aria-hidden="true"><i /><i /></span>
        </button>
      </nav>

      <div className={`kinetic-menu${isOpen ? " is-open" : ""}`} id="kinetic-menu" aria-hidden={!isOpen}>
        <button className="kinetic-scrim" type="button" onClick={close} aria-label="Close navigation" tabIndex={isOpen ? 0 : -1} />
        <div className="kinetic-panel kinetic-panel-back" />
        <div className="kinetic-panel kinetic-panel-mid" />
        <div className="kinetic-panel kinetic-panel-front">
          <div className="kinetic-menu-inner">
            <p className="kinetic-eyebrow">Navigate <span>✳</span></p>
            <ul>
              {LINKS.map(([href, label, number], index) => (
                <li key={label} style={{ "--item-index": index }}>
                  <a href={href} onClick={close} tabIndex={isOpen ? 0 : -1}>
                    <span className="kinetic-number">{number}</span>
                    <span className="kinetic-link-label">{label}</span>
                    <span className="kinetic-link-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="kinetic-menu-footer">Full Stack Developer · India</p>
          </div>
          <div className="kinetic-decoration" aria-hidden="true">✳</div>
        </div>
      </div>
    </>
  );
}
