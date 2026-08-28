import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons/SocialIcons";
import { Container } from "@/components/ui/Container";
import { OpeningHours } from "@/components/sections/OpeningHours";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { restaurant } from "@/lib/restaurant";

const NAV_LINKS = [
  { label: "Anasayfa", href: "/" },
  { label: "Menü", href: "/menu" },
  { label: "Hikayemiz", href: "/#story" },
  { label: "Galeri", href: "/#gallery" },
  { label: "Bize Ulaşın", href: "/#visit" },
  { label: "İletişim", href: "/#visit" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="grain relative overflow-hidden bg-ink pt-16 text-cream">
      <Container>
        <div className="grid gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <p className="font-display text-2xl">{restaurant.name}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/60">
              Otantik Boşnak ćevapi ve Balkan mangalı.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <TrackedLink
                href={restaurant.social.instagram}
                event="instagram_click"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition-colors hover:bg-cream/10"
              >
                <span className="sr-only">Instagram&apos;da bizi takip edin</span>
                <InstagramIcon className="h-4 w-4" />
              </TrackedLink>
              <a
                href={restaurant.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook'ta bizi takip edin"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition-colors hover:bg-cream/10"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav aria-label="Alt bilgi">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/40">
              Keşfet
            </p>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-cream/70 hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/40">
              İletişim
            </p>
            <ul className="mt-4 space-y-3 text-sm text-cream/70">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" strokeWidth={1.75} />
                <a href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cream">
                  {restaurant.address.full}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-gold-soft" strokeWidth={1.75} />
                <a href={`tel:${restaurant.phone}`} className="hover:text-cream">
                  {restaurant.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-gold-soft" strokeWidth={1.75} />
                <a href={`mailto:${restaurant.email}`} className="hover:text-cream">
                  {restaurant.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/40">
              Çalışma Saatleri
            </p>
            <div className="mt-4">
              <OpeningHours tone="dark" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-cream/10 py-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {restaurant.legalName} — {restaurant.city}&apos;da Otantik Boşnak
            Ćevapi ve Balkan Mangalı.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="https://godicsoft.com/tr/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-cream/70"
            >
              © {year} Godicsoft
            </a>
            <Link href="/privacy" className="hover:text-cream/70">
              Gizlilik Politikası
            </Link>
            <Link href="/terms" className="hover:text-cream/70">
              Kullanım Şartları
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
