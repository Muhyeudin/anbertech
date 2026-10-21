"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { NavGroup } from "@/config/navigation";
import { cn } from "@/lib/utils";

type NavDropdownProps = {
  label: string;
  href: string;
  groups: NavGroup[];
};

/**
 * Mega menu for the Services and Industries entries. Opens on hover or focus,
 * toggles on click, and closes on Escape or when focus leaves the component.
 */
export function NavDropdown({ label, href, groups }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);
  const wide = groups.length > 1;

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        onFocus={() => setOpen(true)}
        className={cn(
          "hover:bg-elevated/70 hover:text-foreground focus-visible:outline-focus inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-3",
          isActive || open ? "text-foreground" : "text-muted-foreground",
        )}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className={cn(
          "glass absolute top-full left-1/2 mt-3 -translate-x-1/2 rounded-2xl p-6 shadow-2xl shadow-black/30",
          wide ? "w-[min(92vw,56rem)]" : "w-80",
        )}
      >
        <div className={cn("grid gap-6", wide ? "sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1")}>
          {groups.map((group) => (
            <div key={group.title}>
              <p className="font-display text-accent-text mb-3 text-xs font-semibold tracking-wider uppercase">
                {group.title}
              </p>
              <ul className="space-y-1">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-muted-foreground hover:bg-elevated hover:text-foreground focus-visible:outline-focus block rounded-lg px-2 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-border mt-6 flex items-center justify-between border-t pt-4 text-sm">
          <span className="text-muted-foreground">
            Not sure where to start? We will map it for you.
          </span>
          <Link
            href={href}
            onClick={() => setOpen(false)}
            className="text-primary-text font-semibold hover:underline"
          >
            View all {label.toLowerCase()} →
          </Link>
        </div>
      </div>
    </div>
  );
}
