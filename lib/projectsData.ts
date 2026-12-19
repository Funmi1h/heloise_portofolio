export type Project = {
  id: number;
  title: string;
  description: string;
  liveLabel: string;
  liveUrl: string;
  role: string;
  stack: string;
  image: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Projet Un",
    description: "Site portfolio créatif et minimaliste.",
    liveLabel: "projet1.fr",
    liveUrl: "https://example.com",
    role: "Design & Dev",
    stack: "Next.js, Motion, CSS",
    image: "/images/carnet.png",
  },
  {
    id: 2,
    title: "Projet Deux",
    description: "Application web interactive sur mesure.",
    liveLabel: "projet2.fr",
    liveUrl: "https://example.com",
    role: "Front-end",
    stack: "React, TypeScript",
    image: "/images/camera.png",
  },
  {
    id: 3,
    title: "Projet Trois",
    description: "Identité visuelle et expérience éditoriale.",
    liveLabel: "projet3.fr",
    liveUrl: "https://example.com",
    role: "UI/UX & Code",
    stack: "Next.js, SVG",
    image: "/images/carnet.png",
  },
];