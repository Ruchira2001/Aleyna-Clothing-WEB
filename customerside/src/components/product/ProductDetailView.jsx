import React, { useState } from 'react';
import { Heart, Minus, Plus, ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';
import ProductCard from './ProductCard';

export const ProductDetailView = () => {
  const {
    selectedProduct,
    addToCart,
    toggleWishlist,
    isWishlisted: checkIsWishlisted,
    wishlist = [],
    navigateTo
  } = useCart();

  // Fallback to Black Satin Lace-Up Crop Top if none selected (matching Figma design)
  const product = selectedProduct || products.find((p) => p.id === 'prod-8') || products[7];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('S');
  const [selectedColor, setSelectedColor] = useState('MidNight Black');
  const [quantity, setQuantity] = useState(1);

  // Accordion state for the 3 horizontal columns (all open by default matching screenshot)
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

  const isWishlisted = checkIsWishlisted ? checkIsWishlisted(product) : (wishlist.includes(product.id) || (product._id && wishlist.includes(product._id)));

  // "You May Also Like" products (exact 4 first bestsellers from screenshot)
  const relatedProducts = products
    .filter((p) => p.id !== product.id && ['prod-1', 'prod-2', 'prod-3', 'prod-4'].includes(p.id))
    .slice(0, 4);

  // Fallback if current product is one of the 4
  const displayRelated = relatedProducts.length === 4 
    ? relatedProducts 
    : products.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const resolveImg = (img) => {
    if (!img) return products[0].images[0];
    if (typeof img === 'string' && img.startsWith('/uploads')) return `http://localhost:5000${img}`;
    return img;
  };

  const primaryImage = resolveImg(product.images?.[activeImageIndex] || product.images?.[0]);
  const sideImage1 = resolveImg(product.images?.[1] || product.images?.[0]);
  const sideImage2 = resolveImg(product.images?.[2] || product.images?.[0]);

  return (
    <div className="w-full bg-white min-h-screen pt-[120px] pb-24">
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

            {/* Black Satin Lace-Up Crop Top (width: 219, height: 19, Inter 16px 400 Regular, letter-spacing -2%, color #000000) */}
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

            {/* LKR 2,850.00 (width: 219, height: 29, Inter 24px 400 Regular, letter-spacing -2%, color #000000) */}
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
              {product.formattedPrice.includes('.') ? product.formattedPrice : `${product.formattedPrice}.00`}
            </div>

            {/* Description (width: 774, height: 60, Inter 16px 400 Regular, line-height 20px, letter-spacing 0%, color #777777) */}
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
                {/* Size: 36 (width: 124, height: 19, Inter 16px 400 Regular, letter-spacing -2%, color #000000) */}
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
                  Size: {selectedSize === 'S' ? '36' : selectedSize === 'M' ? '38' : '40'}
                </span>

                {/* size cards (width: 124, height: 36, gap: 8px) */}
                <div 
                  className="flex items-center"
                  style={{
                    width: '124px',
                    height: '36px',
                    gap: '8px'
                  }}
                >
                  {/* S card (width: 36, height: 36, padding: 10px, background: #000000) */}
                  <button
                    onClick={() => setSelectedSize('S')}
                    className="cursor-pointer flex items-center justify-center transition-colors text-[14px]"
                    style={{
                      width: '36px',
                      height: '36px',
                      padding: '10px',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      background: selectedSize === 'S' ? '#000000' : '#EDEDED',
                      color: selectedSize === 'S' ? '#FFFFFF' : '#000000',
                      border: 'none',
                      outline: 'none'
                    }}
                  >
                    S
                  </button>

                  {/* M card */}
                  <button
                    onClick={() => setSelectedSize('M')}
                    className="cursor-pointer flex items-center justify-center transition-colors text-[14px]"
                    style={{
                      width: '36px',
                      height: '36px',
                      padding: '10px',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      background: selectedSize === 'M' ? '#000000' : '#EDEDED',
                      color: selectedSize === 'M' ? '#FFFFFF' : '#000000',
                      border: 'none',
                      outline: 'none'
                    }}
                  >
                    M
                  </button>

                  {/* L card */}
                  <button
                    onClick={() => setSelectedSize('L')}
                    className="cursor-pointer flex items-center justify-center transition-colors text-[14px]"
                    style={{
                      width: '36px',
                      height: '36px',
                      padding: '10px',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      background: selectedSize === 'L' ? '#000000' : '#EDEDED',
                      color: selectedSize === 'L' ? '#FFFFFF' : '#000000',
                      border: 'none',
                      outline: 'none'
                    }}
                  >
                    L
                  </button>
                </div>
              </div>

              {/* Color Container */}
              <div>
                {/* Color: MidNight Black (Inter 16px 400 Regular, letter-spacing -2%, color #000000) */}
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
                  {/* Swatch 1: MidNight Black */}
                  <button
                    onClick={() => setSelectedColor('MidNight Black')}
                    className={`cursor-pointer transition-all ${
                      selectedColor === 'MidNight Black'
                        ? 'ring-2 ring-black ring-offset-2'
                        : 'opacity-90 hover:opacity-100'
                    }`}
                    style={{
                      width: '36px',
                      height: '36px',
                      background: '#000000',
                      border: 'none'
                    }}
                    title="MidNight Black"
                    aria-label="MidNight Black"
                  />

                  {/* Swatch 2: Midnight Blue / Navy */}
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
                      background: '#0a194f',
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
              {/* Quantity (width: 111, height: 19, Inter 16px 400 Regular, letter-spacing -2%, color #000000) */}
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

              {/* Quantity counter box */}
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
              
              {/* add to cart button (width: 249, height: 45, gap: 10px, padding: 12px 81px, background: #000000, border: 1px solid #000000) */}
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
                {/* Add to Cart text (width: 85, height: 19, Inter 16px 400 Regular, letter-spacing -2%, color #FFFFFF) */}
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

              {/* Wishlist Button (width: 45, height: 45, border: 1px solid #D1D1D1) */}
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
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
                {/* Details header: width:52, height:19, Inter 16px 400, letter-spacing:0, color:#000000 */}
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
                /* Detail lines: height:15, Inter 12px 400, letter-spacing:-0.02em, color:#777777 */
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
                {/* Care Instructions header: height:19, Inter 16px 400, letter-spacing:0, color:#000000 */}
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
                /* Care text: Inter 12px 400, letter-spacing:-0.02em, color:#777777 */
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
                {/* Shipping and Returns header: height:19, Inter 16px 400, letter-spacing:0, color:#000000 */}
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
                /* Shipping lines: Inter 12px 400, letter-spacing:-0.02em, color:#777777 */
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
            {displayRelated.map((item, idx) => (
              <div key={item.id} className="flex justify-center">
                <ProductCard product={item} priority={idx < 4} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetailView;
