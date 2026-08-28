import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { restaurant } from "@/lib/restaurant";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="pt-28 pb-24 sm:pt-32">
      <Container className="max-w-2xl">
        <h1 className="font-display text-4xl text-ink">Gizlilik Politikası</h1>
        <p className="mt-6 text-base leading-relaxed text-ink/70">
          [YER TUTUCU — {restaurant.legalName}, bu web sitesi üzerinden
          toplanan verileri (iletişim formu gönderimleri veya analitik gibi)
          kapsayan gizlilik politikasını sağlayacaktır.]
        </p>
      </Container>
    </div>
  );
}
