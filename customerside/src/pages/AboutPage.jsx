import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const AboutPage = () => {
  const { navigateTo } = useCart();

  return (
    <div className="w-full bg-[#fcfbf9] pt-[116px] pb-24 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-[40px]">
        
        {/* Editorial Heading */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs uppercase font-semibold tracking-widest text-gray-400 block mb-2">
            The Atelier
          </span>
          <h1 className="text-[34px] sm:text-[48px] md:text-[58px] font-normal leading-[1.1] tracking-tight text-gray-950 font-sans uppercase">
            ABOUT ALEYNA
          </h1>
          <p className="mt-4 text-base text-gray-600 leading-relaxed font-normal">
            Aleyna was founded on the belief that everyday clothing should feel extraordinary. Combining architectural tailoring with fluid, tactile fabrics, each collection is created to celebrate the modern woman with confidence and understated luxury.
          </p>
        </div>

        {/* 2-Column Split Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center my-16">
          <div className="aspect-[4/3] bg-gray-200 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85"
              alt="Aleyna Atelier Craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-serif tracking-tight text-gray-900">
              Thoughtfully Crafted. Responsibly Sourced.
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Every seam, pleat, and hem is tailored with meticulous attention to detail. We collaborate with skilled artisans and prioritize sustainable, premium textiles that hold their shape season after season.
            </p>
            <div className="pt-2">
              <button
                onClick={() => navigateTo('shop', 'All')}
                className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Discover Collection <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

