
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Lock, ShieldAlert, Database, History } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function SecurityPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full text-primary text-sm font-bold border border-primary/10 mb-8">
            <Lock size={16} />
            Infrastructure sécurisée
          </div>
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-12">Sécurité des Données</h1>
          
          <div className="space-y-12">
            <p className="text-xl text-muted-foreground font-body leading-relaxed">
              La sécurité est au cœur de KongoSchool Pro. Nous employons des mesures techniques et organisationnelles de pointe pour garantir l'intégrité et la confidentialité des données scolaires.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Chiffrement de bout en bout",
                  desc: "Toutes les données en transit sont protégées par le protocole HTTPS avec chiffrement TLS 1.3.",
                  icon: ShieldAlert
                },
                {
                  title: "Sauvegardes quotidiennes",
                  desc: "Nous effectuons des sauvegardes automatiques toutes les 24h sur des serveurs distants sécurisés.",
                  icon: History
                },
                {
                  title: "Stockage Redondant",
                  desc: "Vos données sont répliquées en temps réel pour prévenir toute perte en cas de panne matérielle.",
                  icon: Database
                },
                {
                  title: "Audit et Monitoring",
                  desc: "Nos systèmes sont surveillés 24h/24 pour détecter et bloquer toute tentative d'intrusion.",
                  icon: Lock
                }
              ].map((item, i) => (
                <Card key={i} className="p-8 border-none bg-secondary/30 rounded-3xl">
                  <div className="bg-white p-3 rounded-2xl w-fit mb-6 text-primary shadow-sm">
                    <item.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3 font-headline">{item.title}</h3>
                  <p className="text-muted-foreground font-body leading-relaxed">{item.desc}</p>
                </Card>
              ))}
            </div>

            <section className="bg-primary text-white p-10 rounded-[2.5rem] shadow-xl">
              <h2 className="text-2xl font-headline font-bold mb-6">Confiance et Transparence</h2>
              <p className="text-white/80 font-body leading-relaxed">
                En tant que partenaire technologique des écoles, nous nous engageons à ne jamais vendre ni partager les données des élèves à des tiers à des fins commerciales. Notre seul objectif est de fournir un outil de gestion performant et sûr.
              </p>
            </section>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
