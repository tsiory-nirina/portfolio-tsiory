import {
  Code,
  Image,
  Layers,
  Layout,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { services } from "@/data";
import { FadeIn } from "@/components/common/FadeIn";
import { Stagger, StaggerItem } from "@/components/common/Stagger";
import { Card, Container, Section, SectionHeading } from "@/components/ui";

const iconMap = {
  code: Code,
  layout: Layout,
  sparkles: Sparkles,
  layers: Layers,
  image: Image,
  refresh: RefreshCw,
} as const;

export function Services() {
  return (
    <Section id="services" aria-label="Services" className="bg-bg-secondary/30">
      <Container>
        <FadeIn>
          <SectionHeading
            label="Services"
            title="Ce que je propose"
            subtitle="Des prestations sur mesure pour donner vie à vos projets digitaux."
            align="center"
          />
        </FadeIn>

        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Code;
            return (
              <StaggerItem key={service.id}>
                <Card glow className="group h-full">
                  <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-white group-hover:shadow-lg group-hover:shadow-accent/25">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {service.description}
                  </p>
                </Card>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
