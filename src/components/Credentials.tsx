"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Base científica", value: "100", unit: "%" },
  { label: "Solo individual", value: "1:1", unit: "" },
  { label: "Protocolo mínimo", value: "12", unit: "WK" },
  { label: "Ranking Nacional", value: "#1", unit: "" },
];

export default function Credentials() {
  return (
    <section id="credenciales" className="relative overflow-hidden bg-obsidian pb-32">
      {/* Editorial Composition: 42/58 Split */}
      <div className="flex flex-col md:flex-row items-stretch">
        
        {/* Left Side: Photo (42% width, 480px height) */}
        <div className="w-full md:w-[42%] h-[280px] md:h-[480px] relative overflow-hidden">
          <img 
            src="/nicki.webp" 
            alt="Nicole Palacio - High Performance" 
            className="w-full h-full object-cover grayscale brightness-75 object-[top_center]"
            style={{
              maskImage: 'linear-gradient(to right, black 70%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, black 70%, transparent 100%)'
            }}
          />
          <div className="absolute inset-0 bg-[#0D0D0D]/25" />
        </div>

        {/* Right Side: Content (58% width) */}
        <div className="w-full md:w-[58%] p-[40px_24px] md:p-24 flex items-center bg-obsidian">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <span className="font-mono text-[10px] md:text-xs text-fuchsia tracking-[0.3em] block mb-4 uppercase">IDENTITY & LEGACY</span>
            <h2 className="mb-10 fuchsia-line text-4xl md:text-5xl">CREDENCIALES.</h2>
            
            <div className="space-y-8 mb-16">
              <p className="font-mono text-base md:text-lg text-slate leading-relaxed">
                La disciplina no es negociable. Nuestro sistema se basa en protocolos validados por la ciencia del rendimiento humano y la psicología de élite.
              </p>
              <p className="font-mono text-slate italic text-sm border-l border-fuchsia/30 pl-6">
                "La mediocridad es una decisión. La excelencia es un proceso dinámico de reingeniería."
              </p>
            </div>

            {/* Metrics: Grid 2x2 with 24px gap */}
            <div className="grid grid-cols-2 lg:flex lg:flex-wrap gap-6 md:gap-x-12 md:gap-y-10">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl md:text-5xl font-montserrat font-extrabold text-platinum">{stat.value}</span>
                    {stat.unit && <span className="text-fuchsia font-montserrat font-extrabold text-xl">{stat.unit}</span>}
                  </div>
                  <span className="font-mono text-[10px] md:text-[11px] text-slate uppercase tracking-[0.2em] mt-3">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
