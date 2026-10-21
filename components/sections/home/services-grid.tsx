import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { ServiceIconGlyph } from "@/components/icons/service-icon";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { SectionHeading } from "@/components/ui/section-heading";

const FEATURED_SLUGS = ["ai-automation", "generative-ai-llm", "erp", "crm", "saas", "custom-software"];

export function ServicesGrid() {
  const featured = FEATURED_SLUGS.map((slug) => services.find((service) => service.slug === slug)).filter(
    (service) => service !== undefined,
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="What we build"
          title="Every kind of software, engineered to pay off"
          description="From AI that automates your operations to the ERP and CRM that run them. Pick a starting point, or tell us the problem."
        />
      </Reveal>

      <StaggerGroup className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((service) => (
          <StaggerItem key={service.slug} className="h-full">
            <SpotlightCard className="h-full">
              <Link href={`/services/${service.slug}`} className="flex h-full flex-col gap-4 p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary-text ring-1 ring-primary/30">
                  <ServiceIconGlyph name={service.icon} className="size-6" />
                </span>
                <h3 className="font-display text-xl font-semibold text-foreground">{service.name}</h3>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{service.tagline}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-secondary-text">
                  Explore service
                  <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <Reveal className="mt-12 text-center">
        <Link href="/services" className="font-semibold text-primary-text hover:underline">
          View all 19 services →
        </Link>
      </Reveal>
    </section>
  );
}
