import Link from "next/link";
import { industries } from "@/content/industries";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function IndustriesStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="Industries"
          title="Deep experience in the sectors that run on complex operations"
          description="We understand the rules, data and workflows of each industry we serve, and design around them from the first sprint."
        />
      </Reveal>
      <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((industry) => (
          <li key={industry.slug}>
            <Link
              href={`/industries/${industry.slug}`}
              className="glass group flex h-full items-center justify-between gap-3 rounded-2xl px-5 py-4 transition-colors hover:border-secondary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <span className="font-display font-semibold text-foreground">{industry.name}</span>
              <span aria-hidden="true" className="text-secondary-text transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
