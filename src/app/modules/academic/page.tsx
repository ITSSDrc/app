"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GraduationCap, BookOpen, Calculator, FileText, CheckCircle2, Layers, Layout } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AcademicPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 items-center mb-12 animate-fade-in">
            <div className="p-5 bg-primary rounded-3xl text-white shadow-xl shadow-primary/20">
              <GraduationCap size={48} />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Module Académique</h1>
              <p className="text-muted-foreground text-lg max-w-2xl">L'excellence pédagogique au cœur de votre établissement, de la maternelle au secondaire.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {[
              {
                title: "Multi-Niveaux Intelligent",
                desc: "Gestion spécifique de la Maternelle (appréciations), du Primaire et du Secondaire (options Bio-Chimie, Math, etc.).",
                icon: Layers
              },
              {
                title: "Matières & Coeffs",
                desc: "Configuration flexible des matières par classe et gestion automatique des coefficients pour chaque option.",
                icon: BookOpen
              },
              {
                title: "Saisie des Notes",
                desc: "Interface simplifiée pour la saisie des points P1, P2 et des examens par les enseignants.",
                icon: CheckCircle2
              },
              {
                title: "Calculs Automatiques",
                desc: "Calcul instantané des moyennes, pourcentages et rangs des élèves sans risque d'erreur humaine.",
                icon: Calculator
              },
              {
                title: "Bulletins PDF Pro",
                desc: "Génération automatique de bulletins périodiques, trimestriels et annuels de haute qualité.",
                icon: FileText
              },
              {
                title: "Architecture Flexible",
                desc: "Séparation des informations permanentes des élèves et de leurs inscriptions annuelles.",
                icon: Layout
              }
            ].map((item, i) => (
              <Card key={i} className="p-8 hover:shadow-2xl transition-all duration-500 border-border/50 group animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="bg-secondary p-4 rounded-2xl w-fit mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 font-headline">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-body">{item.desc}</p>
              </Card>
            ))}
          </div>

          <div className="bg-primary text-white rounded-[3rem] p-12 text-center animate-fade-in shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-6 relative z-10">Prêt à transformer votre gestion académique ?</h2>
            <p className="text-white/80 max-w-2xl mx-auto mb-8 text-lg font-body relative z-10">Rejoignez les établissements d'excellence qui utilisent KongoSchool Pro pour automatiser leurs processus pédagogiques.</p>
            <Button size="lg" variant="secondary" className="rounded-full px-12 h-16 text-lg font-bold hover:scale-105 transition-transform relative z-10">Demander une démo</Button>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}