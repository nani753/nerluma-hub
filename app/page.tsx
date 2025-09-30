import { HeroSection } from '@/components/home/hero-section';
import { FeaturedProducts } from '@/components/home/featured-products';
import { LatestNews } from '@/components/home/latest-news';
import { UpcomingEvents } from '@/components/home/upcoming-events';

export default function HomePage() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      
      <div id="main-content">
        <HeroSection />
        <FeaturedProducts />
        <LatestNews />
        <UpcomingEvents />
      </div>
    </>
  );
}