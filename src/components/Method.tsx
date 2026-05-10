"use client";

import { motion } from "framer-motion";

const phases = [
  {
    id: "01",
    title: "Diagnóstico",
    desc: "Evaluación biométrica y psicológica exhaustiva. Identificamos las fugas de energía y los sesgos que limitan tu techo de rendimiento."
  },
  {
    id: "02",
    title: "Reprogramación",
    desc: "Intervención en hábitos, nutrición avanzada y entrenamiento de fuerza neurológica. Reconstruimos tu base operativa desde el ADN.",
    featured: true
  },
  {
    id: "03",
    title: "Rendimiento",
    desc: "Optimización final y escalado. Implementación de protocolos de biohacking y gestión de estrés para mantener el pico de forma indefinidamente."
  }
];

export default function Method() {
  return (
    <section id="método" className="py-[120px] bg-obsidian">
      <div className="container-wide px-6 md:px-lg">
        <div className="mb-24">
          <span className="font-mono text-xs text-fuchsia tracking-[0.2em] block mb-2 uppercase">SISTEMA PROPIETARIO</span>
          <h2 className="fuchsia-line text-4xl md:text-5xl">MÉTODO.</h2>
        </div>

        <div className="scroll-row">
          {phases.map((phase, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`scroll-item scroll-item-method relative p-10 flex flex-col rounded-[2px] overflow-hidden bg-[#111111] border border-[#1F1F1F]`}
            >
              {/* Oversized Background Number */}
              <span className="absolute bottom-4 right-4 font-montserrat font-extrabold text-[100px] text-[#1A1A1A] select-none pointer-events-none leading-none">
                {phase.id}
              </span>

              <div className="relative z-10">
                <span className="font-mono text-[11px] text-fuchsia uppercase tracking-widest mb-6 block">FASE {phase.id}</span>
                <h3 className="text-2xl mb-6 font-montserrat font-extrabold tracking-tight">{phase.title}</h3>
                <p className="font-mono text-[14px] text-slate leading-relaxed">
                  {phase.desc}
                </p>
              </div>

              {phase.featured && (
                <div className="absolute top-0 left-0 w-full h-[2px] bg-fuchsia" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 flex justify-center">
          <span className="font-mono text-[10px] text-[#3A3A3A] uppercase tracking-[0.2em]">← desliza →</span>
        </div>
      </div>
    </section>
  );
}
