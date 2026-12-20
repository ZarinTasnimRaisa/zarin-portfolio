import { theme } from "../theme.js";
import { RESEARCH } from "../data.js";
import { Reveal, SectionHeader, Tag, Card, sectionStyle } from "./Common.jsx";

export default function Research() {
  return (
    <section id="research" style={sectionStyle}>
      <SectionHeader eyebrow="research_experience" title="Research" />
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {RESEARCH.map((r, i) => (
          <Reveal key={r.role} delay={i * 0.06}>
            <Card accentTop={i === 0 ? theme.accent : undefined}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", marginBottom: "0.4rem" }}>
                <div style={{ fontFamily: theme.fontHead, fontSize: "1.15rem", fontWeight: 700, color: "#fff", lineHeight: 1.3 }}>{r.role}</div>
                {r.period && <div style={{ fontFamily: theme.fontMono, fontSize: "0.75rem", color: theme.textDim }}>{r.period}</div>}
              </div>
              <div style={{ fontSize: "0.9rem", color: theme.accent, marginBottom: r.meta ? "0.2rem" : "0.8rem" }}>{r.org}</div>
              {r.meta && <div style={{ fontFamily: theme.fontMono, fontSize: "0.75rem", color: theme.textDim, marginBottom: "0.8rem" }}>{r.meta}</div>}
              <p style={{ fontSize: "0.9rem", color: theme.text, lineHeight: 1.8, marginBottom: "1rem" }}>{r.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {r.tags.map((t) => <Tag key={t}>{t}</Tag>)}
              </div>
              {r.link && (
                <a href={r.link} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: "1rem", fontFamily: theme.fontHead, fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: theme.accent, textDecoration: "none" }}>
                  {r.linkLabel} →
                </a>
              )}
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
