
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
      <section className="pt-32 pb-20 px-6 hero-gradient">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-semibold border border-primary/20 animate-fade-in">
            Découvrez l'expérience complète
          </div>
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary animate-fade-in [animation-delay:200ms]">
            Une Solution Multi-Plateforme <br />
            <span className="text-muted-foreground">Sans Compromis</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body animate-fade-in [animation-delay:400ms]">
            Que vous soyez sur votre bureau au secrétariat ou en déplacement avec votre smartphone, 
            KongoSchool Pro vous accompagne partout avec une fluidité exceptionnelle.
          </p>
        </div>
      </section>

      {/* Windows Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-fade-in-right">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary rounded-2xl text-primary">
                  <Monitor size={32} />
                </div>
                <h2 className="text-3xl font-headline font-bold text-primary">Version Windows Desktop</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed font-body">
                L'application Windows est optimisée pour le travail administratif intensif. 
                Profitez d'une interface large, de raccourcis clavier et d'une gestion multi-fenêtres 
                pour une productivité maximale.
              </p>
              <ul className="space-y-4">
                {[
                  "Gestion massive des données élèves",
                  "Génération de rapports PDF complexes",
                  "Tableau de bord financier haute résolution",
                  "Mode hors-ligne avec synchronisation intelligente"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-primary font-medium">
                    <CheckCircle2 size={20} className="text-success" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button size="lg" className="rounded-full px-8 gap-2">
                <Download size={20} /> Télécharger pour Windows
              </Button>
            </div>
            <div className="relative animate-scale-in">
              <div className="rounded-2xl overflow-hidden shadow-2xl border-8 border-secondary group">
                <Image 
                  src={desktopImg?.imageUrl || ""} 
                  alt="Version Windows" 
                  width={1200}
                  height={800}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  data-ai-hint="desktop software"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-2xl shadow-xl hidden md:block animate-float">
                <ShieldCheck size={40} className="mb-2" />
                <p className="font-bold">Sécurisé & Stable</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Section */}
      <section className="py-20 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 flex justify-center gap-6 animate-scale-in">
              <div className="relative w-64 h-[500px] rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-primary/10 mt-12 group">
                 <Image 
                  src={mobileImg1?.imageUrl || ""} 
                  alt="Mobile UI 1" 
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  data-ai-hint="mobile dashboard"
                />
              </div>
              <div className="relative w-64 h-[500px] rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-primary/10 group">
                 <Image 
                  src={mobileImg2?.imageUrl || ""} 
                  alt="Mobile UI 2" 
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  data-ai-hint="mobile app"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8 animate-fade-in">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-2xl text-primary shadow-sm">
                  <Smartphone size={32} />
                </div>
                <h2 className="text-3xl font-headline font-bold text-primary">Application iOS & Android</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed font-body">
                L'outil parfait pour les enseignants et les parents. Marquez les présences, 
                consultez les notes et recevez des notifications instantanées, le tout dans votre poche.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 bg-white rounded-2xl border border-border/50">
                  <Zap className="text-amber-500 mb-4" size={24} />
                  <h4 className="font-bold text-primary mb-2">Ultra-Rapide</h4>
                  <p className="text-sm text-muted-foreground">Optimisée pour les réseaux mobiles même à faible débit.</p>
                </div>
                <div className="p-6 bg-white rounded-2xl border border-border/50">
                  <ShieldCheck className="text-success mb-4" size={24} />
                  <h4 className="font-bold text-primary mb-2">Notifications Push</h4>
                  <p className="text-sm text-muted-foreground">Alertes immédiates pour les absences ou sanctions.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Button variant="outline" className="rounded-full px-8 h-14 bg-white hover:bg-primary hover:text-white transition-all">
                   App Store
                </Button>
                <Button variant="outline" className="rounded-full px-8 h-14 bg-white hover:bg-primary hover:text-white transition-all">
                   Google Play
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison or Call to Action */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-primary text-white rounded-[3rem] p-12 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-6 relative z-10">Une seule licence pour tous vos appareils</h2>
          <p className="text-white/80 max-w-xl mx-auto mb-10 text-lg relative z-10">
            KongoSchool Pro ne limite pas votre productivité. Installez-le sur autant de postes et mobiles que nécessaire pour votre équipe.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <Button size="lg" variant="secondary" className="rounded-full px-12 h-16 text-lg font-bold hover:scale-105 transition-transform">Demander un devis</Button>
            <Button size="lg" variant="outline" className="rounded-full px-12 h-16 text-lg border-white/20 text-white hover:bg-white/10">Contacter le support</Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
