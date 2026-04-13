
"use client";

import React from "react";
import { 
  Zap, 
  AlertCircle, 
  Eye, 
  Lock, 
  TrendingDown,
  CheckCircle
} from "lucide-react";

const benefits = [
  {
    title: "Gain de temps",
    description: "Fin des saisies manuelles redondantes. Génération instantanée des bulletins et calculs automatiques.",
    icon: Zap,
    color: "text-amber-500",
    bg: "bg-amber-50"
  },
  {
    title: "Réduction des erreurs",
    description: "Validation des saisies et calculs automatisés pour garantir une traçabilité parfaite.",
    icon: AlertCircle,
    color: "text-red-500",
    bg: "bg-red-50"
  },
  {
    title: "Transparence",
    description: "Parents informés en temps réel et accès aux résultats à distance pour un meilleur suivi.",
    icon: Eye,
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    title: "Sécurité des données",
    description: "Sauvegarde automatique et accès contrôlé par rôles pour protéger vos informations sensibles.",
    icon: Lock,
    color: "text-green-500",
    bg: "bg-green-50"
  },
  {
    title: "Économies",
    description: "Réduction massive des impressions papier et optimisation du temps administratif.",
    icon: TrendingDown,
    color: "text-purple-500",
    bg: "bg-purple-50"
  }
];

export function Benefits() {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-6">
              Pourquoi choisir <br />
              <span className="text-muted-foreground">KongoSchool Pro ?</span>
            </h2>
            <p className="text-lg text-muted-foreground font-body leading-relaxed mb-8">
              Plus qu'un logiciel, c'est un partenaire stratégique pour l'excellence académique 
              et administrative de votre établissement.
            </p>
            <div className="space-y-4">
              {[
                "Architecture flexible (Inscriptions vs Permanent)",
                "Approche multi-niveaux (Maternelle à Secondaire)",
                "Interface responsive Mobile & Desktop",
                "Exports PDF et rapports financiers complets"
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="text-success" size={20} />
                  <span className="font-medium text-primary">{point}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, i) => (
              <div 
                key={i} 
                className={`p-8 rounded-3xl bg-white border border-border/50 shadow-sm hover:shadow-md transition-shadow ${i === 0 ? "sm:col-span-2" : ""}`}
              >
                <div className={`${benefit.bg} ${benefit.color} p-3 rounded-2xl w-fit mb-4`}>
                  <benefit.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2 font-headline">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm font-body leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
