import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Credentials from "@/components/Credentials";
import Method from "@/components/Method";
import Evidence from "@/components/Evidence";
import Selection from "@/components/Selection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-obsidian text-platinum selection:bg-fuchsia selection:text-obsidian">
      <Navbar />
      <Hero />
      <Credentials />
      <Method />
      <Evidence />
      <Selection />
      <Footer />
    </main>
  );
}
