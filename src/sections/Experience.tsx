import { experience } from "@/data";
import { FadeIn } from "@/components/common/FadeIn";
import { Badge, Container, Section, SectionHeading } from "@/components/ui";

export function Experience() {
  return (
    <Section id="experience" aria-label="Expérience">
      <Container>
        <FadeIn>
          <SectionHeading
            label="Expérience"
            title="Mon parcours professionnel"
            subtitle="Des missions variées au croisement du développement et du design."
          />
        </FadeIn>

        <div className="relative mx-auto max-w-3xl space-y-8 before:absolute before:top-3 before:left-[11px] before:h-[calc(100%-24px)] before:w-px before:bg-gradient-to-b before:from-accent before:via-border before:to-transparent md:before:left-1/2 md:before:-translate-x-px">
          {experience.map((item, index) => (
            <FadeIn key={item.id} delay={index * 0.1}>
              <div className="relative pl-10 md:pl-0">
                <div className="absolute top-3 left-0 z-10 size-[23px] rounded-full border-2 border-accent bg-bg-primary md:left-1/2 md:-translate-x-1/2" />

                <div className="glass rounded-2xl p-8 transition-all duration-300 hover:border-accent/30 md:mx-auto md:max-w-lg">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary">
                        {item.role}
                      </h3>
                      <p className="text-accent">{item.company}</p>
                    </div>
                    <span className="shrink-0 font-mono text-sm text-text-secondary">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
