import React, { useState, useRef } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import { useCart } from '../context/CartContext';

export const BestsellersSection = () => {
  const { navigateTo, productsList, openProductDetail } = useCart();
  const [startIndex, setStartIndex] = useState(0);
  const mobileScrollRef = useRef(null);

  const allProducts = productsList && productsList.length > 0 ? productsList : products;
  const bestsellers = allProducts.filter((p) => p.isBestseller);
  const visibleProducts = bestsellers.slice(startIndex, startIndex + 4);

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? Math.max(0, bestsellers.length - 4) : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 4 >= bestsellers.length ? 0 : prev + 1));
  };

  const handleMobileScroll = (direction) => {
    if (mobileScrollRef.current) {
      const scrollAmount = direction === 'next' ? 185 : -185;
      mobileScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (md: and above - exact Figma desktop specs unchanged)      */}
      {/* ========================================================================= */}
      <section 
        className="hidden md:flex w-full max-w-[1440px] mx-auto flex-col justify-between select-none"
        style={{
          maxWidth: '1440px',
          minHeight: '513px',
          marginTop: '48px',
          paddingLeft: '40px',
          paddingRight: '40px',
          gap: '40px',
          opacity: 1
        }}
      >
        <div className="w-full flex items-center justify-between" style={{ height: '45px' }}>
          <h2 
            className="text-[#111111]"
            style={{
              width: '115px',
              height: '19px',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '0%',
              whiteSpace: 'nowrap'
            }}
          >
            Our Bestsellers
          </h2>

          <div className="flex items-center gap-[32px]">
            <button
              onClick={() => navigateTo('shop', 'Bestsellers')}
              className="bg-black text-white hover:bg-neutral-800 transition-colors cursor-pointer flex items-center justify-center border border-black select-none"
              style={{
                width: '227px',
                height: '45px',
                paddingTop: '12px',
                paddingBottom: '12px',
                paddingLeft: '75px',
                paddingRight: '75px',
                gap: '10px'
              }}
            >
              <span
                style={{
                  width: '75px',
                  height: '19px',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '100%',
                  letterSpacing: '-0.02em',
                  whiteSpace: 'nowrap'
                }}
              >
                Explore all
              </span>
            </button>

            <div className="flex items-center" style={{ width: '56px', height: '20px', gap: '16px' }}>
              <button
                onClick={handlePrev}
                className="cursor-pointer text-[#111111] hover:opacity-60 transition-opacity flex items-center justify-center"
                style={{ width: '20px', height: '20px' }}
                aria-label="Previous items"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.5 15L7.5 10L12.5 5" stroke="#111111" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              <button
                onClick={handleNext}
                className="cursor-pointer text-[#111111] hover:opacity-60 transition-opacity flex items-center justify-center"
                style={{ width: '20px', height: '20px' }}
                aria-label="Next items"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.5 15L12.5 10L7.5 5" stroke="#111111" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div 
          className="w-full grid grid-cols-2 md:grid-cols-4"
          style={{
            width: '100%',
            maxWidth: '1360px',
            height: '428px',
            columnGap: '32px',
            rowGap: '32px',
            opacity: 1
          }}
        >
          {visibleProducts.map((item, idx) => (
            <ProductCard key={item.id} product={item} priority={idx < 2} />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md) - Exact Figma Mobile Specs: 393px width, touch      */}
      {/* ========================================================================= */}
      <section 
        className="block md:hidden w-full max-w-[393px] mx-auto px-5 pt-8 pb-6 select-none"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {/* Header Row: Title & Prev/Next Buttons (width: 353, height: 19) */}
        <div className="w-full flex items-center justify-between mb-4">
          <h2 
            className="text-[#000000] m-0"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '0%'
            }}
          >
            Our Bestsellers
          </h2>

          {/* Next & Previous buttons container (width: 48, height: 16) */}
          <div className="flex items-center justify-between gap-3" style={{ width: '48px', height: '16px' }}>
            <button
              type="button"
              onClick={() => handleMobileScroll('prev')}
              className="text-black hover:opacity-60 cursor-pointer p-0.5 flex items-center justify-center"
              aria-label="Previous"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 13L5 8L10 3" stroke="#000000" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              type="button"
              onClick={() => handleMobileScroll('next')}
              className="text-black hover:opacity-60 cursor-pointer p-0.5 flex items-center justify-center"
              aria-label="Next"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 13L11 8L6 3" stroke="#000000" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Touch-scrollable Bestseller Cards Container (gap: 16px) */}
        <div 
          ref={mobileScrollRef}
          className="w-full flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-none pb-2 pt-1"
          style={{
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {bestsellers.map((item) => {
            const displayImg = item.images?.[0]
              ? (typeof item.images[0] === 'string' && item.images[0].startsWith('/uploads')
                  ? `http://localhost:5000${item.images[0]}`
                  : item.images[0])
              : '';
            const priceText = item.formattedPrice || (item.price ? `LKR ${Number(item.price).toLocaleString()}` : 'LKR 3,150.00');

            return (
              <div
                key={item.id}
                onClick={() => openProductDetail(item)}
                className="w-[169px] shrink-0 snap-start flex flex-col cursor-pointer group"
                style={{ width: '169px' }}
              >
                {/* Image Card (width: 169, height: 225) */}
                <div 
                  className="w-[169px] h-[225px] overflow-hidden bg-[#ebe8e1] shrink-0"
                  style={{ width: '169px', height: '225px' }}
                >
                  <img
                    src={displayImg}
                    alt={item.name}
                    className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>

                {/* Details Container below Image */}
                <div className="w-[169px] mt-2 flex flex-col">
                  {/* Title & Category Line */}
                  <div className="flex items-start justify-between gap-1">
                    <h3 
                      className="text-[#000000] truncate m-0"
                      style={{
                        maxWidth: '120px',
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 400,
                        fontSize: '12px',
                        lineHeight: '100%',
                        letterSpacing: '-2%'
                      }}
                    >
                      {item.name}
                    </h3>

                    <span 
                      className="text-[#777777] uppercase shrink-0"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 400,
                        fontSize: '8px',
                        lineHeight: '100%',
                        letterSpacing: '-2%'
                      }}
                    >
                      {item.category || 'TOPS'}
                    </span>
                  </div>

                  {/* Price Line */}
                  <span 
                    className="text-[#000000] mt-1 font-medium"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '10px',
                      lineHeight: '100%',
                      letterSpacing: '-2%'
                    }}
                  >
                    {priceText}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Explore all Button (width: 129, height: 30, padding: 8px 40px) */}
        <div className="w-full flex justify-center mt-6">
          <button
            type="button"
            onClick={() => navigateTo('shop', 'Bestsellers')}
            className="w-[129px] h-[30px] border border-[#000000] bg-[#000000] text-white flex items-center justify-center cursor-pointer hover:bg-neutral-800 active:scale-98 transition-all"
            style={{
              width: '129px',
              height: '30px',
              padding: '8px 40px',
              gap: '10px',
              border: '1px solid #000000',
              backgroundColor: '#000000'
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
                whiteSpace: 'nowrap'
              }}
            >
              Explore all
            </span>
          </button>
        </div>
      </section>
    </>
  );
};

export default BestsellersSection;
