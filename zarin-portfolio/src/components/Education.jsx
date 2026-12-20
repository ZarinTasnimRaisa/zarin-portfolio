import { theme } from "../theme.js";
import { EDUCATION } from "../data.js";
import { Reveal, SectionHeader, sectionStyle } from "./Common.jsx";

export default function Education() {
  return (
    <section id="education" style={sectionStyle}>
      <SectionHeader eyebrow="academic_background" title="Education" />
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {EDUCATION.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.06}>
            <div style={{ background: theme.bg2, border: `1px solid ${theme.border}`, borderLeft: `3px solid ${i === 0 ? theme.accent : theme.border2}`, borderRadius: 3, padding: "1.2rem 1.5rem", display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
              <div>
                <div style={{ fontFamily: theme.fontHead, fontSize: "1.1rem", fontWeight: 700, color: "#fff" }}>{e.degree}</div>
                <div style={{ fontSize: "0.9rem", color: theme.text }}>{e.school}</div>
                {e.detail && <div style={{ fontFamily: theme.fontMono, fontSize: "0.75rem", color: theme.accent2, marginTop: "0.3rem" }}>{e.detail}</div>}
              </div>
              <div style={{ fontFamily: theme.fontMono, fontSize: "0.75rem", color: theme.textDim, letterSpacing: "0.05em" }}>{e.period}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
