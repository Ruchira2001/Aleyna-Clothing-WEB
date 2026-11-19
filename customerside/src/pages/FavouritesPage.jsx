import React from 'react';
import { X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { AccountSidebar } from '../components/account/AccountSidebar';
import { products } from '../data/products';

const inter = "'Inter', sans-serif";

export const FavouritesPage = () => {
  const { wishlist, openProductDetail } = useCart();

  /* 6 curated fashion editorial favourite items matching Figma Screenshot media_1793736633277_9448b97d.jpg */
  const defaultFavourites = [
    products.find((p) => p.id === 'prod-1') || products[0],
    products.find((p) => p.id === 'prod-2') || products[1],
    products.find((p) => p.id === 'prod-3') || products[2],
    products.find((p) => p.id === 'prod-3') || products[2],
    products.find((p) => p.id === 'prod-1') || products[0],
    products.find((p) => p.id === 'prod-2') || products[1],
  ];

  const displayedFavourites =
    wishlist && wishlist.length > 0
      ? products.filter((p) => wishlist.includes(p.id))
      : defaultFavourites;

  return (
    <div className="w-full bg-white select-none">
      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (md: and above - exact desktop specs unchanged)            */}
      {/* ========================================================================= */}
      <div className="hidden md:block w-full min-h-screen pt-[120px] pb-24">
      <div className="w-full max-w-[1440px] mx-auto px-[40px]">
        <div className="w-full flex items-start">
          {/* Left Sidebar */}
          <AccountSidebar activeTab="favourites" />

          {/* Right Content Area */}
          <main className="flex-1" style={{ paddingTop: '32px' }}>
            <div className="flex flex-col select-none" style={{ width: '1048px' }}>
              <h1
                style={{
                  width: '92px',
                  height: '19px',
                  fontFamily: inter,
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  color: '#000000',
                  margin: 0,
                  marginBottom: '24px',
                }}
              >
                Favourites *
              </h1>

              {/* 3-column grid matching exact Figma layout */}
              <div
                className="grid grid-cols-3 gap-x-[24px] gap-y-[32px]"
                style={{ width: '1048px' }}
              >
                {displayedFavourites.map((product, idx) => (
                  <div
                    key={`${product.id}-${idx}`}
                    onClick={() => openProductDetail(product)}
                    className="group cursor-pointer flex flex-col select-none"
                    style={{ width: '333px' }}
                  >
                    {/* Vertical Image Card: width 333px, height 430px */}
                    <div
                      className="overflow-hidden bg-[#F6F6F6]"
                      style={{ width: '333px', height: '430px' }}
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Details below image */}
                    <div className="flex flex-col" style={{ marginTop: '12px', width: '333px' }}>
                      {/* Line 1: Category on left, Price on right */}
                      <div className="flex items-center justify-between" style={{ height: '15px' }}>
                        <span
                          style={{
                            fontFamily: inter,
                            fontWeight: 400,
                            fontSize: '12px',
                            lineHeight: '100%',
                            letterSpacing: '0%',
                            textTransform: 'uppercase',
                            color: '#000000',
                          }}
                        >
                          {product.category}
                        </span>
                        <span
                          style={{
                            fontFamily: inter,
                            fontWeight: 400,
                            fontSize: '12px',
                            lineHeight: '100%',
                            letterSpacing: '0%',
                            color: '#777777',
                          }}
                        >
                          {product.formattedPrice}
                        </span>
                      </div>

                      {/* Line 2: Product Name */}
                      <h3
                        style={{
                          fontFamily: inter,
                          fontWeight: 400,
                          fontSize: '14px',
                          lineHeight: '100%',
                          letterSpacing: '0%',
                          color: '#000000',
                          margin: 0,
                          marginTop: '6px',
                        }}
                      >
                        {product.name}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md) - Screenshot 5                                     */}
      {/* ========================================================================= */}
      <div 
        className="block md:hidden w-full min-h-screen bg-white select-none flex flex-col justify-between"
        style={{ fontFamily: inter }}
      >
        <div>
          {/* Top Header */}
          <div className="w-full h-[56px] border-b border-[#ECECEC] px-5 flex items-center justify-between">
            <span className="text-[16px] text-black font-normal" style={{ letterSpacing: '-0.02em' }}>
              Favourites
            </span>
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="p-1 cursor-pointer bg-transparent border-none text-black flex items-center justify-center hover:opacity-70 transition-opacity"
              aria-label="Close"
            >
              <X className="w-4 h-4 text-black stroke-[1.5]" />
            </button>
          </div>

          {/* 2-Column Product Grid */}
          <div className="w-full px-4 pt-4 pb-28 grid grid-cols-2 gap-x-3.5 gap-y-6">
            {displayedFavourites.map((product, idx) => (
              <div
                key={`${product.id}-${idx}`}
                onClick={() => openProductDetail(product)}
                className="cursor-pointer flex flex-col"
              >
                {/* Product Image */}
                <div className="aspect-[3/4] w-full bg-[#F6F6F6] overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover object-top active:scale-95 transition-transform duration-200"
                  />
                </div>

                {/* Details */}
                <div className="flex flex-col mt-2">
                  <div className="flex items-baseline justify-between gap-1">
                    <span 
                      className="text-[12px] font-normal text-black truncate flex-1"
                      style={{ letterSpacing: '-0.02em' }}
                    >
                      {product.name}
                    </span>
                    <span 
                      className="text-[10px] font-normal text-[#777777] shrink-0"
                      style={{ letterSpacing: '-0.02em' }}
                    >
                      {product.category || 'Tops'}
                    </span>
                  </div>

                  <span 
                    className="text-[12px] font-normal text-black mt-0.5"
                    style={{ letterSpacing: '-0.02em' }}
                  >
                    {product.formattedPrice || `LKR ${product.price?.toLocaleString('en-US')}.00`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom copyright & indicator bar */}
        <div className="w-full px-5 pb-4 text-center mt-6">
          <p
            className="text-center text-[#777777] font-normal m-0"
            style={{
              fontSize: '8px',
              lineHeight: '24px',
              letterSpacing: '-0.02em'
            }}
          >
            © 2026 Aleyna Clothing
          </p>
          <div className="w-[134px] h-[5px] bg-black rounded-full mx-auto mt-1" />
        </div>
      </div>
    </div>
  );
};

export default FavouritesPage;

