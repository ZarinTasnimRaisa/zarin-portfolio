import { theme } from "../theme.js";
import { PUBLICATIONS, CONFERENCES } from "../data.js";
import { Reveal, SectionHeader, Tag, Card, sectionStyle } from "./Common.jsx";

const subHead = { fontFamily: theme.fontHead, fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: theme.accent, margin: "3rem 0 1.2rem" };

export default function Publications() {
  return (
    <section id="publications" style={sectionStyle}>
      <SectionHeader eyebrow="papers_and_talks" title="Publications" />
      <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
        {PUBLICATIONS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <Card>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.7rem" }}>
                <Tag color={p.status === "Under review" ? theme.accent3 : theme.accent2} bg="transparent" border={p.status === "Under review" ? "rgba(255,138,61,0.35)" : "rgba(0,255,136,0.3)"}>{p.status}</Tag>
                {p.year && <Tag>{p.year}</Tag>}
              </div>
              <div style={{ fontFamily: theme.fontHead, fontSize: "1.1rem", fontWeight: 700, color: "#fff", lineHeight: 1.3, marginBottom: "0.5rem" }}>{p.title}</div>
              {p.authors && <div style={{ fontSize: "0.85rem", color: theme.text }}>{p.authors}</div>}
              <div style={{ fontSize: "0.85rem", color: theme.textDim, fontStyle: "italic" }}>{p.venue}</div>
              {p.note && <p style={{ fontSize: "0.85rem", color: theme.textDim, marginTop: "0.6rem" }}>{p.note}</p>}
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: "0.8rem", fontFamily: theme.fontMono, fontSize: "0.78rem", color: theme.accent, textDecoration: "none" }}>
                  {p.link.replace("https://", "")} →
                </a>
              )}
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal><div style={subHead}>Conference Presentations</div></Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
        {CONFERENCES.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <Card style={{ height: "100%" }} accentTop={c.award ? theme.accent3 : theme.accent}>
              <div style={{ fontFamily: theme.fontMono, fontSize: "0.7rem", color: theme.textDim, letterSpacing: "0.1em", marginBottom: "0.5rem" }}>{c.date}</div>
              <div style={{ fontFamily: theme.fontHead, fontSize: "1.05rem", fontWeight: 700, color: "#fff" }}>{c.title}</div>
              <div style={{ fontSize: "0.85rem", color: theme.text, marginBottom: "0.7rem" }}>{c.org}</div>
              <p style={{ fontSize: "0.85rem", color: theme.textDim, lineHeight: 1.7 }}>{c.desc}</p>
              {c.award && (
                <div style={{ marginTop: "1rem" }}>
                  <Tag color={theme.accent3} bg="rgba(255,138,61,0.08)" border="rgba(255,138,61,0.3)">★ {c.award}</Tag>
                </div>
              )}
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
