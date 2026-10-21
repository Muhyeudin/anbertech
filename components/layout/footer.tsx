import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import { footerNav, legalNav } from "@/config/navigation";
import { siteConfig } from "@/config/site.config";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";

const socialLinks = [
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: FaLinkedinIn },
  { label: "GitHub", href: siteConfig.social.github, Icon: FaGithub },
  { label: "YouTube", href: siteConfig.social.youtube, Icon: FaYoutube },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export function SiteFooter() {
  const { contact } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="border-border bg-surface/50 relative mt-24 border-t">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-40"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <Link
              href="/"
              aria-label="AnberTech home"
              className={`inline-block rounded-lg focus-visible:outline-offset-4 ${focusRing}`}
            >
              <Logo />
            </Link>
            <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`AnberTech on ${label}`}
                  className="border-border text-muted-foreground hover:border-primary-text hover:text-foreground focus-visible:outline-focus inline-flex size-10 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-3"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h2 className="font-display text-foreground mb-4 text-sm font-semibold">
                  {group.title}
                </h2>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`text-muted-foreground hover:text-foreground text-sm transition-colors ${focusRing}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="space-y-5 lg:col-span-3">
            <h2 className="font-display text-foreground text-sm font-semibold">Talk to us</h2>
            <ul className="text-muted-foreground space-y-3 text-sm">
              <li className="flex gap-3">
                <Mail className="text-secondary-text mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="hover:text-foreground">
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="text-secondary-text mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <a href={`tel:${contact.phoneHref}`} className="hover:text-foreground">
                  {contact.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="text-secondary-text mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                  {contact.address.locality}, {contact.address.region}, {contact.address.country}
                </span>
              </li>
            </ul>
            <Button asChild variant="gradient" size="sm">
              <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer">
                Book a free consultation
              </a>
            </Button>
          </div>
        </div>

        <div className="border-border text-muted-foreground mt-14 flex flex-col gap-4 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`hover:text-foreground ${focusRing}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
