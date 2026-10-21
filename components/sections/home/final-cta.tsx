import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
      <Reveal className="glass relative isolate overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-16">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div aria-hidden="true" className="absolute -top-24 left-1/2 -z-10 h-64 w-[640px] -translate-x-1/2 rounded-full bg-primary/30 blur-3xl" />
        <h2 className="font-display text-3xl font-bold text-foreground sm:text-5xl">
          Ready to build software that <span className="gradient-text">pays for itself</span>?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          Tell us about the problem. We will reply within one business day with a clear recommendation and a rough
          estimate, at no cost.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button asChild variant="gradient" size="lg">
            <Link href="/get-a-quote">Get a quote</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer">
              Book a free consultation
            </a>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
