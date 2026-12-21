const qualifications = [
  {
    type: "Diplomado",
    title: "Ciberseguridad",
    institution: "Duoc UC",
    period: "2023 – 2024",
    detail:
      "Refuerza mi enfoque en desarrollo seguro y seguridad de aplicaciones (AppSec).",
  },
  {
    type: "Formación académica",
    title: "Analista Programador Computacional",
    institution: "Duoc UC",
    period: "2017 – 2019",
  },
  {
    type: "Certificación",
    title: "Inglés B2",
    institution: "Upper Intermediate",
    detail:(<a href="https://cert.efset.org/m5nvWX" target="_blank" rel="noopener noreferrer" className="block truncate font-mono text-xs font-semibold text-slate-600 transition-colors group-hover/repository:text-sky-700">
      Ver certificado
    </a>)
    
    
  },
];

export default function Education() {
  return (
    <section
      id="formacion"
      aria-labelledby="education-title"
      className="scroll-mt-8"
    >
      <div className="mb-5">
        
        <h2
          id="education-title"
          className="text-2xl font-semibold text-slate-800"
        >
          Formación y Certificaciones
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {qualifications.map((qualification) => (
          <article
            key={qualification.title}
            className="glass-nimbus rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-sky-200/50"
          >
            <span className="inline-flex rounded-full border border-sky-200/80 bg-sky-100/70 px-3 py-1 font-mono text-[10px] text-sky-800">
              {qualification.type}
            </span>
            <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-slate-800">
              {qualification.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-slate-600">
              {qualification.institution}
            </p>
            {qualification.period && (
              <p className="mt-3 font-mono text-xs text-slate-500">
                {qualification.period}
              </p>
            )}
            {qualification.detail && (
              <p className="mt-3 border-t border-slate-200/60 pt-3 text-sm leading-relaxed text-slate-600">
                {qualification.detail}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
