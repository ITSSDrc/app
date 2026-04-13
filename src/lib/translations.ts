
export type TranslationDict = {
  nav: {
    home: string;
    modules: string;
    learnMore: string;
    benefits: string;
    contact: string;
    about: string;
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
  benefits: {
    title: string;
    titleAlt: string;
    description: string;
    items: {
      time: { title: string; desc: string };
      errors: { title: string; desc: string };
      transparency: { title: string; desc: string };
      security: { title: string; desc: string };
      savings: { title: string; desc: string };
    };
    extra: string[];
  };
  about: {
    badge: string;
    title: string;
    titleAlt: string;
    description: string;
    mission: { title: string; desc: string };
    vision: { title: string; desc: string };
    team: {
      title: string;
      desc: string;
      members: { name: string; role: string; bio: string }[];
    };
  };
  contact: {
    badge: string;
    title: string;
    titleAlt: string;
    description: string;
    form: {
      name: string;
      school: string;
      email: string;
      message: string;
      send: string;
      placeholder: {
        name: string;
        school: string;
        email: string;
        message: string;
      };
    };
    info: {
      email: string;
      phone: string;
      address: string;
    };
  };
  details: {
    badge: string;
    title: string;
    titleAlt: string;
    windows: {
      title: string;
      desc: string;
      download: string;
      loginTitle: string;
      loginDesc: string;
    };
    mobile: {
      title: string;
      desc: string;
      screens: {
        dash: { title: string; desc: string };
        grades: { title: string; desc: string };
        chat: { title: string; desc: string };
      };
    };
    ctaTitle: string;
    ctaDesc: string;
    whatsapp: string;
    email: string;
    facebook: string;
    summary: {
      intuitive: { title: string; desc: string };
      centralized: { title: string; desc: string };
      multi: { title: string; desc: string };
      secure: { title: string; desc: string };
    };
  };
  legal: {
    privacy: { title: string; badge: string };
    terms: { title: string; badge: string };
    cookies: { title: string; badge: string };
    security: { title: string; badge: string };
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
      about: "À propos",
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
    benefits: {
      title: "Pourquoi choisir",
      titleAlt: "KongoSchool Pro ?",
      description: "Plus qu'un logiciel, c'est un partenaire stratégique pour l'excellence scolaire et administrative de votre établissement.",
      items: {
        time: { title: "Gain de temps", desc: "Fin des saisies redondantes et calculs automatiques des moyennes. Génération instantanée des bulletins." },
        errors: { title: "Réduction des erreurs", desc: "Validation des saisies et calculs automatisés pour garantir une traçabilité parfaite." },
        transparency: { title: "Transparence", desc: "Parents informés en temps réel avec un accès aux résultats à distance pour un meilleur suivi." },
        security: { title: "Sécurité des données", desc: "Sauvegarde automatique et accès contrôlé par rôles pour protéger vos informations." },
        savings: { title: "Économies", desc: "Réduction massive des impressions papier et optimisation du temps administratif." },
      },
      extra: [
        "Architecture flexible (Inscriptions vs Permanent)",
        "Approche multi-niveaux (Maternelle à Secondaire)",
        "Interface responsive Mobile & Desktop",
        "Exports PDF et rapports financiers complets"
      ],
    },
    about: {
      badge: "L'Humain au cœur du Digital",
      title: "L'Équipe derrière",
      titleAlt: "KongoSchool Pro",
      description: "Passionnés par l'éducation et la technologie, nous concevons des solutions pour l'avenir de la jeunesse congolaise.",
      mission: {
        title: "Notre Mission",
        desc: "Transformer la gestion scolaire en RDC par des outils numériques innovants qui libèrent le potentiel des éducateurs."
      },
      vision: {
        title: "Notre Vision",
        desc: "Devenir le partenaire technologique de référence pour chaque établissement d'excellence en Afrique centrale."
      },
      team: {
        title: "Nos Experts",
        desc: "Une équipe pluridisciplinaire basée à Kinshasa, alliant expertise technique et compréhension du terrain.",
        members: [
          { name: "ITSS DRC", role: "Maître d'œuvre", bio: "Leader en solutions informatiques innovantes en République Démocratique du Congo." },
          { name: "Direction Technique", role: "Ingénierie Logicielle", bio: "Experts en architecture cloud et sécurité des données scolaires." },
          { name: "Support Client", role: "Accompagnement", bio: "Dédiés à la réussite de chaque établissement partenaire." }
        ]
      }
    },
    contact: {
      badge: "Nous sommes à votre écoute",
      title: "Prêt à",
      titleAlt: "Digitaliser Votre École ?",
      description: "Notre équipe est à votre disposition pour une démonstration personnalisée ou pour répondre à vos questions.",
      form: {
        name: "Nom Complet",
        school: "Établissement",
        email: "Email Professionnel",
        message: "Votre Message",
        send: "Envoyer le message",
        placeholder: {
          name: "Jean Dupont",
          school: "Lycée de Kinshasa",
          email: "directeur@ecole.cd",
          message: "Comment pouvons-nous vous aider ?",
        },
      },
      info: {
        email: "Email",
        phone: "Téléphone",
        address: "Siège Social",
      },
    },
    details: {
      badge: "Immersion Visuelle",
      title: "L'Interface Scolaire",
      titleAlt: "La Plus Avancée.",
      windows: {
        title: "Version Windows Desktop",
        desc: "Une interface native puissante pour une productivité administrative inégalée. Gérez votre établissement avec la sécurité et la fluidité de Windows.",
        download: "Télécharger (.exe)",
        loginTitle: "Interface de Connexion Moderne",
        loginDesc: "Une première impression sécurisée et élégante pour votre administration.",
      },
      mobile: {
        title: "L'École Mobile Réinventée",
        desc: "Une application native fluide pour iOS et Android.",
        screens: {
          dash: { title: "Tableau de Bord", desc: "Vue d'ensemble en temps réel" },
          grades: { title: "Saisie des Notes", desc: "Interface rapide pour enseignants" },
          chat: { title: "Messagerie Directe", desc: "Communication fluide parents-école" },
        },
      },
      ctaTitle: "Prêt à transformer votre école ?",
      ctaDesc: "Contactez l'équipe ITSS DRC dès aujourd'hui pour une démo ou pour commencer votre installation.",
      whatsapp: "Discuter sur WhatsApp",
      email: "Envoyer un Email",
      facebook: "Suivez-nous sur Facebook",
      summary: {
        intuitive: { title: "Expérience Intuitive", desc: "Une prise en main en moins de 15 minutes." },
        centralized: { title: "Vue Centralisée", desc: "Gérez vos sites d'un seul compte." },
        multi: { title: "Multi-Plateforme", desc: "Synchro instantanée PC et Mobile." },
        secure: { title: "Sécurité", desc: "Sauvegardes automatiques quotidiennes." },
      },
    },
    legal: {
      privacy: { title: "Politique de Confidentialité", badge: "Protection des données" },
      terms: { title: "Conditions Générales d'Utilisation", badge: "Cadre légal" },
      cookies: { title: "Politique relative aux Cookies", badge: "Gestion des cookies" },
      security: { title: "Sécurité des Données", badge: "Infrastructure sécurisée" },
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
      about: "About Us",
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
    benefits: {
      title: "Why choose",
      titleAlt: "KongoSchool Pro ?",
      description: "More than just software, it's a strategic partner for the academic and administrative excellence of your school.",
      items: {
        time: { title: "Save Time", desc: "No more redundant entries and automatic calculations. Instant report generation." },
        errors: { title: "Error Reduction", desc: "Input validation and automated calculations to ensure perfect traceability." },
        transparency: { title: "Transparency", desc: "Parents informed in real-time with remote access to results for better follow-up." },
        security: { title: "Data Security", desc: "Automatic backups and role-based access to protect your sensitive information." },
        savings: { title: "Savings", desc: "Massive reduction in paper printing and optimization of administrative time." },
      },
      extra: [
        "Flexible architecture (Enrollment vs Permanent)",
        "Multi-level approach (K-12 support)",
        "Responsive Mobile & Desktop interface",
        "PDF exports and complete financial reports"
      ],
    },
    about: {
      badge: "Humanity at the core of Digital",
      title: "The Team behind",
      titleAlt: "KongoSchool Pro",
      description: "Passionate about education and technology, we design solutions for the future of Congolese youth.",
      mission: {
        title: "Our Mission",
        desc: "Transform school management in DRC through innovative digital tools that unleash the potential of educators."
      },
      vision: {
        title: "Our Vision",
        desc: "Become the benchmark technological partner for every institution of excellence in Central Africa."
      },
      team: {
        title: "Our Experts",
        desc: "A multidisciplinary team based in Kinshasa, combining technical expertise with local understanding.",
        members: [
          { name: "ITSS DRC", role: "Project Manager", bio: "Leader in innovative IT solutions in the Democratic Republic of Congo." },
          { name: "Technical Direction", role: "Software Engineering", bio: "Experts in cloud architecture and school data security." },
          { name: "Customer Support", role: "Success Partners", bio: "Dedicated to the success of every partner institution." }
        ]
      }
    },
    contact: {
      badge: "We are listening",
      title: "Ready to",
      titleAlt: "Digitize Your School?",
      description: "Our team is at your disposal for a personalized demonstration or to answer your questions.",
      form: {
        name: "Full Name",
        school: "School Name",
        email: "Professional Email",
        message: "Your Message",
        send: "Send Message",
        placeholder: {
          name: "John Doe",
          school: "Kinshasa High School",
          email: "director@school.cd",
          message: "How can we help you?",
        },
      },
      info: {
        email: "Email",
        phone: "Phone",
        address: "Headquarters",
      },
    },
    details: {
      badge: "Visual Immersion",
      title: "The School Interface",
      titleAlt: "The Most Advanced.",
      windows: {
        title: "Windows Desktop Version",
        desc: "A powerful native interface for unmatched administrative productivity. Manage your school with the security and fluidity of Windows.",
        download: "Download (.exe)",
        loginTitle: "Modern Login Interface",
        loginDesc: "A secure and elegant first impression for your administration.",
      },
      mobile: {
        title: "Mobile School Reinvented",
        desc: "A smooth native application for iOS and Android.",
        screens: {
          dash: { title: "Dashboard", desc: "Real-time overview" },
          grades: { title: "Grade Entry", desc: "Fast interface for teachers" },
          chat: { title: "Direct Messaging", desc: "Smooth parent-school communication" },
        },
      },
      ctaTitle: "Ready to transform your school?",
      ctaDesc: "Contact the ITSS DRC team today for a demo or to begin your setup.",
      whatsapp: "Chat on WhatsApp",
      email: "Send an Email",
      facebook: "Follow us on Facebook",
      summary: {
        intuitive: { title: "Intuitive Experience", desc: "Get started in less than 15 minutes." },
        centralized: { title: "Centralized View", desc: "Manage all sites from one account." },
        multi: { title: "Multi-Platform", desc: "Instant PC and Mobile sync." },
        secure: { title: "Security", desc: "Daily automatic backups." },
      },
    },
    legal: {
      privacy: { title: "Privacy Policy", badge: "Data Protection" },
      terms: { title: "Terms of Use", badge: "Legal Framework" },
      cookies: { title: "Cookies Policy", badge: "Cookie Management" },
      security: { title: "Data Security", badge: "Secure Infrastructure" },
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
