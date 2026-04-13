
"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Monitor, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages?.find(img => img.id === "hero-school");

  return (
    <section className="relative pt-24 md:pt-32 pb-12 md:pb-20 overflow-hidden hero-gradient">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="space-y-6 md:space-y-8 animate-fade-in-right">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-primary text-xs md:text-sm font-semibold border border-border animate-fade-in [animation-delay:200ms]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Maternelle • Primaire • Secondaire
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold leading-[1.1] text-primary animate-fade-in [animation-delay:400ms]">
            Digitalisez Votre <br />
            <span className="text-muted-foreground">Établissement.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed font-body animate-fade-in [animation-delay:600ms]">
            KongoSchool Pro : La gestion scolaire réinventée pour l'excellence. 
            Une vision 360° sur vos élèves, vos finances et votre pédagogie.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-fade-in [animation-delay:800ms]">
            <Button size="lg" className="rounded-full px-8 h-14 text-base md:text-lg group transition-all hover:scale-105 active:scale-95">
              Commencer maintenant <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base md:text-lg hover:bg-secondary transition-all">
              Voir la démo
            </Button>
          </div>

          <div className="flex flex-wrap gap-x-6 md:gap-x-8 gap-y-4 pt-4 animate-fade-in [animation-delay:1000ms]">
            <div className="flex items-center gap-2 text-primary font-medium text-sm md:text-base hover:text-accent transition-colors">
              <Monitor size={16} className="text-muted-foreground md:w-[18px] md:h-[18px]" />
              <span>Web & Desktop</span>
            </div>
            <div className="flex items-center gap-2 text-primary font-medium text-sm md:text-base hover:text-accent transition-colors">
              <Smartphone size={16} className="text-muted-foreground md:w-[18px] md:h-[18px]" />
              <span>iOS & Android</span>
            </div>
            <div className="flex items-center gap-2 text-primary font-medium text-sm md:text-base hover:text-accent transition-colors">
              <CheckCircle2 size={16} className="text-success md:w-[18px] md:h-[18px]" />
              <span>Bulletins PDF</span>
            </div>
          </div>
        </div>

        <div className="relative animate-scale-in [animation-delay:400ms]">
          <div className="relative z-10 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-2xl border-4 md:border-8 border-white animate-float">
            <Image 
              src={heroImage?.imageUrl || "/image1.jpg"} 
              alt={heroImage?.description || "KongoSchool Pro"}
              width={1200}
              height={800}
              data-ai-hint="modern school"
              className="object-cover transition-transform duration-700 hover:scale-110"
              priority
            />
            {/* Blinking Mention */}
            <div className="absolute bottom-4 md:bottom-8 left-0 right-0 z-20 flex justify-center px-4">
              <div className="bg-primary/90 backdrop-blur-md text-white px-4 md:px-8 py-2 md:py-3 rounded-full text-xs sm:text-sm md:text-lg font-bold shadow-2xl border border-white/20 animate-blink-text text-center whitespace-nowrap">
                Souriez, vous avez KongoSchool Pro
              </div>
            </div>
          </div>
          
          <div className="absolute -top-6 -right-6 w-24 md:w-32 h-24 md:h-32 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-32 md:w-48 h-32 md:h-48 bg-primary/5 rounded-full blur-3xl -z-10 animate-pulse [animation-delay:1s]"></div>
        </div>
      </div>
    </section>
  );
}
