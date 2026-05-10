"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-obsidian/90 backdrop-blur-md border-b border-border-low py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container-wide flex justify-between items-center px-6 md:px-lg">
        <Link href="/" className="font-montserrat text-sm md:text-2xl font-extrabold tracking-tighter text-platinum">
          ÉLITEMISIÓN<span className="text-fuchsia">.</span>
        </Link>

        <Link 
          href="#selección" 
          className="bg-transparent border border-fuchsia px-3 py-2 md:px-6 md:py-2 font-montserrat text-[10px] md:text-xs font-extrabold uppercase text-fuchsia hover:bg-fuchsia hover:text-obsidian transition-all active:scale-95"
        >
          SOLICITAR PROTOCOLO
        </Link>
      </div>
    </nav>
  );
}
