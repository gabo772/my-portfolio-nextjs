const experiences = [
  {
    company: "Accenture",
    position: "Custom Engineering Software Analyst (QA Automation)",
    startDate: "2024-08",
    startLabel: "Ago 2024",
    endDate: "2026-10",
    endLabel: "Oct 2026",
    achievements: [
      "Automaticé pruebas multiplataforma (Web, Mobile y APIs) para Banco BCI con Java, Rest Assured y Appium.",
      "Desarrollé una utilidad en Java para autenticación dinámica en Salesforce, reduciendo tiempos de mantenimiento.",
    ],
  },
  {
    company: "TSOFT",
    position: "QA Automation Engineer Senior",
    startDate: "2023-02",
    startLabel: "Feb 2023",
    endDate: "2024-08",
    endLabel: "Ago 2024",
    achievements: [
      "Diseñé un repositorio centralizado para unificar ejecuciones Web, Mobile y Microservicios en banca.",
      "Gestioné pipelines en Jenkins y validé la integridad de datos SQL con Jackson y Gson.",
    ],
  },
  {
    company: "Hakalab",
    position: "QA Automation Engineer",
    startDate: "2021-01",
    startLabel: "Ene 2021",
    endDate: "2023-02",
    endLabel: "Feb 2023",
    achievements: [
      "Automaticé pruebas E2E (Web y WMS) para retail con Python, Selenium y BDD en GitLab CI/CD.",
      "Capacité al equipo e implementé Selenoid (Aerokube), optimizando la ejecución paralela local.",
    ],
  },
  {
    company: "Zerviz",
    position: "Frontend Developer",
    startDate: "2020-03",
    startLabel: "Mar 2020",
    endDate: "2021-01",
    endLabel: "Ene 2021",
    achievements: [
      "Desarrollé aplicaciones web para el ecosistema Zendesk con JavaScript, React y Webpack.",
      "Colaboré bajo metodologías Agile/Kanban.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experiencia"
      aria-labelledby="experience-title"
      className="scroll-mt-8"
    >
      <div className="mb-5">
        <p className="mb-1 font-mono text-xs tracking-wider text-slate-500">
          SYS.02 // CAREER LOG
        </p>
        <h2
          id="experience-title"
          className="text-2xl font-semibold text-slate-800"
        >
          Experiencia Profesional
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Un recorrido entre desarrollo frontend y automatización de calidad en
          banca y retail.
        </p>
      </div>

      <ol aria-label="Línea de tiempo profesional" className="relative space-y-5">
        <span
          aria-hidden="true"
          className="absolute bottom-8 left-[15px] top-8 w-px bg-gradient-to-b from-sky-300 via-cyan-200 to-slate-200"
        />
        {experiences.map((experience, index) => (
          <li key={experience.company} className="relative pl-9">
            <span
              aria-hidden="true"
              className="absolute left-2 top-7 h-4 w-4 rounded-full border-[3px] border-sky-400 bg-white shadow-[0_0_0_4px_rgba(224,242,254,0.8)]"
            />
            <article className="glass-nimbus rounded-3xl p-5 md:p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="mb-1 font-mono text-[10px] tracking-wider text-sky-700">
                    0{index + 1}
                    {" // "}
                    EXPERIENCE
                  </p>
                  <h3 className="text-xl font-semibold tracking-tight text-slate-800">
                    {experience.company}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-600">
                    {experience.position}
                  </p>
                </div>
                <p className="shrink-0 font-mono text-xs text-slate-500">
                  <time dateTime={experience.startDate}>
                    {experience.startLabel}
                  </time>{" "}
                  –{" "}
                  <time dateTime={experience.endDate}>
                    {experience.endLabel}
                  </time>
                </p>
              </div>

              <ul className="mt-5 space-y-2 border-t border-slate-200/60 pt-4">
                {experience.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="flex gap-3 text-sm leading-relaxed text-slate-600"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                    />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>

      <p className="mt-5 pl-9 text-sm text-slate-500">
        Experiencia previa adicional en PAD Systems.
      </p>
    </section>
  );
}
