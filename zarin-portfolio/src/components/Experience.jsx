import { theme } from "../theme.js";
import { EXPERIENCE } from "../data.js";
import { Reveal, SectionHeader, Tag, Card, sectionStyle } from "./Common.jsx";

export default function Experience() {
  return (
    <section id="experience" style={sectionStyle}>
      <SectionHeader eyebrow="leadership_and_service" title="Experience" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
        {EXPERIENCE.map((e, i) => (
          <Reveal key={e.role} delay={i * 0.08}>
            <Card accentTop={theme.accent3} hoverGlow="0 8px 32px rgba(255,138,61,0.12)">
              <div style={{ fontFamily: theme.fontMono, fontSize: "0.7rem", color: theme.accent3, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                {e.role} · {e.period}
              </div>
              <div style={{ fontFamily: theme.fontHead, fontSize: "1.1rem", fontWeight: 700, color: "#fff", marginBottom: "0.8rem" }}>{e.org}</div>
              <p style={{ fontSize: "0.87rem", color: theme.textDim, lineHeight: 1.7, marginBottom: "1rem" }}>{e.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {e.tags.map((t) => (
                  <Tag key={t} color={theme.accent3} bg="rgba(255,138,61,0.08)" border="rgba(255,138,61,0.25)">{t}</Tag>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
