import Hero from '@/components/Hero';
import PropertyHighlights from '@/components/PropertyHighlights';
import Stats from '@/components/Stats';
import Retail from '@/components/Retail';
import Entertainment from '@/components/Entertainment';
import Dining from '@/components/Dining';
import Gallery from '@/components/Gallery';
import FinalCTA from '@/components/FinalCTA';
import CinematicIntro from '@/components/CinematicIntro';

export default function Home() {
  return (
    <main className="bg-black mix-blend-normal">
      <CinematicIntro />
      <Hero />
      <PropertyHighlights />
      <Stats />
      <Retail />
      <Entertainment />
      <Dining />
      <Gallery />
      <FinalCTA />
    </main>
  );
}
