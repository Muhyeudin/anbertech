import { trustedTech } from "@/content/company";

/** Infinite marquee of the technologies we ship with. Paused for reduced motion. */
export function TrustBar() {
  const items = [...trustedTech, ...trustedTech];

  return (
    <section aria-label="Technologies we work with" className="border-y border-border bg-surface/40 py-6">
      <p className="mb-4 text-center text-xs font-semibold tracking-widest text-muted-foreground uppercase">
        Built with the platforms your team already trusts
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="animate-marquee flex w-max gap-4">
          {items.map((item, index) => (
            <li
              key={`${item}-${index}`}
              aria-hidden={index >= trustedTech.length || undefined}
              className="glass rounded-full px-5 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
