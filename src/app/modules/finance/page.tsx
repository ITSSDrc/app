"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Wallet, Receipt, TrendingUp, History, Landmark, FileCheck, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function FinancePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 items-center mb-12 animate-fade-in">
            <div className="p-5 bg-primary rounded-3xl text-white shadow-xl shadow-primary/20">
              <Wallet size={48} />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Module Financier</h1>
              <p className="text-muted-foreground text-lg max-w-2xl">Gestion saine, transparente et automatisée de la trésorerie de votre établissement.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {[
              {
                title: "Frais Annuels & Scolarité",
                desc: "Configuration complète des frais par niveau, option et type d'élève (nouveau vs ancien).",
                icon: Landmark
              },
              {
                title: "Mensualisation Flexible",
                desc: "Échéanciers de paiement personnalisés pour faciliter la vie des parents et le suivi comptable.",
                icon: History
              },
              {
                title: "Suivi des Encaissements",
                desc: "Traçabilité totale des paiements effectués par banque, mobile money ou espèces.",
                icon: TrendingUp
              },
              {
                title: "Reçus & Factures",
                desc: "Édition instantanée de reçus professionnels et factures détaillées pour chaque transaction.",
                icon: Receipt
              },
              {
                title: "Journal de Caisse",
                desc: "Vision claire des flux financiers quotidiens avec réconciliation automatique.",
                icon: FileCheck
              },
              {
                title: "Gestion des Dettes",
                desc: "Identification automatique des retards de paiement et relances intelligentes.",
                icon: ShieldCheck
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

          <div className="bg-primary text-white rounded-[3rem] p-12 text-center animate-fade-in shadow-2xl relative overflow-hidden">
             <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
            <h2 className="text-3xl font-headline font-bold mb-6 relative z-10">Zéro erreur dans vos comptes financiers</h2>
            <p className="text-white/80 max-w-xl mx-auto mb-8 text-lg font-body relative z-10">Optimisez votre recouvrement et sécurisez vos recettes avec notre solution de gestion financière intégrée.</p>
            <Button size="lg" variant="secondary" className="rounded-full px-12 h-16 text-lg font-bold hover:scale-105 transition-transform relative z-10">Optimiser mes finances</Button>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}