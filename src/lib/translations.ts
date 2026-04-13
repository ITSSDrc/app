
export type TranslationDict = {
  nav: {
    home: string;
    modules: string;
    learnMore: string;
    benefits: string;
    contact: string;
    freeTrial: string;
  };
  hero: {
    badge: string;
    title1: string;
    title2: string;
    description: string;
    ctaStart: string;
    ctaDemo: string;
    platforms: {
      web: string;
      mobile: string;
      bulletins: string;
    };
    mention: string;
  };
  modules: {
    title: string;
    titleAlt: string;
    description: string;
    explore: string;
    items: {
      scolaire: { title: string; desc: string; feat: string[] };
      attendance: { title: string; desc: string; feat: string[] };
      finance: { title: string; desc: string; feat: string[] };
      communication: { title: string; desc: string; feat: string[] };
      discipline: { title: string; desc: string; feat: string[] };
    };
  };
  footer: {
    desc: string;
    software: string;
    company: string;
    legal: string;
    rights: string;
    designedBy: string;
  };
};

export const translations: Record<'fr' | 'en', TranslationDict> = {
  fr: {
    nav: {
      home: "Accueil",
      modules: "Modules",
      learnMore: "Tout savoir",
      benefits: "Bénéfices",
      contact: "Contact",
      freeTrial: "Essai Gratuit",
    },
    hero: {
      badge: "Maternelle • Primaire • Secondaire",
      title1: "Digitalisez Votre",
      title2: "Établissement.",
      description: "KongoSchool Pro : La gestion scolaire réinventée pour l'excellence. Une vision 360° sur vos élèves, vos finances et votre pédagogie.",
      ctaStart: "Commencer maintenant",
      ctaDemo: "Voir la démo",
      platforms: {
        web: "Web & Desktop",
        mobile: "iOS & Android",
        bulletins: "Bulletins PDF",
      },
      mention: "Souriez, vous avez KongoSchool Pro",
    },
    modules: {
      title: "Une Solution",
      titleAlt: "360°",
      description: "KongoSchool Pro couvre chaque aspect de votre établissement avec des modules interconnectés et intelligents.",
      explore: "Explorer le module",
      items: {
        scolaire: {
          title: "Module Scolaire",
          desc: "Gestion complète des niveaux, saisie des notes et génération automatique de bulletins PDF.",
          feat: ["Configuration matières", "Calcul automatique moyennes", "Multi-niveaux"],
        },
        attendance: {
          title: "Module Présence",
          desc: "Pointage quotidien des élèves, suivi des retards et statistiques de présence.",
          feat: ["Justification absences", "Statistiques temps réel", "Alertes automatiques"],
        },
        finance: {
          title: "Module Financier",
          desc: "Gestion des frais annuels, mensualisation, suivi des encaissements et reçus.",
          feat: ["Mensualisation", "Journal de caisse", "Suivi des dettes"],
        },
        communication: {
          title: "Communication",
          desc: "Annonces publiques, messagerie interne et notifications en temps réel.",
          feat: ["Annonces publiques", "Messagerie interne", "Notifications push"],
        },
        discipline: {
          title: "Module Discipline",
          desc: "Enregistrement des incidents et suivi des sanctions avec communication aux parents.",
          feat: ["Suivi comportemental", "Historique sanctions", "Rapports disciplinaires"],
        },
      },
    },
    footer: {
      desc: "La solution de gestion scolaire numéro 1 en République Démocratique du Congo, conçue pour l'excellence scolaire.",
      software: "Logiciel",
      company: "Entreprise",
      legal: "Légal",
      rights: "Tous droits réservés.",
      designedBy: "Conçu par",
    },
  },
  en: {
    nav: {
      home: "Home",
      modules: "Modules",
      learnMore: "Learn More",
      benefits: "Benefits",
      contact: "Contact",
      freeTrial: "Free Trial",
    },
    hero: {
      badge: "Kindergarten • Primary • Secondary",
      title1: "Digitize Your",
      title2: "Institution.",
      description: "KongoSchool Pro: School management reinvented for excellence. A 360° vision of your students, finances, and pedagogy.",
      ctaStart: "Start Now",
      ctaDemo: "Watch Demo",
      platforms: {
        web: "Web & Desktop",
        mobile: "iOS & Android",
        bulletins: "PDF Reports",
      },
      mention: "Smile, you have KongoSchool Pro",
    },
    modules: {
      title: "A 360°",
      titleAlt: "Solution",
      description: "KongoSchool Pro covers every aspect of your institution with interconnected and intelligent modules.",
      explore: "Explore Module",
      items: {
        scolaire: {
          title: "Academic Module",
          desc: "Complete level management, grade entry, and automatic PDF report generation.",
          feat: ["Subject configuration", "Automatic average calculation", "Multi-level support"],
        },
        attendance: {
          title: "Attendance Module",
          desc: "Daily student check-in, tardiness tracking, and attendance statistics.",
          feat: ["Absence justification", "Real-time statistics", "Automatic alerts"],
        },
        finance: {
          title: "Finance Module",
          desc: "Annual fee management, monthly payments, collection tracking, and receipts.",
          feat: ["Monthly billing", "Cash journal", "Debt tracking"],
        },
        communication: {
          title: "Communication",
          desc: "Public announcements, internal messaging, and real-time notifications.",
          feat: ["Public announcements", "Internal messaging", "Push notifications"],
        },
        discipline: {
          title: "Discipline Module",
          desc: "Incident recording and sanction tracking with automatic parent communication.",
          feat: ["Behavioral tracking", "Sanction history", "Disciplinary reports"],
        },
      },
    },
    footer: {
      desc: "The #1 school management solution in the Democratic Republic of Congo, designed for academic excellence.",
      software: "Software",
      company: "Company",
      legal: "Legal",
      rights: "All rights reserved.",
      designedBy: "Designed by",
    },
  },
};
