"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Menu, X } from "lucide-react";
import { primaryNav } from "@/config/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Full-screen menu for small and medium screens. Grouped entries use native
 * <details> elements, so they expand from the keyboard without custom state.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="text-foreground hover:bg-elevated focus-visible:outline-focus inline-flex size-10 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-3"
      >
        {open ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <Menu className="size-5" aria-hidden="true" />
        )}
      </button>

      <div
        id={panelId}
        hidden={!open}
        className={cn(
          "bg-background/98 fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto backdrop-blur-xl",
        )}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 py-6">
          {primaryNav.map((entry) =>
            entry.groups ? (
              <details key={entry.href} className="group rounded-xl">
                <summary className="font-display text-foreground hover:bg-elevated flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-lg font-semibold">
                  {entry.label}
                  <span
                    aria-hidden="true"
                    className="text-muted-foreground transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="space-y-6 px-3 pt-2 pb-4">
                  <Link
                    href={entry.href}
                    aria-current={pathname === entry.href ? "page" : undefined}
                    className="text-primary-text block rounded-lg px-2 py-2 text-sm font-semibold"
                  >
                    View all {entry.label.toLowerCase()}
                  </Link>
                  {entry.groups.map((group) => (
                    <div key={group.title}>
                      <p className="text-accent-text mb-2 text-xs font-semibold tracking-wider uppercase">
                        {group.title}
                      </p>
                      <ul className="space-y-1">
                        {group.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              aria-current={pathname === link.href ? "page" : undefined}
                              className="text-muted-foreground hover:text-foreground block rounded-lg px-2 py-2"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            ) : (
              <Link
                key={entry.href}
                href={entry.href}
                aria-current={pathname === entry.href ? "page" : undefined}
                className="font-display text-foreground hover:bg-elevated rounded-xl px-3 py-3 text-lg font-semibold"
              >
                {entry.label}
              </Link>
            ),
          )}
        </nav>
        <div className="flex flex-col gap-3 px-4 pb-10">
          <Button asChild variant="gradient" size="lg">
            <Link href="/get-a-quote">Get a quote</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">Talk to our team</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
