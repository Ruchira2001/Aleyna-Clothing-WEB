import React, { useState, useMemo } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import { useCart } from '../context/CartContext';

export const ProductsPage = () => {
  const { 
    activeCategory, 
    setActiveCategory, 
    productsList, 
    openProductDetail,
    isFilterOpen,
    setIsFilterOpen
  } = useCart();
  const allProducts = productsList && productsList.length > 0 ? productsList : products;

  // Filter & Sort State for Mobile & Desktop
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState('default'); // 'default', 'price-asc', 'price-desc', 'name-asc'
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedAvailability, setSelectedAvailability] = useState([]);
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    // Category filter
    if (activeCategory === 'Bestsellers') {
      result = result.filter((p) => p.isBestseller);
    } else if (activeCategory && activeCategory !== 'All') {
      result = result.filter(
        (p) => (p.category || '').toUpperCase() === activeCategory.toUpperCase()
      );
    }

    // Size filter (if product has sizes array)
    if (selectedSizes.length > 0) {
      result = result.filter((p) => {
        if (!p.sizes || p.sizes.length === 0) return true;
        return selectedSizes.some((s) => p.sizes.includes(s));
      });
    }

    // Availability filter
    if (selectedAvailability.length > 0) {
      result = result.filter((p) => {
        const inStock = p.inStock !== false && (p.stock === undefined || p.stock > 0);
        if (selectedAvailability.includes('In stock') && inStock) return true;
        if (selectedAvailability.includes('Out of stock') && !inStock) return true;
        return false;
      });
    }

    // Price range filter
    if (priceFrom) {
      const min = parseFloat(priceFrom);
      if (!isNaN(min)) {
        result = result.filter((p) => (p.price || 0) >= min);
      }
    }
    if (priceTo) {
      const max = parseFloat(priceTo);
      if (!isNaN(max)) {
        result = result.filter((p) => (p.price || 0) <= max);
      }
    }

    // Sort
    if (sortBy === 'price-asc') {
      result.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [allProducts, activeCategory, selectedSizes, selectedAvailability, priceFrom, priceTo, sortBy]);

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleAvailability = (avail) => {
    setSelectedAvailability((prev) =>
      prev.includes(avail) ? prev.filter((a) => a !== avail) : [...prev, avail]
    );
  };

  const handleClearAll = () => {
    setSelectedSizes([]);
    setSelectedAvailability([]);
    setPriceFrom('');
    setPriceTo('');
    setSortBy('default');
  };

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (md: and above - kept completely unchanged)               */}
      {/* ========================================================================= */}
      <div className="hidden md:block w-full bg-white pt-[116px] pb-[100px] min-h-screen">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-[40px]">
          {/* Header Row */}
          <div 
            className="w-full flex flex-col md:flex-row md:items-start justify-between gap-4"
            style={{ minHeight: '45px' }}
          >
            <h1 
              className="text-black select-none shrink-0"
              style={{
                minWidth: '115px',
                height: '19px',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0%',
                color: '#000000',
                margin: 0
              }}
            >
              {activeCategory && activeCategory !== 'All' && activeCategory !== 'Bestsellers'
                ? activeCategory
                : 'Our Bestsellers'}
            </h1>

            <div className="flex flex-col items-start md:items-end">
              <p 
                className="text-black select-none"
                style={{
                  width: '384px',
                  maxWidth: '100%',
                  minHeight: '45px',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '12px',
                  lineHeight: '15px',
                  letterSpacing: '-0.02em',
                  color: '#000000',
                  margin: 0,
                  textAlign: 'left'
                }}
              >
                Discover the pieces everyone’s loving. Explore our bestsellers elegant, timeless styles chosen for their effortless sophistication and made to elevate every occasion.
              </p>

              {activeCategory && activeCategory !== 'All' && activeCategory !== 'Bestsellers' && (
                <button
                  type="button"
                  onClick={() => setActiveCategory('All')}
                  className="mt-3 text-[11px] uppercase tracking-wider text-neutral-500 hover:text-black underline cursor-pointer self-start"
                >
                  ← View All Bestsellers
                </button>
              )}
            </div>
          </div>

          {/* Desktop Product Cards Grid: 4 columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[32px] gap-y-[40px] md:gap-y-[48px] mt-[48px]">
            {filteredProducts.map((product, idx) => (
              <div key={product.id} className="flex justify-center">
                <ProductCard product={product} priority={idx < 4} />
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              <p className="text-sm font-medium">No items found matching your filters.</p>
              <button
                type="button"
                onClick={handleClearAll}
                className="mt-2 text-xs underline cursor-pointer text-black"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md) - Exact Figma specs: 393 width, 48 filter bar, grid  */}
      {/* Matches user screenshot 1 (media_1794888328122_ca8dcac3.jpg)              */}
      {/* ========================================================================= */}
      <div className="block md:hidden w-full bg-white min-h-screen pt-[56px] pb-[100px] select-none">
        {/* Sticky Mobile Filter & Sort Bar (width: 393; height: 48; top: 56px; box-shadow: 0px 2px 2px #0000000D) */}
        <div 
          className="sticky top-[56px] z-30 w-full max-w-[393px] mx-auto bg-white flex items-center justify-between px-5"
          style={{
            height: '48px',
            boxShadow: '0px 2px 2px 0px rgba(0, 0, 0, 0.05)',
            borderBottom: '0.5px solid #F0F0F0'
          }}
        >
          {/* Left: Filter Button (width: ~58.6px; height: 20.6px; border: 0.3px solid #000000) */}
          <button
            type="button"
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-[6px] px-[8px] py-[4px] cursor-pointer active:bg-neutral-100 transition-colors"
            style={{
              height: '21px',
              border: '0.3px solid #000000',
              borderRadius: '0px'
            }}
            aria-label="Open Filters"
          >
            {/* Funnel Icon (10x10) */}
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path
                d="M1 1.5H9L6 5V8.5L4 9.5V5L1 1.5Z"
                stroke="#000000"
                strokeWidth="0.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: '10px',
                lineHeight: '100%',
                color: '#000000'
              }}
            >
              Filter
            </span>
          </button>

          {/* Center: Product Count (e.g. 30 Products) */}
          <div className="flex items-center justify-center">
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: '10px',
                lineHeight: '100%',
                color: '#000000'
              }}
            >
              {filteredProducts.length} Products
            </span>
          </div>

          {/* Right: Sort By Button (width: ~69.4px; height: 20.4px; border: 0.2px solid #000000) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center gap-[6px] px-[8px] py-[4px] cursor-pointer active:bg-neutral-100 transition-colors"
              style={{
                height: '21px',
                border: '0.2px solid #000000',
                borderRadius: '0px'
              }}
              aria-label="Sort products"
            >
              {/* Descending Lines Icon (10x10) */}
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path
                  d="M1.5 2.5H8.5M2.5 5H7.5M3.5 7.5H6.5"
                  stroke="#000000"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                />
              </svg>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '10px',
                  lineHeight: '100%',
                  color: '#000000'
                }}
              >
                Sort by
              </span>
            </button>

            {/* Sort Dropdown Popup */}
            {isSortOpen && (
              <div 
                className="absolute right-0 top-[28px] w-[140px] bg-white border border-[#E1E1E1] shadow-lg py-1 z-40 animate-in fade-in zoom-in-95 duration-150"
              >
                {[
                  { label: 'Default', value: 'default' },
                  { label: 'Price: Low to High', value: 'price-asc' },
                  { label: 'Price: High to Low', value: 'price-desc' },
                  { label: 'Name A-Z', value: 'name-asc' }
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setSortBy(opt.value);
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-[10px] cursor-pointer hover:bg-neutral-50 ${
                      sortBy === opt.value ? 'font-semibold text-black bg-neutral-100' : 'text-neutral-700'
                    }`}
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Product Card Grid: width 353, gap 24px (2 columns x N rows) */}
        <div className="w-full max-w-[393px] mx-auto px-5 pt-5 pb-20">
          <div className="grid grid-cols-2 gap-x-4 gap-y-6">
            {filteredProducts.map((product) => {
              const displayImg = product.images?.[0]
                ? typeof product.images[0] === 'string' && product.images[0].startsWith('/uploads')
                  ? `http://localhost:5000${product.images[0]}`
                  : product.images[0]
                : '';
              const priceText = product.formattedPrice || (product.price ? `LKR ${Number(product.price).toLocaleString()}` : 'LKR 3,150.00');

              return (
                <div
                  key={product.id}
                  onClick={() => openProductDetail(product)}
                  className="flex flex-col cursor-pointer group"
                >
                  {/* Image Container: 169x225 proportion (aspect-[3/4]) */}
                  <div className="w-full aspect-[3/4] overflow-hidden bg-[#F7F7F7] relative">
                    <img
                      src={displayImg}
                      alt={product.name}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Title & Category Line */}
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

                  {/* Price */}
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

          {filteredProducts.length === 0 && (
            <div className="text-center py-20 text-neutral-500">
              <p className="text-[12px]">No products match the selected filters.</p>
              <button
                type="button"
                onClick={handleClearAll}
                className="mt-3 text-[11px] underline text-black cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. MOBILE FILTER DRAWER (< md) - Exact Figma Specs                         */}
      {/* Matches user screenshot 2 & prompt specs; hides BottomNavbar completely    */}
      {/* ========================================================================= */}
      {isFilterOpen && (
        <div className="block md:hidden fixed inset-0 z-[100] bg-white w-full h-full overflow-y-auto select-none animate-in slide-in-from-bottom duration-300">
          <div className="w-full max-w-[393px] mx-auto min-h-full flex flex-col justify-between">
            {/* Header: FILTER + Close Button (height: 19px, line border: 1px solid #E1E1E1) */}
            <div>
              <div className="w-full flex items-center justify-between px-5 pt-8 pb-4">
                <h2
                  className="m-0"
                  style={{
                    width: '50px',
                    height: '19px',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '-2%',
                    color: '#000000'
                  }}
                >
                  FILTER
                </h2>

                <button
                  type="button"
                  onClick={() => setIsFilterOpen(false)}
                  className="cursor-pointer text-black hover:opacity-60 p-0 flex items-center justify-center bg-transparent border-none"
                  style={{ width: '16px', height: '16px' }}
                  aria-label="Close filter"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M12 4L4 12M4 4L12 12" stroke="#000000" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Divider Line: width 353, border 1px solid #E1E1E1 */}
              <div className="w-full px-5">
                <div style={{ width: '100%', maxWidth: '353px', height: '0px', borderTop: '1px solid #E1E1E1' }} />
              </div>

              {/* Section 1: Size */}
              <div className="w-full px-5 py-4">
                <h3
                  className="m-0 mb-3"
                  style={{
                    width: '353px',
                    height: '15px',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 300,
                    fontSize: '12px',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    color: '#000000'
                  }}
                >
                  Size
                </h3>

                <div className="flex flex-col space-y-[12px]" style={{ width: '100%', maxWidth: '353px' }}>
                  {[
                    { size: 'S', count: 15 },
                    { size: 'M', count: 15 },
                    { size: 'L', count: 18 },
                    { size: 'XL', count: 14 },
                    { size: 'XXL', count: 16 }
                  ].map((item) => {
                    const checked = selectedSizes.includes(item.size);
                    return (
                      <label
                        key={item.size}
                        onClick={() => toggleSize(item.size)}
                        className="flex items-center justify-between cursor-pointer py-0.5"
                      >
                        <div className="flex items-center gap-3">
                          {/* Checkbox box: 12x12, border: 0.5px solid #D9D9D9 */}
                          <div
                            className={`flex items-center justify-center ${
                              checked ? 'bg-black border-black' : 'bg-white border-[#D9D9D9]'
                            }`}
                            style={{
                              width: '12px',
                              height: '12px',
                              borderWidth: '0.5px',
                              borderStyle: 'solid',
                              borderRadius: '2px'
                            }}
                          >
                            {checked && (
                              <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                                <path
                                  d="M2 5L4 7L8 3"
                                  stroke="#FFFFFF"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </div>
                          <span
                            style={{
                              fontFamily: "'Inter', sans-serif",
                              fontWeight: 400,
                              fontSize: '12px',
                              lineHeight: '100%',
                              letterSpacing: '0%',
                              color: '#000000'
                            }}
                          >
                            {item.size}
                          </span>
                        </div>

                        <span
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 400,
                            fontSize: '12px',
                            lineHeight: '100%',
                            letterSpacing: '0%',
                            color: '#777777'
                          }}
                        >
                          ({item.count})
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Divider Line: width 353, border 1px solid #E1E1E1 */}
              <div className="w-full px-5">
                <div style={{ width: '100%', maxWidth: '353px', height: '0px', borderTop: '1px solid #E1E1E1' }} />
              </div>

              {/* Section 2: Availability */}
              <div className="w-full px-5 py-4">
                <h3
                  className="m-0 mb-3"
                  style={{
                    width: '353px',
                    height: '15px',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 300,
                    fontSize: '12px',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    color: '#000000'
                  }}
                >
                  Availability
                </h3>

                <div className="flex flex-col space-y-[12px]" style={{ width: '100%', maxWidth: '353px' }}>
                  {[
                    { label: 'In stock', count: 34 },
                    { label: 'Out of stock', count: '08' }
                  ].map((item) => {
                    const checked = selectedAvailability.includes(item.label);
                    return (
                      <label
                        key={item.label}
                        onClick={() => toggleAvailability(item.label)}
                        className="flex items-center justify-between cursor-pointer py-0.5"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex items-center justify-center ${
                              checked ? 'bg-black border-black' : 'bg-white border-[#D9D9D9]'
                            }`}
                            style={{
                              width: '12px',
                              height: '12px',
                              borderWidth: '0.5px',
                              borderStyle: 'solid',
                              borderRadius: '2px'
                            }}
                          >
                            {checked && (
                              <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                                <path
                                  d="M2 5L4 7L8 3"
                                  stroke="#FFFFFF"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </div>
                          <span
                            style={{
                              fontFamily: "'Inter', sans-serif",
                              fontWeight: 400,
                              fontSize: '12px',
                              lineHeight: '100%',
                              letterSpacing: '0%',
                              color: '#000000'
                            }}
                          >
                            {item.label}
                          </span>
                        </div>

                        <span
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 400,
                            fontSize: '12px',
                            lineHeight: '100%',
                            letterSpacing: '0%',
                            color: '#777777'
                          }}
                        >
                          ({item.count})
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Divider Line: width 353, border 1px solid #E1E1E1 */}
              <div className="w-full px-5">
                <div style={{ width: '100%', maxWidth: '353px', height: '0px', borderTop: '1px solid #E1E1E1' }} />
              </div>

              {/* Section 3: Price */}
              <div className="w-full px-5 py-4">
                <h3
                  className="m-0 mb-3"
                  style={{
                    width: '353px',
                    height: '15px',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 300,
                    fontSize: '12px',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    color: '#000000'
                  }}
                >
                  Price
                </h3>

                {/* Range Line & Circle Handle */}
                <div className="relative w-full max-w-[353px] h-[18px] flex items-center my-3">
                  <input
                    type="range"
                    min="0"
                    max="15000"
                    step="100"
                    value={priceTo || 15000}
                    onChange={(e) => setPriceTo(e.target.value)}
                    className="absolute inset-0 w-full opacity-0 z-10 cursor-pointer"
                  />
                  <div 
                    className="w-full"
                    style={{
                      height: '0px',
                      borderTop: '2px solid #CECECE'
                    }}
                  />
                  <div
                    className="absolute pointer-events-none"
                    style={{
                      left: `clamp(0px, calc(${((Number(priceTo) || 15000) / 15000) * 100}% - 8px), calc(100% - 16px))`,
                      width: '16px',
                      height: '16px',
                      backgroundColor: '#FFFFFF',
                      border: '2px solid #000000',
                      borderRadius: '50%'
                    }}
                  />
                </div>

                {/* From & To Inputs: width 168 each */}
                <div className="w-full max-w-[353px] flex items-center justify-between gap-4 mt-4">
                  {/* From */}
                  <div className="flex-1">
                    <span
                      className="block mb-1"
                      style={{
                        width: '168px',
                        height: '15px',
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 300,
                        fontSize: '12px',
                        lineHeight: '100%',
                        letterSpacing: '0%',
                        color: '#000000'
                      }}
                    >
                      From
                    </span>
                    <div
                      className="w-full flex items-center px-2 bg-white"
                      style={{
                        height: '32px',
                        border: '0.5px solid #CECECE'
                      }}
                    >
                      <span
                        className="mr-1"
                        style={{
                          width: '22px',
                          height: '12px',
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: 400,
                          fontSize: '10px',
                          lineHeight: '100%',
                          letterSpacing: '0%',
                          color: '#000000'
                        }}
                      >
                        LKR.
                      </span>
                      <input
                        type="number"
                        value={priceFrom}
                        onChange={(e) => setPriceFrom(e.target.value)}
                        placeholder="0"
                        className="w-full bg-transparent outline-none p-0 text-[10px]"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      />
                    </div>
                  </div>

                  {/* To */}
                  <div className="flex-1">
                    <span
                      className="block mb-1"
                      style={{
                        width: '168px',
                        height: '15px',
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 300,
                        fontSize: '12px',
                        lineHeight: '100%',
                        letterSpacing: '0%',
                        color: '#000000'
                      }}
                    >
                      To
                    </span>
                    <div
                      className="w-full flex items-center px-2 bg-white"
                      style={{
                        height: '32px',
                        border: '0.5px solid #CECECE'
                      }}
                    >
                      <span
                        className="mr-1"
                        style={{
                          width: '22px',
                          height: '12px',
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: 400,
                          fontSize: '10px',
                          lineHeight: '100%',
                          letterSpacing: '0%',
                          color: '#000000'
                        }}
                      >
                        LKR.
                      </span>
                      <input
                        type="number"
                        value={priceTo}
                        onChange={(e) => setPriceTo(e.target.value)}
                        placeholder="15,000"
                        className="w-full bg-transparent outline-none p-0 text-[10px]"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions Bar (height: 92px, border-top: 0.5px solid #777777, bg: #FFFFFF) */}
            <div 
              className="w-full max-w-[393px] mx-auto bg-white px-5 py-4 flex items-center gap-[16px] sticky bottom-0"
              style={{
                height: '92px',
                borderTop: '0.5px solid #777777'
              }}
            >
              {/* CLEAR ALL (width: 168px, height: 36px, bg: #777777) */}
              <button
                type="button"
                onClick={handleClearAll}
                className="flex-1 cursor-pointer flex items-center justify-center transition-opacity active:opacity-80 border-none"
                style={{
                  height: '36px',
                  backgroundColor: '#777777',
                  color: '#FFFFFF',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '10px',
                  lineHeight: '100%',
                  letterSpacing: '0%'
                }}
              >
                CLEAR ALL
              </button>

              {/* APPLY (width: 169px, height: 36px, bg: #000000) */}
              <button
                type="button"
                onClick={() => setIsFilterOpen(false)}
                className="flex-1 cursor-pointer flex items-center justify-center transition-opacity active:opacity-80 border-none"
                style={{
                  height: '36px',
                  backgroundColor: '#000000',
                  color: '#FFFFFF',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '10px',
                  lineHeight: '100%',
                  letterSpacing: '0%'
                }}
              >
                APPLY
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductsPage;
