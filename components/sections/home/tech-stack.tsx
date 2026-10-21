import { techStackGroups } from "@/content/company";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function TechStack() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="Tech stack"
          title="Proven tools, chosen for your constraints"
          description="We pick the stack for your team, budget and compliance needs, and we stay vendor-neutral."
        />
      </Reveal>
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {techStackGroups.map((group) => (
          <Reveal key={group.title} className="glass rounded-2xl p-6">
            <h3 className="font-display text-sm font-semibold tracking-wider text-foreground uppercase">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
