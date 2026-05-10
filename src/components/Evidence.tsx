"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "ÉliteMisión no es un entrenamiento, es un despertar. Mi capacidad de enfoque en la empresa aumentó un 40% mientras mi composición física alcanzó niveles que no creía posibles a los 45 años.",
    author: "Marcos R.",
    role: "CEO & FOUNDER",
    duration: "PROGRAMA 12WK"
  },
  {
    quote: "El protocolo de 12 semanas es brutalmente honesto. No hay atajos. Si buscas que te digan lo que quieres oír, busca en otro lado. Si buscas resultados irrefutables, este es el lugar.",
    author: "Elena V.",
    role: "ATLETA DE ALTO RENDIMIENTO",
    duration: "PROGRAMA 12WK"
  },
  {
    quote: "La reingeniería biológica es real. Nunca había tenido tanta claridad mental y energía sostenida durante jornadas de 12 horas. Nicole es la mejor en lo que hace.",
    author: "Javier L.",
    role: "INVERSIONISTA",
    duration: "PROTOCOLO ÉLITE"
  }
];

export default function Evidence() {
  return (
    <section id="evidencia" className="py-[120px] bg-obsidian">
      <div className="container-wide px-6 md:px-lg">
        <h2 className="mb-24 fuchsia-line text-4xl md:text-5xl">EVIDENCIA.</h2>
        
        <div className="scroll-row">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="scroll-item scroll-item-evidence relative flex flex-col justify-between border-l-[3px] border-l-fuchsia pt-0 pr-[32px] pb-0 pl-[24px]"
            >
              <p className="font-mono text-base text-platinum italic leading-relaxed mb-12">
                "{t.quote}"
              </p>
              
              <div className="border-t border-border-low pt-8">
                <p className="font-mono text-[11px] text-fuchsia uppercase tracking-[0.3em] font-bold">{t.author}</p>
                <p className="font-mono text-[11px] text-slate mt-2 tracking-widest">{t.role} • {t.duration}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 flex justify-center">
          <span className="font-mono text-[10px] text-[#3A3A3A] uppercase tracking-[0.2em]">← desliza →</span>
        </div>
      </div>
    </section>
  );
}
