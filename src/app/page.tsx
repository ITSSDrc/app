
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Modules } from "@/components/sections/Modules";
import { AIExplorer } from "@/components/sections/AIExplorer";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Modules />
      <AIExplorer />
      <Contact />
      <Footer />
    </main>
  );
}
