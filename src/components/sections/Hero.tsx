
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Monitor, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface Star {
  id: number;
  top: string;
  right: string;
  delay: string;
  duration: string;
  width: string;
}

export function Hero() {
  const heroImage = PlaceHolderImages?.find(img => img.id === "hero-school");
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    // Génération d'étoiles plus nombreuses et variées côté client
    const newStars = [...Array(12)].map((_, i) => ({
      id: i,
      top: `${Math.random() * 80}%`,
      right: `-${Math.random() * 30}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${2 + Math.random() * 4}s`,
      width: `${150 + Math.random() * 250}px`
    }));
    setStars(newStars);
  }, []);

  return (
    <section className="relative pt-24 md:pt-40 pb-12 md:pb-24 overflow-hidden hero-gradient">
      {/* Animation d'étoiles filantes intensifiée */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute bg-gradient-to-l from-primary/60 via-primary/20 to-transparent h-[2px] animate-shooting-star"
            style={{
              top: star.top,
              right: star.right,
              width: star.width,
              animationDelay: star.delay,
              animationDuration: star.duration
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="space-y-6 md:space-y-10 animate-fade-in-right text-center lg:text-left relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-primary text-xs md:text-sm font-semibold border border-primary/10 animate-fade-in [animation-delay:200ms] shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Maternelle • Primaire • Secondaire
          </div>
          
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-headline font-bold leading-[1.05] text-primary animate-fade-in [animation-delay:400ms]">
            Digitalisez Votre <br />
            <span className="text-muted-foreground">Établissement.</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed font-body animate-fade-in [animation-delay:600ms]">
            KongoSchool Pro : La gestion scolaire réinventée pour l'excellence. 
            Une vision 360° sur vos élèves, vos finances et votre pédagogie.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-6 animate-fade-in [animation-delay:800ms] justify-center lg:justify-start">
            <Button size="lg" className="rounded-full px-10 h-16 md:h-20 text-lg md:text-xl group transition-all hover:scale-105 active:scale-95 shadow-xl">
              Commencer maintenant <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-10 h-16 md:h-20 text-lg md:text-xl hover:bg-secondary transition-all border-2">
              Voir la démo
            </Button>
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 md:gap-x-10 gap-y-4 pt-6 animate-fade-in [animation-delay:1000ms]">
            <div className="flex items-center gap-2 text-primary font-bold text-sm md:text-lg hover:text-accent transition-colors group">
              <Monitor size={20} className="text-muted-foreground group-hover:scale-110 transition-transform" />
              <span>Web & Desktop</span>
            </div>
            <div className="flex items-center gap-2 text-primary font-bold text-sm md:text-lg hover:text-accent transition-colors group">
              <Smartphone size={20} className="text-muted-foreground group-hover:scale-110 transition-transform" />
              <span>iOS & Android</span>
            </div>
            <div className="flex items-center gap-2 text-primary font-bold text-sm md:text-lg hover:text-accent transition-colors group">
              <CheckCircle2 size={20} className="text-success group-hover:scale-110 transition-transform" />
              <span>Bulletins PDF</span>
            </div>
          </div>
        </div>

        <div className="relative animate-scale-in [animation-delay:400ms] mt-10 lg:mt-0">
          <div className="relative z-10 rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.15)] border-4 md:border-[12px] border-white animate-float">
            <Image 
              src={heroImage?.imageUrl || "/image1.jpg"} 
              alt={heroImage?.description || "KongoSchool Pro"}
              width={1200}
              height={800}
              data-ai-hint="modern school"
              className="object-cover transition-transform duration-1000 hover:scale-105"
              priority
            />
            {/* Blinking Mention */}
            <div className="absolute bottom-6 md:bottom-12 left-0 right-0 z-20 flex justify-center px-4">
              <div className="bg-primary/95 backdrop-blur-lg text-white px-6 md:px-12 py-3 md:py-5 rounded-full text-xs sm:text-base md:text-2xl font-bold shadow-2xl border border-white/20 animate-blink-text text-center whitespace-nowrap ring-4 ring-white/10">
                Souriez, vous avez KongoSchool Pro
              </div>
            </div>
          </div>
          
          <div className="absolute -top-10 -right-10 w-32 md:w-48 h-32 md:h-48 bg-primary/20 rounded-full blur-[80px] -z-10 animate-pulse"></div>
          <div className="absolute -bottom-16 -left-16 w-48 md:w-64 h-48 md:h-64 bg-primary/10 rounded-full blur-[100px] -z-10 animate-pulse [animation-delay:1s]"></div>
        </div>
      </div>
    </section>
  );
}
