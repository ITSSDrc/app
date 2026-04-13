
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ShieldAlert, FileWarning, History, Send, ClipboardList } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function DisciplinePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center mb-12 animate-fade-in">
            <div className="p-4 bg-primary rounded-2xl text-white">
              <ShieldAlert size={40} />
            </div>
            <div>
              <h1 className="text-4xl font-headline font-bold text-primary">Module Discipline</h1>
              <p className="text-muted-foreground text-lg">Suivi comportemental et encadrement des élèves.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {[
              {
                title: "Registre des Incidents",
                desc: "Enregistrement précis de tout comportement hors-norme avec détails et témoins.",
                icon: FileWarning
              },
              {
                title: "Suivi des Sanctions",
                desc: "Gestion de l'échelle des sanctions (avertissement, blâme, exclusion) et de leur exécution.",
                icon: ClipboardList
              },
              {
                title: "Historique Disciplinaire",
                desc: "Parcours complet de conduite de l'élève sur toute son année scolaire.",
                icon: History
              },
              {
                title: "Information Parents",
                desc: "Notification automatique aux tuteurs légaux lors d'un incident majeur.",
                icon: Send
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
            <h2 className="text-3xl font-headline font-bold text-primary mb-6">Favorisez un climat scolaire sain</h2>
            <Button size="lg" className="rounded-full px-10 h-14 text-lg">En savoir plus</Button>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
