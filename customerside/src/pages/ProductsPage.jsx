import React from 'react';
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import { useCart } from '../context/CartContext';

export const ProductsPage = () => {
  const { activeCategory, setActiveCategory, productsList } = useCart();
  const allProducts = productsList && productsList.length > 0 ? productsList : products;

  // If a specific category is chosen from navigation/drawer/footer, filter accordingly.
  // Otherwise default to the bestsellers matching the exact Figma design.
  let displayProducts = allProducts.filter((p) => p.isBestseller);

  if (activeCategory && activeCategory !== 'All' && activeCategory !== 'Bestsellers') {
    const categoryMatches = allProducts.filter((p) => (p.category || '').toUpperCase() === activeCategory.toUpperCase());
    if (categoryMatches.length > 0) {
      displayProducts = categoryMatches;
    }
  }

  return (
    <div className="w-full bg-white pt-[116px] pb-[100px] min-h-screen">
      {/* 1440px Canvas Container with 40px side paddings -> 1360px inner width */}
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-[40px]">
        
        {/* Header Row (Exact Figma Spec: Left Title + Right Description Paragraph) */}
        <div 
          className="w-full flex flex-col md:flex-row md:items-start justify-between gap-4"
          style={{ minHeight: '45px' }}
        >
          {/* Title: Our Bestsellers (Exact Figma Spec: width 115, height 19, Inter 16px 400 Regular, color #000000) */}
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

          {/* Right Description Paragraph (Exact Figma Spec: width 384, height 45, Inter 12px 400 Regular, letter-spacing -2%, color #000000) */}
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

            {/* Filter Reset pill if filtered by category */}
            {activeCategory && activeCategory !== 'All' && activeCategory !== 'Bestsellers' && (
              <button
                onClick={() => setActiveCategory('All')}
                className="mt-3 text-[11px] uppercase tracking-wider text-neutral-500 hover:text-black underline cursor-pointer self-start"
              >
                ← View All Bestsellers
              </button>
            )}
          </div>
        </div>

        {/* Product Cards Grid: Exact Figma 4 columns (316px each with 32px gap) x 2 rows */}
        <div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[32px] gap-y-[40px] md:gap-y-[48px] mt-[48px]"
        >
          {displayProducts.map((product, idx) => (
            <div key={product.id} className="flex justify-center">
              <ProductCard product={product} priority={idx < 4} />
            </div>
          ))}
        </div>

        {/* Empty state fallback */}
        {displayProducts.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p className="text-sm font-medium">No items found in this selection.</p>
            <button
              onClick={() => setActiveCategory('All')}
              className="mt-4 bg-black text-white px-6 py-2.5 text-xs uppercase tracking-wider cursor-pointer hover:bg-neutral-800 transition-colors"
            >
              View All Bestsellers
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductsPage;

