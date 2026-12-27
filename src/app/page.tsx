import { LandingShell } from "@/components/LandingShell";
import { HeroSection } from "@/components/HeroSection";
import { MenuSection } from "@/components/MenuSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { HowToOrderSection } from "@/components/HowToOrderSection";
import { LocationAndReviewsSection } from "@/components/LocationAndReviewsSection";
import { ClosingFooter } from "@/components/ClosingFooter";

export default function HomePage() {
  return (
    <LandingShell>
      <HeroSection />
      <MenuSection />
      <ShowcaseSection />
      <HowToOrderSection />
      <LocationAndReviewsSection />
      <ClosingFooter />
    </LandingShell>
  );
}
