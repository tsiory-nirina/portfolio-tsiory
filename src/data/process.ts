import type { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    title: "Découverte",
    description:
      "Compréhension des objectifs, du public cible et des contraintes du projet.",
    icon: "compass",
  },
  {
    id: 2,
    title: "Recherche",
    description:
      "Analyse concurrentielle, benchmarks et exploration des tendances visuelles.",
    icon: "search",
  },
  {
    id: 3,
    title: "Wireframing",
    description:
      "Structuration des parcours utilisateurs et création des wireframes.",
    icon: "layout",
  },
  {
    id: 4,
    title: "Design",
    description:
      "Conception UI haute fidélité, design system et prototypes interactifs.",
    icon: "palette",
  },
  {
    id: 5,
    title: "Développement",
    description:
      "Intégration frontend performante, responsive et accessible.",
    icon: "code",
  },
  {
    id: 6,
    title: "Livraison",
    description:
      "Tests, optimisations, déploiement et accompagnement post-lancement.",
    icon: "rocket",
  },
];
