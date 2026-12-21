import CopyEmailButton from "./copy-email-button";

const email = "gabriel.ramirez.lemus@gmail.com";

export default function Contact() {
  return (
    <section
      id="contacto"
      aria-labelledby="contact-title"
      className="glass-nimbus relative overflow-hidden rounded-3xl p-7 md:p-10"
    >
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-sky-300/25 blur-3xl" />
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />

      <div className="relative grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          
          <h2
            id="contact-title"
            className="text-3xl font-semibold tracking-tight text-slate-800"
          >
            Contacto
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 md:text-base">
            Disponible de inmediato para oportunidades laborales en modalidad
            remota o híbrida.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full border border-slate-200/80 bg-white/75 px-3 py-1.5 font-mono text-xs text-slate-600">
              Santiago, Chile
            </span>
            <span className="rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3 py-1.5 font-mono text-xs text-emerald-800">
              Disponibilidad inmediata
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-white/90 bg-white/55 p-5 shadow-sm backdrop-blur-sm">
          <p className="mb-2 font-mono text-[10px] tracking-wider text-slate-500">
            CONTACTO DIRECTO
          </p>
          <a
            href={`mailto:${email}`}
            className="break-all text-sm font-semibold text-sky-700 transition-colors hover:text-sky-500 md:text-base"
          >
            {email}
          </a>
          <div className="mt-5 flex flex-col  sm:flex-wrap items-center justify-start gap-3">
            <a
              href={`mailto:${email}`}
              className="inline-flex w-[80%] lg:w-[50%]   items-center justify-center rounded-full border border-sky-600 bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-200/70 transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-700"
            >
              Escribirme
            </a>
            <div className="inline-flex lg:w-[50%] w-[80%] items-center justify-center sm:w-auto">
              <CopyEmailButton email={email} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
