import React from 'react';
import { useCart } from '../context/CartContext';
import heroBgDesktop from '../assets/new hero section background image.png';
import heroBgMobile from '../assets/Aleyna Tropical Garden Lookbook 1.png';
import aleynaTextImage from '../assets/Aleyna image.png';

export const Hero = () => {
  let navigateTo = () => {};
  let setIsMenuOpen = () => {};
  let setIsSearchOpen = () => {};

  try {
    const cart = useCart();
    if (cart) {
      if (cart.navigateTo) navigateTo = cart.navigateTo;
      if (cart.setIsMenuOpen) setIsMenuOpen = cart.setIsMenuOpen;
      if (cart.setIsSearchOpen) setIsSearchOpen = cart.setIsSearchOpen;
    }
  } catch (e) {
    console.warn('useCart not available in Hero:', e);
  }

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. DESKTOP HERO VIEW (md: and above - kept completely unchanged)          */}
      {/* ========================================================================= */}
      <section 
        className="hidden md:block relative w-full bg-black overflow-hidden text-white"
        style={{
          width: '100%',
          height: '850px',
          opacity: 1
        }}
      >
        <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
          <img
            src={heroBgDesktop}
            alt="Aleyna Background"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="relative w-full max-w-[1440px] mx-auto h-full pointer-events-none">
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

      {/* ========================================================================= */}
      {/* 2. MOBILE HERO VIEW (< md - exact Figma Mobile specs: 393x672)            */}
      {/* ========================================================================= */}
      <section 
        className="block md:hidden relative w-full overflow-hidden select-none bg-white"
        style={{
          width: '100%',
          height: '672px',
          opacity: 1
        }}
      >
        {/* Mobile Background Image: Aleyna Tropical Garden Lookbook 1.png */}
        <div className="absolute inset-0 w-full h-full z-0">
          <img
            src={heroBgMobile}
            alt="Aleyna Tropical Garden"
            className="w-full h-full object-cover object-center"
            style={{ width: '100%', height: '100%' }}
          />
          {/* Subtle gradient overlay to enhance logo clarity */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/30 pointer-events-none" />
        </div>

        {/* Top Header Overlay for Mobile (width 393: 3 lines left 19px, search icon right 19px) */}
        <div 
          className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-[19px] pt-[54px] sm:pt-[60px]"
        >
          {/* 3 lines Hamburger Button (width 25, height 8) */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className="cursor-pointer focus:outline-none flex flex-col justify-between p-1 -m-1"
            style={{ width: '25px', height: '14px' }}
            aria-label="Toggle Navigation Menu"
          >
            <svg width="25" height="8" viewBox="0 0 25 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="0" y1="1" x2="25" y2="1" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="0" y1="4" x2="20" y2="4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="0" y1="7" x2="25" y2="7" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>

          {/* Search Icon on Right (width 16, height 16) - Pure Inline SVG */}
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="cursor-pointer focus:outline-none text-white hover:opacity-80 p-1 -m-1 flex items-center justify-center"
            aria-label="Search"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.5" y2="16.5" />
            </svg>
          </button>
        </div>

        {/* Bottom subtle lookbook text caption */}
        <div className="absolute bottom-6 inset-x-0 z-10 flex justify-center pointer-events-none">
          <span 
            className="text-[10px] text-white/90 tracking-[0.2em] uppercase font-light drop-shadow-sm"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Tropical Garden Lookbook
          </span>
        </div>
      </section>
    </>
  );
};

export default Hero;
