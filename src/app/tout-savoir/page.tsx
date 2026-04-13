
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Monitor, Smartphone, Download, Layout, Layers, MousePointer2, ShieldCheck, Mail, MessageCircle, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useLanguage } from "@/context/language-context";

interface Star {
  id: number;
  top: string;
  right: string;
  delay: string;
  duration: string;
  width: string;
}

export default function ToutSavoirPage() {
  const { t } = useLanguage();
  const [stars, setStars] = useState<Star[]>([]);
  
  const winImg1 = PlaceHolderImages.find(img => img.id === "win-dash");
  const winImg2 = PlaceHolderImages.find(img => img.id === "win-finance");
  const winImg3 = PlaceHolderImages.find(img => img.id === "win-reports");
  
  const mobImg1 = PlaceHolderImages.find(img => img.id === "mob-dash");
  const mobImg2 = PlaceHolderImages.find(img => img.id === "mob-grades");
  const mobImg3 = PlaceHolderImages.find(img => img.id === "mob-chat");

  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith("win") || img.id.startsWith("mob"));

  useEffect(() => {
    const newStars = [...Array(15)].map((_, i) => ({
      id: i,
      top: `${Math.random() * 90}%`,
      right: `-${Math.random() * 40}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${1.5 + Math.random() * 3}s`,
      width: `${200 + Math.random() * 400}px`
    }));
    setStars(newStars);
  }, []);

  const mobileScreens = [
    { img: mobImg1, title: t.details.mobile.screens.dash.title, desc: t.details.mobile.screens.dash.desc },
    { img: mobImg2, title: t.details.mobile.screens.grades.title, desc: t.details.mobile.screens.grades.desc },
    { img: mobImg3, title: t.details.mobile.screens.chat.title, desc: t.details.mobile.screens.chat.desc }
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section Immersive */}
      <section className="pt-40 pb-32 px-6 relative overflow-hidden flex items-center justify-center min-h-[85vh] hero-gradient">
        {/* Shooting Stars Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          {stars.map((star) => (
            <div
              key={star.id}
              className="absolute bg-gradient-to-l from-primary/60 via-primary/20 to-transparent h-[2px] animate-shooting-star"
              style={{
                top: star.top,
                right: star.right,
                width: star.width,
                animationDelay: star.delay,
                animationDuration: star.duration
              }}
            />
          ))}
        </div>

        {/* Overlapping Marquee Background */}
        <div className="absolute inset-0 -z-20 opacity-[0.15] pointer-events-none overflow-hidden flex flex-col justify-center gap-4">
          {/* Row 1: Overlapping left to right */}
          <div className="flex -ml-20 animate-scroll whitespace-nowrap">
            {[...galleryImages, ...galleryImages, ...galleryImages].map((img, i) => (
              <div key={i} className="relative w-[400px] h-[250px] rounded-[3rem] overflow-hidden shrink-0 shadow-2xl border-4 border-white/30 -ml-32 rotate-3 hover:z-50 transition-all duration-500">
                <Image 
                  src={img.imageUrl} 
                  fill 
                  className="object-cover" 
                  alt="Gallery Row 1" 
                />
              </div>
            ))}
          </div>
          {/* Row 2: Overlapping right to left */}
          <div className="flex -ml-20 animate-scroll-reverse whitespace-nowrap">
            {[...galleryImages, ...galleryImages, ...galleryImages].map((img, i) => (
              <div key={i} className="relative w-[400px] h-[250px] rounded-[3rem] overflow-hidden shrink-0 shadow-2xl border-4 border-white/30 -ml-32 -rotate-3 hover:z-50 transition-all duration-500">
                <Image 
                  src={img.imageUrl} 
                  fill 
                  className="object-cover" 
                  alt="Gallery Row 2" 
                />
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background -z-5"></div>

        <div className="max-w-7xl mx-auto text-center space-y-10 relative z-10">
          <div className="inline-flex items-center gap-2 px-6 py-2.5 bg-white/80 backdrop-blur-md rounded-full text-primary text-sm font-bold border border-primary/10 animate-fade-in shadow-xl">
            {t.details.badge}
          </div>
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-headline font-bold text-primary animate-fade-in [animation-delay:200ms] leading-[0.9] tracking-tighter">
            {t.details.title} <br className="hidden md:block" />
            <span className="text-muted-foreground">{t.details.titleAlt}</span>
          </h1>
        </div>
      </section>

      {/* Windows Experience */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="space-y-4 animate-fade-in-right">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-secondary rounded-2xl text-primary shadow-sm">
                  <Monitor size={32} />
                </div>
                <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">{t.details.windows.title}</h2>
              </div>
              <p className="text-muted-foreground max-w-2xl text-lg font-body leading-relaxed">
                {t.details.windows.desc}
              </p>
            </div>
            <Button size="lg" className="rounded-xl h-14 font-bold shadow-lg transition-transform hover:scale-105">
              <Download size={20} className="mr-2" /> {t.details.windows.download}
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 group relative overflow-hidden rounded-[2.5rem] border-[12px] border-secondary shadow-2xl animate-scale-in">
              <Image 
                src={winImg1?.imageUrl || "/win-dash.png"} 
                alt="Login Modern Windows" 
                width={1200}
                height={800}
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-10">
                <div className="text-white">
                  <h3 className="text-2xl font-bold font-headline">{t.details.windows.loginTitle}</h3>
                  <p className="text-white/80">{t.details.windows.loginDesc}</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-8">
              <div className="group relative overflow-hidden rounded-[2rem] border-8 border-secondary shadow-xl animate-scale-in [animation-delay:200ms]">
                <Image src={winImg2?.imageUrl || "/win-finance.jpg"} alt="Finance" width={600} height={400} className="object-cover transition-transform duration-1000 group-hover:scale-110" />
              </div>
              <div className="group relative overflow-hidden rounded-[2rem] border-8 border-secondary shadow-xl animate-scale-in [animation-delay:400ms]">
                <Image src={winImg3?.imageUrl || "/win-reports.jpg"} alt="Reporting" width={600} height={400} className="object-cover transition-transform duration-1000 group-hover:scale-110" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Experience */}
      <section className="py-24 px-6 bg-secondary/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-20 animate-fade-in">
            <div className="flex justify-center mb-6">
              <div className="p-5 bg-white rounded-[2rem] text-primary shadow-xl ring-8 ring-white/30">
                <Smartphone size={36} />
              </div>
            </div>
            <h2 className="text-3xl md:text-6xl font-headline font-bold text-primary tracking-tight">{t.details.mobile.title}</h2>
            <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto font-body">
              {t.details.mobile.desc}
            </p>
          </div>

          <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-8 md:gap-12 pb-12 px-4 md:px-0 snap-x snap-mandatory no-scrollbar scroll-smooth">
            {mobileScreens.map((item, i) => (
              <div key={i} className="flex-shrink-0 w-[85vw] md:w-full snap-center flex flex-col items-center gap-10 animate-scale-in" style={{ animationDelay: `${i * 200}ms` }}>
                <div className="relative w-full max-w-[300px] aspect-[9/19] rounded-[3.5rem] overflow-hidden shadow-2xl border-[14px] border-white group">
                  <Image src={item.img?.imageUrl || "/mob-dash.jpg"} alt={item.title} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                </div>
                <div className="text-center space-y-2">
                  <h4 className="text-2xl font-bold text-primary font-headline">{item.title}</h4>
                  <p className="text-muted-foreground font-body">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Contact / CTA Section */}
      <section className="py-24 px-6 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-10">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-6xl font-headline font-bold">{t.details.ctaTitle}</h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto font-body">
              {t.details.ctaDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <Link href="https://wa.me/243822312645" target="_blank" className="block group">
              <Card className="p-8 bg-white/10 border-white/20 hover:bg-white hover:text-primary transition-all duration-500 rounded-[2rem] h-full flex flex-col items-center justify-center gap-4 group-hover:-translate-y-2">
                <div className="bg-[#25D366] p-4 rounded-full text-white shadow-lg">
                  <MessageCircle size={32} />
                </div>
                <span className="font-bold text-lg">{t.details.whatsapp}</span>
              </Card>
            </Link>

            <Link href="mailto:innovatechsolutionservice@gmail.com" className="block group">
              <Card className="p-8 bg-white/10 border-white/20 hover:bg-white hover:text-primary transition-all duration-500 rounded-[2rem] h-full flex flex-col items-center justify-center gap-4 group-hover:-translate-y-2">
                <div className="bg-blue-500 p-4 rounded-full text-white shadow-lg">
                  <Mail size={32} />
                </div>
                <span className="font-bold text-lg">{t.details.email}</span>
              </Card>
            </Link>

            <Link href="#" className="block group">
              <Card className="p-8 bg-white/10 border-white/20 hover:bg-white hover:text-primary transition-all duration-500 rounded-[2rem] h-full flex flex-col items-center justify-center gap-4 group-hover:-translate-y-2 opacity-80 hover:opacity-100">
                <div className="bg-[#1877F2] p-4 rounded-full text-white shadow-lg">
                  <Facebook size={32} />
                </div>
                <span className="font-bold text-lg">{t.details.facebook}</span>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Summary */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MousePointer2, title: t.details.summary.intuitive.title, desc: t.details.summary.intuitive.desc },
              { icon: Layout, title: t.details.summary.centralized.title, desc: t.details.summary.centralized.desc },
              { icon: Layers, title: t.details.summary.multi.title, desc: t.details.summary.multi.desc },
              { icon: ShieldCheck, title: t.details.summary.secure.title, desc: t.details.summary.secure.desc }
            ].map((feat, i) => (
              <Card key={i} className="p-10 border-none bg-secondary/50 rounded-[2.5rem] hover:bg-white hover:shadow-xl transition-all duration-500 animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="bg-primary/5 p-4 rounded-2xl w-fit mb-8">
                  <feat.icon size={36} className="text-primary" />
                </div>
                <h4 className="text-xl font-bold text-primary mb-4 font-headline">{feat.title}</h4>
                <p className="text-muted-foreground leading-relaxed font-body">{feat.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
