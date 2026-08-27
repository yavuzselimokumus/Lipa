import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { restaurant } from "@/lib/restaurant";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="pt-28 pb-24 sm:pt-32">
      <Container className="max-w-2xl">
        <h1 className="font-display text-4xl text-ink">Privacy Policy</h1>
        <p className="mt-6 text-base leading-relaxed text-ink/70">
          [PLACEHOLDER — {restaurant.legalName} to supply its privacy policy
          covering any data collected via this website, such as contact form
          submissions or analytics.]
        </p>
      </Container>
    </div>
  );
}
