import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
};

/** Eyebrow, heading and optional lead paragraph. Used at the top of every section. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className="mb-4 font-display text-sm font-semibold tracking-widest text-accent-text uppercase">
          {eyebrow}
        </p>
      )}
      <Heading className="font-display text-3xl leading-tight font-bold text-foreground sm:text-4xl lg:text-5xl">
        {title}
      </Heading>
      {description && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  );
}
