"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MessageSquare, Bell, Megaphone, Smartphone, UserGroup, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CommunicationPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 items-center mb-12 animate-fade-in">
            <div className="p-5 bg-primary rounded-3xl text-white shadow-xl shadow-primary/20">
              <MessageSquare size={48} />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Module Communication</h1>
              <p className="text-muted-foreground text-lg max-w-2xl">Renforcez le lien école-parents pour un accompagnement scolaire réussi.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {[
              {
                title: "Annonces Publiques",
                desc: "Diffusez des communiqués officiels, menus de cantine ou événements à toute l'école en un clic.",
                icon: Megaphone
              },
              {
                title: "Messagerie Interne",
                desc: "Échanges sécurisés et structurés entre la direction, les enseignants et les parents d'élèves.",
                icon: MessageSquare
              },
              {
                title: "Alertes Temps Réel",
                desc: "Notifications push et SMS pour les urgences, rappels de réunions ou résultats importants.",
                icon: Bell
              },
              {
                title: "Espace Parents Dédié",
                desc: "Un portail complet où chaque parent suit l'évolution, les notes et les paiements de son enfant.",
                icon: UserGroup
              },
              {
                title: "Application Mobile",
                desc: "Restez connecté partout avec nos applications natives fluides sur iOS et Android.",
                icon: Smartphone
              },
              {
                title: "Sécurité & Confidentialité",
                desc: "Accès contrôlé par rôles pour garantir que seules les personnes autorisées voient les données.",
                icon: Shield
              }
            ].map((item, i) => (
              <Card key={i} className="p-8 hover:shadow-xl transition-all duration-300 border-border/50 group animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="bg-secondary p-4 rounded-2xl w-fit mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 font-headline">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-body">{item.desc}</p>
              </Card>
            ))}
          </div>

          <div className="bg-secondary/50 rounded-[3rem] p-12 text-center animate-fade-in border border-border/50">
            <h2 className="text-3xl font-headline font-bold text-primary mb-6">Une école connectée pour des parents rassurés</h2>
            <Button size="lg" className="rounded-full px-12 h-16 text-lg font-bold shadow-lg hover:scale-105 transition-all">Découvrir le portail parents</Button>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}