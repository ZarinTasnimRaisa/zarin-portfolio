import { theme } from "../theme.js";
import { CERTS } from "../data.js";
import { Reveal, SectionHeader, Card, sectionStyle } from "./Common.jsx";

export default function Certificates() {
  return (
    <section id="certificates" style={sectionStyle}>
      <SectionHeader eyebrow="verified" title="Certifications" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.2rem" }}>
        {CERTS.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.05}>
            <Card>
              <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div style={{ fontFamily: theme.fontMono, fontSize: "1.2rem", color: theme.accent3, flexShrink: 0 }}>◆</div>
                <div>
                  <div style={{ fontFamily: theme.fontHead, fontWeight: 600, fontSize: "0.95rem", color: "#fff", marginBottom: "0.2rem" }}>{c.name}</div>
                  <div style={{ fontFamily: theme.fontMono, fontSize: "0.7rem", color: theme.accent, letterSpacing: "0.08em", marginBottom: "0.3rem" }}>{c.issuer}</div>
                  <div style={{ fontSize: "0.78rem", color: theme.textDim }}>{c.date}</div>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
