
"use client";

import React from "react";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/context/language-context";
import { Sparkles, Target, Rocket, Users2, ShieldCheck, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutPage() {
  const { t } = useLanguage();
  const cultureImg = PlaceHolderImages.find(img => img.id === "team-culture");

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 hero-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-primary text-sm font-bold border border-primary/10 animate-fade-in shadow-sm mb-6">
            <Sparkles size={16} className="text-amber-500" />
            {t.about.badge}
          </div>
          <h1 className="text-4xl md:text-7xl font-headline font-bold text-primary mb-6 animate-fade-in [animation-delay:200ms]">
            {t.about.title} <span className="text-muted-foreground">{t.about.titleAlt}</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto font-body animate-fade-in [animation-delay:400ms] leading-relaxed">
            {t.about.description}
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card className="p-10 border-none bg-secondary/30 rounded-[2.5rem] space-y-6 group hover:bg-white hover:shadow-2xl transition-all duration-500">
              <div className="bg-primary p-4 rounded-2xl w-fit text-white shadow-lg shadow-primary/20">
                <Target size={32} />
              </div>
              <h2 className="text-3xl font-headline font-bold text-primary">{t.about.mission.title}</h2>
              <p className="text-lg text-muted-foreground font-body leading-relaxed">
                {t.about.mission.desc}
              </p>
            </Card>

            <Card className="p-10 border-none bg-secondary/30 rounded-[2.5rem] space-y-6 group hover:bg-white hover:shadow-2xl transition-all duration-500">
              <div className="bg-primary p-4 rounded-2xl w-fit text-white shadow-lg shadow-primary/20">
                <Rocket size={32} />
              </div>
              <h2 className="text-3xl font-headline font-bold text-primary">{t.about.vision.title}</h2>
              <p className="text-lg text-muted-foreground font-body leading-relaxed">
                {t.about.vision.desc}
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Visual */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative aspect-[21/9] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-secondary group">
            <Image 
              src={cultureImg?.imageUrl || "https://picsum.photos/seed/team1/1200/600"}
              alt="Team Culture"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-24 px-6 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">{t.about.team.title}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg font-body">
              {t.about.team.desc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.about.team.members.map((member, i) => (
              <Card key={i} className="p-8 border-none bg-white rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-500 text-center space-y-4">
                <div className="mx-auto bg-primary/5 p-6 rounded-full w-24 h-24 flex items-center justify-center text-primary">
                  {i === 0 ? <Users2 size={40} /> : i === 1 ? <ShieldCheck size={40} /> : <Heart size={40} />}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary font-headline">{member.name}</h3>
                  <p className="text-primary font-medium text-sm uppercase tracking-widest opacity-60 mb-4">{member.role}</p>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
