import React from 'react';
import { useCart } from '../context/CartContext';
import heroBgImage from '../assets/hero section bckground image.jpg';
import aleynaTextImage from '../assets/Aleyna image.png';

export const Hero = () => {
  const { navigateTo } = useCart();

  return (
    <section 
      className="relative w-full bg-black overflow-hidden text-white"
      style={{
        width: '100%',
        height: '850px',
        opacity: 1
      }}
    >
      {/* Background Image: Full width across all screens without side white margins */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <img
          src={heroBgImage}
          alt="Aleyna Background"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Content wrapper centered on max 1440px canvas to align with navbar */}
      <div className="relative w-full max-w-[1440px] mx-auto h-full pointer-events-none">
        {/* Aleyna Image: Exact Figma Specs (width 385, height 162, top 628px, left 40px, gap 10px) */}
        <div
          className="absolute z-10 flex flex-col cursor-pointer pointer-events-auto"
          style={{
            width: '385px',
            height: '162px',
            top: '628px',
            left: '40px',
            gap: '10px',
            opacity: 1
          }}
          onClick={() => navigateTo('home')}
        >
          <img
            src={aleynaTextImage}
            alt="Aleyna"
            className="w-full h-full object-contain object-left select-none transition-transform hover:scale-[1.02] duration-300"
            style={{
              width: '385px',
              height: '162px'
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;


