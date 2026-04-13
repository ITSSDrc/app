
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Scale, CheckCircle2, AlertTriangle } from "lucide-react";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full text-primary text-sm font-bold border border-primary/10 mb-8">
            <Scale size={16} />
            Cadre légal
          </div>
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-12">Conditions Générales d'Utilisation</h1>
          
          <div className="prose prose-lg max-w-none space-y-10 font-body text-muted-foreground">
            <section className="space-y-4">
              <h2 className="text-2xl font-headline font-bold text-primary">1. Objet du service</h2>
              <p>
                KongoSchool Pro est une plateforme SaaS (Software as a Service) destinée à la gestion administrative, académique et financière des établissements scolaires. L'accès au service est conditionné à l'acceptation pleine et entière des présentes conditions.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-headline font-bold text-primary">2. Responsabilité de l'Etablissement</h2>
              <p>
                L'établissement est seul responsable de l'exactitude des données saisies dans le système. Il lui appartient de veiller à ce que les accès (comptes utilisateurs) soient gérés de manière sécurisée et de ne pas partager ses identifiants administrateur.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-headline font-bold text-primary">3. Disponibilité du Service</h2>
              <p>
                Nous nous efforçons de maintenir un taux de disponibilité de 99.9%. Cependant, des opérations de maintenance peuvent occasionner des interruptions temporaires, lesquelles seront notifiées à l'avance dans la mesure du possible.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-headline font-bold text-primary">4. Résiliation</h2>
              <p>
                En cas de non-paiement des frais de service ou d'utilisation frauduleuse de la plateforme, KongoSchool Pro se réserve le droit de suspendre l'accès au service après mise en demeure.
              </p>
            </section>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
