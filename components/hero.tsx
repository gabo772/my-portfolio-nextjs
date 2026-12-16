export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="glass-nimbus relative isolate overflow-hidden rounded-3xl p-7 md:p-12"
    >
      <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-sky-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-64 w-64 rounded-full bg-cyan-200/30 blur-3xl" />
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />

      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
        <div>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs tracking-wider text-slate-500">
              SYS.00 // PORTFOLIO
            </span>
            <span className="rounded-full border border-sky-200/80 bg-sky-100/70 px-3 py-1 font-mono text-xs text-sky-800">
              5+ AÑOS DE EXPERIENCIA
            </span>
          </div>

          <h1
            id="hero-title"
            className="text-4xl font-semibold leading-tight tracking-tight text-slate-800 md:text-6xl"
          >
            Gabriel Ignacio
            <span className="block text-sky-600">Ramírez Lemus</span>
          </h1>

          <p className="mt-4 text-lg font-medium leading-snug text-slate-700 md:text-xl">
            Software Developer{" "}
            <span className="text-sky-500">&amp;</span> QA Automation Engineer
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
            Analista Programador con más de 5 años de experiencia combinando
            desarrollo frontend/backend y arquitectura de automatización de
            pruebas (Web, Mobile y Microservicios) en sectores exigentes como
            banca y retail. Enfocado en construir software escalable, seguro y
            de alta calidad.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#proyectos"
              className="inline-flex items-center justify-center rounded-full border border-sky-600 bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-200/70 transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-700 hover:shadow-sky-300/80"
            >
              Ver Proyectos <span aria-hidden="true" className="ml-2">↓</span>
            </a>
            <a
              href="/cv_gabrielramirez.pdf"
              download
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/75 px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
            >
              Descargar CV <span aria-hidden="true" className="ml-2">↓</span>
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200/70 pt-5 text-sm font-medium">
            <span className="font-mono text-xs tracking-wider text-slate-400">
              CONTACTO
            </span>
            <a
              href="https://www.linkedin.com/in/gramirezlemus/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-700 transition-colors hover:text-sky-500"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://github.com/gabo772"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-700 transition-colors hover:text-sky-500"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              href="mailto:gabriel.ramirez.lemus@gmail.com"
              className="text-sky-700 transition-colors hover:text-sky-500"
            >
              Correo <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <aside
          aria-label="Áreas de experiencia"
          className="rounded-2xl border border-white/90 bg-white/55 p-5 shadow-[0_12px_36px_-18px_rgba(14,116,144,0.3)] backdrop-blur-sm md:p-6"
        >
          <div className="mb-6 flex items-center justify-between border-b border-slate-200/70 pb-4">
            <span className="font-mono text-xs tracking-wider text-slate-500">
              DEV × QA // DELIVERY
            </span>
            <span className="flex items-center gap-2 font-mono text-[10px] text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              QUALITY FOCUSED
            </span>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl border border-sky-100 bg-sky-50/75 p-4">
              <p className="font-mono text-[10px] tracking-widest text-sky-700">
                01 / DESARROLLO
              </p>
              <p className="mt-1 font-medium text-slate-700">
                Frontend <span className="text-sky-400">+</span> Backend
              </p>
            </div>
            <div className="rounded-xl border border-cyan-100 bg-cyan-50/65 p-4">
              <p className="font-mono text-[10px] tracking-widest text-cyan-800">
                02 / AUTOMATIZACIÓN
              </p>
              <p className="mt-1 font-medium text-slate-700">
                Web <span className="text-cyan-500">·</span> Mobile{" "}
                <span className="text-cyan-500">·</span> Microservicios
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white/70 p-4">
              <p className="font-mono text-[10px] tracking-widest text-slate-500">
                03 / OBJETIVO
              </p>
              <p className="mt-1 font-medium text-slate-700">
                Software escalable, seguro y de calidad
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {["Banca", "Retail", "Microservicios"].map((area) => (
              <span
                key={area}
                className="rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 font-mono text-[10px] text-slate-500"
              >
                {area}
              </span>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
