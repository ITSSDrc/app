
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  GraduationCap, 
  UserCheck, 
  Wallet, 
  MessageSquare, 
  ShieldAlert,
  ChevronRight,
  FileText,
  PieChart,
  Calendar
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const modules = [
  {
    id: "academic",
    title: "Module Académique",
    description: "Gestion complète des niveaux (Maternelle, Primaire, Secondaire), saisie des notes et génération automatique de bulletins PDF.",
    features: ["Configuration des matières", "Calcul de moyennes", "Gestion des options (Bio-Chimie, etc.)"],
    icon: GraduationCap,
    imageId: "grades",
  },
  {
    id: "attendance",
    title: "Module Présence",
    description: "Pointage quotidien, suivi des retards et statistiques de présence par classe ou par période.",
    features: ["Justification des absences", "Alertes parents", "Statistiques temps réel"],
    icon: UserCheck,
    imageId: "scheduling",
  },
  {
    id: "finance",
    title: "Module Financier",
    description: "Suivi rigoureux des encaissements, gestion des dettes et édition instantanée des reçus et du journal de caisse.",
    features: ["Mensualisation des frais", "Suivi des impayés", "Journal de caisse"],
    icon: Wallet,
    imageId: "communication",
  },
  {
    id: "communication",
    title: "Communication",
    description: "Messagerie interne, annonces publiques et notifications en temps réel pour une transparence totale.",
    features: ["Annonces publiques", "Messagerie interne", "Notifications mobiles"],
    icon: MessageSquare,
    imageId: "communication",
  },
  {
    id: "discipline",
    title: "Module Discipline",
    description: "Enregistrement des incidents et suivi des sanctions avec communication automatique aux parents.",
    features: ["Suivi comportemental", "Historique sanctions", "Rapports disciplinaires"],
    icon: ShieldAlert,
    imageId: "student-management",
  }
];

export function Modules() {
  const [activeModule, setActiveModule] = useState(modules[0]);

  return (
    <section id="modules" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">
            Une Solution <span className="text-muted-foreground">360°</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body text-lg">
            KongoSchool Pro couvre chaque aspect de votre établissement avec des modules 
            interconnectés et intelligents.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {modules.map((mod) => (
              <div 
                key={mod.id}
                onClick={() => setActiveModule(mod)}
                className={`group cursor-pointer p-6 rounded-2xl transition-all duration-300 border ${
                  activeModule.id === mod.id 
                    ? "bg-primary text-white border-primary shadow-lg scale-[1.02]" 
                    : "bg-secondary/50 text-foreground border-transparent hover:border-border hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-5">
                  <div className={`p-3 rounded-xl transition-colors ${
                    activeModule.id === mod.id ? "bg-white/20 text-white" : "bg-white text-primary shadow-sm"
                  }`}>
                    <mod.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-headline font-bold text-lg">{mod.title}</h3>
                    <p className={`text-sm mt-1 line-clamp-1 ${
                      activeModule.id === mod.id ? "text-white/80" : "text-muted-foreground"
                    }`}>
                      {mod.description}
                    </p>
                  </div>
                  <ChevronRight size={20} className={`transition-transform ${
                    activeModule.id === mod.id ? "translate-x-1" : "opacity-0 group-hover:opacity-100"
                  }`} />
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 sticky top-32">
            <Card className="overflow-hidden border-none shadow-2xl rounded-3xl bg-secondary">
              <div className="relative h-64 md:h-80">
                <Image 
                  src={PlaceHolderImages?.find(img => img.id === activeModule.imageId)?.imageUrl || "https://picsum.photos/seed/kongo2/600/400"}
                  alt={activeModule.title}
                  fill
                  className="object-cover animate-fade-in"
                  key={activeModule.id}
                  data-ai-hint="software dashboard"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 text-white">
                   <h4 className="text-3xl font-headline font-bold">{activeModule.title}</h4>
                </div>
              </div>
              <div className="p-10 bg-white">
                <p className="text-lg text-muted-foreground leading-relaxed font-body mb-8">
                  {activeModule.description}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeModule.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-primary font-medium">
                      <div className="h-2 w-2 bg-primary rounded-full"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
