import { useState } from "react";
import { theme } from "../theme.js";
import { NAV_LINKS } from "../data.js";

const linkStyle = {
  fontFamily: theme.fontHead,
  fontSize: "0.82rem",
  fontWeight: 600,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: theme.textDim,
  textDecoration: "none",
};

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: "rgba(8, 12, 16, 0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${theme.border}`,
        padding: "0 1.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 60,
      }}
    >
      <div style={{ fontFamily: theme.fontMono, fontSize: "0.95rem", color: theme.accent, letterSpacing: "0.05em" }}>
        ZTR<span style={{ color: theme.textDim }}>/</span>RESEARCH
      </div>

      {/* Desktop links */}
      <ul className="nav-links-desktop" style={{ display: "flex", gap: "1.3rem", listStyle: "none", margin: 0, padding: 0 }}>
        {NAV_LINKS.map((id) => (
          <li key={id}>
            <a href={`#${id}`} style={linkStyle}>{id}</a>
          </li>
        ))}
      </ul>

      {/* Mobile toggle button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="nav-toggle"
        style={{ background: "none", border: `1px solid ${theme.border2}`, color: theme.accent, fontFamily: theme.fontMono, padding: "0.4rem 0.7rem", borderRadius: 3 }}
      >
        {open ? "×" : "≡"}
      </button>

      {/* Mobile dropdown */}
      {open && (
        <ul
          className="nav-links-mobile"
          style={{ position: "absolute", top: 60, left: 0, right: 0, background: theme.bg, borderBottom: `1px solid ${theme.border}`, listStyle: "none", margin: 0, padding: "1rem 1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          {NAV_LINKS.map((id) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} style={linkStyle}>{id}</a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
