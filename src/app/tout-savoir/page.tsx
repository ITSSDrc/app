
"use client";

import React from "react";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Monitor, Smartphone, CheckCircle2, ShieldCheck, Zap, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ToutSavoirPage() {
  const desktopImg = PlaceHolderImages.find(img => img.id === "windows-screenshot");
  const mobileImg1 = PlaceHolderImages.find(img => img.id === "mobile-screenshot-1");
  const mobileImg2 = PlaceHolderImages.find(img => img.id === "mobile-screenshot-2");

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-20 px-6 hero-gradient">
        <div className="max-w-7xl mx-auto text-center space-y-4 md:space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-xs md:text-sm font-semibold border border-primary/20 animate-fade-in">
            Découvrez l'expérience complète
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-headline font-bold text-primary animate-fade-in [animation-delay:200ms]">
            Une Solution Multi-Plateforme <br className="hidden md:block" />
            <span className="text-muted-foreground">Sans Compromis</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-body animate-fade-in [animation-delay:400ms]">
            Que vous soyez sur votre bureau au secrétariat ou en déplacement avec votre smartphone, 
            KongoSchool Pro vous accompagne partout avec une fluidité exceptionnelle.
          </p>
        </div>
      </section>

      {/* Windows Section */}
      <section className="py-12 md:py-20 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="space-y-6 md:space-y-8 animate-fade-in-right order-2 lg:order-1">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary rounded-2xl text-primary">
                  <Monitor size={28} className="md:w-8 md:h-8" />
                </div>
                <h2 className="text-2xl md:text-3xl font-headline font-bold text-primary">Version Windows Desktop</h2>
              </div>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-body">
                L'application Windows est optimisée pour le travail administratif intensif. 
                Profitez d'une interface large, de raccourcis clavier et d'une gestion multi-fenêtres 
                pour une productivité maximale.
              </p>
              <ul className="space-y-3 md:space-y-4">
                {[
                  "Gestion massive des données élèves",
                  "Génération de rapports PDF complexes",
                  "Tableau de bord financier haute résolution",
                  "Mode hors-ligne avec synchronisation intelligente"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-primary font-medium text-sm md:text-base">
                    <CheckCircle2 size={18} className="text-success flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button size="lg" className="w-full sm:w-auto rounded-full px-8 gap-2 h-14">
                <Download size={20} /> Télécharger pour Windows
              </Button>
            </div>
            <div className="relative animate-scale-in order-1 lg:order-2">
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 md:border-8 border-secondary group">
                <Image 
                  src={desktopImg?.imageUrl || "https://picsum.photos/seed/desktop1/1200/800"} 
                  alt="Version Windows" 
                  width={1200}
                  height={800}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  data-ai-hint="desktop software"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-primary text-white p-4 md:p-6 rounded-2xl shadow-xl hidden sm:block animate-float">
                <ShieldCheck size={32} className="mb-2 md:w-10 md:h-10" />
                <p className="font-bold text-sm md:text-base">Sécurisé & Stable</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Section */}
      <section className="py-12 md:py-20 px-6 bg-secondary/30 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="order-2 lg:order-1 flex justify-center gap-4 md:gap-6 animate-scale-in">
              <div className="relative w-1/2 max-w-[240px] aspect-[9/18] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border-[6px] md:border-[12px] border-primary/10 mt-8 md:mt-12 group">
                 <Image 
                  src={mobileImg1?.imageUrl || "https://picsum.photos/seed/mobile1/400/800"} 
                  alt="Mobile UI 1" 
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  data-ai-hint="mobile dashboard"
                />
              </div>
              <div className="relative w-1/2 max-w-[240px] aspect-[9/18] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border-[6px] md:border-[12px] border-primary/10 group">
                 <Image 
                  src={mobileImg2?.imageUrl || "https://picsum.photos/seed/mobile2/400/800"} 
                  alt="Mobile UI 2" 
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  data-ai-hint="mobile app"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-6 md:space-y-8 animate-fade-in">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-2xl text-primary shadow-sm">
                  <Smartphone size={28} className="md:w-8 md:h-8" />
                </div>
                <h2 className="text-2xl md:text-3xl font-headline font-bold text-primary">Application iOS & Android</h2>
              </div>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-body">
                L'outil parfait pour les enseignants et les parents. Marquez les présences, 
                consultez les notes et recevez des notifications instantanées, le tout dans votre poche.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <div className="p-5 md:p-6 bg-white rounded-2xl border border-border/50">
                  <Zap className="text-amber-500 mb-4" size={24} />
                  <h4 className="font-bold text-primary mb-2 text-sm md:text-base">Ultra-Rapide</h4>
                  <p className="text-xs md:text-sm text-muted-foreground">Optimisée pour les réseaux mobiles même à faible débit.</p>
                </div>
                <div className="p-5 md:p-6 bg-white rounded-2xl border border-border/50">
                  <ShieldCheck className="text-success mb-4" size={24} />
                  <h4 className="font-bold text-primary mb-2 text-sm md:text-base">Notifications Push</h4>
                  <p className="text-xs md:text-sm text-muted-foreground">Alertes immédiates pour les absences ou sanctions.</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="outline" className="w-full sm:w-auto rounded-full px-8 h-12 md:h-14 bg-white hover:bg-primary hover:text-white transition-all text-sm md:text-base">
                   App Store
                </Button>
                <Button variant="outline" className="w-full sm:w-auto rounded-full px-8 h-12 md:h-14 bg-white hover:bg-primary hover:text-white transition-all text-sm md:text-base">
                   Google Play
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 md:py-20 px-6">
        <div className="max-w-4xl mx-auto bg-primary text-white rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <h2 className="text-2xl md:text-4xl font-headline font-bold mb-4 md:mb-6 relative z-10">Une seule licence pour tous vos appareils</h2>
          <p className="text-white/80 max-w-xl mx-auto mb-8 md:mb-10 text-base md:text-lg relative z-10">
            KongoSchool Pro ne limite pas votre productivité. Installez-le sur autant de postes et mobiles que nécessaire pour votre équipe.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto rounded-full px-12 h-14 md:h-16 text-base md:text-lg font-bold hover:scale-105 transition-transform">Demander un devis</Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-12 h-14 md:h-16 text-base md:text-lg border-white/20 text-white hover:bg-white/10">Contacter le support</Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
