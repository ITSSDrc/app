
"use client";

import React from "react";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Monitor, Smartphone, Download, Layout, Layers, MousePointer2, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ToutSavoirPage() {
  // Récupération des images depuis le fichier central
  const winImg1 = PlaceHolderImages.find(img => img.id === "windows-screenshot");
  const winImg2 = PlaceHolderImages.find(img => img.id === "windows-screenshot-2");
  const winImg3 = PlaceHolderImages.find(img => img.id === "windows-screenshot-3");
  
  const mobImg1 = PlaceHolderImages.find(img => img.id === "mobile-screenshot-1");
  const mobImg2 = PlaceHolderImages.find(img => img.id === "mobile-screenshot-2");
  const mobImg3 = PlaceHolderImages.find(img => img.id === "mobile-screenshot-3");

  // Liste d'images pour le fond animé (background scroll)
  const galleryImages = [
    PlaceHolderImages.find(img => img.id === "hero-school"),
    PlaceHolderImages.find(img => img.id === "student-management"),
    PlaceHolderImages.find(img => img.id === "scheduling"),
    PlaceHolderImages.find(img => img.id === "grades"),
    PlaceHolderImages.find(img => img.id === "communication"),
  ].filter(Boolean);

  const mobileScreens = [
    { img: mobImg1, title: "Tableau de Bord", desc: "Vue d'ensemble en temps réel" },
    { img: mobImg2, title: "Saisie des Notes", desc: "Interface rapide pour enseignants" },
    { img: mobImg3, title: "Messagerie Directe", desc: "Communication fluide parents-école" }
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section Immersive avec défilement de photos en background */}
      <section className="pt-40 pb-24 px-6 relative overflow-hidden flex items-center justify-center min-h-[70vh]">
        {/* Scrolling Background Layer - Animation de défilement horizontal */}
        <div className="absolute inset-0 -z-10 opacity-[0.08] pointer-events-none overflow-hidden flex items-center">
          <div className="flex gap-6 animate-scroll whitespace-nowrap py-10">
            {[...galleryImages, ...galleryImages, ...galleryImages].map((img, i) => (
              <div key={i} className="relative w-[350px] h-[220px] rounded-3xl overflow-hidden shrink-0 shadow-2xl">
                {img && (
                  <Image 
                    src={img.imageUrl} 
                    fill 
                    className="object-cover" 
                    alt="Gallery" 
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Gradient overlays for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background -z-5"></div>

        <div className="max-w-7xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-bold border border-primary/20 animate-fade-in shadow-sm backdrop-blur-sm">
            Immersion Visuelle
          </div>
          <h1 className="text-4xl md:text-8xl font-headline font-bold text-primary animate-fade-in [animation-delay:200ms] leading-tight tracking-tight">
            L'Interface Scolaire <br className="hidden md:block" />
            <span className="text-muted-foreground">La Plus Avancée.</span>
          </h1>
          <p className="text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto font-body animate-fade-in [animation-delay:400ms] leading-relaxed">
            Parcourez notre galerie pour découvrir l'ergonomie pensée pour <br className="hidden md:block" /> 
            chaque utilisateur, du gestionnaire au parent d'élève.
          </p>
        </div>
      </section>

      {/* Windows Experience Section */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="space-y-4 animate-fade-in-right">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-secondary rounded-2xl text-primary shadow-sm">
                  <Monitor size={32} />
                </div>
                <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">Version Windows Desktop</h2>
              </div>
              <p className="text-muted-foreground max-w-2xl text-lg font-body leading-relaxed">
                Une interface multi-fenêtres puissante pour une productivité administrative inégalée. 
                Gérez des milliers d'élèves avec la fluidité d'une application native.
              </p>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <Button size="lg" className="rounded-xl flex-1 md:flex-none h-14 font-bold shadow-lg transition-transform hover:scale-105">
                <Download size={20} className="mr-2" /> Télécharger
              </Button>
            </div>
          </div>

          {/* Desktop Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 group relative overflow-hidden rounded-[2.5rem] border-[12px] border-secondary shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] animate-scale-in">
              <Image 
                src={winImg1?.imageUrl || "https://picsum.photos/seed/desktop1/1200/800"} 
                alt="Dashboard Windows" 
                width={1200}
                height={800}
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                data-ai-hint="software dashboard"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-10">
                <div className="text-white">
                  <h3 className="text-2xl font-bold font-headline">Tableau de Bord Central</h3>
                  <p className="text-white/80">Pilotez l'ensemble de votre école d'un seul coup d'œil.</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-8">
              <div className="group relative overflow-hidden rounded-[2rem] border-8 border-secondary shadow-xl animate-scale-in [animation-delay:200ms]">
                <Image 
                  src={winImg2?.imageUrl || "https://picsum.photos/seed/desktop2/1200/800"} 
                  alt="Finance Windows" 
                  width={600}
                  height={400}
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  data-ai-hint="finance screen"
                />
              </div>
              <div className="group relative overflow-hidden rounded-[2rem] border-8 border-secondary shadow-xl animate-scale-in [animation-delay:400ms]">
                <Image 
                  src={winImg3?.imageUrl || "https://picsum.photos/seed/desktop3/1200/800"} 
                  alt="Reporting Windows" 
                  width={600}
                  height={400}
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  data-ai-hint="data charts"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Experience Section */}
      <section className="py-24 px-6 bg-secondary/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-20 animate-fade-in">
            <div className="flex justify-center mb-6">
              <div className="p-5 bg-white rounded-[2rem] text-primary shadow-xl ring-8 ring-white/30">
                <Smartphone size={36} />
              </div>
            </div>
            <h2 className="text-3xl md:text-6xl font-headline font-bold text-primary tracking-tight">L'École Mobile Réinventée</h2>
            <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto font-body">
              Une application native fluide pour iOS et Android. <br className="hidden md:block" />
              Restez connecté à l'excellence, n'importe où, n'importe quand.
            </p>
          </div>

          {/* Mobile Gallery with Snap Scroll */}
          <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-8 md:gap-12 pb-12 px-4 md:px-0 snap-x snap-mandatory no-scrollbar scroll-smooth">
            {mobileScreens.map((item, i) => (
              <div 
                key={i} 
                className="flex-shrink-0 w-[85vw] md:w-full snap-center flex flex-col items-center gap-10 animate-scale-in" 
                style={{ animationDelay: `${i * 200}ms` }}
              >
                <div className="relative w-full max-w-[300px] aspect-[9/19] rounded-[3.5rem] overflow-hidden shadow-[0_48px_96px_-24px_rgba(0,0,0,0.3)] border-[14px] border-white group">
                  <Image 
                    src={item.img?.imageUrl || "https://picsum.photos/seed/mobile/400/800"} 
                    alt={item.title} 
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                    data-ai-hint="mobile app interface"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="text-center space-y-2 max-w-[280px]">
                  <h4 className="text-2xl font-bold text-primary font-headline">{item.title}</h4>
                  <p className="text-muted-foreground font-body leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-6 animate-fade-in [animation-delay:600ms]">
            <Button variant="outline" className="w-full sm:w-auto rounded-xl px-10 h-16 bg-white border-2 hover:bg-primary hover:text-white transition-all font-bold text-lg shadow-sm">
               App Store
            </Button>
            <Button variant="outline" className="w-full sm:w-auto rounded-xl px-10 h-16 bg-white border-2 hover:bg-primary hover:text-white transition-all font-bold text-lg shadow-sm">
               Google Play
            </Button>
          </div>
        </div>
      </section>

      {/* Modern Features Recap */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MousePointer2, title: "Expérience Intuitive", desc: "Une prise en main en moins de 15 minutes pour tout le personnel." },
              { icon: Layout, title: "Vue Centralisée", desc: "Basculez entre vos différents sites scolaires d'un seul compte." },
              { icon: Layers, title: "Multi-Plateforme", desc: "Travaillez sur PC, finissez sur mobile. La synchro est instantanée." },
              { icon: ShieldCheck, title: "Données Sécurisées", desc: "Hébergement certifié et sauvegardes automatiques quotidiennes." }
            ].map((feat, i) => (
              <Card key={i} className="p-10 border-none bg-secondary/50 rounded-[2.5rem] hover:bg-white hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-500 animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="bg-primary/5 p-4 rounded-2xl w-fit mb-8">
                  <feat.icon size={36} className="text-primary" />
                </div>
                <h4 className="text-xl font-bold text-primary mb-4 font-headline">{feat.title}</h4>
                <p className="text-muted-foreground leading-relaxed font-body">{feat.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impactful Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto bg-primary text-white rounded-[4rem] p-12 md:p-24 text-center shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 group-hover:bg-white/10 transition-colors duration-1000"></div>
          <h2 className="text-4xl md:text-7xl font-headline font-bold mb-8 relative z-10 tracking-tight">Prêt pour le Changement ?</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-16 text-xl relative z-10 font-body leading-relaxed">
            Ne vous contentez plus de gérer. Pilotez votre réussite scolaire avec 
            l'outil le plus puissant du marché.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
            <Button size="lg" variant="secondary" className="rounded-2xl px-14 h-20 text-xl font-bold hover:scale-105 transition-all shadow-2xl">
              Démarrer l'essai gratuit
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
