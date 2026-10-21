import { homeFaqs } from "@/content/company";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqList } from "@/components/ui/faq-list";

export function HomeFaq() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-24 sm:px-6">
      <Reveal>
        <SectionHeading eyebrow="FAQ" title="Questions we hear most often" />
      </Reveal>
      <Reveal className="mt-12">
        <FaqList items={homeFaqs} />
      </Reveal>
    </section>
  );
}
