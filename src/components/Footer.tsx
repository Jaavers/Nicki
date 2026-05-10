"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-border-low py-8 md:py-[32px] px-6 md:px-[80px]">
      <div className="container-wide flex flex-col md:flex-row justify-between items-center gap-6">
        <Link href="/" className="font-montserrat text-xl font-extrabold tracking-tighter text-platinum">
          ÉLITEMISIÓN<span className="text-fuchsia">.</span>
        </Link>

        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 font-mono text-[10px] md:text-xs text-slate tracking-widest uppercase text-center md:text-right">
          <span>@NICKIFITCOACH</span>
          <span className="hidden md:inline text-fuchsia">+</span>
          <span>© 2025 NICOLE PALACIO CAMPO</span>
        </div>
      </div>
    </footer>
  );
}
