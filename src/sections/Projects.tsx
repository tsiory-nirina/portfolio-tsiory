import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "@/data";
import { FadeIn } from "@/components/common/FadeIn";
import { ProjectCover } from "@/components/common/ProjectCover";
import { GitHubIcon } from "@/components/icons";
import {
  Badge,
  Container,
  Section,
  SectionHeading,
  buttonClassName,
} from "@/components/ui";

const worldLabels = {
  dev: "Développement",
  design: "Design",
  both: "Dev + Design",
};

export function Projects() {
  return (
    <Section id="projects" aria-label="Développement">
      <Container narrow={false} className="max-w-3xl">
        <FadeIn>
          <SectionHeading
            label="Développement"
            title="Projets web"
            subtitle="Applications et plateformes où le code rencontre l'expérience utilisateur."
          />
        </FadeIn>

        <div className="space-y-10">
          {projects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.1}>
              <article className="group overflow-hidden rounded-3xl border border-border bg-white text-center shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-accent/5">
                <ProjectCover
                  project={project}
                  className="h-52 md:h-64"
                >
                  <Badge className="absolute top-4 left-1/2 z-10 -translate-x-1/2 border-white/30 bg-black/30 text-white backdrop-blur-sm">
                    {worldLabels[project.world]}
                  </Badge>
                </ProjectCover>

                <div className="p-8">
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-text-secondary md:text-base">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    {project.liveUrl && (
                      <>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={buttonClassName("primary", "text-xs px-5 py-2")}
                        >
                          <ExternalLink size={14} />
                          Démo
                        </a>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={buttonClassName("outline", "text-xs px-5 py-2")}
                        >
                          Voir le projet
                          <ArrowUpRight size={14} />
                        </a>
                      </>
                    )}
                    {project.repoUrl && project.repoUrl !== "#" && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonClassName("secondary", "text-xs px-5 py-2")}
                      >
                        <GitHubIcon size={14} />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
