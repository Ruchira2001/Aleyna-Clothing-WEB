import React, { useState, useEffect } from 'react';
import { Heart, Minus, Plus, ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';

const COLOR_PRESETS = {
  'black': '#000000',
  'midnight black': '#000000',
  'navy': '#00058A',
  'navy blue': '#00058A',
  'midnight blue': '#0a194f',
  'blue': '#1D4ED8',
  'white': '#FFFFFF',
  'ivory': '#FDFBF7',
  'ivory white': '#FDFBF7',
  'beige': '#D4B996',
  'cream': '#FFFDD0',
  'red': '#DC2626',
  'crimson': '#991B1B',
  'crimson red': '#991B1B',
  'green': '#15803D',
  'sage green': '#879883',
  'sage': '#879883',
  'olive': '#556B2F',
  'pink': '#EC4899',
  'rose pink': '#E8A598',
  'rose': '#E8A598',
  'brown': '#5A3D28',
  'charcoal': '#333333',
  'grey': '#6B7280',
  'gray': '#6B7280',
  'yellow': '#EAB308',
  'purple': '#7E22CE',
  'orange': '#EA580C',
  'gold': '#D4AF37',
  'silver': '#C0C0C0'
};

export const ProductDetailPage = () => {
  const {
    selectedProduct,
    productsList = [],
    addToCart,
    toggleWishlist,
    isWishlisted,
    wishlist = [],
    navigateTo,
    openProductDetail
  } = useCart();

  const allProducts = productsList && productsList.length ? productsList : products;
  const product = (selectedProduct ? (allProducts.find(p => String(p.id) === String(selectedProduct.id) || String(p._id) === String(selectedProduct.id) || (p.code && p.code === selectedProduct.code)) || selectedProduct) : null) || allProducts.find((p) => p.id === 'prod-8' || p.code === 'ANA-10033/T') || allProducts[0];

  // Dynamic sizes & colors directly from real-time product model
  const productSizes = Array.isArray(product.sizes) && product.sizes.length > 0 
    ? product.sizes 
    : ['S', 'M', 'L'];

  const productColors = Array.isArray(product.colors) && product.colors.length > 0
    ? product.colors.map(c => {
        if (typeof c === 'string') {
          return { name: c, hex: COLOR_PRESETS[c.toLowerCase()] || '#000000' };
        }
        return {
          name: c.name || 'Black',
          hex: c.hex || COLOR_PRESETS[c.name?.toLowerCase()] || '#000000'
        };
      })
    : [
        { name: 'Midnight Black', hex: '#000000' },
        { name: 'Midnight Blue', hex: '#0a194f' }
      ];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(() => productSizes[0] || 'S');
  const [selectedColor, setSelectedColor] = useState(() => productColors[0]?.name || 'Midnight Black');
  const [quantity, setQuantity] = useState(1);
  const [activeMobileTab, setActiveMobileTab] = useState('Description');
  const [mobileRelatedPage, setMobileRelatedPage] = useState(0);
  const [showSizeChart, setShowSizeChart] = useState(false);

  const rawSizeChart = product?.sizeChart || product?.details?.sizeChart;
  const sizeChartUrl = rawSizeChart 
    ? (typeof rawSizeChart === 'string' && rawSizeChart.startsWith('/uploads') ? `http://localhost:5000${rawSizeChart}` : rawSizeChart)
    : null;

  // Helper to determine exact stock for any size + color combination
  const getVariantStock = (size, color) => {
    if (!product) return 0;
    const sq = product.stockQuantities;
    if (sq && typeof sq === 'object') {
      const s = String(size || '').trim();
      const c = String(color || '').trim();

      const candidateKeys = [
        `${s}-${c}`,
        `${c}-${s}`,
        `${s}_${c}`,
        `${c}_${s}`,
        `${s}-Standard`,
        `Standard-${c}`
      ];

      for (const k of candidateKeys) {
        if (sq[k] !== undefined) {
          return Math.max(0, Number(sq[k]));
        }
      }

      const sqKeys = Object.keys(sq);
      for (const k of candidateKeys) {
        const found = sqKeys.find((item) => item.toLowerCase() === k.toLowerCase());
        if (found && sq[found] !== undefined) {
          return Math.max(0, Number(sq[found]));
        }
      }

      // If variants are configured in stockQuantities, but this key is not found,
      // it means this specific variant was deleted or not offered:
      if (sqKeys.length > 0) {
        return 0;
      }
    }

    if (product.inventory !== undefined && product.inventory !== null) {
      return Math.max(0, Number(product.inventory));
    }
    return 12;
  };

  const currentVariantStock = getVariantStock(selectedSize, selectedColor);
  const isCurrentVariantInStock = currentVariantStock > 0;

  // Synchronize selection in real-time if sizes or colors update
  useEffect(() => {
    if (productSizes.length > 0 && !productSizes.includes(selectedSize)) {
      setSelectedSize(productSizes[0]);
    }
  }, [product, productSizes, selectedSize]);

  useEffect(() => {
    const colorNames = productColors.map(c => c.name);
    if (colorNames.length > 0 && !colorNames.some(cn => cn.toLowerCase() === (selectedColor || '').toLowerCase())) {
      setSelectedColor(colorNames[0]);
    }
  }, [product, productColors, selectedColor]);

  // Accordion state for the 3 horizontal columns on desktop
  const [openSections, setOpenSections] = useState({
    details: true,
    care: true,
    shipping: true
  });

  const toggleSection = (sectionKey) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  const isFav = isWishlisted ? isWishlisted(product) : (wishlist.includes(product.id) || (product._id && wishlist.includes(product._id)));

  // "You May Also Like" products
  const relatedProducts = allProducts
    .filter((p) => String(p.id) !== String(product.id) && String(p._id) !== String(product.id) && String(p.id) !== String(product._id))
    .slice(0, 8);

  const displayRelated = relatedProducts.length > 0 ? relatedProducts : allProducts.slice(0, 8);

  const handleAddToCart = () => {
    if (!isCurrentVariantInStock) return;
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const primaryImage = product.images?.[activeImageIndex] || product.images?.[0] || product.image;
  const sideImage1 = product.images?.[1] || product.images?.[0] || product.image;
  const sideImage2 = product.images?.[2] || product.images?.[0] || product.image;

  // Format price string with .00
  const formattedPriceString = product.formattedPrice 
    ? (product.formattedPrice.includes('.') ? product.formattedPrice : `${product.formattedPrice}.00`) 
    : `LKR ${Number(product.price || 0).toLocaleString()}.00`;

  // Mobile Gallery: ensure at least 2 images for horizontal peek scroll
  const rawGallery = (product.images && product.images.length > 0)
    ? product.images
    : [primaryImage, sideImage1, sideImage2].filter(Boolean);
  const mobileGallery = rawGallery.length === 1 ? [rawGallery[0], rawGallery[0]] : rawGallery;

  // Mobile Related 2-item pagination
  const totalMobilePages = Math.max(1, Math.ceil(displayRelated.length / 2));
  const currentMobileIndex = ((mobileRelatedPage % totalMobilePages) + totalMobilePages) % totalMobilePages;
  const mobileRelatedItems = displayRelated.slice(currentMobileIndex * 2, currentMobileIndex * 2 + 2);

  const handlePrevRelated = () => {
    setMobileRelatedPage((prev) => (prev > 0 ? prev - 1 : totalMobilePages - 1));
  };

  const handleNextRelated = () => {
    setMobileRelatedPage((prev) => (prev + 1) % totalMobilePages);
  };

  return (
    <div className="w-full bg-white select-none">
      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (md: and above - exact 1440px Figma specs unchanged)       */}
      {/* ========================================================================= */}
      <div className="hidden md:block w-full min-h-screen pt-[120px] pb-24">
        {/* 1440px Canvas Container with 40px side padding */}
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-[40px]">

          {/* Back Link Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 select-none">
            <button
              onClick={() => navigateTo('shop')}
              className="inline-flex items-center gap-1.5 text-[12px] text-neutral-400 hover:text-black transition-colors cursor-pointer"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Products</span>
            </button>
            <span className="text-neutral-300 text-[12px]">/</span>
            <span 
              className="text-[12px] text-neutral-600 truncate max-w-xs"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {product.name}
            </span>
          </div>

          {/* TOP SECTION: Gallery on Left + Product Info on Right */}
          <div className="w-full flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-12">
            
            {/* LEFT: Image Gallery Layout (Exact Figma Spec: Big card 361x438, Small cards 177x211) */}
            <div className="flex flex-col sm:flex-row gap-[16px] shrink-0 select-none">
              
              {/* Big image card (width: 361, height: 438, opacity: 1) */}
              <div 
                className="bg-[#ebe8e1] overflow-hidden relative shrink-0"
                style={{
                  width: '361px',
                  maxWidth: '100%',
                  height: '438px',
                  opacity: 1
                }}
              >
                <img
                  src={primaryImage}
                  alt={product.name}
                  className="w-full h-full object-cover object-center transition-all duration-300"
                  style={{
                    width: '361px',
                    height: '438px'
                  }}
                />
              </div>

              {/* Small image cards container (width: 177, height: 438, gap: 16px) */}
              <div 
                className="flex sm:flex-col gap-[16px] shrink-0"
                style={{
                  width: '177px',
                  height: '438px'
                }}
              >
                {/* Small image card 1 (width: 177, height: 211, opacity: 1) */}
                <div
                  onClick={() => setActiveImageIndex(1)}
                  className={`bg-[#ebe8e1] overflow-hidden cursor-pointer transition-all duration-200 border shrink-0 ${
                    activeImageIndex === 1 ? 'border-black opacity-100' : 'border-transparent opacity-90 hover:opacity-100'
                  }`}
                  style={{
                    width: '177px',
                    height: '211px',
                    opacity: 1
                  }}
                >
                  <img
                    src={sideImage1}
                    alt={`${product.name} view 2`}
                    className="w-full h-full object-cover object-center"
                    style={{
                      width: '177px',
                      height: '211px'
                    }}
                  />
                </div>

                {/* Small image card 2 (width: 177, height: 211, opacity: 1) */}
                <div
                  onClick={() => setActiveImageIndex(2)}
                  className={`bg-[#ebe8e1] overflow-hidden cursor-pointer transition-all duration-200 border shrink-0 ${
                    activeImageIndex === 2 ? 'border-black opacity-100' : 'border-transparent opacity-90 hover:opacity-100'
                  }`}
                  style={{
                    width: '177px',
                    height: '211px',
                    opacity: 1
                  }}
                >
                  <img
                    src={sideImage2}
                    alt={`${product.name} view 3`}
                    className="w-full h-full object-cover object-center"
                    style={{
                      width: '177px',
                      height: '211px'
                    }}
                  />
                </div>
              </div>

            </div>

            {/* RIGHT: Product Details & Controls (Exact Figma Specs) */}
            <div className="flex-1 flex flex-col justify-start select-none">
              
              {/* TOPS (width: 219, height: 15, Inter 12px 400 Regular, letter-spacing -2%, color #969696) */}
              <span 
                className="uppercase select-none"
                style={{
                  width: '219px',
                  height: '15px',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '12px',
                  lineHeight: '100%',
                  letterSpacing: '-0.02em',
                  color: '#969696',
                  display: 'block'
                }}
              >
                {product.category}
              </span>

              {/* Title */}
              <h1 
                className="select-none"
                style={{
                  width: 'auto',
                  minWidth: '219px',
                  height: '19px',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '100%',
                  letterSpacing: '-0.02em',
                  color: '#000000',
                  margin: '8px 0 0 0',
                  whiteSpace: 'nowrap'
                }}
              >
                {product.name}
              </h1>

              {/* Price */}
              <div 
                className="select-none"
                style={{
                  width: '219px',
                  height: '29px',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '24px',
                  lineHeight: '100%',
                  letterSpacing: '-0.02em',
                  color: '#000000',
                  margin: '12px 0 0 0'
                }}
              >
                {formattedPriceString}
              </div>

              {/* Description */}
              <p 
                className="select-none"
                style={{
                  width: '774px',
                  maxWidth: '100%',
                  minHeight: '60px',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '20px',
                  letterSpacing: '0%',
                  color: '#777777',
                  margin: '16px 0 0 0'
                }}
              >
                {product.description}
              </p>

              {/* Size & Color Row */}
              <div className="flex flex-wrap items-start gap-[48px] mt-[24px]">
                
                {/* Size Container */}
                <div>
                  <div className="flex items-center gap-8 mb-[8px]">
                    <span 
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 400,
                        fontSize: '16px',
                        lineHeight: '100%',
                        letterSpacing: '-0.02em',
                        color: '#000000',
                      }}
                    >
                      Size: {selectedSize}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowSizeChart(true)}
                      className="cursor-pointer underline text-black font-normal p-0 bg-transparent border-none text-[12px] hover:opacity-70 transition-opacity"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        letterSpacing: '-0.02em'
                      }}
                    >
                      Size Chart
                    </button>
                  </div>

                  <div 
                    className="flex items-center flex-wrap gap-2"
                    style={{
                      minHeight: '36px'
                    }}
                  >
                    {productSizes.map((sz) => {
                      const isSelected = selectedSize === sz;
                      const szStock = getVariantStock(sz, selectedColor);
                      const isAvailable = szStock > 0;
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className={`cursor-pointer flex items-center justify-center transition-colors text-[14px] relative ${
                            !isAvailable ? 'opacity-40 line-through' : ''
                          }`}
                          style={{
                            minWidth: '36px',
                            height: '36px',
                            padding: '10px 14px',
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 400,
                            background: isSelected ? '#000000' : '#EDEDED',
                            color: isSelected ? '#FFFFFF' : '#000000',
                            border: 'none',
                            outline: 'none'
                          }}
                          title={!isAvailable ? `${sz} is out of stock in ${selectedColor}` : sz}
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Color Container */}
                <div>
                  <span 
                    style={{
                      height: '19px',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#000000',
                      display: 'block',
                      marginBottom: '8px'
                    }}
                  >
                    Color: {selectedColor}
                  </span>

                  <div className="flex items-center flex-wrap gap-[8px]" style={{ minHeight: '36px' }}>
                    {productColors.map((col) => {
                      const isSelected = (selectedColor || '').toLowerCase() === col.name.toLowerCase();
                      const isWhite = col.hex && col.hex.toLowerCase() === '#ffffff';
                      const colStock = getVariantStock(selectedSize, col.name);
                      const isAvailable = colStock > 0;
                      return (
                        <button
                          key={col.name}
                          type="button"
                          onClick={() => setSelectedColor(col.name)}
                          className={`cursor-pointer transition-all relative ${
                            isSelected
                              ? 'ring-2 ring-black ring-offset-2'
                              : 'opacity-90 hover:opacity-100'
                          } ${!isAvailable ? 'opacity-30' : ''}`}
                          style={{
                            width: '36px',
                            height: '36px',
                            background: col.hex || '#000000',
                            border: isWhite ? '1px solid #D1D1D1' : 'none'
                          }}
                          title={!isAvailable ? `${col.name} is out of stock in size ${selectedSize}` : col.name}
                          aria-label={col.name}
                        >
                          {!isAvailable && (
                            <span className="absolute inset-0 flex items-center justify-center">
                              <span className="w-full h-[1px] bg-red-500 rotate-45 transform" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Quantity Container */}
              <div className="mt-[24px]">
                <span 
                  style={{
                    width: '111px',
                    height: '19px',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '-0.02em',
                    color: '#000000',
                    display: 'block',
                    marginBottom: '8px'
                  }}
                >
                  Quantity
                </span>

                <div 
                  className="inline-flex items-center border border-[#D1D1D1] bg-white"
                  style={{ width: '111px', height: '36px' }}
                >
                  <button
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    className="w-9 h-full flex items-center justify-center text-neutral-600 hover:text-black cursor-pointer transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span 
                    className="flex-1 text-center text-[14px] font-normal text-black"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((prev) => prev + 1)}
                    className="w-9 h-full flex items-center justify-center text-neutral-600 hover:text-black cursor-pointer transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Out of stock warning (in-stock text removed per user request) */}
              {!isCurrentVariantInStock && (
                <div className="mt-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full shrink-0 bg-red-500" />
                  <span 
                    className="text-[13px] font-normal text-red-600"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Out of stock for this variant
                  </span>
                </div>
              )}

              {/* Buttons Row: Add to cart button + Wishlist button */}
              <div className="mt-[20px] flex items-center gap-[12px]">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!isCurrentVariantInStock}
                  className={`flex items-center justify-center transition-colors ${
                    isCurrentVariantInStock 
                      ? 'cursor-pointer hover:bg-neutral-800 bg-[#000000] border-[#000000]' 
                      : 'cursor-not-allowed bg-[#9CA3AF] border-[#9CA3AF] opacity-80'
                  }`}
                  style={{
                    width: '249px',
                    height: '45px',
                    gap: '10px',
                    paddingTop: '12px',
                    paddingRight: '81px',
                    paddingBottom: '12px',
                    paddingLeft: '81px',
                    border: '1px solid'
                  }}
                >
                  <span
                    style={{
                      width: '85px',
                      height: '19px',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#FFFFFF',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {isCurrentVariantInStock ? 'Add to Cart' : 'Out of Stock'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className="flex items-center justify-center border border-[#D1D1D1] bg-white hover:border-black transition-colors cursor-pointer"
                  style={{
                    width: '45px',
                    height: '45px'
                  }}
                  aria-label="Save to Favourites"
                >
                  <Heart
                    className="w-4 h-4 text-black transition-transform active:scale-125"
                    fill={isFav ? '#000000' : 'none'}
                    strokeWidth={1.5}
                  />
                </button>
              </div>

            </div>

          </div>

          {/* MIDDLE SECTION: 3 Information Columns side-by-side matching Figma screenshot */}
          <div className="w-full mt-16 pt-6 select-none">
            <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: '32px' }}>
              
              {/* Column 1: Details */}
              <div className="flex flex-col">
                <div 
                  onClick={() => toggleSection('details')}
                  className="flex items-center justify-between pb-3 border-b border-[#E5E5E5] cursor-pointer group"
                >
                  <h3 
                    className="text-black"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '0',
                      height: '19px',
                      margin: 0
                    }}
                  >
                    Details
                  </h3>
                  <span className="text-black text-sm">
                    {openSections.details ? '—' : '+'}
                  </span>
                </div>

                {openSections.details && (
                  <div 
                    className="pt-4 space-y-2"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      fontSize: '12px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      maxWidth: '272px'
                    }}
                  >
                    <p className="m-0" style={{ height: '15px' }}>Product Code: {product.details?.productCode || product.code || 'ANA-10033/T'}</p>
                    <p className="m-0" style={{ height: '15px' }}>Material: {product.details?.material || product.material || '100% Premium Silk'}</p>
                    <p className="m-0" style={{ height: '15px' }}>Weight: {product.details?.weight || product.weight || '150g'}</p>
                    <p className="m-0" style={{ height: '15px' }}>Model: {product.details?.modelInfo || product.modelStats || 'Model is 175cm wearing S'}</p>
                    {(product.details?.delivery || product.delivery) && (
                      <p className="m-0" style={{ height: '15px' }}>Delivery: {product.details?.delivery || product.delivery}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Column 2: Care Instructions */}
              <div className="flex flex-col">
                <div 
                  onClick={() => toggleSection('care')}
                  className="flex items-center justify-between pb-3 border-b border-[#E5E5E5] cursor-pointer group"
                >
                  <h3 
                    className="text-black"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '0',
                      height: '19px',
                      margin: 0
                    }}
                  >
                    Care Instructions
                  </h3>
                  <span className="text-black text-sm">
                    {openSections.care ? '—' : '+'}
                  </span>
                </div>

                {openSections.care && (
                  <div 
                    className="pt-4"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      fontSize: '12px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777'
                    }}
                  >
                    <p className="m-0">
                      {product.care || product.careInstructions || 'Wash: Hand wash cold or machine wash cold on a Gentle/Delicate cycle. We strongly recommend using a mesh laundry bag to prevent the long satin ties from tangling or catching.'}
                    </p>
                  </div>
                )}
              </div>

              {/* Column 3: Shipping and Returns */}
              <div className="flex flex-col">
                <div 
                  onClick={() => toggleSection('shipping')}
                  className="flex items-center justify-between pb-3 border-b border-[#E5E5E5] cursor-pointer group"
                >
                  <h3 
                    className="text-black"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '0',
                      height: '19px',
                      margin: 0
                    }}
                  >
                    Shipping and Returns
                  </h3>
                  <span className="text-black text-sm">
                    {openSections.shipping ? '—' : '+'}
                  </span>
                </div>

                {openSections.shipping && (
                  <div 
                    className="pt-4 space-y-1.5"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      fontSize: '12px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777'
                    }}
                  >
                    <p className="m-0">{product.shipping || product.shippingReturns || 'Free delivery on orders over LKR 25,000. Delivery in 3-5 days.'}</p>
                    <p className="m-0">Returns accepted within 7 days of delivery. Must be unworn with tags.</p>
                    <p className="m-0">All Products are Quality Checked Before Dispatch</p>
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* LOWER SECTION: You May Also Like matching Figma screenshot */}
          <div className="w-full mt-20 pt-12 select-none">
            <h2 
              className="text-black mb-8"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0%',
                margin: '0 0 32px 0'
              }}
            >
              You May Also Like
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[32px] gap-y-[40px]">
              {displayRelated.slice(0, 4).map((item, idx) => (
                <div key={item.id} className="flex justify-center">
                  <ProductCard product={item} priority={idx < 4} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md) - Exact Figma Specifications & Screenshots          */}
      {/* ========================================================================= */}
      <div 
        className="block md:hidden w-full min-h-screen pt-[56px] pb-12 select-none"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {/* Breadcrumbs: Home / Ruffle Detail Mini Dress */}
        <div className="pt-4 px-3.5 sm:px-4 flex items-center gap-1.5 text-[10px] text-black">
          <button 
            type="button" 
            onClick={() => navigateTo('home')} 
            className="hover:underline cursor-pointer"
            style={{ letterSpacing: '-0.02em' }}
          >
            Home
          </button>
          <span className="text-black">/</span>
          <span 
            className="truncate max-w-[220px]"
            style={{ letterSpacing: '-0.02em' }}
          >
            {product.name}
          </span>
        </div>

        {/* Images Cards Carousel */}
        <div className="w-full mt-3 overflow-x-auto flex gap-4 px-3.5 sm:px-4 scrollbar-none snap-x snap-mandatory">
          {mobileGallery.map((imgSrc, idx) => (
            <div
              key={idx}
              className="shrink-0 snap-center bg-[#ebe8e1] overflow-hidden"
              style={{
                width: '342px',
                maxWidth: 'calc(100vw - 42px)',
                height: '552px'
              }}
            >
              <img
                src={imgSrc}
                alt={`${product.name} view ${idx + 1}`}
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        {/* Product Title and Category Row */}
        <div className="mt-4 px-3.5 sm:px-4 flex items-baseline justify-between gap-2">
          {/* Title: 16px Inter Regular, -2%, color #000000 */}
          <h1
            className="text-black font-normal truncate m-0"
            style={{
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-0.02em'
            }}
          >
            {product.name}
          </h1>

          {/* Category: 10px Inter Regular, -2%, color #777777 */}
          <span
            className="shrink-0 uppercase"
            style={{
              fontSize: '10px',
              fontWeight: 400,
              lineHeight: '100%',
              letterSpacing: '-0.02em',
              color: '#777777'
            }}
          >
            {product.category || 'MiniDress'}
          </span>
        </div>

        {/* Price: LKR 4,150.00 */}
        <div className="mt-3 px-3.5 sm:px-4">
          <span
            className="text-black font-semibold block"
            style={{
              fontSize: '24px',
              lineHeight: '100%',
              letterSpacing: '-0.02em'
            }}
          >
            {formattedPriceString}
          </span>
        </div>

        {/* Color: {selectedColor} */}
        <div className="mt-5 px-3.5 sm:px-4">
          <span
            className="block text-black font-normal"
            style={{
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-0.02em'
            }}
          >
            Color: {selectedColor}
          </span>

          {/* Color boxes */}
          <div className="flex items-center flex-wrap gap-2 mt-2">
            {productColors.map((col) => {
              const isSelected = (selectedColor || '').toLowerCase() === col.name.toLowerCase();
              const isWhite = col.hex && col.hex.toLowerCase() === '#ffffff';
              const colStock = getVariantStock(selectedSize, col.name);
              const isAvailable = colStock > 0;
              return (
                <button
                  key={col.name}
                  type="button"
                  onClick={() => setSelectedColor(col.name)}
                  className={`cursor-pointer transition-all relative ${
                    isSelected
                      ? 'ring-2 ring-black ring-offset-1'
                      : 'border border-transparent'
                  } ${!isAvailable ? 'opacity-30' : ''}`}
                  style={{
                    width: '24px',
                    height: '24px',
                    backgroundColor: col.hex || '#000000',
                    border: isWhite && !isSelected ? '1px solid #D1D1D1' : undefined
                  }}
                  title={!isAvailable ? `${col.name} (Out of stock)` : col.name}
                  aria-label={col.name}
                >
                  {!isAvailable && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-full h-[1px] bg-red-500 rotate-45 transform" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Size: {selectedSize} & Size Chart */}
        <div className="mt-5 px-3.5 sm:px-4">
          <div className="flex items-center justify-between">
            <span
              className="text-black font-normal"
              style={{
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '-0.02em'
              }}
            >
              Size: {selectedSize}
            </span>
            <button
              type="button"
              onClick={() => setShowSizeChart(true)}
              className="cursor-pointer underline text-black font-normal p-0 bg-transparent border-none"
              style={{
                fontSize: '10px',
                lineHeight: '100%',
                letterSpacing: '-0.02em'
              }}
            >
              Size Chart
            </button>
          </div>

          {/* Size boxes */}
          <div className="flex items-center flex-wrap gap-2 mt-2">
            {productSizes.map((sz) => {
              const isSelected = selectedSize === sz;
              const szStock = getVariantStock(sz, selectedColor);
              const isAvailable = szStock > 0;
              return (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`cursor-pointer flex items-center justify-center transition-colors border-none relative ${
                    !isAvailable ? 'opacity-40 line-through' : ''
                  }`}
                  style={{
                    minWidth: '24px',
                    height: '24px',
                    padding: '0 6px',
                    fontSize: '12px',
                    fontWeight: 400,
                    letterSpacing: '-0.02em',
                    backgroundColor: isSelected ? '#000000' : '#E8E8E8',
                    color: isSelected ? '#FFFFFF' : '#000000'
                  }}
                  title={!isAvailable ? `${sz} (Out of stock)` : sz}
                >
                  {sz}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quantity */}
        <div className="mt-5 px-3.5 sm:px-4">
          <span
            className="block text-black font-normal"
            style={{
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-0.02em'
            }}
          >
            Quantity
          </span>

          {/* Minus & plus box */}
          <div
            className="mt-2 inline-flex items-center justify-between border border-[#A9A9A9] bg-white px-2.5"
            style={{ width: '111px', height: '36px' }}
          >
            <button
              type="button"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              className="w-4 h-4 flex items-center justify-center text-black hover:opacity-60 cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5 stroke-[1.5]" />
            </button>
            <span
              className="text-black font-normal"
              style={{
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '-0.02em'
              }}
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((prev) => prev + 1)}
              className="w-4 h-4 flex items-center justify-center text-black hover:opacity-60 cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5 stroke-[1.5]" />
            </button>
          </div>
        </div>

        {/* Out of stock warning (in-stock text removed per user request) */}
        {!isCurrentVariantInStock && (
          <div className="mt-3 px-3.5 sm:px-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full shrink-0 bg-red-500" />
            <span 
              className="text-[12px] font-normal text-red-600"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Out of stock for this variant
            </span>
          </div>
        )}

        {/* Buttons Row: Add to Cart + Heart Box */}
        <div className="mt-4 px-3.5 sm:px-4 flex items-center gap-3">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!isCurrentVariantInStock}
            className={`flex-1 h-[45px] flex items-center justify-center transition-all ${
              isCurrentVariantInStock
                ? 'bg-[#000000] border border-[#000000] text-white cursor-pointer hover:bg-neutral-800 active:scale-[0.98]'
                : 'bg-[#9CA3AF] border border-[#9CA3AF] text-white cursor-not-allowed opacity-80'
            }`}
            style={{
              fontSize: '16px',
              fontWeight: 400,
              letterSpacing: '-0.02em'
            }}
          >
            {isCurrentVariantInStock ? 'Add to Cart' : 'Out of Stock'}
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            className="w-[45px] h-[45px] border border-[#969696] bg-white flex items-center justify-center shrink-0 cursor-pointer hover:border-black active:scale-95 transition-all"
            aria-label="Favourites"
          >
            <Heart
              className="w-4 h-4 text-black"
              fill={isFav ? '#000000' : 'none'}
              strokeWidth={1.5}
            />
          </button>
        </div>

        {/* Details Box */}
        <div className="mt-7 px-3.5 sm:px-4">
          {/* Tabs row */}
          <div className="w-full relative border-b border-[#ECECEC] flex items-center gap-6">
            {['Description', 'Details', 'Care', 'Shipping'].map((tab) => {
              const isActive = activeMobileTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveMobileTab(tab)}
                  className={`pb-2 text-[10px] cursor-pointer transition-colors relative bg-transparent border-none ${
                    isActive ? 'text-black font-normal' : 'text-[#777777] font-normal hover:text-black'
                  }`}
                  style={{
                    letterSpacing: '-0.02em',
                    lineHeight: '100%'
                  }}
                >
                  {tab}
                  {isActive && (
                    <span 
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-black" 
                      style={{ width: '100%' }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Tab Content */}
          <div className="mt-3">
            {activeMobileTab === 'Description' && (
              <p
                className="text-[10px] leading-[16px] text-[#777777] font-normal m-0"
                style={{ letterSpacing: '-0.02em' }}
              >
                {product.description || 'Elevate your look with our Black Satin Lace-Up Crop Top. Made from smooth, high-shine satin, it features a flattering deep V-neckline and elegant lace-up detail. A chic statement piece, perfect for nights out and special occasions.'}
              </p>
            )}

            {activeMobileTab === 'Details' && (
              <div
                className="text-[10px] leading-[16px] text-[#777777] font-normal space-y-1"
                style={{ letterSpacing: '-0.02em' }}
              >
                <p className="m-0">• Product Code: {product.details?.productCode || product.code || 'ANA-10033/T'}</p>
                <p className="m-0">• Material: {product.details?.material || product.material || '100% Premium Silk'}</p>
                <p className="m-0">• Weight: {product.details?.weight || product.weight || '150g'}</p>
                <p className="m-0">• Model: {product.details?.modelInfo || product.modelStats || 'Model is 175cm wearing S'}</p>
                {(product.details?.delivery || product.delivery) && (
                  <p className="m-0">• Delivery: {product.details?.delivery || product.delivery}</p>
                )}
              </div>
            )}

            {activeMobileTab === 'Care' && (
              <p
                className="text-[10px] leading-[16px] text-[#777777] font-normal m-0"
                style={{ letterSpacing: '-0.02em' }}
              >
                {product.care || product.careInstructions || 'Wash: Hand wash cold or machine wash cold on a Gentle/Delicate cycle. We strongly recommend using a mesh laundry bag to prevent the long satin ties from tangling or catching.'}
              </p>
            )}

            {activeMobileTab === 'Shipping' && (
              <div
                className="text-[10px] leading-[16px] text-[#777777] font-normal space-y-1"
                style={{ letterSpacing: '-0.02em' }}
              >
                <p className="m-0">• {product.shipping || product.shippingReturns || 'Free delivery on orders over LKR 25,000. Delivery in 3-5 days.'}</p>
                <p className="m-0">• Returns accepted within 7 days of delivery. Must be unworn with tags.</p>
                <p className="m-0">• All Products are Quality Checked Before Dispatch.</p>
              </div>
            )}
          </div>
        </div>

        {/* You May Also Like Section */}
        <div className="mt-10 px-3.5 sm:px-4">
          <div className="flex items-center justify-between">
            <h2
              className="text-black font-normal m-0"
              style={{
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '-0.02em'
              }}
            >
              You May Also Like
            </h2>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrevRelated}
                className="p-1 text-neutral-400 hover:text-black cursor-pointer transition-colors bg-transparent border-none"
                aria-label="Previous products"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextRelated}
                className="p-1 text-neutral-400 hover:text-black cursor-pointer transition-colors bg-transparent border-none"
                aria-label="Next products"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 2-Column Product Grid */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            {mobileRelatedItems.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  if (openProductDetail) {
                    openProductDetail(item);
                  }
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex flex-col cursor-pointer group"
              >
                <div className="w-full aspect-[342/438] bg-[#ebe8e1] overflow-hidden mb-2">
                  <img
                    src={item.images?.[0] || item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-1">
                  <span
                    className="text-[12px] text-black font-normal truncate"
                    style={{ letterSpacing: '-0.02em' }}
                  >
                    {item.name}
                  </span>
                  <span
                    className="text-[10px] text-[#777777] font-normal shrink-0 uppercase"
                    style={{ letterSpacing: '-0.02em' }}
                  >
                    {item.category}
                  </span>
                </div>
                <span
                  className="text-[12px] font-semibold text-black mt-1"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  {item.formattedPrice || `LKR ${item.price?.toLocaleString()}`}
                </span>
              </div>
            ))}
          </div>

          {/* Explore Collection Button */}
          <div className="w-full flex justify-center mt-6 mb-8">
            <button
              type="button"
              onClick={() => {
                navigateTo('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="h-[36px] px-8 bg-black text-white text-[10px] font-normal tracking-wider uppercase hover:bg-neutral-800 transition-colors cursor-pointer flex items-center justify-center border-none"
              style={{ letterSpacing: '0.05em' }}
            >
              Explore Collection
            </button>
          </div>
        </div>
      </div>

      {/* Global Size Chart Modal (Rendered outside md:hidden for both PC and Mobile) */}
      {showSizeChart && (
        <div 
          onClick={() => setShowSizeChart(false)}
          className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[20px] p-6 w-full max-w-lg relative shadow-2xl border border-[#ECECEC] max-h-[90vh] flex flex-col"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#ECECEC] shrink-0">
              <h3 className="text-[16px] font-medium text-black m-0 tracking-tight">
                Size Guide & Chart
              </h3>
              <button
                type="button"
                onClick={() => setShowSizeChart(false)}
                className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-black cursor-pointer bg-transparent border-none transition-colors"
                aria-label="Close size chart"
              >
                <X className="w-5 h-5 stroke-[1.8]" />
              </button>
            </div>

            {sizeChartUrl ? (
              <div className="mt-4 flex flex-col items-center justify-center overflow-auto flex-1">
                <div className="w-full rounded-[14px] overflow-hidden bg-[#FAFAFA] border border-[#EEEEEE] flex items-center justify-center p-2">
                  <img
                    src={sizeChartUrl}
                    alt={`${product.name || 'Product'} Size Chart`}
                    className="w-full h-auto max-h-[60vh] object-contain"
                  />
                </div>
                <span className="text-[12px] text-neutral-400 mt-2.5">
                  Official size guide for {product.name || 'this product'}
                </span>
              </div>
            ) : (
              <div className="mt-4 overflow-auto flex-1">
                <p className="text-[13px] text-neutral-500 mb-3">
                  Standard garment measurements (in inches):
                </p>
                <table className="w-full text-[13px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-200 text-neutral-500">
                      <th className="py-2.5 font-medium">Size</th>
                      <th className="py-2.5 font-medium">Bust</th>
                      <th className="py-2.5 font-medium">Waist</th>
                      <th className="py-2.5 font-medium">Hips</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 text-black">
                    <tr><td className="py-3 font-semibold">S</td><td>32 - 34"</td><td>25 - 27"</td><td>35 - 37"</td></tr>
                    <tr><td className="py-3 font-semibold">M</td><td>34 - 36"</td><td>27 - 29"</td><td>37 - 39"</td></tr>
                    <tr><td className="py-3 font-semibold">L</td><td>36 - 38"</td><td>29 - 31"</td><td>39 - 41"</td></tr>
                    <tr><td className="py-3 font-semibold">XL</td><td>38 - 40"</td><td>31 - 33"</td><td>41 - 43"</td></tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;
