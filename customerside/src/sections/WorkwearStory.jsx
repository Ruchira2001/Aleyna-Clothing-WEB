import React from 'react';
import { useCart } from '../context/CartContext';
import smallBoutiqueImg from '../assets/fc49194681546aa7cacc109422a03630f69fa4ec.jpg';
import bigModelImg from '../assets/4af984d1a0b3ff60c4dff1966332cc23b998a191.jpg';

export const WorkwearStory = () => {
  const { navigateTo } = useCart();

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (md: and above - exact 1356x797 Figma specs unchanged)     */}
      {/* ========================================================================= */}
      <section
        className="hidden md:block w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-[41px] mt-[100px] sm:mt-[120px] mb-20 relative select-none"
        style={{ opacity: 1 }}
      >
        <div
          className="relative w-full max-w-[1356px] mx-auto"
          style={{ width: '1356px', height: '797px' }}
        >
          <h2
            className="text-[#111111] uppercase select-none"
            style={{
              position: 'absolute',
              top: '0px',
              left: '460.22px',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '64px',
              lineHeight: '100%',
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
              margin: 0
            }}
          >
            TAILORED FOR SUCCESS
          </h2>
          <h2
            className="text-[#111111] uppercase select-none"
            style={{
              position: 'absolute',
              top: '85px',
              left: '0px',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '64px',
              lineHeight: '100%',
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
              margin: 0
            }}
          >
            REFINED FOR STYLE WORKWEAR
          </h2>
          <h2
            className="text-[#111111] uppercase select-none"
            style={{
              position: 'absolute',
              top: '170px',
              left: '0px',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '64px',
              lineHeight: '100%',
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
              margin: 0
            }}
          >
            THAT WORKS HARDER
          </h2>
          <p
            className="text-[#8E8E8E]"
            style={{
              position: 'absolute',
              top: '303px',
              left: '414px',
              width: '481px',
              height: '72px',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '24px',
              letterSpacing: '-0.02em',
              margin: 0
            }}
          >
            Style that works as hard as you do. Discover our Workwear Collection impeccably tailored blazers, refined trousers, and statement pieces designed to command attention in any room.
          </p>
          <button
            onClick={() => navigateTo('shop', 'PANTS')}
            className="cursor-pointer text-[#111111] hover:opacity-70 transition-opacity select-none uppercase text-left"
            style={{
              position: 'absolute',
              top: '391px',
              left: '414px',
              width: '120.19px',
              height: '17px',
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
            EXPLORE MORE
          </button>
          <div
            className="overflow-hidden bg-[#ece7df]"
            style={{
              position: 'absolute',
              top: '440px',
              left: '0px',
              width: '329.75px',
              height: '357px'
            }}
          >
            <img
              src={smallBoutiqueImg}
              alt="Aleyna Boutique Atelier"
              className="w-full h-full object-cover"
              style={{ width: '100%', height: '100%' }}
            />
          </div>
          <div
            className="overflow-hidden bg-[#ece7df]"
            style={{
              position: 'absolute',
              top: '247px',
              left: '919.41px',
              width: '436.59px',
              height: '550px'
            }}
          >
            <img
              src={bigModelImg}
              alt="Tailored Workwear Collection"
              className="w-full h-full object-cover"
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md) - Exact Figma Mobile Specs: 393px, Collage Layout   */}
      {/* ========================================================================= */}
      <section 
        className="block md:hidden w-full max-w-[393px] mx-auto px-5 pt-10 pb-8 select-none"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {/* Title Lines (matching Screenshot 2: line 1 right-shifted, lines 2 & 3 left) */}
        <div className="w-full flex flex-col">
          <h2
            className="text-[#000000] uppercase text-right m-0"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-2%'
            }}
          >
            TAILORED FOR SUCCESS
          </h2>

          <h2
            className="text-[#000000] uppercase text-left mt-1.5 m-0"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-2%'
            }}
          >
            REFINED FOR STYLE WORKWEAR
          </h2>

          <h2
            className="text-[#000000] uppercase text-left mt-1.5 m-0"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-2%'
            }}
          >
            THAT WORKS HARDER
          </h2>
        </div>

        {/* Image Cards Collage (Right: 176x235, Left: 129x140) */}
        <div className="w-full max-w-[353px] mx-auto h-[310px] relative mt-6">
          {/* Right Image Card: Big Model (width 176, height 235) */}
          <div 
            className="absolute right-0 top-0 overflow-hidden bg-[#ece7df] shadow-xs"
            style={{ width: '176px', height: '235px' }}
          >
            <img
              src={bigModelImg}
              alt="Tailored Workwear Collection"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Left Image Card: Boutique (width 129, height 140, top: 150px) */}
          <div 
            className="absolute left-0 bottom-0 overflow-hidden bg-[#ece7df] shadow-xs"
            style={{ width: '129px', height: '140px' }}
          >
            <img
              src={smallBoutiqueImg}
              alt="Aleyna Atelier"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Pitch Text: width 284, font-size 10px, line-height 14px, #8E8E8E */}
        <p
          className="text-[#8E8E8E] text-center mx-auto mt-6"
          style={{
            width: '284px',
            maxWidth: '100%',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: '10px',
            lineHeight: '14px',
            letterSpacing: '-2%'
          }}
        >
          Style that works as hard as you do. Discover our Workwear Collection impeccably tailored blazers, refined trousers, and statement pieces designed to command attention in any room.
        </p>

        {/* Explore More Button: width 284, height 12, 10px 500, #000000 */}
        <div className="w-full flex justify-center mt-3">
          <button
            type="button"
            onClick={() => navigateTo('shop', 'PANTS')}
            className="cursor-pointer text-[#000000] hover:opacity-70 transition-opacity bg-transparent border-none p-0 text-center"
            style={{
              width: '284px',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: '10px',
              lineHeight: '100%',
              letterSpacing: '0%'
            }}
          >
            Explore More
          </button>
        </div>
      </section>
    </>
  );
};

export default WorkwearStory;
