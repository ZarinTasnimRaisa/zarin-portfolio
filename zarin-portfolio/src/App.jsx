import { theme } from "./theme.js";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Education from "./components/Education.jsx";
import Publications from "./components/Publications.jsx";
import Research from "./components/Research.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Certificates from "./components/Certificates.jsx";
import { Contact, Footer } from "./components/Contact.jsx";
import "./index.css";

export default function App() {
  return (
    <div style={{ background: theme.bg, color: theme.text, fontFamily: theme.fontBody, fontSize: 16, lineHeight: 1.7, minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <About />
      <Education />
      <Publications />
      <Research />
      <Projects />
      <Skills />
      <Experience />
      <Certificates />
      <Contact />
      <Footer />
    </div>
  );
}
