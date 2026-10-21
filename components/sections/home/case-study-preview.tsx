import Link from "next/link";
import { caseStudies } from "@/content/case-studies";
import { industries } from "@/content/industries";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function CaseStudyPreview() {
  const featured = caseStudies.slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="Case studies"
          title="Results we are proud to show"
          description="Sample case studies below use placeholder figures for layout review. They will be replaced with approved client results before launch."
        />
      </Reveal>
      <div className="mt-16 grid gap-5 lg:grid-cols-3">
        {featured.map((study) => {
          const industry = industries.find((item) => item.slug === study.industrySlug);
          return (
            <Reveal key={study.slug} className="h-full">
              <SpotlightCard className="h-full">
                <Link href={`/case-studies/${study.slug}`} className="flex h-full flex-col gap-5 p-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                  <p className="text-xs font-semibold tracking-wider text-accent-text uppercase">
                    {industry?.name} · Sample
                  </p>
                  <h3 className="font-display text-xl leading-snug font-semibold text-foreground">{study.title}</h3>
                  <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-border pt-5">
                    {study.results.slice(0, 2).map((result) => (
                      <div key={result.label}>
                        <dt className="sr-only">{result.label}</dt>
                        <dd className="gradient-text font-display text-2xl font-bold">{result.value}</dd>
                        <dd className="mt-1 text-xs text-muted-foreground">{result.label}</dd>
                      </div>
                    ))}
                  </dl>
                </Link>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
