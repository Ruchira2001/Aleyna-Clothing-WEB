import React from 'react';
import Hero from '../sections/Hero';
import BestsellersSection from '../sections/BestsellersSection';
import WorkwearStory from '../sections/WorkwearStory';
import CategoryGrid from '../sections/CategoryGrid';
import BrandStory from '../sections/BrandStory';
import SkirtsSection from '../sections/SkirtsSection';

export const HomePage = () => {
  return (
    <>
      {/* 1. Exact 1440x850 Figma Hero with Aleyna Branding */}
      <Hero />

      {/* 2. Our Bestsellers Carousel / Grid with Explore all */}
      <BestsellersSection />

      {/* 3. TAILORED FOR SUCCESS Workwear Story */}
      <WorkwearStory />

      {/* 4. 4-Quadrant Category Grid (Dresses, Pants, Skirts, Tops) */}
      <CategoryGrid />

      {/* 5. ALEYNA CRAFTS TIMELESS ELEGANCE Story */}
      <BrandStory />

      {/* 6. Skirts Showcase Section */}
      <SkirtsSection />
    </>
  );
};

export default HomePage;

