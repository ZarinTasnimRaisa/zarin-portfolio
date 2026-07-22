import { theme } from "../theme.js";
import { PROJECTS } from "../data.js";
import { Reveal, SectionHeader, Tag, Card, sectionStyle } from "./Common.jsx";

export default function Projects() {
  return (
    <section id="projects" style={sectionStyle}>
      <SectionHeader eyebrow="selected_work" title="Projects" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
        {PROJECTS.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.08}>
            <Card style={{ height: "100%" }}>
              <div style={{ fontFamily: theme.fontMono, fontSize: "0.7rem", color: theme.textDim, marginBottom: "1rem", letterSpacing: "0.1em" }}>
                {String(i + 1).padStart(2, "0")} /
              </div>
              <div style={{ fontFamily: theme.fontHead, fontSize: "1.15rem", fontWeight: 700, color: "#fff", marginBottom: "0.75rem", lineHeight: 1.25 }}>
                {p.title}
              </div>
              <p style={{ fontSize: "0.88rem", color: theme.textDim, lineHeight: 1.7, marginBottom: "1.2rem" }}>{p.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.5rem" }}>
                {p.tags.map((t) => (
                  <Tag key={t} color={theme.accent2} bg="rgba(0,255,136,0.07)" border="rgba(0,255,136,0.2)">{t}</Tag>
                ))}
              </div>
              {p.link ? (
                <a href={p.link} target="_blank" rel="noreferrer" style={{ fontFamily: theme.fontHead, fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: theme.accent, textDecoration: "none" }}>
                  {p.linkLabel} →
                </a>
              ) : (
                <span style={{ fontFamily: theme.fontMono, fontSize: "0.75rem", color: theme.textDim, letterSpacing: "0.05em" }}>
                  {p.linkLabel}
                </span>
              )}
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
