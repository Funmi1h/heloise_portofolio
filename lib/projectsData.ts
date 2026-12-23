export type Project = {
  id: number;
  title: string;
  description: {
    en: string;
    fr: string;
  };
  liveUrl: string;
  role: {
    en: string;
    fr: string;
  };
  stack: string;
  image: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "TaskFlow",
    description: {
      en: "Team task & Kanban dashboard app",
      fr: "Application de gestion de tâches en équipe",
    },
    liveUrl: "https://github.com/Funmi1h/gestion-tache",
    role: {
      en: "Backend & UI",
      fr: "Backend et UI",
    },
    stack: "Laravel",
    image: "/images/taskflow.png",
  },
  {
    id: 2,
    title: "Sève",
    description: {
      en: "Daily planner adapted to your energy.",
      fr: "Planificateur adapté à ton énergie.",
    },
    liveUrl: "https://seve-seven-lime.vercel.app/",
    role: {
      en: "Design & Full-stack",
      fr: "Conception & Full-stack",
    },
    stack: "Next.js, React, TypeScript, Supabase, Web Push",
    image: "/images/seve.png",
  },
  {
    id: 3,
    title: "EventPilot",
    description: {
      en: "Event manager with tasks, budget & QR passes.",
      fr: "Gestion d'événements : tâches, budget & pass QR.",
    },
    liveUrl: "https://github.com/Funmi1h/EventPilot",
    role: {
      en: "Architecture, Backend & Integration",
      fr: "Architecture, Backend & Intégration",
    },
    stack: "Flutter, Dart, GetX, Supabase",
    image: "/images/eventPilot.png",
  },
  {
    id: 4,
    title: "Portfolio",
    description: {
      en: "Interactive desk-inspired web portfolio.",
      fr: "Portfolio web interactif inspiré d'un bureau.",
    },
    liveUrl: "https://github.com/Funmi1h/portofolio",
    role: {
      en: "Design & Full-stack",
      fr: "Design & Full-stack",
    },
    stack: "Next.js, React, TypeScript, Motion, CSS Modules",
    image: "/images/portfolio.png",
  },
];