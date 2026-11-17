import React, { useState } from 'react';
import { Heart, Minus, Plus, ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';

export const ProductDetailPage = () => {
  const {
    selectedProduct,
    productsList = [],
    addToCart,
    toggleWishlist,
    wishlist,
    navigateTo,
    openProductDetail
  } = useCart();

  const allProducts = productsList && productsList.length ? productsList : products;
  const product = (selectedProduct ? (allProducts.find(p => String(p.id) === String(selectedProduct.id) || String(p._id) === String(selectedProduct.id) || (p.code && p.code === selectedProduct.code)) || selectedProduct) : null) || allProducts.find((p) => p.id === 'prod-8' || p.code === 'ANA-10033/T') || allProducts[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('S');
  const [selectedColor, setSelectedColor] = useState('Midnight Black');
  const [quantity, setQuantity] = useState(1);
  const [activeMobileTab, setActiveMobileTab] = useState('Description');
  const [mobileRelatedPage, setMobileRelatedPage] = useState(0);
  const [showSizeChart, setShowSizeChart] = useState(false);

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

  const isWishlisted = wishlist.includes(product.id) || (product._id && wishlist.includes(product._id));

  // "You May Also Like" products
  const relatedProducts = allProducts
    .filter((p) => String(p.id) !== String(product.id) && String(p._id) !== String(product.id) && String(p.id) !== String(product._id))
    .slice(0, 8);

  const displayRelated = relatedProducts.length > 0 ? relatedProducts : allProducts.slice(0, 8);

  const handleAddToCart = () => {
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
              <div className="flex items-start gap-[48px] mt-[24px]">
                
                {/* Size Container */}
                <div>
                  <span 
                    style={{
                      width: '124px',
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
                    Size: {selectedSize}
                  </span>

                  <div 
                    className="flex items-center"
                    style={{
                      width: '124px',
                      height: '36px',
                      gap: '8px'
                    }}
                  >
                    {['S', 'M', 'L'].map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className="cursor-pointer flex items-center justify-center transition-colors text-[14px]"
                        style={{
                          width: '36px',
                          height: '36px',
                          padding: '10px',
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: 400,
                          background: selectedSize === sz ? '#000000' : '#EDEDED',
                          color: selectedSize === sz ? '#FFFFFF' : '#000000',
                          border: 'none',
                          outline: 'none'
                        }}
                      >
                        {sz}
                      </button>
                    ))}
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

                  <div className="flex items-center gap-[8px]" style={{ height: '36px' }}>
                    <button
                      onClick={() => setSelectedColor('Midnight Black')}
                      className={`cursor-pointer transition-all ${
                        selectedColor === 'Midnight Black'
                          ? 'ring-2 ring-black ring-offset-2'
                          : 'opacity-90 hover:opacity-100'
                      }`}
                      style={{
                        width: '36px',
                        height: '36px',
                        background: '#000000',
                        border: 'none'
                      }}
                      title="Midnight Black"
                      aria-label="Midnight Black"
                    />

                    <button
                      onClick={() => setSelectedColor('Midnight Blue')}
                      className={`cursor-pointer transition-all ${
                        selectedColor === 'Midnight Blue'
                          ? 'ring-2 ring-black ring-offset-2'
                          : 'opacity-90 hover:opacity-100'
                      }`}
                      style={{
                        width: '36px',
                        height: '36px',
                        background: '#000080',
                        border: 'none'
                      }}
                      title="Midnight Blue"
                      aria-label="Midnight Blue"
                    />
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

              {/* Buttons Row: Add to cart button + Wishlist button */}
              <div className="mt-[28px] flex items-center gap-[12px]">
                <button
                  onClick={handleAddToCart}
                  className="cursor-pointer flex items-center justify-center hover:bg-neutral-800 transition-colors"
                  style={{
                    width: '249px',
                    height: '45px',
                    gap: '10px',
                    paddingTop: '12px',
                    paddingRight: '81px',
                    paddingBottom: '12px',
                    paddingLeft: '81px',
                    background: '#000000',
                    border: '1px solid #000000'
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
                    Add to Cart
                  </span>
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="flex items-center justify-center border border-[#D1D1D1] bg-white hover:border-black transition-colors cursor-pointer"
                  style={{
                    width: '45px',
                    height: '45px'
                  }}
                  aria-label="Save to Wishlist"
                >
                  <Heart
                    className="w-4 h-4 text-black"
                    fill={isWishlisted ? '#000000' : 'none'}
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
                    <p className="m-0" style={{ height: '15px' }}>Material: {product.details?.material || '100% Premium Polyester Satin'}</p>
                    <p className="m-0" style={{ height: '15px' }}>Weight: {product.details?.weight || '110g'}</p>
                    <p className="m-0" style={{ height: '15px' }}>Model: {product.details?.modelInfo || 'Our Model is 170 cm Tall and Wears size M'}</p>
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
                      {product.care || 'Wash: Hand wash cold or machine wash cold on a Gentle/Delicate cycle. We strongly recommend using a mesh laundry bag to prevent the long satin ties from tangling or catching.'}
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
                    <p className="m-0">Free delivery on orders over LKR 25,000. Delivery in 3-5 days.</p>
                    <p className="m-0">Returns accepted within 7 days of delivery.must be unworn with tags.</p>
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
        {/* Breadcrumbs: Home / Ruffle Detail Mini Dress (width: 141, height: 12, top: 104px, left: 20px) */}
        <div className="pt-4 px-5 flex items-center gap-1.5 text-[10px] text-black">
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

        {/* Images Cards Carousel: width: 393, height: 552, top: 127px, gap: 16px; single card: width: 342, height: 552 */}
        <div className="w-full mt-3 overflow-x-auto flex gap-4 px-5 scrollbar-none snap-x snap-mandatory">
          {mobileGallery.map((imgSrc, idx) => (
            <div
              key={idx}
              className="shrink-0 snap-center bg-[#ebe8e1] overflow-hidden"
              style={{
                width: '342px',
                maxWidth: 'calc(100vw - 51px)',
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

        {/* Product Title and Category Row: top: 695px, left: 20px, height: 19px */}
        <div className="mt-4 px-5 flex items-baseline justify-between gap-2">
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

        {/* Price: LKR 4,150.00 (width: 147, height: 29, top: 726px, left: 20px, 24px Inter 600 Semi Bold, -2%) */}
        <div className="mt-3 px-5">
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

        {/* Color: Midnight Black (width: 155, height: 19, 16px Inter Regular, -2%) */}
        <div className="mt-5 px-5">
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

          {/* Color boxes: width: 56, height: 24, top: 27px, gap: 8px */}
          <div className="flex items-center gap-2 mt-2">
            {/* Swatch 1: Midnight Black (24x24, border 1px solid #A9A9A9 when selected) */}
            <button
              type="button"
              onClick={() => setSelectedColor('Midnight Black')}
              className={`cursor-pointer transition-all ${
                selectedColor.toLowerCase().includes('black')
                  ? 'border border-[#A9A9A9]'
                  : 'border border-transparent'
              }`}
              style={{
                width: '24px',
                height: '24px',
                backgroundColor: '#000000'
              }}
              title="Midnight Black"
              aria-label="Midnight Black"
            />

            {/* Swatch 2: Midnight Blue / Navy (24x24) */}
            <button
              type="button"
              onClick={() => setSelectedColor('Midnight Blue')}
              className={`cursor-pointer transition-all ${
                selectedColor.toLowerCase().includes('blue')
                  ? 'border border-[#A9A9A9]'
                  : 'border border-transparent'
              }`}
              style={{
                width: '24px',
                height: '24px',
                backgroundColor: '#000080'
              }}
              title="Midnight Blue"
              aria-label="Midnight Blue"
            />
          </div>
        </div>

        {/* Size: S (16px Inter Regular, -2%) & Size Chart (10px Inter Regular, underline) */}
        <div className="mt-5 px-5">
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

          {/* Size boxes: width: 88, height: 24, gap: 8px */}
          <div className="flex items-center gap-2 mt-2">
            {['S', 'M', 'L'].map((sz) => {
              const isSelected = selectedSize === sz;
              return (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className="cursor-pointer flex items-center justify-center transition-colors border-none"
                  style={{
                    width: '24px',
                    height: '24px',
                    fontSize: '12px',
                    fontWeight: 400,
                    letterSpacing: '-0.02em',
                    backgroundColor: isSelected ? '#000000' : '#E8E8E8',
                    color: isSelected ? '#FFFFFF' : '#000000'
                  }}
                >
                  {sz}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quantity (width: 111, height: 19, 16px Inter Regular, -2%) */}
        <div className="mt-5 px-5">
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

          {/* Minus & plus box: width: 111, height: 36, border 1px solid #A9A9A9 */}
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

        {/* Buttons Row: Add to Cart (width: 301/flex-1, height: 45) + Heart Box (width: 45, height: 45) */}
        <div className="mt-6 px-5 flex items-center gap-3">
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex-1 h-[45px] bg-[#000000] border border-[#000000] text-white flex items-center justify-center cursor-pointer hover:bg-neutral-800 active:scale-[0.98] transition-all"
            style={{
              fontSize: '16px',
              fontWeight: 400,
              letterSpacing: '-0.02em'
            }}
          >
            Add to Cart
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            className="w-[45px] h-[45px] border border-[#969696] bg-white flex items-center justify-center shrink-0 cursor-pointer hover:border-black active:scale-95 transition-all"
            aria-label="Wishlist"
          >
            <Heart
              className="w-4 h-4 text-black"
              fill={isWishlisted ? '#000000' : 'none'}
              strokeWidth={1.5}
            />
          </button>
        </div>

        {/* Details Box: width: 353, height: 79, top: 1097px, left: 20px */}
        <div className="mt-7 px-5">
          {/* Tabs row with baseline line: border 1px solid #ECECEC */}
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
                <p className="m-0">• Material: {product.details?.material || '100% Premium Polyester Satin'}</p>
                <p className="m-0">• Weight: {product.details?.weight || '110g'}</p>
                <p className="m-0">• Model: {product.details?.modelInfo || 'Our Model is 170 cm Tall and Wears size M'}</p>
              </div>
            )}

            {activeMobileTab === 'Care' && (
              <p
                className="text-[10px] leading-[16px] text-[#777777] font-normal m-0"
                style={{ letterSpacing: '-0.02em' }}
              >
                {product.care || 'Wash: Hand wash cold or machine wash cold on a Gentle/Delicate cycle. We strongly recommend using a mesh laundry bag to prevent the long satin ties from tangling or catching.'}
              </p>
            )}

            {activeMobileTab === 'Shipping' && (
              <div
                className="text-[10px] leading-[16px] text-[#777777] font-normal space-y-1"
                style={{ letterSpacing: '-0.02em' }}
              >
                <p className="m-0">• Free delivery on orders over LKR 25,000. Delivery in 3-5 days.</p>
                <p className="m-0">• Returns accepted within 7 days of delivery. Must be unworn with tags.</p>
                <p className="m-0">• All Products are Quality Checked Before Dispatch.</p>
              </div>
            )}
          </div>
        </div>

        {/* You May Also Like Section (Exact Figma Specs & Screenshots 4 & 5) */}
        <div className="mt-10 px-5">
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

        {/* Size Chart Modal */}
        {showSizeChart && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white p-5 w-full max-w-xs relative shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#ECECEC]">
                <h3 className="text-[14px] font-normal text-black m-0">Size Chart</h3>
                <button
                  onClick={() => setShowSizeChart(false)}
                  className="text-black p-1 cursor-pointer bg-transparent border-none"
                  aria-label="Close size chart"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <table className="w-full mt-4 text-[11px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 text-neutral-500">
                    <th className="py-1.5 font-normal">Size</th>
                    <th className="py-1.5 font-normal">Bust</th>
                    <th className="py-1.5 font-normal">Waist</th>
                    <th className="py-1.5 font-normal">Hips</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-black">
                  <tr><td className="py-2 font-medium">S</td><td>32 - 34"</td><td>25 - 27"</td><td>35 - 37"</td></tr>
                  <tr><td className="py-2 font-medium">M</td><td>34 - 36"</td><td>27 - 29"</td><td>37 - 39"</td></tr>
                  <tr><td className="py-2 font-medium">L</td><td>36 - 38"</td><td>29 - 31"</td><td>39 - 41"</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
