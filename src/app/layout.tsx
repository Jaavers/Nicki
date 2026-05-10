import type { Metadata } from "next";
import { Montserrat, Roboto_Mono } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-montserrat",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-roboto-mono",
});

export const metadata: Metadata = {
  title: "ÉliteMisión | Reingeniería Humana",
  description: "Programa de alto rendimiento para el 1% que exige la excelencia absoluta. Protocolos basados en ciencia y psicología de élite.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${montserrat.variable} ${robotoMono.variable} antialiased bg-obsidian text-platinum selection:bg-fuchsia selection:text-obsidian`}>
        {children}
      </body>
    </html>
  );
}
