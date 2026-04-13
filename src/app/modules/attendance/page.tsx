"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { UserCheck, Clock, Calendar, BarChart3, AlertCircle, Send } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AttendancePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 items-center mb-12 animate-fade-in">
            <div className="p-5 bg-primary rounded-3xl text-white shadow-xl shadow-primary/20">
              <UserCheck size={48} />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Module Présence</h1>
              <p className="text-muted-foreground text-lg max-w-2xl">Suivi rigoureux et temps réel de l'assiduité pour une meilleure discipline scolaire.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {[
              {
                title: "Pointage Quotidien",
                desc: "Interface ultra-rapide pour marquer les présences en quelques secondes par classe ou par groupe.",
                icon: UserCheck
              },
              {
                title: "Suivi Absences & Retards",
                desc: "Décompte automatique des minutes de retard et catégorisation des absences (maladie, voyage, etc.).",
                icon: Clock
              },
              {
                title: "Justifications Numériques",
                desc: "Gestion des certificats médicaux et mots d'excuse directement dans le dossier de l'élève.",
                icon: AlertCircle
              },
              {
                title: "Statistiques Avancées",
                desc: "Rapports détaillés de présence par élève, par classe ou par période pour identifier les tendances d'absentéisme.",
                icon: BarChart3
              },
              {
                title: "Calendrier Scolaire",
                desc: "Visualisation globale des événements et jours fériés impactant l'assiduité.",
                icon: Calendar
              },
              {
                title: "Alertes Parents",
                desc: "Notification instantanée aux tuteurs en cas d'absence non justifiée de l'enfant.",
                icon: Send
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

          <div className="bg-secondary/50 rounded-[3rem] p-12 text-center animate-fade-in border border-border/50">
            <h2 className="text-3xl font-headline font-bold text-primary mb-6">Améliorez la discipline et l'assiduité dès aujourd'hui</h2>
            <Button size="lg" className="rounded-full px-12 h-16 text-lg font-bold shadow-lg hover:scale-105 transition-all">Tester le module</Button>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}