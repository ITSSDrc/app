
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Users, 
  Calendar, 
  GraduationCap, 
  MessageSquare, 
  Wallet, 
  BookOpen,
  ChevronRight
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const modules = [
  {
    id: "students",
    title: "Gestion des Élèves",
    description: "Dossiers complets, suivi comportemental et gestion des absences en temps réel.",
    icon: Users,
    imageId: "student-management",
    color: "bg-blue-50"
  },
  {
    id: "scheduling",
    title: "Emplois du Temps",
    description: "Générateur automatique d'horaires intelligent pour éviter les conflits de salles et de profs.",
    icon: Calendar,
    imageId: "scheduling",
    color: "bg-purple-50"
  },
  {
    id: "grades",
    title: "Notes & Bulletins",
    description: "Calcul automatisé des moyennes et impression de bulletins personnalisables en un clic.",
    icon: GraduationCap,
    imageId: "grades",
    color: "bg-green-50"
  },
  {
    id: "communication",
    title: "Communication",
    description: "Messagerie intégrée entre administration, enseignants, parents et élèves.",
    icon: MessageSquare,
    imageId: "communication",
    color: "bg-orange-50"
  },
  {
    id: "finance",
    title: "Comptabilité",
    description: "Gestion des frais de scolarité, facturation et suivi des paiements en ligne.",
    icon: Wallet,
    imageId: "communication",
    color: "bg-gray-50"
  },
  {
    id: "library",
    title: "Bibliothèque",
    description: "Catalogue numérique des ressources scolaires et gestion des emprunts simplifiée.",
    icon: BookOpen,
    imageId: "hero-school",
    color: "bg-teal-50"
  }
];

export function Modules() {
  const [activeModule, setActiveModule] = useState(modules[0]);

  return (
    <section id="modules" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">
            Des Modules <span className="text-muted-foreground">Puissants</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body text-lg">
            Chaque aspect de votre école est couvert par un module dédié, 
            conçu pour la performance et la simplicité.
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
              <div className="relative h-64 md:h-96">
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
                   <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold mb-3 uppercase tracking-wider">
                     Aperçu Interactif
                   </div>
                   <h4 className="text-3xl font-headline font-bold">{activeModule.title}</h4>
                </div>
              </div>
              <div className="p-10 bg-white">
                <p className="text-xl text-muted-foreground leading-relaxed font-body italic mb-6">
                  "{activeModule.description}"
                </p>
                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <p className="font-bold text-primary font-headline">Fonctionnalité clé</p>
                     <ul className="text-sm text-muted-foreground space-y-1">
                       <li className="flex items-center gap-2">✓ Automatisation totale</li>
                       <li className="flex items-center gap-2">✓ Interface Intuitive</li>
                     </ul>
                   </div>
                   <div className="space-y-2">
                     <p className="font-bold text-primary font-headline">Impact</p>
                     <ul className="text-sm text-muted-foreground space-y-1">
                       <li className="flex items-center gap-2">✓ -40% temps de gestion</li>
                       <li className="flex items-center gap-2">✓ Zéro erreur</li>
                     </ul>
                   </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
