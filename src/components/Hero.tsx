"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import LightPillar from "./LightPillar";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-obsidian flex flex-col justify-end px-6 pb-16 md:p-20">
      {/* LightPillar Background (Full Viewport) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-60 md:opacity-70 mix-blend-screen">
        <LightPillar
          topColor="#8E8E8E"
          bottomColor="#B3005E"
          intensity={1.1}
          rotationSpeed={0.4}
          interactive={false}
          glowAmount={0.002}
          pillarWidth={3}
          pillarHeight={0.4}
          noiseIntensity={0.5}
          pillarRotation={25}
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />
      </div>

      {/* Text Texture Layer */}
      <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full select-none pointer-events-none overflow-hidden flex justify-center items-center z-10">
        <h2 className="text-[min(22vw,180px)] md:text-[min(22vw,280px)] font-montserrat font-extrabold leading-none tracking-tighter text-platinum/[0.03] whitespace-nowrap">
          ÉLITE<span className="text-fuchsia/10">.</span>
        </h2>
      </div>

      {/* Hero Content (Anchored Bottom-Left) */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative md:static z-20 max-w-[520px] md:max-w-[640px] mt-auto md:mt-0 md:ml-4 md:mb-24"
        style={{
          // On mobile we use specific positioning if needed, but flex justify-end + padding can also work.
          // Let's use flex but adjust paddings/margins to be exact.
        }}
      >
        <div className="px-0 md:px-0 mb-0">
          <span className="font-mono text-[10px] md:text-xs text-fuchsia tracking-[0.2em] md:tracking-[0.4em] mb-6 block uppercase">
            PSICÓLOGA CLÍNICA · FITNESS COACH · NACIONAL 2025
          </span>
          
          <h1 className="text-[clamp(24px,6vw,40px)] md:text-[clamp(24px,3.5vw,48px)] font-montserrat font-extrabold leading-[1.1] tracking-tight mb-8 text-platinum uppercase">
            TU MENTE ES EL OBSTÁCULO.
          </h1>

          <p className="font-mono text-base md:text-lg text-slate mb-12 leading-relaxed">
            No es fitness. No es coaching. Es una reingeniería biológica y psicológica para el 1% que exige la excelencia absoluta.
          </p>
          
          <Link 
            href="#selección" 
            className="bg-fuchsia text-obsidian font-montserrat font-extrabold text-sm uppercase tracking-wider hover:bg-platinum transition-all duration-300 active:scale-95 inline-block w-full md:w-fit px-10 py-5 rounded-none text-center"
          >
            SOLICITAR PROTOCOLO
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
