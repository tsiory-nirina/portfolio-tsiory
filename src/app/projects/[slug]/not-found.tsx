import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg-primary px-6 text-center">
      <h1 className="text-4xl font-bold text-text-primary">Projet introuvable</h1>
      <p className="mt-4 text-text-secondary">
        Ce case study n&apos;existe pas ou a été déplacé.
      </p>
      <Link
        href="/#projects"
        className="mt-8 inline-flex items-center gap-2 text-accent hover:text-accent-light"
      >
        <ArrowLeft size={16} />
        Retour au dev
      </Link>
    </main>
  );
}
