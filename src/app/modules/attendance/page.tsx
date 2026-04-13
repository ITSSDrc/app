
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { UserCheck, Clock, Calendar, BarChart3, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AttendancePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center mb-12 animate-fade-in">
            <div className="p-4 bg-primary rounded-2xl text-white">
              <UserCheck size={40} />
            </div>
            <div>
              <h1 className="text-4xl font-headline font-bold text-primary">Module Présence</h1>
              <p className="text-muted-foreground text-lg">Suivi rigoureux de l'assiduité des élèves.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {[
              {
                title: "Pointage Quotidien",
                desc: "Interface intuitive pour marquer les présences en quelques clics par classe.",
                icon: UserCheck
              },
              {
                title: "Retards & Absences",
                desc: "Suivi précis des minutes de retard et des types d'absences (justifiées ou non).",
                icon: Clock
              },
              {
                title: "Justifications",
                desc: "Système de dépôt de justificatifs pour régulariser les absences des élèves.",
                icon: AlertCircle
              },
              {
                title: "Statistiques Périodiques",
                desc: "Rapports détaillés de présence par élève, par classe ou par période.",
                icon: BarChart3
              }
            ].map((item, i) => (
              <Card key={i} className="p-8 hover:shadow-xl transition-all duration-300 border-border/50 animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                <item.icon className="text-primary mb-4" size={32} />
                <h3 className="text-xl font-bold text-primary mb-3 font-headline">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>

          <div className="bg-primary text-white rounded-[3rem] p-12 text-center animate-fade-in">
            <h2 className="text-3xl font-headline font-bold mb-6">Améliorez la discipline et l'assiduité</h2>
            <Button size="lg" variant="secondary" className="rounded-full px-10 h-14 text-lg">Tester le module</Button>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
