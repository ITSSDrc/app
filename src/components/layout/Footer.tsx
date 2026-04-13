"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Facebook, Twitter, Linkedin } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const logo = PlaceHolderImages?.find(img => img.id === "logo");

  return (
    <footer className="bg-primary text-white/90 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 bg-white rounded-xl overflow-hidden p-1">
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                  {logo?.imageUrl && (
                    <Image 
                      src={logo.imageUrl} 
                      alt="Logo" 
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
              </div>
              <span className="font-headline text-xl font-bold tracking-tight text-white">
                KongoSchool <span className="text-white/60">Pro</span>
              </span>
            </Link>
            <p className="text-white/60 font-body leading-relaxed">
              La solution de gestion scolaire numéro 1 en Afrique Centrale, 
              conçue pour l'excellence scolaire.
            </p>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><Facebook size={20}/></button>
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><Twitter size={20}/></button>
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><Linkedin size={20}/></button>
            </div>
          </div>

          <div>
            <h4 className="font-headline font-bold text-lg mb-6 text-white">Logiciel</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="/#modules" className="hover:text-white transition-colors">Modules</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Tarification</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Démonstration</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-lg mb-6 text-white">Entreprise</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="#" className="hover:text-white transition-colors">À propos</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Recrutement</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/#contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-lg mb-6 text-white">Légal</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="#" className="hover:text-white transition-colors">Confidentialité</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">CGU</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Cookies</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Sécurité</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <div className="flex flex-col gap-1">
            <p>© {currentYear} KongoSchool Pro. Tous droits réservés.</p>
            <p className="hover:text-white/70 transition-colors">
              Conçu par <a href="https://itssdrc.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-white/20 hover:decoration-white/50">itssdrc.com</a>
            </p>
          </div>
          <div className="flex gap-8">
            <span>Fait avec passion à Kinshasa</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
