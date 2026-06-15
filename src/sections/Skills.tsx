import { skills } from "@/data";
import { FadeIn } from "@/components/common/FadeIn";
import { Stagger, StaggerItem } from "@/components/common/Stagger";
import {
  Container,
  ProgressBar,
  Section,
  SectionHeading,
} from "@/components/ui";

const categories = [...new Set(skills.map((s) => s.category))];

export function Skills() {
  return (
    <Section id="skills" aria-label="Compétences">
      <Container>
        <FadeIn>
          <SectionHeading
            label="Compétences"
            title="Expertise technique & créative"
            subtitle="Un savoir-faire double : code performant et design soigné."
            align="center"
          />
        </FadeIn>

        <Stagger className="grid gap-8 lg:grid-cols-2">
          {categories.map((category) => {
            const categorySkills = skills.filter((s) => s.category === category);
            return (
              <StaggerItem key={category}>
                <div className="glass group rounded-2xl p-8 transition-all duration-300 hover:border-accent/30">
                  <h3 className="mb-8 text-xl font-semibold text-text-primary">
                    {category}
                  </h3>
                  <div className="space-y-5">
                    {categorySkills.map((skill, i) => (
                      <ProgressBar
                        key={skill.name}
                        label={skill.name}
                        value={skill.level}
                        delay={i * 0.05}
                      />
                    ))}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
