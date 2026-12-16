import Hero from "../components/hero";
import Experience from "../components/experience";
import TechStack from "../components/tech-stack";
import Education from "../components/education";
import Contact from "../components/contact";
import Projects from "../components/projects";

export default function Home() {
  return (
    <div className="space-y-12">
      <Hero />
      <Projects />
      <TechStack />
      <Experience />
      <Education />
      <Contact />
    </div>
  );
}
