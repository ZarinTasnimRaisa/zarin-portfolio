import { theme } from "../theme.js";
import { CONTACT_LINKS } from "../data.js";
import { Reveal, SectionHeader, sectionStyle } from "./Common.jsx";

export function Contact() {
  return (
    <section id="contact" style={sectionStyle}>
      <SectionHeader eyebrow="get_in_touch" title="Contact" />
      <Reveal>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem", maxWidth: 480 }}>
          {CONTACT_LINKS.map((c) => {
            const Tag = c.href ? "a" : "div";
            return (
            <Tag
              key={c.value}
              href={c.href}
              target={c.href && c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.85rem 1.2rem", background: theme.bg3, border: `1px solid ${theme.border}`, borderRadius: 3, textDecoration: "none", color: theme.text, fontSize: "0.88rem" }}
            >
              <span style={{ fontFamily: theme.fontMono, fontSize: "0.7rem", color: theme.accent, width: 70, flexShrink: 0, letterSpacing: "0.05em" }}>
                {c.label}
              </span>
              {c.value}
            </Tag>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${theme.border}`, padding: "2rem", textAlign: "center", fontFamily: theme.fontMono, fontSize: "0.72rem", color: theme.textDim, letterSpacing: "0.1em" }}>
      Built by <span style={{ color: theme.accent }}>Zarin Tasnim Raisa</span> — React
    </footer>
  );
}
