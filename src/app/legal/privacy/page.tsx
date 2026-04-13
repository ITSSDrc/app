
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ShieldCheck, Lock, Eye, FileText } from "lucide-react";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full text-primary text-sm font-bold border border-primary/10 mb-8">
            <ShieldCheck size={16} />
            Protection des données
          </div>
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-12">Politique de Confidentialité</h1>
          
          <div className="prose prose-lg max-w-none space-y-10 font-body text-muted-foreground">
            <section className="space-y-4">
              <h2 className="text-2xl font-headline font-bold text-primary">1. Introduction</h2>
              <p>
                Chez KongoSchool Pro, nous prenons la protection de vos données très au sérieux. Cette politique détaille comment nous collectons, utilisons et protégeons les informations des établissements, des enseignants, des parents et des élèves en conformité avec les standards internationaux et les lois de la République Démocratique du Congo.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-headline font-bold text-primary">2. Collecte des données</h2>
              <p>
                Nous collectons les données nécessaires à la gestion scolaire : noms, prénoms, adresses, contacts, informations académiques (notes, présences) et données financières liées aux frais scolaires. Ces données sont fournies par l'administration de l'établissement sous sa responsabilité.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-headline font-bold text-primary">3. Utilisation des données</h2>
              <p>
                Vos données sont utilisées exclusivement pour :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Le suivi académique et disciplinaire des élèves.</li>
                <li>La gestion financière et comptable de l'établissement.</li>
                <li>La communication entre l'école et les familles.</li>
                <li>L'amélioration technique de nos services.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-headline font-bold text-primary">4. Sécurité et Confidentialité</h2>
              <p>
                KongoSchool Pro utilise des protocoles de chiffrement avancés (SSL/TLS) pour le transfert des données. Les accès sont restreints par rôles (Directeur, Comptable, Enseignant, Parent) pour garantir que chacun n'accède qu'aux informations qui le concernent.
              </p>
            </section>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
