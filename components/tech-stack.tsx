const technologyCategories = [
  {
    name: "Lenguajes",
    technologies: ["Java", "JavaScript / TypeScript", "Python", "SQL"],
  },
  {
    name: "Desarrollo Web & Backend",
    technologies: ["Spring Boot", "React", "Next.js", "Angular", "Node.js", "API REST"],
  },
  {
    name: "QA Automation & Testing",
    technologies: [
      "Playwright",
      "Selenium",
      "Appium",
      "Rest Assured",
      "Cucumber (BDD/Gherkin)",
      "TestNG",
      "Postman",
    ],
  },
  {
    name: "DevOps, CI/CD & Cloud",
    technologies: [
      "Jenkins",
      "GitHub Actions",
      "GitLab CI/CD",
      "Docker",
      "AWS EC2",
      "BrowserStack",
      "Selenoid",
    ],
  },
];

export default function TechStack() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-title"
      className="scroll-mt-8"
    >
      <div className="mb-5">
        <p className="mb-1 font-mono text-xs tracking-wider text-slate-500">
          SYS.TECH // TOOLCHAIN
        </p>
        <h2
          id="tech-stack-title"
          className="text-2xl font-semibold text-slate-800"
        >
          Tech Stack &amp; Herramientas
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Tecnologías organizadas por área para mostrar rápidamente mi
          experiencia en desarrollo, automatización y entrega de software.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {technologyCategories.map((category, index) => (
          <article
            key={category.name}
            className="glass-nimbus rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-sky-200/50"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-200 bg-sky-100/70 font-mono text-xs text-sky-800">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-slate-800">
                {category.name}
              </h3>
            </div>

            <ul className="flex flex-wrap gap-2">
              {category.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-full border border-slate-200/90 bg-white/80 px-3 py-1 font-mono text-xs text-slate-700 shadow-2xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-100/80 hover:text-sky-700 hover:shadow-lg hover:shadow-sky-200/70"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
