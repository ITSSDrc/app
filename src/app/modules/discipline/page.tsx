
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ShieldAlert, FileWarning, History, Send, ClipboardList, UserCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function DisciplinePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 items-center mb-12 animate-fade-in">
            <div className="p-5 bg-primary rounded-3xl text-white shadow-xl shadow-primary/20">
              <ShieldAlert size={48} />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Module Discipline</h1>
              <p className="text-muted-foreground text-lg max-w-2xl">Encadrement bienveillant et suivi comportemental pour un climat scolaire apaisé.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {[
              {
                title: "Registre des Incidents",
                desc: "Enregistrement rapide et précis de tout comportement hors-norme avec horodatage et témoins.",
                icon: FileWarning
              },
              {
                title: "Gestion des Sanctions",
                desc: "Suivi de l'échelle des sanctions (avertissement, blâme, retenue, exclusion) et de leur exécution.",
                icon: ClipboardList
              },
              {
                title: "Parcours de Conduite",
                desc: "Historique complet du comportement de l'élève sur toute sa scolarité à l'établissement.",
                icon: History
              },
              {
                title: "Communication Immédiate",
                desc: "Envoi automatique d'un rapport disciplinaire aux parents dès qu'une sanction est validée.",
                icon: Send
              },
              {
                title: "Encouragements & Mérites",
                desc: "Valorisation des bons comportements pour stimuler une discipline positive chez les élèves.",
                icon: UserCheck
              }
            ].map((item, i) => (
              <Card key={i} className="p-8 hover:shadow-xl transition-all duration-300 border-border/50 group animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex gap-6 items-start">
                  <div className="bg-secondary p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <item.icon size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-2 font-headline">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed font-body">{item.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="bg-primary text-white rounded-[3rem] p-12 text-center animate-fade-in shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2"></div>
            <h2 className="text-3xl font-headline font-bold mb-6 relative z-10">Favorisez un climat d'apprentissage serein</h2>
            <p className="text-white/80 max-w-2xl mx-auto mb-8 text-lg font-body relative z-10">Une gestion disciplinaire transparente réduit les conflits et améliore les résultats scolaires.</p>
            <Button size="lg" variant="secondary" className="rounded-full px-12 h-16 text-lg font-bold hover:scale-105 transition-transform relative z-10">En savoir plus</Button>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
