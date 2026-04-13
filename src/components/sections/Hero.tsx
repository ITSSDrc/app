
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Monitor, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useLanguage } from "@/context/language-context";

interface Star {
  id: number;
  top: string;
  right: string;
  delay: string;
  duration: string;
  width: string;
}

export function Hero() {
  const { t } = useLanguage();
  const heroImage = PlaceHolderImages?.find(img => img.id === "hero-school");
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const newStars = [...Array(15)].map((_, i) => ({
      id: i,
      top: `${Math.random() * 90}%`,
      right: `-${Math.random() * 40}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${1.5 + Math.random() * 3}s`,
      width: `${200 + Math.random() * 400}px`
    }));
    setStars(newStars);
  }, []);

  return (
    <section className="relative pt-24 md:pt-40 pb-12 md:pb-24 overflow-hidden hero-gradient">
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute bg-gradient-to-l from-primary/80 via-primary/30 to-transparent h-[3px] animate-shooting-star"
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
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-primary text-xs md:text-sm font-semibold border border-primary/10 animate-fade-in shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            {t.hero.badge}
          </div>
          
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-headline font-bold leading-[1.05] text-primary animate-fade-in">
            {t.hero.title1} <br />
            <span className="text-muted-foreground">{t.hero.title2}</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed font-body animate-fade-in">
            {t.hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-6 animate-fade-in justify-center lg:justify-start">
            <Link href="/tout-savoir">
              <Button size="lg" className="rounded-full px-10 h-16 md:h-20 text-lg md:text-xl group shadow-xl animate-pulse-glow w-full sm:w-auto">
                {t.hero.ctaStart} <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="rounded-full px-10 h-16 md:h-20 text-lg md:text-xl hover:bg-secondary border-2">
              {t.hero.ctaDemo}
            </Button>
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 md:gap-x-10 gap-y-4 pt-6 animate-fade-in">
            <div className="flex items-center gap-2 text-primary font-bold text-sm md:text-lg">
              <Monitor size={20} className="text-muted-foreground" />
              <span>{t.hero.platforms.web}</span>
            </div>
            <div className="flex items-center gap-2 text-primary font-bold text-sm md:text-lg">
              <Smartphone size={20} className="text-muted-foreground" />
              <span>{t.hero.platforms.mobile}</span>
            </div>
            <div className="flex items-center gap-2 text-primary font-bold text-sm md:text-lg">
              <CheckCircle2 size={20} className="text-success" />
              <span>{t.hero.platforms.bulletins}</span>
            </div>
          </div>
        </div>

        <div className="relative animate-scale-in mt-10 lg:mt-0">
          <div className="relative z-10 rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl border-4 md:border-[12px] border-white animate-float">
            <Image 
              src={heroImage?.imageUrl || "/image1.jpg"} 
              alt="KongoSchool Pro"
              width={1200}
              height={800}
              className="object-cover"
              priority
            />
            <div className="absolute bottom-6 md:bottom-12 left-0 right-0 z-20 flex justify-center px-4">
              <div className="bg-primary/95 backdrop-blur-lg text-white px-6 md:px-12 py-3 md:py-5 rounded-full text-xs sm:text-base md:text-2xl font-bold shadow-2xl border border-white/20 animate-blink-text text-center whitespace-nowrap ring-4 ring-white/10">
                {t.hero.mention}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
