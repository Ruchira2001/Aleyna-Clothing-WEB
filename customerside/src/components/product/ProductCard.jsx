import React from 'react';
import { useCart } from '../../context/CartContext';

export const ProductCard = ({ product, priority = false }) => {
  const { openProductDetail } = useCart();

  const displayImage = product.images?.[0]
    ? (typeof product.images[0] === 'string' && product.images[0].startsWith('/uploads')
        ? `http://localhost:5000${product.images[0]}`
        : product.images[0])
    : '';

  const displayPrice = product.formattedPrice || (product.price ? `LKR ${Number(product.price).toLocaleString()}` : 'LKR 3,150');

  return (
    <div
      onClick={() => openProductDetail(product)}
      className="group cursor-pointer flex flex-col justify-between transition-all duration-300 select-none"
      style={{
        width: '100%',
        maxWidth: '316px',
        height: '428px',
        gap: '8px',
        opacity: 1
      }}
    >
      {/* Image Container (Exact Figma Spec: width 316, height 384) */}
      <div 
        className="relative w-full overflow-hidden bg-[#ebe8e1] shrink-0"
        style={{
          width: '100%',
          height: '384px'
        }}
      >
        <img
          src={displayImage}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-103"
          loading={priority ? 'eager' : 'lazy'}
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Text Container (Exact Figma Spec: width 316, height 36, gap 4px) */}
      <div 
        className="w-full flex flex-col justify-between shrink-0"
        style={{
          width: '100%',
          height: '36px',
          gap: '4px'
        }}
      >
        {/* Top line: Category on left, Price on right */}
        <div className="flex items-center justify-between">
          <span 
            className="uppercase text-[#111111]"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '14px',
              lineHeight: '100%',
              letterSpacing: '-0.02em'
            }}
          >
            {product.category}
          </span>
          <span 
            className="text-[#737373] text-right"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '12px',
              lineHeight: '100%',
              letterSpacing: '-0.02em'
            }}
          >
            {displayPrice}
          </span>
        </div>

        {/* Bottom line: Product Title */}
        <h3 
          className="text-[#111111] truncate"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: '12px',
            lineHeight: '100%',
            letterSpacing: '-0.02em',
            width: '100%'
          }}
        >
          {product.name}
        </h3>
      </div>
    </div>
  );
};

export default ProductCard;


