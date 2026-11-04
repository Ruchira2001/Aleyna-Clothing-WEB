import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';

export const SearchModal = () => {
  const { isSearchOpen, setIsSearchOpen, openProductDetail } = useCart();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 100);
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const filtered = query.trim() === ''
    ? []
    : products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.code.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={() => setIsSearchOpen(false)}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-white shadow-2xl rounded-xs overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-gray-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-gray-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search dresses, tops, skirts, pants, code..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-base sm:text-lg text-gray-900 placeholder-gray-400 focus:outline-none"
          />
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1.5 text-gray-400 hover:text-black cursor-pointer rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="px-6 py-3 bg-[#faf9f6] border-b border-gray-100 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-gray-500">Popular:</span>
          {['Satin Top', 'Mermaid Maxi', 'Mini Dress', 'Workwear', 'Trousers'].map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="bg-white border border-gray-200 px-2.5 py-1 text-gray-700 hover:border-black hover:text-black transition-colors cursor-pointer rounded-full"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[380px] overflow-y-auto p-4 sm:p-6 divide-y divide-gray-100">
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
                  src={item.images[0]}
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
                  <p className="text-xs font-semibold text-gray-900 mt-0.5">
                    {item.formattedPrice}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-black group-hover:translate-x-1 transition-all" />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
