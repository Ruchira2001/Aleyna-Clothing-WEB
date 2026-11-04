import React from 'react';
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
    <div className="w-full bg-white min-h-screen pt-[120px] pb-24 select-none">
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
  );
};

export default FavouritesPage;

