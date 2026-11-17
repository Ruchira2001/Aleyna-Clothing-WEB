import React from 'react';
import { useCart } from '../context/CartContext';
import storyImg from '../assets/c6244399f9c277243b4c959e326dbd836518f19a.jpg';

export const BrandStory = () => {
  const { navigateTo } = useCart();

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (md: and above - exact desktop specs unchanged)            */}
      {/* ========================================================================= */}
      <section
        className="hidden md:block w-full max-w-[1440px] mx-auto py-16 sm:py-24 select-none overflow-hidden"
        style={{ opacity: 1 }}
      >
        <div className="w-full px-5 sm:px-8 md:px-[40px] mb-12 sm:mb-16">
          <div className="space-y-1.5 md:space-y-2.5">
            <h2
              className="text-[#111111] uppercase font-normal tracking-tight font-sans whitespace-nowrap text-2xl sm:text-4xl md:text-5xl lg:text-[64px]"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                lineHeight: '100%',
                letterSpacing: '-0.02em',
                whiteSpace: 'nowrap',
                margin: 0
              }}
            >
              ALEYNA CRAFTS TIMELESS
            </h2>
            <h2
              className="text-[#111111] uppercase font-normal tracking-tight font-sans whitespace-nowrap text-2xl sm:text-4xl md:text-5xl lg:text-[64px]"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                lineHeight: '100%',
                letterSpacing: '-0.02em',
                whiteSpace: 'nowrap',
                margin: 0
              }}
            >
              ELEGANCE WITH THOUGHTFULLY DESIGNED
            </h2>
            <h2
              className="text-[#111111] uppercase font-normal tracking-tight font-sans whitespace-nowrap text-2xl sm:text-4xl md:text-5xl lg:text-[64px]"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                lineHeight: '100%',
                letterSpacing: '-0.02em',
                whiteSpace: 'nowrap',
                margin: 0
              }}
            >
              VERSATILE PIECES
            </h2>
          </div>
        </div>
        <div className="w-full px-5 sm:px-8 md:px-0">
          <div
            className="w-full flex flex-col md:ml-[489px]"
            style={{ maxWidth: '826.71px' }}
          >
            <div
              className="mb-8 relative"
              style={{ width: '445px', maxWidth: '100%', minHeight: '89px' }}
            >
              <p
                className="text-[#8E8E8E]"
                style={{
                  width: '445px',
                  maxWidth: '100%',
                  minHeight: '56px',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.02em',
                  margin: 0
                }}
              >
                <span className="block whitespace-normal sm:whitespace-nowrap">
                  From a vision of celebrating life's beautiful
                </span>
                <span className="block whitespace-normal sm:whitespace-nowrap">
                  moments to becoming a destination for modern, refined style
                </span>
              </p>
              <button
                onClick={() => navigateTo('shop', 'All')}
                className="cursor-pointer text-[#111111] hover:opacity-70 transition-opacity uppercase text-left block"
                style={{
                  width: '165px',
                  height: '17px',
                  marginTop: '16px',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: '14px',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  padding: 0,
                  background: 'none',
                  border: 'none'
                }}
              >
                SHOP THE COLLECTION
              </button>
            </div>
            <div
              className="w-full overflow-hidden bg-[#ece7df]"
              style={{
                width: '100%',
                maxWidth: '826.706787109375px',
                height: '522px',
                opacity: 1
              }}
            >
              <img
                src={storyImg}
                alt="Aleyna Timeless Elegance"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-102"
                style={{ width: '100%', height: '100%', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md) - Exact Figma Mobile Specs: 353x224 card             */}
      {/* ========================================================================= */}
      <section 
        className="block md:hidden w-full max-w-[393px] mx-auto px-5 py-8 select-none"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {/* Titles Block: 353x73, gap 8px */}
        <div className="w-full flex flex-col gap-1.5">
          <h2
            className="text-[#000000] uppercase m-0 text-left"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-2%'
            }}
          >
            ALEYNA CRAFTS TIMELESS
          </h2>
          <h2
            className="text-[#000000] uppercase m-0 text-left"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-2%'
            }}
          >
            ELEGANCE WITH THOUGHTFULLY DESIGNED
          </h2>
          <h2
            className="text-[#000000] uppercase m-0 text-left"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-2%'
            }}
          >
            VERSATILE PIECES
          </h2>
        </div>

        {/* Image Card: width 353, height 224 */}
        <div 
          className="w-full max-w-[353px] h-[224px] mx-auto overflow-hidden bg-[#ece7df] mt-5 shadow-xs"
          style={{ width: '100%', height: '224px' }}
        >
          <img
            src={storyImg}
            alt="Aleyna Timeless Elegance"
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
        </div>

        {/* Paragraph: width 277, font-size 10px, line-height 14px, #8E8E8E */}
        <p
          className="text-[#8E8E8E] text-center mx-auto mt-4"
          style={{
            width: '277px',
            maxWidth: '100%',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: '10px',
            lineHeight: '14px',
            letterSpacing: '-2%'
          }}
        >
          From a vision of celebrating life's beautiful moments to becoming a destination for modern, refined style
        </p>

        {/* Shop The Collection Link: width 277, height 12, 10px 500, #000000 */}
        <div className="w-full flex justify-center mt-3">
          <button
            type="button"
            onClick={() => navigateTo('shop', 'All')}
            className="cursor-pointer text-[#000000] hover:opacity-70 transition-opacity bg-transparent border-none p-0 text-center"
            style={{
              width: '277px',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: '10px',
              lineHeight: '100%',
              letterSpacing: '0%'
            }}
          >
            Shop The Collection
          </button>
        </div>
      </section>
    </>
  );
};

export default BrandStory;
