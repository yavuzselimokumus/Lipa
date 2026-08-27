import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ConversionEvent } from "@/lib/analytics";
import { TrackedLink } from "@/components/ui/TrackedLink";

type Variant = "primary" | "secondary" | "ghost" | "dark";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold tracking-wide transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-burgundy text-cream hover:bg-burgundy-deep active:scale-[0.98] shadow-[0_1px_0_rgba(255,255,255,0.08)_inset,0_8px_20px_-8px_rgba(124,37,48,0.55)]",
  secondary:
    "bg-transparent text-ink border border-ink/25 hover:border-ink hover:bg-ink/5 active:scale-[0.98]",
  dark: "bg-cream text-ink hover:bg-white active:scale-[0.98]",
  ghost: "bg-white/10 text-cream border border-cream/30 hover:bg-white/20 active:scale-[0.98]",
};

const sizes: Record<Size, string> = {
  md: "h-12 px-6 text-[0.8125rem] uppercase",
  lg: "h-14 px-8 text-sm uppercase",
};

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: React.ReactNode;
  event?: ConversionEvent;
  external?: boolean;
  onClick?: () => void;
}

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  icon,
  event,
  external,
  onClick,
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href && event) {
    return (
      <TrackedLink href={href} event={event} className={classes} external={external}>
        {children}
        {icon}
      </TrackedLink>
    );
  }

  if (href) {
    if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
      return (
        <a
          href={href}
          className={classes}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {children}
          {icon}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
        {icon}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
      {icon}
    </button>
  );
}
