import React from 'react';
import { useCart } from '../context/CartContext';
import imgDresses from '../assets/a456b251672cba4a315e8739ce7a6c65303b764b.png';
import imgPants from '../assets/b225eb4e59f8ea30bf0f314b7f77e992f1771f5b.png';
import imgSkirts from '../assets/adfd034fbf26ab4c252909694d39d359abd861fd.png';
import imgTops from '../assets/8dca9479a96155536a4d404053012d7145b8baf2.png';

export const CategoryGrid = () => {
  const { navigateTo } = useCart();

  const categories = [
    { id: 'dresses', name: 'DRESSES', filter: 'DRESSES', image: imgDresses, btnWidth: '97px', textWidth: '61px' },
    { id: 'pants', name: 'PANTS', filter: 'PANTS', image: imgPants, btnWidth: '81px', textWidth: '45px' },
    { id: 'skirts', name: 'SKIRTS', filter: 'SKIRTS', image: imgSkirts, btnWidth: '84px', textWidth: '48px' },
    { id: 'tops', name: 'TOPS', filter: 'TOPS', image: imgTops, btnWidth: '73px', textWidth: '37px' }
  ];

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (md: and above - 2x2 grid unchanged)                      */}
      {/* ========================================================================= */}
      <section className="hidden md:block w-full overflow-hidden my-16 select-none">
        <div className="w-full grid grid-cols-2">
          {categories.map((item) => (
            <div
              key={item.id}
              onClick={() => navigateTo('shop', item.filter)}
              className="group relative w-full overflow-hidden cursor-pointer"
              style={{ aspectRatio: '720 / 1024' }}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-103"
                style={{ width: '100%', height: '100%' }}
              />
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center border border-white/70 bg-white/15 backdrop-blur-xs transition-all duration-300 group-hover:bg-white group-hover:border-white group-hover:text-black text-white"
                style={{
                  width: item.btnWidth,
                  height: '43px',
                  paddingTop: '12px',
                  paddingBottom: '12px',
                  paddingLeft: '17px',
                  paddingRight: '17px',
                  gap: '10px'
                }}
              >
                <span
                  style={{
                    width: item.textWidth,
                    height: '17px',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: '100%',
                    letterSpacing: '-0.02em',
                    whiteSpace: 'nowrap',
                    textAlign: 'center'
                  }}
                >
                  {item.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md) - Exact Figma Mobile Specs: 393x599 per card        */}
      {/* ========================================================================= */}
      <section className="block md:hidden w-full overflow-hidden select-none">
        <div className="w-full flex flex-col">
          {categories.map((item) => (
            <div
              key={item.id}
              onClick={() => navigateTo('shop', item.filter)}
              className="relative w-full overflow-hidden cursor-pointer bg-[#e8e4dc]"
              style={{
                width: '100%',
                height: '599px'
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover object-center"
                style={{ width: '100%', height: '100%' }}
                loading="lazy"
              />

              {/* Exact Figma Spec Button: width 80, height 30, padding: 8px 17px, border 1px solid #FFFFFF */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center border border-white bg-white/15 backdrop-blur-xs transition-transform active:scale-95 text-white"
                style={{
                  width: '80px',
                  height: '30px',
                  padding: '8px 17px',
                  gap: '10px',
                  border: '1px solid #FFFFFF'
                }}
              >
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 400,
                    fontSize: '10px',
                    lineHeight: '100%',
                    letterSpacing: '-2%',
                    color: '#FFFFFF',
                    whiteSpace: 'nowrap',
                    textAlign: 'center'
                  }}
                >
                  {item.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default CategoryGrid;
