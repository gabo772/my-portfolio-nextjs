"use client";

import { useState } from "react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [feedback, setFeedback] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback("Correo copiado al portapapeles.");
    } catch {
      setFeedback("No se pudo copiar. Copia la dirección manualmente.");
    }
  };

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={copyEmail}
        className="inline-flex w-full items-center justify-center rounded-full border border-sky-200 bg-white/80 px-5 py-3 text-sm font-semibold text-sky-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50 hover:shadow-lg hover:shadow-sky-200/60"
      >
        Copiar correo
      </button>
      <p aria-live="polite" className="mt-2 min-h-5 text-xs text-slate-500">
        {feedback}
      </p>
    </div>
  );
}
