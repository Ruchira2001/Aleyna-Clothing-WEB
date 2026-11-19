import React from 'react';
import { Heart, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { AccountSidebar } from '../components/account/AccountSidebar';
import { products } from '../data/products';

const inter = "'Inter', sans-serif";

export const FavouritesPage = () => {
  const {
    wishlist = [],
    wishlistProducts = [],
    productsList = [],
    openProductDetail,
    toggleWishlist,
    navigateTo
  } = useCart();

  // Consolidate all available products across backend API, local stored items, and static catalog
  const allProductsCatalog = [
    ...(productsList || []),
    ...(wishlistProducts || []),
    ...products
  ];

  // Match each wishlisted ID to its actual product object
  const displayedFavourites = wishlist
    .map((targetId) => {
      const sId = String(targetId);
      return allProductsCatalog.find(
        (p) =>
          String(p.id) === sId ||
          String(p._id) === sId ||
          (p.code && String(p.code) === sId)
      );
    })
    .filter(Boolean)
    // Deduplicate in case multiple references resolve to same product
    .filter(
      (product, index, self) =>
        index ===
        self.findIndex(
          (p) => String(p.id || p._id) === String(product.id || product._id)
        )
    );

  const getImageSrc = (product) => {
    const img = product?.images?.[0] || product?.image;
    if (!img) return '';
    return typeof img === 'string' && img.startsWith('/uploads')
      ? `http://localhost:5000${img}`
      : img;
  };

  const getFormattedPrice = (product) => {
    if (product?.formattedPrice) {
      return product.formattedPrice.includes('.')
        ? product.formattedPrice
        : `${product.formattedPrice}.00`;
    }
    if (product?.price !== undefined && product?.price !== null) {
      return `LKR ${Number(product.price).toLocaleString('en-US')}.00`;
    }
    return 'LKR 0.00';
  };

  const getCategoryName = (product) => {
    if (typeof product?.category === 'object' && product?.category?.name) {
      return product.category.name;
    }
    return product?.category || 'Collection';
  };

  return (
    <div className="w-full bg-white select-none">
      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (md: and above - exact desktop specs)                     */}
      {/* ========================================================================= */}
      <div className="hidden md:block w-full min-h-screen pt-[120px] pb-24">
        <div className="w-full max-w-[1440px] mx-auto px-[40px]">
          <div className="w-full flex items-start">
            {/* Left Sidebar */}
            <AccountSidebar activeTab="favourites" />

            {/* Right Content Area */}
            <main className="flex-1" style={{ paddingTop: '32px' }}>
              <div className="flex flex-col select-none" style={{ width: '1048px' }}>
                <div className="flex items-center justify-between mb-[24px]">
                  <h1
                    style={{
                      fontFamily: inter,
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '0%',
                      color: '#000000',
                      margin: 0,
                    }}
                  >
                    Favourites {displayedFavourites.length > 0 ? `(${displayedFavourites.length})` : '*'}
                  </h1>

                  {displayedFavourites.length > 0 && (
                    <button
                      type="button"
                      onClick={() => navigateTo('shop')}
                      className="cursor-pointer text-[12px] text-[#777777] hover:text-black transition-colors"
                      style={{ fontFamily: inter }}
                    >
                      Continue Shopping →
                    </button>
                  )}
                </div>

                {/* Empty State when no items have been hearted */}
                {displayedFavourites.length === 0 ? (
                  <div
                    className="w-full py-20 flex flex-col items-center justify-center text-center border border-dashed border-[#E5E5E5] bg-[#FAFAFA] rounded-xs"
                    style={{ width: '1048px' }}
                  >
                    <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-xs mb-4">
                      <Heart className="w-6 h-6 text-[#999999] stroke-[1.5]" />
                    </div>
                    <h2
                      style={{
                        fontFamily: inter,
                        fontSize: '18px',
                        fontWeight: 500,
                        color: '#000000',
                        margin: '0 0 8px 0',
                      }}
                    >
                      Your Favourites is Empty
                    </h2>
                    <p
                      style={{
                        fontFamily: inter,
                        fontSize: '13px',
                        color: '#777777',
                        maxWidth: '380px',
                        lineHeight: '1.5',
                        margin: '0 0 24px 0',
                      }}
                    >
                      Click the heart icon on any product details page to save your favourite contemporary fashion pieces here.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigateTo('shop')}
                      className="cursor-pointer bg-black text-white hover:bg-[#222222] transition-colors"
                      style={{
                        fontFamily: inter,
                        fontSize: '12px',
                        fontWeight: 500,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        padding: '12px 32px',
                      }}
                    >
                      Explore Collections
                    </button>
                  </div>
                ) : (
                  /* 3-column grid matching exact Figma layout */
                  <div
                    className="grid grid-cols-3 gap-x-[24px] gap-y-[32px]"
                    style={{ width: '1048px' }}
                  >
                    {displayedFavourites.map((product, idx) => (
                      <div
                        key={`${product.id || product._id}-${idx}`}
                        onClick={() => openProductDetail(product)}
                        className="group cursor-pointer flex flex-col select-none relative"
                        style={{ width: '333px' }}
                      >
                        {/* Vertical Image Card: width 333px, height 430px */}
                        <div
                          className="relative overflow-hidden bg-[#F6F6F6]"
                          style={{ width: '333px', height: '430px' }}
                        >
                          <img
                            src={getImageSrc(product)}
                            alt={product.name}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          />

                          {/* Heart toggle button to remove from favourites */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWishlist(product);
                            }}
                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-xs cursor-pointer transition-transform active:scale-90 z-10"
                            aria-label="Remove from favourites"
                            title="Remove from favourites"
                          >
                            <Heart className="w-4 h-4 text-black fill-black stroke-[1.5]" />
                          </button>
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
                              {getCategoryName(product)}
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
                              {getFormattedPrice(product)}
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
                )}
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md)                                                     */}
      {/* ========================================================================= */}
      <div
        className="block md:hidden w-full min-h-screen bg-white select-none flex flex-col justify-between"
        style={{ fontFamily: inter }}
      >
        <div>
          {/* Top Header */}
          <div className="w-full h-[56px] border-b border-[#ECECEC] px-5 flex items-center justify-between">
            <span className="text-[16px] text-black font-normal" style={{ letterSpacing: '-0.02em' }}>
              Favourites {displayedFavourites.length > 0 ? `(${displayedFavourites.length})` : ''}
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

          {/* Empty state on Mobile */}
          {displayedFavourites.length === 0 ? (
            <div className="w-full px-5 py-24 flex flex-col items-center justify-center text-center">
              <div className="w-14 h-14 rounded-full bg-[#F5F5F5] flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-[#888888] stroke-[1.5]" />
              </div>
              <h2 className="text-[16px] font-medium text-black mb-1">
                Your Favourites is Empty
              </h2>
              <p className="text-[12px] text-[#777777] max-w-xs mb-6 leading-relaxed">
                Tap the heart icon on any product details page to save your favourite pieces here.
              </p>
              <button
                type="button"
                onClick={() => navigateTo('shop')}
                className="h-[42px] px-8 bg-black text-white text-[11px] font-medium uppercase tracking-wider active:scale-95 transition-all"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            /* 2-Column Product Grid */
            <div className="w-full px-4 pt-4 pb-28 grid grid-cols-2 gap-x-3.5 gap-y-6">
              {displayedFavourites.map((product, idx) => (
                <div
                  key={`${product.id || product._id}-${idx}`}
                  onClick={() => openProductDetail(product)}
                  className="cursor-pointer flex flex-col relative"
                >
                  {/* Product Image */}
                  <div className="aspect-[3/4] w-full bg-[#F6F6F6] overflow-hidden relative">
                    <img
                      src={getImageSrc(product)}
                      alt={product.name}
                      className="w-full h-full object-cover object-top active:scale-95 transition-transform duration-200"
                    />

                    {/* Mobile heart toggle button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product);
                      }}
                      className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow-xs cursor-pointer active:scale-90 z-10"
                      aria-label="Remove from favourites"
                    >
                      <Heart className="w-3.5 h-3.5 text-black fill-black stroke-[1.5]" />
                    </button>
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
                        {getCategoryName(product)}
                      </span>
                    </div>

                    <span
                      className="text-[12px] font-normal text-black mt-0.5"
                      style={{ letterSpacing: '-0.02em' }}
                    >
                      {getFormattedPrice(product)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom copyright & indicator bar */}
        <div className="w-full px-5 pb-4 text-center mt-6">
          <p
            className="text-center text-[#777777] font-normal m-0"
            style={{
              fontSize: '8px',
              lineHeight: '24px',
              letterSpacing: '-0.02em',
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
