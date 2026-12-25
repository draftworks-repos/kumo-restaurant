import { HeroSection } from '../components/home/HeroSection';
import { KitchenFavourites } from '../components/home/KitchenFavourites';
import { InteriorRibbon } from '../components/home/InteriorRibbon';
import { ChefSignatures } from '../components/home/ChefSignatures';
import { DiningExperiencesSection } from '../components/home/DiningExperiencesSection';
import { StorySection } from '../components/home/StorySection';
import { QuickReserveBanner } from '../components/home/QuickReserveBanner';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <KitchenFavourites />
      <InteriorRibbon />
      <ChefSignatures />
      <DiningExperiencesSection />
      <StorySection />
      <QuickReserveBanner />
    </>
  );
}
