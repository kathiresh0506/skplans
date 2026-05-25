import HeroSlider from '../components/home/HeroSlider';
import SearchBar from '../components/home/SearchBar';
import PopularDestinations from '../components/home/PopularDestinations';
import FeaturedPackages from '../components/home/FeaturedPackages';
import WhyChooseUs from '../components/home/WhyChooseUs';
import StatsCounter from '../components/home/StatsCounter';
import Testimonials from '../components/home/Testimonials';
import CTABanner from '../components/home/CTABanner';

export default function Home() {
  return (
    <main>
      <div className="relative">
        <HeroSlider />
        <SearchBar />
      </div>
      <PopularDestinations />
      <FeaturedPackages />
      <WhyChooseUs />
      <StatsCounter />
      <Testimonials />
      <CTABanner />
    </main>
  );
}
