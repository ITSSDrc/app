
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-12 px-6 hero-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-primary text-sm font-bold border border-primary/10 animate-fade-in shadow-sm mb-6">
            <Sparkles size={16} className="text-amber-500" />
            {t.contact.badge}
          </div>
          <h1 className="text-4xl md:text-7xl font-headline font-bold text-primary mb-6 animate-fade-in [animation-delay:200ms]">
            {t.contact.title} <span className="text-muted-foreground">{t.contact.titleAlt}</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-body animate-fade-in [animation-delay:400ms]">
            {t.contact.description}
          </p>
        </div>
      </section>

      <div className="pb-24">
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
