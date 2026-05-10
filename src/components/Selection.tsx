"use client";

import { motion } from "framer-motion";

export default function Selection() {
  const fields = [
    { label: "Nombre Completo", placeholder: "EJ. VICTOR KRAVITZ", type: "text" },
    { label: "Email de Contacto", placeholder: "CONTACTO@EJEMPLO.COM", type: "email" },
    { label: "Objetivo Principal", placeholder: "SÉ ESPECÍFICO. VAGO NO CLASIFICA.", type: "textarea" },
    { label: "Historial de Entrenamiento", placeholder: "EJ. 5 AÑOS DE EXPERIENCIA", type: "text" },
    { label: "Compromiso Horario", placeholder: "EJ. 10+ HORAS / SEMANA", type: "text" },
  ];

  return (
    <section id="selección" className="py-[120px] bg-obsidian relative overflow-hidden">
      <div className="container-wide px-6 md:px-lg">
        <div className="max-w-3xl md:mx-0">
          <div className="mb-20">
            <span className="font-mono text-xs text-fuchsia tracking-[0.4em] block mb-2 uppercase">PROCESO DE ADMISIÓN</span>
            <h2 className="text-4xl md:text-6xl mb-6 font-montserrat font-extrabold tracking-tight">SELECCIÓN.</h2>
            <p className="font-mono text-slate text-lg max-w-xl">
              No aceptamos a todos. Solo trabajamos con individuos que demuestran un compromiso inquebrantable.
            </p>
          </div>

          <form className="space-y-[48px] px-0 md:px-0">
            {fields.map((field, i) => (
              <div key={i} className="flex flex-col group">
                <label className="font-mono text-[10px] text-fuchsia uppercase tracking-[0.12em] mb-2 transition-colors">
                  {field.label}
                </label>
                {field.type === "textarea" ? (
                  <textarea 
                    rows={1}
                    placeholder={field.placeholder}
                    className="bg-transparent border-b border-[#2A2A2A] py-3 font-mono text-[14px] text-platinum focus:border-fuchsia transition-all placeholder:text-[#2A2A2A] resize-none outline-none rounded-none"
                  />
                ) : (
                  <input 
                    type={field.type}
                    placeholder={field.placeholder}
                    className="bg-transparent border-b border-[#2A2A2A] py-3 font-mono text-[14px] text-platinum focus:border-fuchsia transition-all placeholder:text-[#2A2A2A] outline-none rounded-none"
                  />
                )}
              </div>
            ))}

            <div className="pt-8">
              <button 
                type="submit" 
                className="w-full md:w-fit bg-fuchsia text-obsidian font-montserrat font-extrabold text-sm uppercase tracking-[0.2em] px-10 py-[14px] hover:bg-platinum transition-all active:scale-95 rounded-none"
              >
                ENVIAR SOLICITUD
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
