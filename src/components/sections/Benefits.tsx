
"use client";

import React from "react";
import { 
  Zap, 
  AlertCircle, 
  Eye, 
  Lock, 
  TrendingDown,
  CheckCircle,
  Smartphone,
  Layers,
  Layout
} from "lucide-react";
import { useLanguage } from "@/context/language-context";

export function Benefits() {
  const { t } = useLanguage();

  const benefitsItems = [
    {
      title: t.benefits.items.time.title,
      description: t.benefits.items.time.desc,
      icon: Zap,
      color: "text-amber-500",
      bg: "bg-amber-50"
    },
    {
      title: t.benefits.items.errors.title,
      description: t.benefits.items.errors.desc,
      icon: AlertCircle,
      color: "text-red-500",
      bg: "bg-red-50"
    },
    {
      title: t.benefits.items.transparency.title,
      description: t.benefits.items.transparency.desc,
      icon: Eye,
      color: "text-blue-500",
      bg: "bg-blue-50"
    },
    {
      title: t.benefits.items.security.title,
      description: t.benefits.items.security.desc,
      icon: Lock,
      color: "text-green-500",
      bg: "bg-green-50"
    },
    {
      title: t.benefits.items.savings.title,
      description: t.benefits.items.savings.desc,
      icon: TrendingDown,
      color: "text-purple-500",
      bg: "bg-purple-50"
    }
  ];

  const extraIcons = [Layers, Layout, Smartphone, CheckCircle];

  return (
    <section id="benefits" className="section-padding bg-secondary/30 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="animate-fade-in-right">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-6">
              {t.benefits.title} <br />
              <span className="text-muted-foreground">{t.benefits.titleAlt}</span>
            </h2>
            <p className="text-lg text-muted-foreground font-body leading-relaxed mb-8">
              {t.benefits.description}
            </p>
            <div className="space-y-4">
              {t.benefits.extra.map((text, i) => {
                const Icon = extraIcons[i % extraIcons.length];
                return (
                  <div key={i} className="flex items-center gap-3 group animate-fade-in" style={{ animationDelay: `${i * 150}ms` }}>
                    <Icon className="text-success group-hover:scale-110 transition-transform" size={20} />
                    <span className="font-medium text-primary group-hover:translate-x-1 transition-transform">{text}</span>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-scale-in">
            {benefitsItems.map((benefit, i) => (
              <div 
                key={i} 
                style={{ animationDelay: `${i * 100}ms` }}
                className={`p-8 rounded-3xl bg-white border border-border/50 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 animate-fade-in ${i === 0 ? "sm:col-span-2" : ""}`}
              >
                <div className={`${benefit.bg} ${benefit.color} p-3 rounded-2xl w-fit mb-4 group-hover:scale-110 transition-transform`}>
                  <benefit.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2 font-headline">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm font-body leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
