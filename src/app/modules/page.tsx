
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { 
  GraduationCap, 
  UserCheck, 
  Wallet, 
  MessageSquare, 
  ShieldAlert,
  ArrowRight,
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const modulesList = [
  {
    id: "scolaire",
    title: "Module Scolaire",
    href: "/modules/scolaire",
    description: "Le cœur de votre établissement. Gestion des niveaux, des matières et génération automatique des bulletins PDF.",
    features: ["Coefficients personnalisables", "Calcul automatique des rangs", "Bulletins PDF haute qualité"],
    icon: GraduationCap,
    imageId: "grades",
    color: "bg-blue-500"
  },
  {
    id: "attendance",
    title: "Module Présence",
    href: "/modules/attendance",
    description: "Suivi rigoureux de l'assiduité. Pointage rapide et notifications instantanées aux parents en cas d'absence.",
    features: ["Pointage QR code / Liste", "Statistiques mensuelles", "Alertes SMS/Push parents"],
    icon: UserCheck,
    imageId: "scheduling",
    color: "bg-emerald-500"
  },
  {
    id: "finance",
    title: "Module Financier",
    href: "/modules/finance",
    description: "Une gestion de trésorerie transparente. Suivi des frais scolaires, relances de dettes et reçus professionnels.",
    features: ["Paiements Mobile Money", "Journal de caisse quotidien", "Gestion des bourses"],
    icon: Wallet,
    imageId: "communication",
    color: "bg-amber-500"
  },
  {
    id: "communication",
    title: "Module Communication",
    href: "/modules/communication",
    description: "Rapprochez l'école des familles. Messagerie sécurisée, annonces officielles et calendrier partagé.",
    features: ["Messagerie direction-parents", "Espace tuteur dédié", "Annonces push mobiles"],
    icon: MessageSquare,
    imageId: "communication",
    color: "bg-purple-500"
  },
  {
    id: "discipline",
    title: "Module Discipline",
    href: "/modules/discipline",
    description: "Encadrez avec bienveillance. Registre des incidents, suivi des sanctions et mérites pour un climat sain.",
    features: ["Historique comportemental", "Rapports disciplinaires", "Suivi des retards"],
    icon: ShieldAlert,
    imageId: "student-management",
    color: "bg-rose-500"
  }
];

export default function ModulesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 hero-gradient overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-primary text-sm font-bold border border-primary/10 animate-fade-in shadow-sm">
            <Sparkles size={16} className="text-amber-500" />
            L'Écosystème Scolaire Complet
          </div>
          <h1 className="text-4xl md:text-7xl font-headline font-bold text-primary animate-fade-in [animation-delay:200ms]">
            Nos <span className="text-muted-foreground">Modules</span> Intelligents
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-body animate-fade-in [animation-delay:400ms]">
            Chaque fonctionnalité a été pensée pour répondre aux défis réels des établissements d'excellence. 
            Découvrez comment KongoSchool Pro transforme votre quotidien.
          </p>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-32">
            {modulesList.map((mod, i) => (
              <div 
                key={mod.id} 
                className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center animate-fade-in`}
                style={{ animationDelay: `${i * 150}ms` }}
              >
                {/* Visual Preview */}
                <div className="flex-1 w-full relative">
                  <div className="relative aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-secondary group">
                    <Image 
                      src={PlaceHolderImages.find(img => img.id === mod.imageId)?.imageUrl || "/image1.jpg"}
                      alt={mod.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  </div>
                  {/* Decorative Elements */}
                  <div className={`absolute -top-6 -left-6 w-24 h-24 ${mod.color} opacity-10 rounded-full blur-2xl -z-10`}></div>
                  <div className={`absolute -bottom-6 -right-6 w-32 h-32 ${mod.color} opacity-10 rounded-full blur-3xl -z-10`}></div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-8">
                  <div className="flex items-center gap-4">
                    <div className={`p-4 ${mod.color} rounded-2xl text-white shadow-lg`}>
                      <mod.icon size={32} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">{mod.title}</h2>
                  </div>
                  
                  <p className="text-xl text-muted-foreground font-body leading-relaxed">
                    {mod.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    {mod.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-primary font-medium">
                        <CheckCircle2 size={20} className="text-success" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6">
                    <Link href={mod.href}>
                      <Button size="lg" className="rounded-xl px-10 h-14 font-bold group shadow-lg">
                        Découvrir en détails <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-secondary/30">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">Prêt pour la Transformation ?</h2>
          <p className="text-xl text-muted-foreground font-body max-w-2xl mx-auto">
            Tous nos modules sont interconnectés pour vous offrir une vue d'ensemble sans précédent sur votre établissement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="rounded-full px-12 h-16 text-lg font-bold shadow-xl">Demander une démo</Button>
            <Button size="lg" variant="outline" className="rounded-full px-12 h-16 text-lg font-bold bg-white">Voir les prix</Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
