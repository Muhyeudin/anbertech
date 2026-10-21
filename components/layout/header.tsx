"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNav } from "@/config/navigation";
import { siteConfig } from "@/config/site.config";
import { useScrolled } from "@/hooks/use-scrolled";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/brand/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NavDropdown } from "@/components/layout/nav-dropdown";
import { cn } from "@/lib/utils";

const linkClass =
  "rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-elevated/70 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus";

export function SiteHeader() {
  const scrolled = useScrolled();
  const pathname = usePathname();

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
        scrolled ? "glass shadow-lg shadow-black/20" : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <Link
          href="/"
          aria-label="AnberTech home"
          className="focus-visible:outline-focus shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {primaryNav.map((entry) => (
            <li key={entry.href}>
              {entry.groups ? (
                <NavDropdown label={entry.label} href={entry.href} groups={entry.groups} />
              ) : (
                <Link
                  href={entry.href}
                  aria-current={pathname === entry.href ? "page" : undefined}
                  className={cn(
                    linkClass,
                    pathname === entry.href ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {entry.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild variant="outline" size="sm" className="hidden xl:inline-flex">
            <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer">
              Book a free consultation
            </a>
          </Button>
          <Button asChild variant="gradient" size="sm" className="hidden sm:inline-flex">
            <Link href="/get-a-quote">Get a quote</Link>
          </Button>
          <MobileNav />
        </div>
      </nav>
    </header>
  );
}
