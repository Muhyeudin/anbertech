import { whyAnberTech } from "@/content/company";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function WhyAnberTech() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Why AnberTech"
        title="A software partner that owns the outcome, not just the ticket"
      />
      <StaggerGroup className="mt-16 grid gap-5 sm:grid-cols-2">
        {whyAnberTech.map((item, index) => (
          <StaggerItem key={item.title}>
            <SpotlightCard className="h-full">
              <div className="flex h-full gap-5 p-7">
                <span className="font-display text-3xl font-bold text-primary-text/70" aria-hidden="true">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
