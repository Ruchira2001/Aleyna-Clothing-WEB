import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';

export const SearchModal = () => {
  const { isSearchOpen, setIsSearchOpen, openProductDetail, productsList } = useCart();
  const [query, setQuery] = useState('');
  const desktopInputRef = useRef(null);
  const mobileInputRef = useRef(null);

  const allProducts = productsList && productsList.length > 0 ? productsList : products;

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => {
        if (window.innerWidth < 768 && mobileInputRef.current) {
          mobileInputRef.current.focus();
        } else if (desktopInputRef.current) {
          desktopInputRef.current.focus();
        }
      }, 100);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const filtered = query.trim() === ''
    ? allProducts
    : allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          (p.category && p.category.toLowerCase().includes(query.toLowerCase())) ||
          (p.code && p.code.toLowerCase().includes(query.toLowerCase()))
      );

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. DESKTOP SEARCH MODAL (md: and above - kept unchanged)                  */}
      {/* ========================================================================= */}
      <div className="hidden md:flex fixed inset-0 z-50 items-start justify-center pt-24 px-4">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
          onClick={() => setIsSearchOpen(false)}
        />

        {/* Modal Card */}
        <div className="relative w-full max-w-2xl bg-white shadow-2xl rounded-xs overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
          <div className="p-6 border-b border-gray-100 flex items-center gap-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#797979" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              ref={desktopInputRef}
              type="text"
              placeholder="Search dresses, tops, skirts, pants, code..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-lg text-gray-900 placeholder-gray-400 focus:outline-none"
            />
            <button
              onClick={() => setIsSearchOpen(false)}
              className="p-1.5 text-gray-400 hover:text-black cursor-pointer rounded-full transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="max-h-[380px] overflow-y-auto p-6 divide-y divide-gray-100">
            {query.trim() === '' ? (
              <div className="py-8 text-center text-gray-400 text-sm">
                Type keywords or categories to explore the collection.
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-8 text-center text-gray-500 text-sm">
                No products found for "{query}". Try "Tops" or "Dresses".
              </div>
            ) : (
              filtered.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    setIsSearchOpen(false);
                    openProductDetail(item);
                  }}
                  className="py-3 flex items-center gap-4 hover:bg-gray-50 p-2 rounded cursor-pointer transition-colors group"
                >
                  <img
                    src={item.images?.[0]}
                    alt={item.name}
                    className="w-14 h-16 object-cover bg-gray-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider">
                      {item.category} • {item.code}
                    </p>
                    <h4 className="text-sm font-medium text-gray-900 truncate group-hover:underline">
                      {item.name}
                    </h4>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MOBILE SEARCH OPTION (< md) - Exact Figma specs: 393x96, shadow, input */}
      {/* Matches user screenshot 3 (media_1794888364125_b7102aa9.jpg)              */}
      {/* ========================================================================= */}
      <div className="block md:hidden fixed inset-0 z-50 bg-white/95 backdrop-blur-md overflow-y-auto select-none animate-in fade-in duration-200">
        {/* Top Search Bar (width: 393; height: 96; bg: #FFFFFF; box-shadow: 0px 0px 3px 1px #0000000D) */}
        <div 
          className="sticky top-0 z-10 w-full max-w-[393px] mx-auto bg-white flex items-center justify-between px-5 pt-8 pb-3"
          style={{
            height: '96px',
            boxShadow: '0px 0px 3px 1px rgba(0, 0, 0, 0.05)',
            borderBottom: '0.5px solid #F0F0F0'
          }}
        >
          {/* Left: Search Icon (16x16) */}
          <div className="w-[16px] h-[16px] flex items-center justify-center shrink-0">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="5" stroke="#797979" strokeWidth="1.2" />
              <path d="M10.5 10.5L14.5 14.5" stroke="#797979" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>

          {/* Center: Search Input (font: Inter 12px Regular #797979) */}
          <input
            ref={mobileInputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="flex-1 mx-3 bg-transparent text-[12px] text-black placeholder-[#797979] outline-none border-none p-0"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '12px',
              lineHeight: '100%',
              letterSpacing: '0%'
            }}
          />

          {/* Right: Close Icon (16x16) */}
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            className="w-[16px] h-[16px] flex items-center justify-center shrink-0 cursor-pointer text-black hover:opacity-60 bg-transparent border-none p-0"
            aria-label="Close search"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M12 4L4 12M4 4L12 12" stroke="#000000" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Live Search Results in 2-column mobile grid matching Screenshot 3 */}
        <div className="w-full max-w-[393px] mx-auto px-5 pt-5 pb-24">
          <div className="grid grid-cols-2 gap-x-4 gap-y-6">
            {filtered.map((product) => {
              const displayImg = product.images?.[0]
                ? typeof product.images[0] === 'string' && product.images[0].startsWith('/uploads')
                  ? `http://localhost:5000${product.images[0]}`
                  : product.images[0]
                : '';
              const priceText = product.formattedPrice || (product.price ? `LKR ${Number(product.price).toLocaleString()}` : 'LKR 3,150.00');

              return (
                <div
                  key={product.id}
                  onClick={() => {
                    setIsSearchOpen(false);
                    openProductDetail(product);
                  }}
                  className="flex flex-col cursor-pointer group"
                >
                  <div className="w-full aspect-[3/4] overflow-hidden bg-[#F7F7F7] relative">
                    <img
                      src={displayImg}
                      alt={product.name}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div className="w-full flex items-baseline justify-between mt-2.5">
                    <span
                      className="truncate pr-1 text-black"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 400,
                        fontSize: '12px',
                        lineHeight: '100%',
                        letterSpacing: '-2%'
                      }}
                    >
                      {product.name}
                    </span>
                    <span
                      className="shrink-0 uppercase"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 400,
                        fontSize: '8px',
                        lineHeight: '100%',
                        letterSpacing: '-2%',
                        color: '#777777'
                      }}
                    >
                      {product.category || 'Tops'}
                    </span>
                  </div>

                  <div className="w-full mt-1.5">
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 500,
                        fontSize: '10px',
                        lineHeight: '100%',
                        letterSpacing: '-2%',
                        color: '#000000'
                      }}
                    >
                      {priceText}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-neutral-500">
              <p className="text-[12px]">No products match "{query}".</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SearchModal;
