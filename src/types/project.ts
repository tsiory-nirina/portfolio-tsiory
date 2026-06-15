export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  coverImage: string;
  coverGradient: string;
  world: "dev" | "design" | "both";
  gallery: string[];
  tags: string[];
  challenges: string[];
  results: string[];
  liveUrl?: string;
  repoUrl?: string;
}
