
"use client";

import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section id="contact" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-8 animate-fade-in-right">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary leading-tight">
                Prêt à <span className="text-muted-foreground">Digitaliser</span> Votre École ?
              </h2>
              <p className="text-muted-foreground text-lg font-body leading-relaxed max-w-lg">
                Notre équipe est à votre disposition pour une démonstration personnalisée ou pour répondre à vos questions sur l'intégration de KongoSchool Pro.
              </p>
            </div>

            <div className="space-y-6 pt-6">
              <div className="flex items-center gap-5 group animate-fade-in [animation-delay:200ms]">
                <div className="bg-secondary p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  <Mail size={24} />
                </div>
                <div className="group-hover:translate-x-1 transition-transform">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email</p>
                  <p className="text-lg font-medium text-primary">contact@kongoschool.pro</p>
                </div>
              </div>

              <div className="flex items-center gap-5 group animate-fade-in [animation-delay:400ms]">
                <div className="bg-secondary p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  <Phone size={24} />
                </div>
                <div className="group-hover:translate-x-1 transition-transform">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Téléphone</p>
                  <p className="text-lg font-medium text-primary">+243 890 000 000</p>
                </div>
              </div>

              <div className="flex items-center gap-5 group animate-fade-in [animation-delay:600ms]">
                <div className="bg-secondary p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  <MapPin size={24} />
                </div>
                <div className="group-hover:translate-x-1 transition-transform">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Siège Social</p>
                  <p className="text-lg font-medium text-primary">Kinshasa, RD Congo</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-secondary p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-border/50 animate-scale-in [animation-delay:200ms]">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 group">
                  <label className="text-sm font-bold text-primary font-headline">Nom Complet</label>
                  <Input placeholder="Jean Dupont" className="rounded-xl border-border bg-white h-12 focus:scale-[1.02] transition-transform" />
                </div>
                <div className="space-y-2 group">
                  <label className="text-sm font-bold text-primary font-headline">Établissement</label>
                  <Input placeholder="Lycée de Kinshasa" className="rounded-xl border-border bg-white h-12 focus:scale-[1.02] transition-transform" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary font-headline">Email Professionnel</label>
                <Input type="email" placeholder="directeur@ecole.cd" className="rounded-xl border-border bg-white h-12 focus:scale-[1.02] transition-transform" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary font-headline">Votre Message</label>
                <Textarea placeholder="Comment pouvons-nous vous aider ?" className="rounded-xl border-border bg-white min-h-[150px] focus:scale-[1.02] transition-transform" />
              </div>
              <Button size="lg" className="w-full h-14 rounded-xl text-lg font-bold group transition-all hover:shadow-lg active:scale-95">
                Envoyer le message <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
