"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site.config";

const items = [
  { value: siteConfig.stats.projectsDelivered, suffix: "+", label: "Projects delivered" },
  { value: siteConfig.stats.clients, suffix: "+", label: "Clients served" },
  { value: siteConfig.stats.countries, suffix: "", label: "Countries" },
  { value: siteConfig.stats.yearsInBusiness, suffix: "+", label: "Years building software" },
  { value: siteConfig.stats.clientSatisfaction, suffix: "%", label: "Client satisfaction" },
];

/** Counts up from zero the first time the value scrolls into view. */
function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setValue(0);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1400;
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(to * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section aria-label="Company statistics" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <dl className="glass grid grid-cols-2 gap-8 rounded-3xl p-8 sm:p-10 lg:grid-cols-5">
        {items.map((item) => (
          <div key={item.label} className="text-center">
            <dt className="order-2 mt-2 text-sm text-muted-foreground">{item.label}</dt>
            <dd className="order-1 font-display text-4xl font-bold text-foreground sm:text-5xl">
              <CountUp to={item.value} suffix={item.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
