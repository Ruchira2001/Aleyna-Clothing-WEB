import React from 'react';
import { useCart } from '../context/CartContext';
import smallBoutiqueImg from '../assets/fc49194681546aa7cacc109422a03630f69fa4ec.jpg';
import bigModelImg from '../assets/4af984d1a0b3ff60c4dff1966332cc23b998a191.jpg';

export const WorkwearStory = () => {
  const { navigateTo } = useCart();

  return (
    <section
      className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-[41px] mt-[100px] sm:mt-[120px] mb-20 relative"
      style={{ opacity: 1 }}
    >
      <div
        className="hidden lg:block relative w-full max-w-[1356px] mx-auto"
        style={{ width: '1356px', height: '797px' }}
      >
        <h2
          className="text-[#111111] uppercase select-none"
          style={{
            position: 'absolute',
            top: '0px',
            left: '460.22px',
            width: 'auto',
            minWidth: '745px',
            height: '77px',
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
            width: 'auto',
            minWidth: '988px',
            height: '77px',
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
            width: 'auto',
            minWidth: '671px',
            height: '77px',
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
      <div className="block lg:hidden space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#111111] uppercase font-sans whitespace-nowrap overflow-hidden text-ellipsis">
            TAILORED FOR SUCCESS
          </h2>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#111111] uppercase font-sans whitespace-nowrap overflow-hidden text-ellipsis">
            REFINED FOR STYLE WORKWEAR
          </h2>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#111111] uppercase font-sans whitespace-nowrap overflow-hidden text-ellipsis">
            THAT WORKS HARDER
          </h2>
        </div>
        <div className="space-y-4">
          <p className="text-sm sm:text-base text-[#8E8E8E] leading-relaxed font-sans max-w-lg">
            Style that works as hard as you do. Discover our Workwear Collection impeccably tailored blazers, refined trousers, and statement pieces designed to command attention in any room.
          </p>
          <button
            onClick={() => navigateTo('shop', 'PANTS')}
            className="inline-block text-sm font-medium uppercase text-black hover:opacity-70 transition-opacity"
          >
            EXPLORE MORE
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <div className="w-full aspect-[4/3] bg-[#ece7df] overflow-hidden">
            <img
              src={smallBoutiqueImg}
              alt="Aleyna Boutique Atelier"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full aspect-[4/5] bg-[#ece7df] overflow-hidden">
            <img
              src={bigModelImg}
              alt="Tailored Workwear Collection"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkwearStory;
