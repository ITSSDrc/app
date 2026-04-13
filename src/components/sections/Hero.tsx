
"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages?.find(img => img.id === "hero-school");

  return (
    <section className="relative pt-32 pb-20 overflow-hidden hero-gradient">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-primary text-sm font-semibold border border-border">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Nouveau: Module Finance Multi-devises
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline font-bold leading-[1.1] text-primary">
            L'Éducation, <br />
            <span className="text-muted-foreground">Réinventée.</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-lg leading-relaxed font-body">
            KongoSchool Pro est la plateforme de gestion scolaire la plus avancée du marché. 
            Gérez tout, de l'admission à la remise des diplômes, avec une fluidité inégalée.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="rounded-full px-8 h-14 text-lg">
              Commencer maintenant <ArrowRight className="ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg">
              Voir la démo
            </Button>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-4 pt-4">
            {["Multi-écoles", "Gestion Cloud", "Paiements Sécurisés"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-primary font-medium">
                <CheckCircle2 size={18} className="text-success" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
            <Image 
              src={heroImage?.imageUrl || "https://picsum.photos/seed/kongo1/1200/800"} 
              alt={heroImage?.description || "KongoSchool Pro"}
              width={1200}
              height={800}
              data-ai-hint="modern school"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary/5 rounded-full blur-3xl -z-10"></div>
          
          <div className="absolute -bottom-4 -right-4 md:right-10 glass-effect p-6 rounded-2xl shadow-xl z-20 border">
            <div className="flex items-center gap-4">
              <div className="bg-success/20 p-3 rounded-full text-success">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Taux de satisfaction</p>
                <p className="text-xl font-bold font-headline text-primary">98.5%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
