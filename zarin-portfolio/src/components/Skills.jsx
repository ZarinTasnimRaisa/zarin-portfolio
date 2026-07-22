import { theme } from "../theme.js";
import { SKILLS } from "../data.js";
import { Reveal, SectionHeader, Tag, Card, sectionStyle } from "./Common.jsx";

export default function Skills() {
  return (
    <section id="skills" style={sectionStyle}>
      <SectionHeader eyebrow="skills_and_tools" title="Technical Arsenal" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
        {SKILLS.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.05}>
            <Card>
              <div style={{ fontFamily: theme.fontHead, fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: theme.accent, marginBottom: "1.2rem", paddingBottom: "0.75rem", borderBottom: `1px solid ${theme.border}` }}>
                {group.category}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
