"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { restaurant } from "@/lib/restaurant";
import { cn } from "@/lib/cn";
import { trackEvent } from "@/lib/analytics";

const NAV_LINKS = [
  { label: "Anasayfa", href: "/" },
  { label: "Menü", href: "/menu" },
  { label: "Hikayemiz", href: "/#story" },
  { label: "Galeri", href: "/#gallery" },
  { label: "Bize Ulaşın", href: "/#visit" },
];

export function Header() {
  const pathname = usePathname();
  const transparent = pathname === "/";
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!transparent) return;
    const onScroll = () => setScrolledPastHero(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = !transparent || scrolledPastHero || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        solid ? "bg-cream/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur-sm" : "bg-transparent"
      )}
    >
      <Container className="flex h-18 items-center justify-between py-3">
        <Link
          href="/"
          className={cn(
            "font-display text-2xl font-semibold tracking-tight transition-colors",
            solid ? "text-ink" : "text-cream"
          )}
        >
          {restaurant.name}
          <span className="sr-only"> — {restaurant.legalName}</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Ana menü">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium tracking-wide transition-colors hover:opacity-70",
                solid ? "text-ink" : "text-cream"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${restaurant.phone}`}
            onClick={() => trackEvent("call_click")}
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:opacity-70",
              solid ? "border-ink/20 text-ink" : "border-cream/40 text-cream"
            )}
            aria-label={`${restaurant.name}'i ${restaurant.phoneDisplay} numarasından ara`}
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} />
          </a>
          <Button href="/menu" event="menu_click" size="md">
            Menüyü Gör
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full lg:hidden",
            solid ? "text-ink" : "text-cream"
          )}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      <div
        id="mobile-menu"
        className={cn(
          "grid overflow-hidden bg-cream transition-[grid-template-rows] duration-300 ease-out lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="min-h-0">
          <Container className="flex flex-col gap-1 border-t border-ink/10 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-lg font-medium text-ink transition-colors hover:bg-ink/5"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-3 px-3 pb-2">
              <Button href="/menu" event="menu_click" className="w-full">
                Menüyü Gör
              </Button>
              <Button
                href={`tel:${restaurant.phone}`}
                event="call_click"
                variant="secondary"
                className="w-full"
              >
                Hemen Ara
              </Button>
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
}
