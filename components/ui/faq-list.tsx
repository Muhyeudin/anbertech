import type { FaqItem } from "@/content/types";
import { ChevronDown } from "lucide-react";

/**
 * Native <details> accordion. Keyboard and screen-reader behaviour comes from
 * the browser, and the answers stay in the HTML for search engines.
 */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-surface/50">
      {items.map((item) => (
        <details key={item.question} className="group px-6 py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-md font-display text-lg font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
            {item.question}
            <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
