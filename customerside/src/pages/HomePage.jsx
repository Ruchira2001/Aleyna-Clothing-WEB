import React from 'react';
import Hero from '../sections/Hero';
import BestsellersSection from '../sections/BestsellersSection';
import WorkwearStory from '../sections/WorkwearStory';
import CategoryGrid from '../sections/CategoryGrid';
import BrandStory from '../sections/BrandStory';
import SkirtsSection from '../sections/SkirtsSection';

class SectionErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Section render error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

export const HomePage = () => {
  return (
    <>
      {/* 1. Exact 1440x850 Figma Hero with Aleyna Branding */}
      <SectionErrorBoundary>
        <Hero />
      </SectionErrorBoundary>

      {/* 2. Our Bestsellers Carousel / Grid with Explore all */}
      <SectionErrorBoundary>
        <BestsellersSection />
      </SectionErrorBoundary>

      {/* 3. TAILORED FOR SUCCESS Workwear Story */}
      <SectionErrorBoundary>
        <WorkwearStory />
      </SectionErrorBoundary>

      {/* 4. 4-Quadrant Category Grid (Dresses, Pants, Skirts, Tops) */}
      <SectionErrorBoundary>
        <CategoryGrid />
      </SectionErrorBoundary>

      {/* 5. ALEYNA CRAFTS TIMELESS ELEGANCE Story */}
      <SectionErrorBoundary>
        <BrandStory />
      </SectionErrorBoundary>

      {/* 6. Skirts Showcase Section */}
      <SectionErrorBoundary>
        <SkirtsSection />
      </SectionErrorBoundary>
    </>
  );
};

export default HomePage;
