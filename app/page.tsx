import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { SignatureDish } from "@/components/sections/SignatureDish";
import { FeatureCards } from "@/components/sections/FeatureCards";
import { MenuPreview } from "@/components/sections/MenuPreview";
import { StorySection } from "@/components/sections/StorySection";
import { CultureSection } from "@/components/sections/CultureSection";
import { Gallery } from "@/components/sections/Gallery";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { Reviews } from "@/components/sections/Reviews";
import { LocationSection } from "@/components/sections/LocationSection";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <SignatureDish />
      <FeatureCards />
      <MenuPreview />
      <StorySection />
      <CultureSection />
      <Gallery />
      <ExperienceSection />
      <Reviews />
      <LocationSection />
      <FAQ />
      <FinalCTA />
    </>
  );
}
