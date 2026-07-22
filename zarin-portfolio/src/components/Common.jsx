import { useEffect, useRef, useState } from "react";
import { theme } from "../theme.js";

// Fades and slides an element into view the first time it scrolls on screen.
export function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// A section title with a small monospace eyebrow label above it.
export function SectionHeader({ eyebrow, title }) {
  return (
    <Reveal>
      <div style={{ marginBottom: "3rem" }}>
        <p style={{ fontFamily: theme.fontMono, fontSize: "0.75rem", color: theme.accent2, letterSpacing: "0.2em", marginBottom: "0.5rem" }}>
          <span style={{ color: theme.textDim }}>{"// "}</span>
          {eyebrow}
        </p>
        <h2 style={{ fontFamily: theme.fontHead, fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, color: "#fff", letterSpacing: "0.02em", lineHeight: 1, margin: 0 }}>
          {title}
        </h2>
        <div style={{ width: 60, height: 2, background: theme.accent, marginTop: "1rem" }} />
      </div>
    </Reveal>
  );
}

// A small pill label, used for skills and tags.
export function Tag({ children, color = theme.accent, bg = "rgba(0, 229, 255, 0.06)", border = "rgba(0, 229, 255, 0.18)" }) {
  return (
    <span style={{ fontFamily: theme.fontMono, fontSize: "0.72rem", padding: "0.3rem 0.7rem", background: bg, border: `1px solid ${border}`, color, borderRadius: 2, letterSpacing: "0.05em" }}>
      {children}
    </span>
  );
}

// A bordered content box used across Skills, Projects, Experience, Certificates.
export function Card({ children, style = {}, accentTop, hoverGlow }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: theme.bg2,
        border: `1px solid ${hover ? theme.border2 : theme.border}`,
        borderTop: accentTop ? `2px solid ${accentTop}` : undefined,
        borderRadius: 4,
        padding: "1.6rem",
        transition: "border-color 0.2s, transform 0.2s, box-shadow 0.2s",
        transform: hover ? "translateY(-4px)" : "none",
        boxShadow: hover && hoverGlow ? hoverGlow : "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export const sectionStyle = { padding: "5rem 1.5rem", maxWidth: 1100, margin: "0 auto" };
