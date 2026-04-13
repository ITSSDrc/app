
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const navLinks = [
  { name: "Accueil", href: "/" },
  { name: "Modules", href: "/#modules" },
  { name: "Tout savoir", href: "/tout-savoir" },
  { name: "Bénéfices", href: "/#benefits" },
  { name: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const logo = PlaceHolderImages?.find(img => img.id === "logo");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden group-hover:rotate-12 transition-transform duration-300">
            {logo?.imageUrl && (
              <Image 
                src={logo.imageUrl} 
                alt="Logo" 
                fill
                className="object-cover"
              />
            )}
          </div>
          <span className="font-headline text-xl font-bold tracking-tight text-primary">
            KongoSchool <span className="text-muted-foreground">Pro</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="relative font-medium text-foreground/80 hover:text-primary transition-colors text-sm group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
          <Button className="rounded-full px-6 transition-transform hover:scale-105 active:scale-95">Essai Gratuit</Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-primary transition-transform active:scale-90"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-white border-t p-6 flex flex-col gap-4 shadow-xl transition-all duration-300 ${isOpen ? "translate-y-0 opacity-100 visible" : "-translate-y-4 opacity-0 invisible"}`}>
        {navLinks.map((link) => (
          <Link 
            key={link.name} 
            href={link.href}
            className="text-lg font-medium py-2 border-b border-secondary hover:pl-2 transition-all"
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </Link>
        ))}
        <Button className="w-full mt-4 rounded-xl py-6 text-lg transition-transform hover:scale-[1.02]">Essai Gratuit</Button>
      </div>
    </nav>
  );
}
