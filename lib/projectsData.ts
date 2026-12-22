export type Project = {
  id: number;
  title: string;
  description: string;
  liveUrl: string;
  role: string;
  stack: string;
  image: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "TaskFlow",
    description: "Team task & Kanban dashboard app",
    liveUrl: "https://github.com/Funmi1h/gestion-tache",
    role: "Backend et UI",
    stack: "Laravel",
    image: "/images/taskflow.png",
  },
  {
    id: 2,
    title: "Sève",
    description: "Daily planner adapted to your energy.",
    liveUrl: "https://seve-seven-lime.vercel.app/",
    role: "Conception & Full-stack",
    stack: "Next.js, React, TypeScript, Supabase, Web Push",
    image: "/images/seve.png",
  },
    {
    id: 3,
    title: "EventPilot",
    description:
      "Application de gestion d'événements : tâches, budget, dépenses et inscriptions publiques avec pass QR code.",
    liveUrl: "https://github.com/Funmi1h/EventPilot",
    role: "Architecture, Backend & Intégration",
    stack: "Flutter, Dart, GetX, Supabase",
    image: "/images/eventPilot.png",
  },

    {
    id: 4,
    title: "Portfolio",
    description: "Interactive desk-inspired web portfolio.",
    liveUrl: "https://github.com/Funmi1h/portofolio", 
    role: "Design & Full-stack",
    stack: "Next.js, React, TypeScript, Motion, CSS Modules",
    image: "/images/portfolio.png",
  },
];