"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processSteps } from "@/content/company";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Sticky "how we work" section. On desktop, scrolling moves the track
 * horizontally with GSAP ScrollTrigger. On small screens and for reduced motion,
 * the steps stack vertically and nothing is pinned.
 */
export function ProcessTimeline() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    gsap.registerPlugin(ScrollTrigger);

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const element = track.current;
      const container = section.current;
      if (!element || !container) return;

      const distance = () => element.scrollWidth - window.innerWidth + 96;
      const tween = gsap.to(element, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top+=96",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={section} aria-labelledby="process-heading" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="How we work"
          title="A clear path from first call to measurable results"
          description="Five steps, each with a decision you control. No surprises, and every phase ends with working software or a signed-off plan."
        />
      </div>

      <ol ref={track} className="mx-auto mt-16 flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:mt-20 lg:w-max lg:max-w-none lg:flex-row lg:gap-8 lg:px-24">
        {processSteps.map((step, index) => (
          <li
            key={step.title}
            className="glass relative flex flex-col gap-4 rounded-3xl p-8 lg:w-[380px] lg:shrink-0"
          >
            <span className="gradient-text font-display text-6xl font-bold" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-2xl font-semibold text-foreground">{step.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
