
"use client";

import React from "react";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Monitor, Smartphone, CheckCircle2, ShieldCheck, Zap, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ToutSavoirPage() {
  const desktopImg = PlaceHolderImages.find(img => img.id === "windows-screenshot");
  const mobileImg1 = PlaceHolderImages.find(img => img.id === "mobile-screenshot-1");
  const mobileImg2 = PlaceHolderImages.find(img => img.id === "mobile-screenshot-2");

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 md:pt-40 pb-12 md:pb-24 px-6 hero-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4 md:space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-xs md:text-sm font-semibold border border-primary/20 animate-fade-in shadow-sm">
            Découvrez l'expérience complète
          </div>
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-headline font-bold text-primary animate-fade-in [animation-delay:200ms] leading-tight">
            Une Solution Multi-Plateforme <br className="hidden md:block" />
            <span className="text-muted-foreground">Sans Compromis</span>
          </h1>
          <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto font-body animate-fade-in [animation-delay:400ms] leading-relaxed">
            Que vous soyez sur votre bureau au secrétariat ou en déplacement avec votre smartphone, 
            KongoSchool Pro vous accompagne partout avec une fluidité exceptionnelle.
          </p>
        </div>
      </section>

      {/* Windows Section */}
      <section className="py-16 md:py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="space-y-6 md:space-y-10 animate-fade-in-right order-2 lg:order-1">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-secondary rounded-[1.5rem] text-primary shadow-inner">
                  <Monitor size={32} className="md:w-10 md:h-10" />
                </div>
                <h2 className="text-2xl md:text-4xl font-headline font-bold text-primary">Version Windows Desktop</h2>
              </div>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-body">
                L'application Windows est optimisée pour le travail administratif intensif. 
                Profitez d'une interface large, de raccourcis clavier et d'une gestion multi-fenêtres 
                pour une productivité maximale au quotidien.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Gestion massive des données",
                  "Rapports PDF complexes",
                  "Tableaux de bord HD",
                  "Synchronisation intelligente"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-primary font-medium text-sm md:text-base p-2 rounded-xl hover:bg-secondary/50 transition-colors">
                    <CheckCircle2 size={20} className="text-success flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button size="lg" className="w-full sm:w-auto rounded-full px-10 gap-2 h-16 text-lg shadow-xl hover:scale-105 active:scale-95 transition-all">
                <Download size={24} /> Télécharger pour Windows
              </Button>
            </div>
            <div className="relative animate-scale-in order-1 lg:order-2">
              <div className="rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-4 md:border-8 border-secondary group">
                <Image 
                  src={desktopImg?.imageUrl || "https://picsum.photos/seed/desktop1/1200/800"} 
                  alt="Version Windows" 
                  width={1200}
                  height={800}
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  data-ai-hint="desktop software"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-primary text-white p-5 md:p-8 rounded-[2rem] shadow-2xl hidden sm:block animate-float">
                <ShieldCheck size={40} className="mb-2 md:w-12 md:h-12" />
                <p className="font-bold text-base md:text-lg">Sécurisé & Stable</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Section */}
      <section className="py-16 md:py-24 px-6 bg-secondary/20 overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
            <div className="order-2 lg:order-1 flex justify-center gap-6 md:gap-10 animate-scale-in">
              <div className="relative w-1/2 max-w-[260px] aspect-[9/19] rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.15)] border-[8px] md:border-[16px] border-white group mt-12 md:mt-20">
                 <Image 
                  src={mobileImg1?.imageUrl || "https://picsum.photos/seed/mobile1/400/800"} 
                  alt="Mobile UI 1" 
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  data-ai-hint="mobile dashboard"
                />
              </div>
              <div className="relative w-1/2 max-w-[260px] aspect-[9/19] rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.15)] border-[8px] md:border-[16px] border-white group">
                 <Image 
                  src={mobileImg2?.imageUrl || "https://picsum.photos/seed/mobile2/400/800"} 
                  alt="Mobile UI 2" 
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  data-ai-hint="mobile app"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8 md:space-y-12 animate-fade-in">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white rounded-[1.5rem] text-primary shadow-sm border border-border/20">
                  <Smartphone size={32} className="md:w-10 md:h-10" />
                </div>
                <h2 className="text-2xl md:text-4xl font-headline font-bold text-primary">Application iOS & Android</h2>
              </div>
              <p className="text-base md:text-xl text-muted-foreground leading-relaxed font-body">
                L'outil indispensable pour les enseignants et les parents. Marquez les présences, 
                consultez les notes et recevez des notifications instantanées, le tout depuis votre poche.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Card className="p-6 md:p-8 bg-white/70 backdrop-blur-md rounded-[1.5rem] border-none shadow-sm hover:shadow-md transition-shadow">
                  <Zap className="text-amber-500 mb-4" size={32} />
                  <h4 className="font-bold text-primary mb-2 text-lg">Performance Élevée</h4>
                  <p className="text-sm md:text-base text-muted-foreground">Optimisée pour une fluidité parfaite même sur les réseaux 3G.</p>
                </Card>
                <Card className="p-6 md:p-8 bg-white/70 backdrop-blur-md rounded-[1.5rem] border-none shadow-sm hover:shadow-md transition-shadow">
                  <ShieldCheck className="text-success mb-4" size={32} />
                  <h4 className="font-bold text-primary mb-2 text-lg">Alertes Instantanées</h4>
                  <p className="text-sm md:text-base text-muted-foreground">Recevez les informations critiques en temps réel par notification push.</p>
                </Card>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="outline" className="w-full sm:w-auto rounded-full px-10 h-16 bg-white hover:bg-primary hover:text-white transition-all text-base font-bold shadow-sm">
                   App Store
                </Button>
                <Button variant="outline" className="w-full sm:w-auto rounded-full px-10 h-16 bg-white hover:bg-primary hover:text-white transition-all text-base font-bold shadow-sm">
                   Google Play
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto bg-primary text-white rounded-[3rem] p-10 md:p-20 text-center shadow-[0_30px_100px_rgba(69,90,100,0.3)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 md:w-80 h-48 md:h-80 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <h2 className="text-3xl md:text-5xl font-headline font-bold mb-6 md:mb-10 relative z-10 leading-tight">Une seule licence pour <br className="hidden sm:block" /> tous vos appareils</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-10 md:mb-14 text-base md:text-xl relative z-10 font-body">
            KongoSchool Pro ne limite pas votre productivité. Installez-le sur autant de postes et mobiles que nécessaire pour votre équipe éducative.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto rounded-full px-14 h-16 md:h-20 text-lg md:text-xl font-bold hover:scale-105 transition-transform shadow-2xl">Demander un devis</Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-14 h-16 md:h-20 text-lg md:text-xl border-white/30 text-white hover:bg-white/10 transition-all">Contacter le support</Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
