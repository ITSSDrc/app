
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useLanguage } from "@/context/language-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { t, language, setLanguage } = useLanguage();
  const logo = PlaceHolderImages?.find(img => img.id === "logo");

  const navLinks = [
    { name: t.nav.home, href: "/" },
    { name: t.nav.modules, href: "/modules" },
    { name: t.nav.learnMore, href: "/tout-savoir" },
    { name: t.nav.about, href: "/a-propos" },
    { name: t.nav.contact, href: "/contact" },
  ];

  useEffect(() => {
    setMounted(true);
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

          {/* Language Switcher */}
          {mounted && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2 rounded-full font-bold">
                  <Globe size={16} />
                  <span className="uppercase">{language}</span>
                  <ChevronDown size={14} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-xl">
                <DropdownMenuItem onClick={() => setLanguage("fr")} className="font-medium cursor-pointer">
                  Français
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("en")} className="font-medium cursor-pointer">
                  English
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          <Button className="rounded-full px-6 transition-transform hover:scale-105 active:scale-95">{t.nav.freeTrial}</Button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
           {mounted && (
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2 rounded-full font-bold">
                  <Globe size={16} />
                  <span className="uppercase">{language}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-xl">
                <DropdownMenuItem onClick={() => setLanguage("fr")}>Français</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("en")}>English</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
           )}
          <button 
            className="text-primary transition-transform active:scale-90"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-white border-t p-6 flex flex-col gap-4 shadow-2xl transition-all duration-500 ease-out origin-top ${isOpen ? "translate-y-0 opacity-100 visible scale-100" : "-translate-y-10 opacity-0 invisible scale-95"}`}>
        {navLinks.map((link, i) => (
          <Link 
            key={link.name} 
            href={link.href}
            className="text-lg font-medium py-3 border-b border-secondary"
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </Link>
        ))}
        <Button className="w-full mt-4 rounded-xl py-6 text-lg">
          {t.nav.freeTrial}
        </Button>
      </div>
    </nav>
  );
}
