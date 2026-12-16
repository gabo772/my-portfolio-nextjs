import Hero from "../components/hero";
import TechStack from "../components/tech-stack";
import Education from "../components/education";
import Contact from "../components/contact";
import Projects from "../components/projects";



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
