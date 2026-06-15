import { MapPin } from "lucide-react";
import { profile } from "@/data";
import { FadeIn } from "@/components/common/FadeIn";
import { Stagger, StaggerItem } from "@/components/common/Stagger";
import { Card, Container, Section, SectionHeading } from "@/components/ui";

export function About() {
  return (
    <Section id="about" aria-label="À propos" className="bg-bg-secondary/30">
      <Container>
        <FadeIn>
          <SectionHeading
            label="À propos"
            title="Créatrice d'expériences digitales"
            subtitle="Développement web et design digital au service de projets ambitieux."
          />
        </FadeIn>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn delay={0.1}>
            <div className="space-y-6">
              {profile.bio.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 30)}
                  className="text-lg leading-relaxed text-text-secondary"
                >
                  {paragraph}
                </p>
              ))}
              <div className="flex items-center gap-2 text-text-secondary">
                <MapPin size={16} className="text-accent" />
                <span>{profile.location}</span>
              </div>
            </div>
          </FadeIn>

          <Stagger className="grid grid-cols-2 gap-4">
            {profile.highlights.map((item) => (
              <StaggerItem key={item.label}>
                <Card glow className="group text-center">
                  <p className="text-3xl font-bold text-accent transition-transform duration-300 group-hover:scale-110 md:text-4xl">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm text-text-secondary">{item.label}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
