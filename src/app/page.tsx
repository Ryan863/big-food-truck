import { LandingShell } from "@/components/LandingShell";
import { HeroSection } from "@/components/HeroSection";
import { KineticMarquee } from "@/components/motion/KineticMarquee";
import { MenuSection } from "@/components/MenuSection";
import { FeaturedComboBanner } from "@/components/FeaturedComboBanner";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { HowToOrderSection } from "@/components/HowToOrderSection";
import { LocationAndReviewsSection } from "@/components/LocationAndReviewsSection";
import { ClosingFooter } from "@/components/ClosingFooter";

export default function HomePage() {
  return (
    <LandingShell>
      <HeroSection />
      <KineticMarquee />
      <MenuSection />
      <FeaturedComboBanner />
      <ShowcaseSection />
      <HowToOrderSection />
      <LocationAndReviewsSection />
      <ClosingFooter />
    </LandingShell>
  );
}
