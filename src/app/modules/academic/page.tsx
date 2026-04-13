
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GraduationCap, BookOpen, Calculator, FileText, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AcademicPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center mb-12 animate-fade-in">
            <div className="p-4 bg-primary rounded-2xl text-white">
              <GraduationCap size={40} />
            </div>
            <div>
              <h1 className="text-4xl font-headline font-bold text-primary">Module Académique</h1>
              <p className="text-muted-foreground text-lg">Excellence pédagogique et gestion des parcours scolaires.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {[
              {
                title: "Multi-Niveaux",
                desc: "Gestion spécifique de la Maternelle (appréciations), du Primaire et du Secondaire (options Bio-Chimie, Math, etc.).",
                icon: GraduationCap
              },
              {
                title: "Matières & Coeffs",
                desc: "Configuration flexible des matières par classe et gestion automatique des coefficients.",
                icon: BookOpen
              },
              {
                title: "Saisie des Notes",
                desc: "Interface simplifiée pour la saisie des points P1, P2 et des examens.",
                icon: CheckCircle2
              },
              {
                title: "Calculs Automatiques",
                desc: "Calcul instantané des moyennes, pourcentages et rangs des élèves.",
                icon: Calculator
              },
              {
                title: "Bulletins PDF",
                desc: "Génération automatique de bulletins périodiques, trimestriels et annuels de haute qualité.",
                icon: FileText
              }
            ].map((item, i) => (
              <Card key={i} className="p-8 hover:shadow-xl transition-all duration-300 border-border/50 animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                <item.icon className="text-primary mb-4" size={32} />
                <h3 className="text-xl font-bold text-primary mb-3 font-headline">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>

          <div className="bg-secondary/50 rounded-[3rem] p-12 text-center animate-fade-in">
            <h2 className="text-3xl font-headline font-bold text-primary mb-6">Prêt à transformer votre gestion académique ?</h2>
            <Button size="lg" className="rounded-full px-10 h-14 text-lg">Demander une démo</Button>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
