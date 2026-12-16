import { theme } from "../theme.js";
import { PROFILE } from "../data.js";

const btnBase = {
  fontFamily: theme.fontHead,
  fontSize: "0.9rem",
  fontWeight: 600,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  padding: "0.75rem 2rem",
  borderRadius: 3,
  textDecoration: "none",
  display: "inline-block",
};
const btnPrimary = { ...btnBase, background: theme.accent, color: "#000" };
const btnOutline = { ...btnBase, background: "transparent", color: theme.accent, border: `1px solid ${theme.border2}` };

export default function Hero() {
  return (
    <section id="home" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 6vw", position: "relative", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "linear-gradient(rgba(0,229,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      <p style={{ fontFamily: theme.fontMono, fontSize: "0.8rem", color: theme.accent2, letterSpacing: "0.2em", marginBottom: "1.5rem" }}>
        <span style={{ color: theme.accent }}>{"> "}</span>
        {PROFILE.tag}
      </p>

      <h1 style={{ fontFamily: theme.fontHead, fontSize: "clamp(2.6rem, 7vw, 5.5rem)", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.02em", margin: "0 0 1rem" }}>
        <span style={{ color: "#fff" }}>{PROFILE.name.first}</span>
        <br />
        <span style={{ color: theme.accent }}>{PROFILE.name.last}.</span>
      </h1>

      <p style={{ fontFamily: theme.fontHead, fontSize: "clamp(1rem, 2.2vw, 1.5rem)", color: theme.textDim, letterSpacing: "0.05em", marginBottom: "2rem", maxWidth: 640 }}>
        {PROFILE.title}
      </p>

      <p style={{ maxWidth: 560, color: theme.text, fontSize: "1rem", marginBottom: "2.5rem", lineHeight: 1.8 }}>
        {PROFILE.desc}
      </p>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "3rem" }}>
        <a href="#publications" style={btnPrimary}>View Publications</a>
        <a href="#research" style={btnOutline}>Research</a>
        <a href="#contact" style={btnOutline}>Get in Touch</a>
      </div>

      <div style={{ display: "flex", gap: "2rem", paddingTop: "2rem", borderTop: `1px solid ${theme.border}`, flexWrap: "wrap" }}>
        {PROFILE.status.map((s) => (
          <div key={s.label} style={{ fontFamily: theme.fontMono, fontSize: "0.72rem", color: theme.textDim, display: "flex", alignItems: "center", gap: "0.5rem" }}>
            {s.dot && <span style={{ width: 6, height: 6, borderRadius: "50%", background: theme.accent2, display: "inline-block" }} />}
            {s.label}
          </div>
        ))}
      </div>
    </section>
  );
}
