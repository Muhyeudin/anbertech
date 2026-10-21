import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
};

/** The "A" mark. Matches public/brand/logo-icon.svg. */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("size-8 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="anber-mark"
          x1="8"
          y1="43"
          x2="40"
          y2="5"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#F59E0B" />
          <stop offset="0.5" stopColor="#7C3AED" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <path
        d="M24 5 L8 43 M24 5 L40 43 M13.9 29 L34.1 29"
        fill="none"
        stroke="url(#anber-mark)"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="url(#anber-mark)">
        <circle cx="24" cy="5" r="3.5" />
        <circle cx="8" cy="43" r="3.5" />
        <circle cx="40" cy="43" r="3.5" />
        <circle cx="13.9" cy="29" r="3" />
        <circle cx="34.1" cy="29" r="3" />
      </g>
    </svg>
  );
}

type LogoProps = {
  /** "full" shows the mark and wordmark. "icon" shows the mark only. */
  variant?: "full" | "icon";
  className?: string;
};

/**
 * Header and footer logo. The wordmark uses currentColor, so it follows the
 * active theme without a separate light and dark asset.
 */
export function Logo({ variant = "full", className }: LogoProps) {
  if (variant === "icon") {
    return <LogoMark className={className} />;
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-display text-foreground text-xl leading-none">
        <span className="font-bold">Anber</span>
        <span className="font-normal">Tech</span>
      </span>
      <span className="sr-only">AnberTech home</span>
    </span>
  );
}
