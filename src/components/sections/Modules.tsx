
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
    id: "scolaire",
    title: "Module Scolaire",
    href: "/modules/scolaire",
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
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-10 md:mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">
            Une Solution <span className="text-muted-foreground">360°</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body text-base md:text-lg">
            KongoSchool Pro couvre chaque aspect de votre établissement avec des modules 
            interconnectés et intelligents.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3 md:gap-4 animate-fade-in-right">
            {modules.map((mod, index) => (
              <Link 
                key={mod.id}
                href={mod.href}
                onMouseEnter={() => setActiveModule(mod)}
                onClick={(e) => {
                  // Sur mobile, on veut que le clic mette d'abord à jour l'aperçu si ce n'est pas déjà le module actif
                  if (activeModule.id !== mod.id && window.innerWidth < 1024) {
                    e.preventDefault();
                    setActiveModule(mod);
                  }
                }}
                className={`group block p-4 md:p-6 rounded-2xl transition-all duration-500 border animate-fade-in ${
                  activeModule.id === mod.id 
                    ? "bg-primary text-white border-primary shadow-lg lg:scale-[1.05] ring-4 ring-primary/10" 
                    : "bg-secondary/50 text-foreground border-transparent hover:border-border hover:bg-white hover:scale-[1.02]"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-4 md:gap-5">
                  <div className={`p-2.5 md:p-3 rounded-xl transition-colors duration-300 ${
                    activeModule.id === mod.id ? "bg-white/20 text-white" : "bg-white text-primary shadow-sm"
                  }`}>
                    <mod.icon size={20} className={`md:w-6 md:h-6 ${activeModule.id === mod.id ? "animate-in zoom-in-50 duration-300" : ""}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-headline font-bold text-base md:text-lg">{mod.title}</h3>
                    <p className={`text-xs md:text-sm mt-0.5 line-clamp-1 transition-opacity duration-300 ${
                      activeModule.id === mod.id ? "text-white/80" : "text-muted-foreground"
                    }`}>
                      {mod.description}
                    </p>
                  </div>
                  <ChevronRight size={18} className={`transition-all duration-300 hidden sm:block ${
                    activeModule.id === mod.id ? "translate-x-1 opacity-100" : "opacity-0 group-hover:opacity-100 group-hover:translate-x-1"
                  }`} />
                </div>
              </Link>
            ))}
          </div>

          <div className="lg:col-span-7 sticky top-24 md:top-32 animate-scale-in">
            <Card className="overflow-hidden border-none shadow-xl md:shadow-2xl rounded-[1.5rem] md:rounded-[2rem] bg-secondary group transition-all duration-500">
              <div className="relative h-48 md:h-80 overflow-hidden">
                <Image 
                  src={PlaceHolderImages?.find(img => img.id === activeModule.imageId)?.imageUrl || "https://picsum.photos/seed/kongo2/600/400"}
                  alt={activeModule.title}
                  fill
                  className="object-cover transition-all duration-1000 group-hover:scale-110"
                  key={activeModule.id}
                  data-ai-hint="software dashboard"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
                <div className="absolute bottom-4 md:bottom-8 left-4 md:left-8 right-4 md:right-8 text-white transition-transform duration-500 transform group-hover:-translate-y-2">
                   <h4 className="text-xl md:text-3xl font-headline font-bold animate-in slide-in-from-bottom-4 duration-500">{activeModule.title}</h4>
                </div>
              </div>
              <div className="p-6 md:p-10 bg-white">
                <p className="text-sm md:text-lg text-muted-foreground leading-relaxed font-body mb-6 md:mb-8 animate-in fade-in duration-700">
                  {activeModule.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
                  {activeModule.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-primary font-medium group/feat text-xs md:text-base animate-in slide-in-from-left-4" style={{ animationDelay: `${idx * 100}ms` }}>
                      <div className="h-1.5 w-1.5 md:h-2 md:w-2 bg-primary rounded-full group-hover/feat:scale-150 transition-transform duration-300"></div>
                      <span className="group-hover/feat:translate-x-1 transition-transform duration-300">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link href={activeModule.href}>
                  <Button className="w-full h-12 rounded-xl group hover:bg-primary hover:text-white transition-all" variant="outline">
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
