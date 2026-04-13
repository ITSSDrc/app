
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { Mail, Phone, MapPin, Sparkles } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Header for Contact Page */}
      <section className="pt-40 pb-12 px-6 hero-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-primary text-sm font-bold border border-primary/10 animate-fade-in shadow-sm mb-6">
            <Sparkles size={16} className="text-amber-500" />
            Nous sommes à votre écoute
          </div>
          <h1 className="text-4xl md:text-7xl font-headline font-bold text-primary mb-6 animate-fade-in [animation-delay:200ms]">
            Contactez <span className="text-muted-foreground">L'Équipe</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-body animate-fade-in [animation-delay:400ms]">
            Une question ? Une demande de démo ? Nos experts vous répondent sous 24h.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <div className="pb-24">
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
