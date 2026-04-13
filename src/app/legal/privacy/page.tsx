
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function PrivacyPage() {
  const { t, language } = useLanguage();

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full text-primary text-sm font-bold border border-primary/10 mb-8">
            <ShieldCheck size={16} />
            {t.legal.privacy.badge}
          </div>
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-12">{t.legal.privacy.title}</h1>
          
          <div className="prose prose-lg max-w-none space-y-10 font-body text-muted-foreground">
            {language === 'fr' ? (
              <>
                <section className="space-y-4">
                  <h2 className="text-2xl font-headline font-bold text-primary">1. Introduction</h2>
                  <p>
                    Chez KongoSchool Pro, nous prenons la protection de vos données très au sérieux. Cette politique détaille comment nous collectons, utilisons et protégeons les informations des établissements.
                  </p>
                </section>
                <section className="space-y-4">
                  <h2 className="text-2xl font-headline font-bold text-primary">2. Collecte des données</h2>
                  <p>
                    Nous collectons les données nécessaires à la gestion scolaire : noms, prénoms, adresses, contacts, informations académiques et financières.
                  </p>
                </section>
              </>
            ) : (
              <>
                <section className="space-y-4">
                  <h2 className="text-2xl font-headline font-bold text-primary">1. Introduction</h2>
                  <p>
                    At KongoSchool Pro, we take your data protection very seriously. This policy details how we collect, use, and protect institutional information.
                  </p>
                </section>
                <section className="space-y-4">
                  <h2 className="text-2xl font-headline font-bold text-primary">2. Data Collection</h2>
                  <p>
                    We collect the data necessary for school management: names, surnames, addresses, contacts, academic and financial information.
                  </p>
                </section>
              </>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
