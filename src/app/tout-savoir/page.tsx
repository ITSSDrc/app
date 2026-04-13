
"use client";

import React from "react";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Monitor, Smartphone, CheckCircle2, ShieldCheck, Zap, Download, Layout, Layers, MousePointer2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ToutSavoirPage() {
  const winImg1 = PlaceHolderImages.find(img => img.id === "windows-screenshot");
  const winImg2 = PlaceHolderImages.find(img => img.id === "windows-screenshot-2");
  const winImg3 = PlaceHolderImages.find(img => img.id === "windows-screenshot-3");
  
  const mobImg1 = PlaceHolderImages.find(img => img.id === "mobile-screenshot-1");
  const mobImg2 = PlaceHolderImages.find(img => img.id === "mobile-screenshot-2");
  const mobImg3 = PlaceHolderImages.find(img => img.id === "mobile-screenshot-3");

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 md:pt-40 pb-12 md:pb-20 px-6 hero-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4 md:space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-xs md:text-sm font-semibold border border-primary/20 animate-fade-in shadow-sm">
            Exploration Visuelle
          </div>
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-headline font-bold text-primary animate-fade-in [animation-delay:200ms] leading-tight">
            Découvrez l'Interface <br className="hidden md:block" />
            <span className="text-muted-foreground">de Demain</span>
          </h1>
          <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto font-body animate-fade-in [animation-delay:400ms] leading-relaxed">
            Parcourez notre galerie de captures d'écran pour visualiser la puissance et la simplicité 
            de KongoSchool Pro sur tous vos supports préférés.
          </p>
        </div>
      </section>

      {/* Windows Gallery Section */}
      <section className="py-20 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div className="space-y-4 animate-fade-in-right">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary rounded-xl text-primary">
                  <Monitor size={28} />
                </div>
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Expérience Windows Desktop</h2>
              </div>
              <p className="text-muted-foreground max-w-xl text-lg">
                Une interface spacieuse conçue pour la productivité administrative. 
                Optimisée pour la gestion massive de données et l'édition de rapports complexes.
              </p>
            </div>
            <Button size="lg" className="rounded-full px-8 gap-2 h-14 shadow-lg animate-fade-in">
              <Download size={20} /> Installer sur Windows
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
            <div className="lg:col-span-8 group relative overflow-hidden rounded-[2rem] border-8 border-secondary shadow-2xl animate-scale-in">
              <Image 
                src={winImg1?.imageUrl || "https://picsum.photos/seed/desktop1/1200/800"} 
                alt="Tableau de bord principal" 
                width={1200}
                height={800}
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                data-ai-hint="software dashboard"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <p className="text-white font-bold text-xl">Vue globale de l'établissement</p>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-6 md:gap-8">
              <div className="group relative overflow-hidden rounded-[1.5rem] border-4 border-secondary shadow-xl animate-scale-in [animation-delay:200ms]">
                <Image 
                  src={winImg2?.imageUrl || "https://picsum.photos/seed/desktop2/1200/800"} 
                  alt="Gestion Financière" 
                  width={600}
                  height={400}
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  data-ai-hint="finance module"
                />
              </div>
              <div className="group relative overflow-hidden rounded-[1.5rem] border-4 border-secondary shadow-xl animate-scale-in [animation-delay:400ms]">
                <Image 
                  src={winImg3?.imageUrl || "https://picsum.photos/seed/desktop3/1200/800"} 
                  alt="Bulletins PDF" 
                  width={600}
                  height={400}
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  data-ai-hint="report editor"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Gallery Section */}
      <section className="py-24 px-6 bg-secondary/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16 animate-fade-in">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white rounded-2xl text-primary shadow-sm">
                <Smartphone size={32} />
              </div>
            </div>
            <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">Application iOS & Android</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              L'école dans votre poche. Une interface intuitive pour les enseignants 
              et un portail complet pour les parents, accessibles partout.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 px-4 md:px-0">
            {[
              { img: mobImg1, title: "Tableau de Bord", desc: "Suivi en temps réel" },
              { img: mobImg2, title: "Saisie des Notes", desc: "Rapidité & Mobilité" },
              { img: mobImg3, title: "Messagerie", desc: "Lien école-parents" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-8 animate-scale-in" style={{ animationDelay: `${i * 200}ms` }}>
                <div className="relative w-full max-w-[280px] aspect-[9/19] rounded-[3rem] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.2)] border-[12px] border-white group">
                  <Image 
                    src={item.img?.imageUrl || "https://picsum.photos/seed/mobile/400/800"} 
                    alt={item.title} 
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                    data-ai-hint="mobile ui"
                  />
                </div>
                <div className="text-center">
                  <h4 className="text-xl font-bold text-primary mb-1">{item.title}</h4>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 flex justify-center gap-4 animate-fade-in [animation-delay:600ms]">
            <Button variant="outline" className="rounded-full px-8 h-14 bg-white border-2 hover:bg-primary hover:text-white transition-all font-bold">
               App Store
            </Button>
            <Button variant="outline" className="rounded-full px-8 h-14 bg-white border-2 hover:bg-primary hover:text-white transition-all font-bold">
               Google Play
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MousePointer2, title: "Drag & Drop", desc: "Organisation intuitive des données par glisser-déposer." },
              { icon: Layout, title: "Multi-Vue", desc: "Basculez entre vues grille, liste ou calendrier instantanément." },
              { icon: Layers, title: "Synchronisation", desc: "Données à jour sur tous vos appareils en temps réel." },
              { icon: ShieldCheck, title: "Confidentialité", desc: "Chiffrement de bout en bout pour toutes les données sensibles." }
            ].map((feat, i) => (
              <Card key={i} className="p-8 border-none bg-secondary/50 rounded-[2rem] hover:bg-white hover:shadow-xl transition-all duration-300 animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <feat.icon size={32} className="text-primary mb-6" />
                <h4 className="text-lg font-bold text-primary mb-3 font-headline">{feat.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{feat.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-primary text-white rounded-[4rem] p-12 md:p-20 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <h2 className="text-3xl md:text-5xl font-headline font-bold mb-8 relative z-10">Convaincu par l'interface ?</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-12 text-lg relative z-10 font-body">
            Rejoignez les centaines d'écoles qui ont déjà transformé leur quotidien 
            grâce à l'ergonomie exceptionnelle de KongoSchool Pro.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
            <Button size="lg" variant="secondary" className="rounded-full px-12 h-16 text-lg font-bold hover:scale-105 transition-all shadow-xl">Demander une démo live</Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
