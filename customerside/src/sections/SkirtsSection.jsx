import React, { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import { useCart } from '../context/CartContext';

export const SkirtsSection = () => {
  const { navigateTo, productsList } = useCart();
  const [startIndex, setStartIndex] = useState(0);
  const allProducts = productsList && productsList.length > 0 ? productsList : products;
  const skirts = allProducts.filter((p) => (p.category || '').toUpperCase() === 'SKIRTS');
  const visibleSkirts = skirts.slice(startIndex, startIndex + 4);

  return (
    <section
      className="w-full max-w-[1440px] mx-auto flex flex-col justify-between"
      style={{
        maxWidth: '1440px',
        minHeight: '513px',
        marginTop: '48px',
        marginBottom: '64px',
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
          Skirts
        </h2>
        <div className="flex items-center gap-[32px]">
          <button
            onClick={() => navigateTo('shop', 'SKIRTS')}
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
              onClick={() => {
                setStartIndex((prev) => (prev === 0 ? Math.max(0, skirts.length - 4) : prev - 1));
              }}
              className="cursor-pointer text-[#111111] hover:opacity-60 transition-opacity flex items-center justify-center"
              style={{ width: '20px', height: '20px' }}
              aria-label="Previous items"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.5 15L7.5 10L12.5 5" stroke="#111111" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={() => {
                setStartIndex((prev) => (prev + 4 >= skirts.length ? 0 : prev + 1));
              }}
              className="cursor-pointer text-[#111111] hover:opacity-60 transition-opacity flex items-center justify-center"
              style={{ width: '20px', height: '20px' }}
              aria-label="Next items"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.5 15L12.5 10L7.5 5" stroke="#111111" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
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
        {visibleSkirts.map((product, idx) => (
          <ProductCard key={product.id} product={product} priority={idx < 2} />
        ))}
      </div>
    </section>
  );
};

export default SkirtsSection;
