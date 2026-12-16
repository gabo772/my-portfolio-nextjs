import Hero from "../components/hero";
import Experience from "../components/experience";
import TechStack from "../components/tech-stack";
import Education from "../components/education";
import Contact from "../components/contact";
import Projects from "../components/projects";
import { Metadata } from "next";

export const metadata : Metadata = {
  title: "Gabriel Ignacio Ramírez Lemus - Portfolio",
  description:
    "Portfolio de Gabriel Ignacio Ramírez Lemus, desarrollador de software y QA Automation Engineer con experiencia en desarrollo frontend/backend y automatización de pruebas.",
  keywords: [
    "Gabriel Ignacio Ramírez Lemus",
    "Desarrollador de software",
    "QA Automation Engineer",
    "Desarrollo frontend",
    "Desarrollo backend",
    "Automatización de pruebas"
  ]
};

export default function Home() {
  return (
    <div className="space-y-12">
      <Hero />
      <Education />
      <TechStack />
      <Projects />
      {/* <Experience /> */}
      <Contact />
    </div>
  );
}
