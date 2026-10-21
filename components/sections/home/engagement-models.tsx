import Link from "next/link";
import { Check } from "lucide-react";
import { engagementModels } from "@/content/company";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

export function EngagementModels() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="Engagement models"
          title="Choose how you want to buy software"
          description="Each model suits a different kind of project. We recommend one after discovery, and you can switch as your needs change."
        />
      </Reveal>
      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {engagementModels.map((model) => (
          <Reveal key={model.name} className="glass flex flex-col gap-5 rounded-3xl p-8">
            <div>
              <h3 className="font-display text-2xl font-semibold text-foreground">{model.name}</h3>
              <p className="mt-1 text-sm text-secondary-text">{model.best}</p>
            </div>
            <p className="text-muted-foreground">{model.description}</p>
            <ul className="flex-1 space-y-3">
              {model.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-foreground">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-text" />
                  {point}
                </li>
              ))}
            </ul>
            <Button asChild variant="outline">
              <Link href="/pricing">Compare engagement models</Link>
            </Button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
