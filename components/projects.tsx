const projects = [
  {
    code: "SYS.01 // BACKEND API",
    category: "En Desarrollo",
    title: "Sistema de Gestión de Biblioteca",
    description:
      "API RESTful diseñada para el préstamo y administración de catálogo literario. Implementa arquitectura limpia, autorización moderna con OAuth 2.1 y enfoque en desarrollo seguro.",
    technologies: ["Java", "Spring Boot", "OAuth 2.1", "SQL", "AWS EC2"],
    repository: "https://github.com/gabo772/library-management-system"
  },
  {
    code: "SYS.02 // WEB PORTFOLIO",
    category: "Portfolio personal",
    title: "Portfolio Profesional",
    description:
      "Portfolio construido con Next.js y TypeScript. Incluye una interfaz responsiva con componentes reutilizables, estilizada con Tailwind CSS y validada con ESLint.",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "ESLint"],
    repository: "https://github.com/gabo772/nextjs-portfolio"
  },
  {
    code: "SYS.03 // QA AUTOMATION",
    category: "Java · Selenium",
    title: "Scaffold de Automatización con Java",
    description:
      "Estructura base para proyectos de automatización web con Java, Selenium, Cucumber y TestNG. Combina escenarios BDD con ejecución y organización de pruebas.",
    technologies: ["Java", "Selenium", "Cucumber", "TestNG"],
    repository: "https://github.com/gabo772/SeleniumTestAuto"
  },
  {
    code: "SYS.04 // QA AUTOMATION",
    category: "Playwright · TypeScript",
    title: "Scaffold de Automatización con Playwright",
    description:
      "Scaffold para pruebas automatizadas de navegador con Playwright y TypeScript, con una base tipada para organizar y mantener pruebas end-to-end.",
    technologies: ["Playwright", "TypeScript", "E2E Testing"],
    repository: "https://github.com/gabo772/playwright-cucumber-example"
  },
];

export default function Projects() {
  return (
    <section
      id="proyectos"
      aria-labelledby="projects-title"
      className="scroll-mt-8"
    >
      <div className="mb-5">
        <p className="mb-1 font-mono text-xs tracking-wider text-slate-500">
          // PROJECTS
        </p>
        <h2
          id="projects-title"
          className="text-2xl font-semibold text-slate-800"
        >
          Proyectos
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.code}
            className="group relative rounded-3xl p-6 glass-nimbus transition-all duration-300 hover:-translate-y-1 hover:shadow-sky-200/50"
          >
            <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />

            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="font-mono text-xs tracking-wider text-slate-500">
                {project.code}
              </span>
              <span className="shrink-0 rounded-full border border-sky-200/80 bg-sky-100/70 px-3 py-1 font-mono text-[10px] text-sky-800">
                {project.category}
              </span>
            </div>

            <h3 className="mb-2 text-xl font-semibold tracking-tight text-slate-800 transition-colors group-hover:text-sky-600">
              {project.title}
            </h3>
            <p className="mb-5 text-sm leading-relaxed text-slate-600">
              {project.description}
            </p>

            <div className="mb-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-slate-200/90 bg-white/80 px-3 py-1 font-mono text-xs text-slate-700 shadow-2xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-100/80 hover:text-sky-700 hover:shadow-lg hover:shadow-sky-200/70"
                >
                  {technology}
                </span>
              ))}
            </div>

            <a
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver el repositorio de ${project.title} en GitHub`}
              className="group/repository flex items-center justify-between gap-4 border-t border-slate-200/60 pt-4 text-sky-700"
            >
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  GitHub Repository
                </span>
                <span className="block truncate font-mono text-xs font-semibold text-slate-600 transition-colors group-hover/repository:text-sky-700">
                  {project.repository.replace("https://github.com/gabo772/", "")}
                </span>
              </span>

              <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-sky-200/80 bg-sky-50/80 px-3 py-1.5 text-xs font-semibold transition-all duration-200 group-hover/repository:border-sky-300 group-hover/repository:bg-sky-100 group-hover/repository:shadow-sm">
                Ver repo
                <span aria-hidden="true" className="transition-transform group-hover/repository:-translate-y-0.5 group-hover/repository:translate-x-0.5">
                  ↗
                </span>
              </span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
