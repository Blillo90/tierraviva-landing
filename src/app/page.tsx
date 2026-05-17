export const dynamic = 'force-dynamic';

import Hero from '@/components/sections/Hero';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import BrandStory from '@/components/sections/BrandStory';
import Instagram from '@/components/sections/Instagram';
import FaqSection from '@/components/sections/FaqSection';

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <BrandStory />
      <Instagram />
      <FaqSection />
    </>
  );
}
