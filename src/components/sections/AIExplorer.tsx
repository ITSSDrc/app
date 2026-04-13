
"use client";

import React, { useState } from "react";
import { Sparkles, Send, Loader2, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { explainFeature } from "@/ai/flows/feature-explainer-ai";

export function AIExplorer() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setResponse("");
    try {
      const result = await explainFeature({ question });
      setResponse(result.explanation);
    } catch (error) {
      setResponse("Désolé, une erreur s'est produite lors de la recherche d'informations. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ia-explorer" className="section-padding bg-secondary/50 overflow-hidden relative">
      {/* Background Decorative elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-primary text-sm font-semibold border border-border shadow-sm">
            <Sparkles size={16} className="text-amber-500" />
            <span>KongoSchool AI Explorer</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">
            Posez vos <span className="text-muted-foreground">Questions</span>
          </h2>
          <p className="text-muted-foreground font-body text-lg">
            Découvrez comment KongoSchool Pro peut s'adapter à vos besoins spécifiques. 
            Notre IA connaît chaque fonctionnalité par cœur.
          </p>
        </div>

        <div className="bg-white rounded-[2rem] shadow-2xl border p-2 md:p-4">
          <form onSubmit={handleSubmit} className="relative">
            <Textarea 
              placeholder="Comment le module de finance gère-t-il les paiements mobiles ?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="min-h-[120px] w-full border-none focus-visible:ring-0 text-lg p-6 bg-transparent resize-none rounded-2xl"
              disabled={loading}
            />
            <div className="flex justify-end p-2">
              <Button 
                type="submit" 
                size="lg" 
                className="rounded-xl px-8" 
                disabled={loading || !question.trim()}
              >
                {loading ? <Loader2 className="animate-spin mr-2" /> : <Send size={18} className="mr-2" />}
                Explorer
              </Button>
            </div>
          </form>

          {(response || loading) && (
            <div className="mt-4 p-8 border-t bg-secondary/30 rounded-b-[1.5rem] animate-fade-in">
              <div className="flex gap-4">
                <div className="bg-primary text-white p-3 rounded-2xl h-fit">
                  <Bot size={24} />
                </div>
                <div className="space-y-4 flex-1">
                  <p className="text-sm font-bold text-primary uppercase tracking-widest opacity-50">Réponse de l'IA</p>
                  {loading ? (
                    <div className="space-y-3">
                      <div className="h-4 bg-primary/10 rounded w-full animate-pulse"></div>
                      <div className="h-4 bg-primary/10 rounded w-5/6 animate-pulse"></div>
                      <div className="h-4 bg-primary/10 rounded w-4/6 animate-pulse"></div>
                    </div>
                  ) : (
                    <p className="text-lg leading-relaxed text-foreground font-body whitespace-pre-wrap">
                      {response}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {[
            "Gestion des notes",
            "Paiements mobiles",
            "Suivi des absences",
            "Portail parents"
          ].map((tag) => (
            <button
              key={tag}
              onClick={() => setQuestion(`Parle-moi du module ${tag}`)}
              className="px-4 py-2 bg-white border border-border rounded-full text-sm font-medium text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
