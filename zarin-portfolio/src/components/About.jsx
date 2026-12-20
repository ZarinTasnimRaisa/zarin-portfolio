import { theme } from "../theme.js";
import { ABOUT } from "../data.js";
import { Reveal, SectionHeader, Tag, sectionStyle } from "./Common.jsx";

export default function About() {
  return (
    <section id="about" style={{ ...sectionStyle, paddingTop: "6rem" }}>
      <SectionHeader eyebrow="about_me" title="Who I Am" />

      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem" }}>
        <Reveal delay={0.1}>
          <div>
            {ABOUT.paragraphs.map((p, i) => (
              <p key={i} style={{ color: theme.text, lineHeight: 1.9, marginBottom: "1rem" }}>{p}</p>
            ))}
            <div style={{ fontFamily: theme.fontHead, fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: theme.accent, margin: "1.5rem 0 0.8rem" }}>Research Interests</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {ABOUT.interests.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {ABOUT.highlights.map((h) => (
              <div key={h.tag} style={{ background: theme.bg3, border: `1px solid ${theme.border}`, borderLeft: `3px solid ${theme.accent}`, padding: "1.1rem 1.4rem", borderRadius: 2 }}>
                <div style={{ fontFamily: theme.fontMono, fontSize: "0.7rem", color: theme.accent, letterSpacing: "0.1em", marginBottom: "0.3rem" }}>[{h.tag}]</div>
                <div style={{ fontFamily: theme.fontHead, fontWeight: 600, color: "#fff", fontSize: "1rem" }}>{h.title}</div>
                <div style={{ fontSize: "0.85rem", color: theme.textDim, marginTop: "0.2rem" }}>{h.sub}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
