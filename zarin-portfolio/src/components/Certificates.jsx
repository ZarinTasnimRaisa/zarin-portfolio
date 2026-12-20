import { theme } from "../theme.js";
import { CERTS, LANGUAGES } from "../data.js";
import { Reveal, SectionHeader, Card, sectionStyle } from "./Common.jsx";

export default function Certificates() {
  return (
    <section id="awards" style={sectionStyle}>
      <SectionHeader eyebrow="verified" title="Awards & Certificates" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.2rem" }}>
        {CERTS.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.05}>
            <Card>
              <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div style={{ fontFamily: theme.fontMono, fontSize: "1.2rem", color: theme.accent3, flexShrink: 0 }}>◆</div>
                <div>
                  <div style={{ fontFamily: theme.fontHead, fontWeight: 600, fontSize: "0.95rem", color: "#fff", marginBottom: "0.2rem" }}>{c.name}</div>
                  <div style={{ fontFamily: theme.fontMono, fontSize: "0.7rem", color: theme.accent, letterSpacing: "0.08em", marginBottom: "0.3rem" }}>{c.issuer}</div>
                  {c.date && <div style={{ fontSize: "0.78rem", color: theme.textDim }}>{c.date}</div>}
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div style={{ marginTop: "3rem", display: "flex", gap: "2.5rem", flexWrap: "wrap", alignItems: "baseline" }}>
          <div style={{ fontFamily: theme.fontHead, fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: theme.accent }}>Languages</div>
          {LANGUAGES.map((l) => (
            <div key={l.name} style={{ fontSize: "0.9rem", color: theme.text }}>
              <span style={{ color: "#fff", fontWeight: 600 }}>{l.name}</span> <span style={{ color: theme.textDim }}>({l.level})</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
