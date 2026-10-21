import { testimonials } from "@/content/company";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients say after launch"
          description="Sample testimonials for layout review. Replace with approved client quotes before launch."
        />
      </Reveal>
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {testimonials.map((item) => (
          <Reveal key={item.author} className="glass flex flex-col gap-6 rounded-2xl p-7">
            <blockquote className="flex-1 text-lg leading-relaxed text-foreground">“{item.quote}”</blockquote>
            <figcaption className="text-sm">
              <span className="block font-semibold text-foreground">{item.author}</span>
              <span className="text-muted-foreground">{item.company}</span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
