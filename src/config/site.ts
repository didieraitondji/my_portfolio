export const siteAuthor = "Tolome Didier A.";

export const siteConfig = {
  author: siteAuthor,
  title: `Portfolio — ${siteAuthor}`,
  description:
    "Portfolio de Tolome Didier A. — développement fullstack, architecture web et précision technique.",
  hero: {
    kicker: "Précision & Structure",
    titleLine1: "Tolome",
    titleLine2: "Didier A.",
    roles: "Fullstack Developer | Architecte Web | Expert LaTeX",
    portrait: {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBb5lhLweYmPtcKCP3X7ucUyyj2a29ygOyu8ITpitA3y9LYFd2vUE3WDGYsV9jdIZCtCq6-koDLgwOqLGo8vZ1muvne0pxYkhQEh6AZmpwva38sptC3V_BS3pho3hAXtX2H0N818Zk8ZhREvtUIQohF06gC7j3puwqQru5zMRTEs1FOc1dXePKPUvw_FDCImOclJFQtzs8k8gnJduqU320Z8GsbrJ4WjcEdK0JFK_daPCRJvTvx5ireZvwaXzM2eB1EzJkGfjdiGaI",
      alt: "Portrait professionnel de Tolome Didier A.",
    },
    /** Remplace par `/cv.pdf` après avoir ajouté le fichier dans `public/`. */
    cvHref: "#",
  },
  about: {
    sectionIndex: "01",
    title: "L'Architecte derrière le Code",
    paragraph1: {
      before:
        "Passionné par l'alliance entre la ",
      emphasis: "robustesse technique",
      after:
        " et l'élégance visuelle, je conçois des écosystèmes numériques où chaque ligne de code sert une structure globale.",
    },
    paragraph2:
      "Mon approche ne se limite pas au développement ; elle consiste à bâtir des solutions scalables et durables, comme un architecte conçoit un édifice. De la base de données complexe à l'interface fluide, je maîtrise l'ensemble de la chaîne de production.",
    stats: [
      { value: "08+", label: "Années Exp.", tone: "primary" },
      { value: "120+", label: "Projets Finis", tone: "secondary" },
      { value: "45+", label: "Clients Heureux", tone: "tertiary" },
    ],
    timeline: [
      {
        period: "2021 — PRÉSENT",
        title: "Senior Web Architect",
        description:
          "Direction technique sur des projets SaaS complexes et architecture cloud.",
        tone: "primary",
      },
      {
        period: "2018 — 2021",
        title: "Fullstack Developer",
        description:
          "Développement d'applications mobiles réactives et intégration d'APIs tierces.",
        tone: "secondary",
      },
      {
        period: "2016 — 2018",
        title: "Spécialiste LaTeX & Édition",
        description:
          "Production de documents scientifiques complexes et automatisations.",
        tone: "tertiary",
      },
    ],
  },
  skills: {
    sectionIndex: "02",
    title: "Arsenal Technique",
    blurb:
      "Une sélection rigoureuse d'outils pour construire des solutions de haute performance.",
    groups: [
      {
        kind: "meter",
        icon: "terminal",
        title: "Langages",
        tone: "primary",
        items: [
          { name: "TypeScript", percent: 95 },
          { name: "Python", percent: 85 },
          { name: "Go", percent: 70 },
        ],
      },
      {
        kind: "meter",
        icon: "layers",
        title: "Frameworks",
        tone: "secondary",
        items: [
          { name: "Next.js", percent: 90 },
          { name: "NestJS", percent: 80 },
          { name: "TailwindCSS", percent: 100 },
        ],
      },
      {
        kind: "meter",
        icon: "settings",
        title: "Outils",
        tone: "tertiary",
        items: [
          { name: "Docker", percent: 85 },
          { name: "Kubernetes", percent: 65 },
          { name: "Vercel / AWS", percent: 90 },
        ],
      },
      {
        kind: "chips",
        icon: "psychology",
        title: "Soft Skills",
        tags: [
          "Leadership",
          "Problem Solving",
          "Architecture Design",
          "Mentoring",
          "Agile",
        ],
      },
    ],
  },
  projects: {
    title: "Réalisations Marquantes",
    filters: [
      { id: "all", label: "Tous" },
      { id: "web", label: "Web" },
      { id: "apps", label: "Apps" },
      { id: "latex", label: "LaTeX" },
    ],
    items: [
      {
        title: "NEON Dashboard",
        description:
          "Plateforme d'analyse prédictive pour les serveurs cloud en temps réel.",
        imageSrc:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuD-0B039E438hf2R8U4fy0MkWqEAj02lkg9QwGZ22cEGK0w93YnvIO-mib9NMMRWUxQL8AEkrhcjJrV7DqgWGm5DJNUPzm3Ca6GjKM9_f492tPAwqpS_RtoaP4R8R2qY9NuPt0KNGXL8gJscNd0TzqFWS-hXdAq_kgMU0MlFRu9B9vmcHsskb9LqnAsofDGEqmdDi9qSeYbtZXjBaCq5kYUDD6-YQIW-75VGMAd1HelHdiLo9QyioVpv4zrEFtgfZXliwm-cOcKYVg",
        imageAlt: "Interface SaaS — tableaux et visualisation de données",
        categories: ["web"],
        tags: [
          { label: "NEXT.JS", tone: "primary" },
          { label: "SUPABASE", tone: "secondary" },
        ],
        links: [
          { icon: "open_in_new", href: "#", hover: "primary" },
          { icon: "code", href: "#", hover: "white" },
        ],
      },
      {
        title: "OmniChannel API",
        description:
          "Architecture microservices gérant plus de 10M de requêtes quotidiennes.",
        imageSrc:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBHWWc_CvpI9wtp4HCN4RowqYNfAvBtiSkJUrxbZWnszGRUHNo_7mcvlW9zgx09RGF9r0GTENV7VEToHuE5AVIm8bxonysG6Ho3gj148Vcbg8O2g4Id7NOSPzXWl1ExLmzRfZSf-Pl7hfIE7Yai_0woNk83qCjRSNRKoCVpaWJQs7beegUp2b0KtqBKmh-Pk4eaxC8vDijzb6eClPiT1xImd5VdgegFzAaaA2SwIulu7cqeXWINbIL0YBfMNoc9WdNcGhTX8f-QCWY",
        imageAlt: "Réseau global et flux de données",
        categories: ["apps"],
        tags: [
          { label: "NESTJS", tone: "primary" },
          { label: "KUBERNETES", tone: "tertiary" },
        ],
        links: [{ icon: "open_in_new", href: "#", hover: "primary" }],
      },
      {
        title: "The Lab Manifesto",
        description:
          "Ouvrage technique de 400 pages avec illustrations vectorielles complexes.",
        imageSrc:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuA3Gl8KSHxhLrkreH4Y3iC1ZT7JxCzDqeYPtmhp-lrH6EjpikpGFAPkcbeXJmiJ3RxVVreYa7vQYbR3PtDnRRZzo0HB93UL3H_t2BnqGY2ckw8hdMmn3kj7zcyhFS-NRk7gUJbCymTXf3_OYdJiNlEdWfsO_z-p60UuiFCAiukZoX8hHAqoOO4-SYpZj5mQpJo2SL8OKbsw6qz_Y7u7fAZ5VjXs5bgsGt_xzbEsVjLmB0y7sOQ5VM4txendbYhA4Y2X8HwcF-CXPlg",
        imageAlt: "Document technique et formules sur fond sombre",
        categories: ["latex"],
        tags: [
          { label: "LATEX", tone: "secondary" },
          { label: "EDITORIAL", tone: "neutral" },
        ],
        links: [{ icon: "description", href: "#", hover: "secondary" }],
      },
    ],
  },
  services: {
    title: "Services Professionnels",
    items: [
      {
        icon: "rocket_launch",
        title: "Web Performance",
        description:
          "Optimisation de Core Web Vitals, déploiement sur Edge et architecture serverless pour une vitesse fulgurante.",
        price: "Dès 1500€",
        tone: "primary",
        featured: false,
      },
      {
        icon: "cloud_done",
        title: "Fullstack Architecture",
        description:
          "Conception complète de votre produit SaaS, du schéma de base de données à l'expérience utilisateur finale.",
        price: "Sur devis",
        tone: "secondary",
        featured: true,
      },
      {
        icon: "auto_awesome",
        title: "Design LaTeX Premium",
        description:
          "Création de templates universitaires, rapports d'entreprise ou livres blancs avec une précision typographique millimétrée.",
        price: "Dès 800€",
        tone: "tertiary",
        featured: false,
      },
    ],
  },
  latexExpertise: {
    title: "L'Expertise LaTeX",
    intro:
      "Plus qu'un simple outil, LaTeX est ma signature pour la documentation de haute précision. Je transforme vos données complexes en documents d'une clarté absolue.",
    features: [
      "Bibliographies auto",
      "Diagrammes TikZ",
      "Indexation massive",
      "Export PDF/A-1b",
    ],
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAHKSlmn0q5DFsq99iYFZvcBz4itxgnmbNcNc9UmMbaN6DSeGhwS3rhrV4XUu13rCHg92jfxiPJZTZVuGUrsxZ5uBbV_RwQ5fpf_50_xsev-jlkpgeEQ175-iUOW-OukBBY8GJkzJu5xRsw8eBAUgLIcvSciAg-n9LbL2IAl9QfZnD0eG1y8ocpRr7f4wddLGqL606nDzvMy-0c9WU6hTsOa8C5jjwOlRpGL3VlAdjy1ho2_xQmXQwnmPOo8dwFfcQSeksYRtnWLi4",
    imageAlt:
      "Document technique imprimé — formules et mise en page soignées",
    badge: "INTERACTIF",
  },
  testimonials: {
    title: "Ils m'ont fait confiance",
    items: [
      {
        quote:
          "Sa capacité à comprendre les enjeux business tout en maintenant une rigueur technique exceptionnelle est rare. Le Dashboard qu'il a bâti pour nous a transformé notre vision de la donnée.",
        name: "Marc Lefebvre",
        role: "CTO @ InnovaTech",
        imageSrc:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuDFzc5iQAobeYq9eiOrz5BWW3uzShgQkfPd96_Zzj5sgXAhqjQbQUGV-zB1iUJUmu3x1Gkt9JM_ubG7GxwU044mi_v8BHizpltodRls62Eg-6fofxa1AB9z-mzsHpYFY3z8QOomebKx_79uAc_9Pi-12v-Buhit23DP6i2unic7mACXTVjgxtEZBSkfH4HV6E71BRL5o0ULC1lUT5sekyEKf9mek22q6i1_LcrGekNQY-5TRqBNXGqKY0jn5US1pGRkBcrE59jbhgg",
        imageAlt: "Portrait client — cadre en environnement professionnel",
        accent: "primary",
      },
      {
        quote:
          "Les templates LaTeX créés pour nos rapports annuels sont d'une qualité inégalée. Précision, respect des standards et automatisation parfaite.",
        name: "Sophie Morel",
        role: "Directrice de Recherche @ CNRS",
        imageSrc:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuA95qi89IMRn2VgOiopygm54_XSAJzY4GjTgOqEVuRyUq_5PiTWVspwuinJXIv4U_R7qy7toeJghpUNiQYcCNQNx886QTJcZiyvx7wJZnYBC0Rviq2UZ1TAfHmNlyFo7cFyttRAbVQu1OfdRiTnB04MkNdtFfvlu5zH_9k5GDlMExK3CLbTRnIkQvItGvdVpi8X0b91A4CqRo0ElADhpz-VhlK5a1MuqJpgsIUWQfoIgpVQJwHaSHdvvaJN55tqidS7azlcfLyGhGU",
        imageAlt: "Portrait cliente — studio",
        accent: "secondary",
      },
    ],
  },
  contact: {
    titleBeforeBreak: "Envie de bâtir",
    titleAccent: "votre prochain projet ?",
    intro:
      "Actuellement ouvert à de nouvelles collaborations. Parlons de vos idées et voyons comment les structurer.",
    email: "hello@example.com",
    location: "Paris, France (Full Remote)",
    socials: [
      { label: "LinkedIn", href: "https://linkedin.com", tone: "primary" },
      { label: "GitHub", href: "https://github.com", tone: "surface" },
      { label: "Twitter", href: "https://twitter.com", tone: "secondary" },
    ],
  },
  footer: {
    copyrightStartYear: 2017,
    tagline: "Built with Precision.",
    links: [
      { label: "GitHub", href: "https://github.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Twitter", href: "https://twitter.com" },
      { label: "Codepen", href: "https://codepen.io" },
    ],
  },
} as const;
