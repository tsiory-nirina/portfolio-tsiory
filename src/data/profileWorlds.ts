import type { ProfileWorld } from "@/types";

export const profileWorlds: ProfileWorld[] = [
  {
    id: "dev",
    title: "Frontend Developer",
    subtitle: "Développement Web",
    description:
      "Applications web modernes, performantes et maintenables avec React, Next.js et TypeScript.",
    image: "/images/profile-dev.png",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Vue.js",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
    ],
    cvUrl: "/cv/cv-dev.pdf",
    cvLabel: "CV Développeuse",
    accentClass: "from-violet-500/20 to-indigo-500/10",
    borderClass: "border-violet-200 hover:border-violet-400",
  },
  {
    id: "design",
    title: "Digital Designer",
    subtitle: "Design & Création",
    description:
      "Identités visuelles, UI/UX, branding et supports graphiques qui racontent une histoire.",
    image: "/images/profile-design.png",
    skills: [
      "UI/UX Design",
      "Branding",
      "Logo Design",
      "Figma",
      "Photoshop",
      "Illustrator",
      "Packaging",
    ],
    cvUrl: "/cv/cv-design.pdf",
    cvLabel: "CV Designer",
    accentClass: "from-rose-400/20 to-amber-400/10",
    borderClass: "border-rose-200 hover:border-rose-400",
  },
];
