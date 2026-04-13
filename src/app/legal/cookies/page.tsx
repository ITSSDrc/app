
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Cookie, Info, Settings } from "lucide-react";

export default function CookiesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full text-primary text-sm font-bold border border-primary/10 mb-8">
            <Cookie size={16} />
            Gestion des cookies
          </div>
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-12">Politique relative aux Cookies</h1>
          
          <div className="prose prose-lg max-w-none space-y-10 font-body text-muted-foreground">
            <section className="space-y-4">
              <h2 className="text-2xl font-headline font-bold text-primary">Qu'est-ce qu'un cookie ?</h2>
              <p>
                Un cookie est un petit fichier texte stocké sur votre appareil lors de la visite d'un site web. Il permet au site de mémoriser vos actions et préférences sur une période donnée pour vous offrir une navigation plus fluide.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-headline font-bold text-primary">Utilisation des cookies sur KongoSchool Pro</h2>
              <p>
                Nous utilisons des cookies pour :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>L'authentification :</strong> Maintenir votre session active après votre connexion.</li>
                <li><strong>La sécurité :</strong> Protéger vos comptes contre les accès non autorisés.</li>
                <li><strong>Les préférences :</strong> Mémoriser vos paramètres d'affichage.</li>
                <li><strong>La performance :</strong> Analyser l'utilisation anonyme du site pour l'améliorer.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-headline font-bold text-primary">Contrôle des cookies</h2>
              <p>
                Vous pouvez configurer votre navigateur pour bloquer ou vous alerter sur ces cookies, mais certaines parties du site ne fonctionneront pas sans eux. Ces cookies ne stockent aucune information d'identification personnelle.
              </p>
            </section>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
