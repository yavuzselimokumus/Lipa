"use client";

import Link from "next/link";
import { trackEvent, type ConversionEvent } from "@/lib/analytics";

export function TrackedLink({
  href,
  event,
  className,
  children,
  external,
}: {
  href: string;
  event: ConversionEvent;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const isExternalHref =
    external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");

  if (isExternalHref) {
    return (
      <a
        href={href}
        className={className}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        onClick={() => trackEvent(event)}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={() => trackEvent(event)}>
      {children}
    </Link>
  );
}
