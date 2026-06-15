import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "sv-pressing",
    slug: "sv-pressing",
    title: "SV Pressing",
    description:
      "Plateforme de gestion de pressing avec suivi en temps réel des commandes et application mobile client.",
    longDescription:
      "SV Pressing est une plateforme digitale complète pour la gestion d'un réseau de pressings. Elle combine un tableau de bord web, un suivi en temps réel des commandes et une application mobile Ionic pour les clients. J'ai conçu l'identité visuelle, les interfaces et développé le frontend.",
    coverImage: "/images/projects/sv-pressing-landing.png",
    coverGradient: "from-emerald-400 via-teal-400 to-cyan-500",
    world: "both",
    gallery: [
      "/images/projects/sv-pressing-1.jpg",
      "/images/projects/sv-pressing-2.jpg",
      "/images/projects/sv-pressing-3.jpg",
    ],
    tags: ["React", "Tailwind CSS", "PostgreSQL", "Ionic Framework"],
    challenges: [
      "Suivi en temps réel des statuts de commandes multi-agences",
      "Design d'une expérience mobile cohérente avec Ionic",
      "Gestion des notifications push pour les clients",
      "Tableau de bord analytique pour les gérants",
    ],
    results: [
      "Digitalisation complète du parcours client",
      "Réduction de 45 % des appels de suivi client",
      "Application mobile notée 4,7/5 par les utilisateurs",
      "Gain de productivité de 30 % pour les équipes terrain",
    ],
    liveUrl: "https://svpressing.com/",
    repoUrl: "#",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
