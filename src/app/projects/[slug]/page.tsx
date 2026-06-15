import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getProjectBySlug } from "@/data";
import { ProjectCover } from "@/components/common/ProjectCover";
import { GitHubIcon } from "@/components/icons";
import { Badge, Container, buttonClassName } from "@/components/ui";
import { cn } from "@/lib";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const { projects } = await import("@/data");
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Projet introuvable" };
  return {
    title: `${project.title} — Case Study`,
    description: project.description,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-bg-primary pt-24 pb-20">
      <Container>
        <Link
          href="/#projects"
          className="mb-10 inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft size={16} />
          Retour au dev
        </Link>

        <ProjectCover
          project={project}
          overlay="bottom"
          className="mb-12 h-64 rounded-2xl md:h-80"
        >
          <div className="absolute inset-x-0 bottom-0 z-10 p-10">
            <div className="mb-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} className="border-white/20 bg-white/10 text-white">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-3xl font-bold text-white md:text-5xl">
              {project.title}
            </h1>
          </div>
        </ProjectCover>

        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-10">
            <section>
              <h2 className="mb-4 text-xl font-semibold text-text-primary">
                Aperçu du projet
              </h2>
              <p className="leading-relaxed text-text-secondary">
                {project.longDescription}
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold text-text-primary">
                Défis rencontrés
              </h2>
              <ul className="space-y-3">
                {project.challenges.map((c) => (
                  <li
                    key={c}
                    className="flex gap-3 text-sm leading-relaxed text-text-secondary"
                  >
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    {c}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold text-text-primary">
                Résultats obtenus
              </h2>
              <ul className="space-y-3">
                {project.results.map((r) => (
                  <li
                    key={r}
                    className="flex gap-3 text-sm leading-relaxed text-text-secondary"
                  >
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-400" />
                    {r}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="mb-6 text-xl font-semibold text-text-primary">
                Galerie
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {project.gallery.map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br text-white/30",
                      project.coverGradient,
                    )}
                  >
                    <span className="text-2xl font-bold">0{i + 1}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="glass rounded-2xl p-6">
              <h3 className="mb-4 font-semibold text-text-primary">Liens</h3>
              <div className="flex flex-col gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClassName("primary", "w-full text-sm")}
                  >
                    <ExternalLink size={14} />
                    Voir la démo
                  </a>
                )}
                {project.repoUrl && project.repoUrl !== "#" && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClassName("secondary", "w-full text-sm")}
                  >
                    <GitHubIcon size={14} />
                    Code source
                  </a>
                )}
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <h3 className="mb-4 font-semibold text-text-primary">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </main>
  );
}
