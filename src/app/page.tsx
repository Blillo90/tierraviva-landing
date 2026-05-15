export const dynamic = 'force-dynamic';

import Hero from '@/components/sections/Hero';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import BrandStory from '@/components/sections/BrandStory';
import Instagram from '@/components/sections/Instagram';

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <BrandStory />
      <Instagram />
    </>
  );
}
