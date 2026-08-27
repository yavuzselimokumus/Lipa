import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "light",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em]",
            align === "center" && "justify-center",
            tone === "dark" ? "text-gold-soft" : "text-burgundy"
          )}
        >
          <span
            className={cn(
              "h-px w-8",
              tone === "dark" ? "bg-gold-soft/70" : "bg-burgundy/60"
            )}
            aria-hidden
          />
          {eyebrow}
        </p>
      )}
      <Tag
        className={cn(
          "font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl",
          tone === "dark" ? "text-cream" : "text-ink"
        )}
      >
        {title}
      </Tag>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-cream/75" : "text-ink/70"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
