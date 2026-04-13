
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
import { useLanguage } from "@/context/language-context";

export function Modules() {
  const { t } = useLanguage();
  
  const modulesData = [
    {
      id: "scolaire",
      title: t.modules.items.scolaire.title,
      href: "/modules/scolaire",
      description: t.modules.items.scolaire.desc,
      features: t.modules.items.scolaire.feat,
      icon: GraduationCap,
      imageId: "grades",
    },
    {
      id: "attendance",
      title: t.modules.items.attendance.title,
      href: "/modules/attendance",
      description: t.modules.items.attendance.desc,
      features: t.modules.items.attendance.feat,
      icon: UserCheck,
      imageId: "scheduling",
    },
    {
      id: "finance",
      title: t.modules.items.finance.title,
      href: "/modules/finance",
      description: t.modules.items.finance.desc,
      features: t.modules.items.finance.feat,
      icon: Wallet,
      imageId: "communication",
    },
    {
      id: "communication",
      title: t.modules.items.communication.title,
      href: "/modules/communication",
      description: t.modules.items.communication.desc,
      features: t.modules.items.communication.feat,
      icon: MessageSquare,
      imageId: "communication",
    },
    {
      id: "discipline",
      title: t.modules.items.discipline.title,
      href: "/modules/discipline",
      description: t.modules.items.discipline.desc,
      features: t.modules.items.discipline.feat,
      icon: ShieldAlert,
      imageId: "student-management",
    }
  ];

  const [activeModule, setActiveModule] = useState(modulesData[0]);

  // Sync state if activeModule title changes due to language switch
  const currentActive = modulesData.find(m => m.id === activeModule.id) || modulesData[0];

  return (
    <section id="modules" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-10 md:mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">
            {t.modules.title} <span className="text-muted-foreground">{t.modules.titleAlt}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body text-base md:text-lg">
            {t.modules.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3 md:gap-4 animate-fade-in-right">
            {modulesData.map((mod, index) => (
              <div 
                key={mod.id}
                onMouseEnter={() => setActiveModule(mod)}
                onClick={() => setActiveModule(mod)}
                className={`group block p-4 md:p-6 rounded-2xl cursor-pointer transition-all duration-500 border animate-fade-in ${
                  activeModule.id === mod.id 
                    ? "bg-primary text-white border-primary shadow-lg lg:scale-[1.05] ring-4 ring-primary/10" 
                    : "bg-secondary/50 text-foreground border-transparent hover:border-border hover:bg-white hover:scale-[1.02]"
                }`}
              >
                <div className="flex items-center gap-4 md:gap-5">
                  <div className={`p-2.5 md:p-3 rounded-xl ${
                    activeModule.id === mod.id ? "bg-white/20 text-white" : "bg-white text-primary shadow-sm"
                  }`}>
                    <mod.icon size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-headline font-bold text-base md:text-lg">{mod.title}</h3>
                  </div>
                  <ChevronRight size={18} className={`transition-all duration-300 ${
                    activeModule.id === mod.id ? "translate-x-1 opacity-100" : "opacity-0"
                  }`} />
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 sticky top-24 md:top-32 animate-scale-in">
            <Card className="overflow-hidden border-none shadow-xl rounded-[2rem] bg-secondary group">
              <div className="relative h-48 md:h-80 overflow-hidden">
                <Image 
                  src={PlaceHolderImages?.find(img => img.id === currentActive.imageId)?.imageUrl || "/image1.jpg"}
                  alt={currentActive.title}
                  fill
                  className="object-cover transition-all duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
                <div className="absolute bottom-4 md:bottom-8 left-4 md:left-8 text-white">
                   <h4 className="text-xl md:text-3xl font-headline font-bold">{currentActive.title}</h4>
                </div>
              </div>
              <div className="p-6 md:p-10 bg-white">
                <p className="text-sm md:text-lg text-muted-foreground leading-relaxed font-body mb-6 md:mb-8">
                  {currentActive.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
                  {currentActive.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-primary font-medium text-xs md:text-base">
                      <div className="h-1.5 w-1.5 md:h-2 md:w-2 bg-primary rounded-full"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <Link href={currentActive.href}>
                  <Button className="w-full h-12 rounded-xl group" variant="outline">
                    {t.modules.explore} <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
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
