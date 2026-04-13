
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  GraduationCap, 
  UserCheck, 
  Wallet, 
  MessageSquare, 
  ShieldAlert,
  ChevronRight,
  ArrowRight
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const modules = [
  {
    id: "academic",
    title: "Module Académique",
    href: "/modules/academic",
    description: "Gestion complète des niveaux (Maternelle, Primaire, Secondaire), saisie des notes (P1, P2, Examen) et génération automatique de bulletins PDF.",
    features: ["Configuration matières/coefficients", "Calcul automatique moyennes", "Multi-niveaux (Mat, Pri, Sec)"],
    icon: GraduationCap,
    imageId: "grades",
  },
  {
    id: "attendance",
    title: "Module Présence",
    href: "/modules/attendance",
    description: "Pointage quotidien des élèves, suivi rigoureux des retards et statistiques de présence par classe ou par période.",
    features: ["Justification des absences", "Statistiques temps réel", "Alertes automatiques"],
    icon: UserCheck,
    imageId: "scheduling",
  },
  {
    id: "finance",
    title: "Module Financier",
    href: "/modules/finance",
    description: "Gestion des frais annuels et mensualisation. Suivi des encaissements, dettes et édition instantanée des reçus.",
    features: ["Mensualisation des paiements", "Journal de caisse", "Suivi des dettes"],
    icon: Wallet,
    imageId: "communication",
  },
  {
    id: "communication",
    title: "Communication",
    href: "/modules/communication",
    description: "Annonces publiques, messagerie interne et notifications en temps réel pour une transparence totale avec les parents.",
    features: ["Annonces publiques", "Messagerie interne", "Notifications push"],
    icon: MessageSquare,
    imageId: "communication",
  },
  {
    id: "discipline",
    title: "Module Discipline",
    href: "/modules/discipline",
    description: "Enregistrement des incidents et suivi des sanctions avec communication automatique aux parents.",
    features: ["Suivi comportemental", "Historique sanctions", "Rapports disciplinaires"],
    icon: ShieldAlert,
    imageId: "student-management",
  }
];

export function Modules() {
  const [activeModule, setActiveModule] = useState(modules[0]);

  return (
    <section id="modules" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">
            Une Solution <span className="text-muted-foreground">360°</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body text-lg">
            KongoSchool Pro couvre chaque aspect de votre établissement avec des modules 
            interconnectés et intelligents.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 grid grid-cols-1 gap-4 animate-fade-in-right">
            {modules.map((mod, index) => (
              <Link 
                key={mod.id}
                href={mod.href}
                onMouseEnter={() => setActiveModule(mod)}
                className={`group block p-6 rounded-2xl transition-all duration-300 border animate-fade-in ${
                  activeModule.id === mod.id 
                    ? "bg-primary text-white border-primary shadow-lg scale-[1.05]" 
                    : "bg-secondary/50 text-foreground border-transparent hover:border-border hover:bg-white hover:scale-[1.02]"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-5">
                  <div className={`p-3 rounded-xl transition-colors duration-300 ${
                    activeModule.id === mod.id ? "bg-white/20 text-white" : "bg-white text-primary shadow-sm"
                  }`}>
                    <mod.icon size={24} className={activeModule.id === mod.id ? "animate-pulse" : ""} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-headline font-bold text-lg">{mod.title}</h3>
                    <p className={`text-sm mt-1 line-clamp-1 transition-opacity duration-300 ${
                      activeModule.id === mod.id ? "text-white/80" : "text-muted-foreground"
                    }`}>
                      {mod.description}
                    </p>
                  </div>
                  <ChevronRight size={20} className={`transition-all duration-300 ${
                    activeModule.id === mod.id ? "translate-x-1 opacity-100" : "opacity-0 group-hover:opacity-100 group-hover:translate-x-1"
                  }`} />
                </div>
              </Link>
            ))}
          </div>

          <div className="lg:col-span-7 sticky top-32 animate-scale-in">
            <Card className="overflow-hidden border-none shadow-2xl rounded-3xl bg-secondary group">
              <div className="relative h-64 md:h-80 overflow-hidden">
                <Image 
                  src={PlaceHolderImages?.find(img => img.id === activeModule.imageId)?.imageUrl || "https://picsum.photos/seed/kongo2/600/400"}
                  alt={activeModule.title}
                  fill
                  className="object-cover transition-all duration-1000 group-hover:scale-110"
                  key={activeModule.id}
                  data-ai-hint="software dashboard"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 text-white transition-transform duration-500 transform group-hover:-translate-y-2">
                   <h4 className="text-3xl font-headline font-bold">{activeModule.title}</h4>
                </div>
              </div>
              <div className="p-10 bg-white">
                <p className="text-lg text-muted-foreground leading-relaxed font-body mb-8">
                  {activeModule.description}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {activeModule.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-primary font-medium group/feat">
                      <div className="h-2 w-2 bg-primary rounded-full group-hover/feat:scale-150 transition-transform duration-300"></div>
                      <span className="group-hover/feat:translate-x-1 transition-transform duration-300">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link href={activeModule.href}>
                  <Button className="w-full h-12 rounded-xl group" variant="outline">
                    Explorer le module <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
