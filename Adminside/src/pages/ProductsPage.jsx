import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Menu, 
  Filter, 
  Edit3, 
  Trash2,
  ChevronLeft, 
  ChevronRight, 
  ChevronDown 
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import cropFrontImg from '../assets/black-satin-crop-front.png';
import cropBackImg from '../assets/black-satin-crop-back.png';

export const ProductsPage = () => {
  const { navigateTo, products = [], deleteProduct, bulkDeleteProducts, setEditingProduct, showConfirm } = useAdmin();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortOption, setSortOption] = useState('name-asc');
  const [selectedItems, setSelectedItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  // Extract unique categories dynamically from products
  const availableCategories = ['All', ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))];

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedItems(products.map((p) => p.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (id) => {
    setSelectedItems((prev) => 
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Filter & Sort
  const filteredProducts = products
    .filter((p) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        !q ||
        (p.name && p.name.toLowerCase().includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q)) ||
        (p.code && p.code.toLowerCase().includes(q)) ||
        (p.raw && p.raw.code && p.raw.code.toLowerCase().includes(q));

      const matchesCat = categoryFilter === 'All' || (p.category && p.category.toLowerCase() === categoryFilter.toLowerCase());
      return matchesSearch && matchesCat;
    })
    .sort((a, b) => {
      if (sortOption === 'name-asc') {
        return (a.name || '').localeCompare(b.name || '');
      } else if (sortOption === 'name-desc') {
        return (b.name || '').localeCompare(a.name || '');
      } else if (sortOption === 'price-asc') {
        const pA = parseFloat(String(a.price || 0).replace(/[^0-9.]/g, '')) || 0;
        const pB = parseFloat(String(b.price || 0).replace(/[^0-9.]/g, '')) || 0;
        return pA - pB;
      } else if (sortOption === 'price-desc') {
        const pA = parseFloat(String(a.price || 0).replace(/[^0-9.]/g, '')) || 0;
        const pB = parseFloat(String(b.price || 0).replace(/[^0-9.]/g, '')) || 0;
        return pB - pA;
      }
      return 0;
    });

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const validCurrentPage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice((validCurrentPage - 1) * pageSize, validCurrentPage * pageSize);

  return (
    <div 
      className="flex-1 h-screen bg-[#FFFFFF] flex flex-col p-6 sm:p-10 relative overflow-y-auto font-['Inter',sans-serif] text-[#111111] select-none"
    >
      {/* Top Header Row */}
      <div className="w-full flex items-center justify-between pb-6">
        <h1 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-none m-0">
          Products
        </h1>

        <div className="flex items-center gap-3">
          {selectedItems.length > 0 && (
            <button
              type="button"
              onClick={() => {
                showConfirm({
                  title: 'Delete Selected Products',
                  message: `Are you sure you want to delete ${selectedItems.length} selected products? This action cannot be undone.`,
                  confirmText: `Delete (${selectedItems.length})`,
                  cancelText: 'Cancel',
                  type: 'danger',
                  onConfirm: async () => {
                    await bulkDeleteProducts(selectedItems);
                    setSelectedItems([]);
                  }
                });
              }}
              className="h-[52px] px-6 rounded-[42px] bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white flex items-center gap-2 cursor-pointer transition-all shadow-xs"
            >
              <Trash2 className="w-5 h-5 text-white" strokeWidth={2} />
              <span className="text-[16px] font-normal tracking-[-0.05em] leading-none text-white">
                Delete ({selectedItems.length})
              </span>
            </button>
          )}

          {/* Top Right Add Product Button */}
          <button
            type="button"
            onClick={() => {
              if (setEditingProduct) setEditingProduct(null);
              navigateTo('add-product');
            }}
            className="h-[52px] px-6 rounded-[42px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white flex items-center gap-2 cursor-pointer transition-all shadow-xs"
          >
            <Plus className="w-5 h-5 text-white" strokeWidth={2.2} />
            <span className="text-[16px] font-normal tracking-[-0.05em] leading-none text-white">
              Add Product
            </span>
          </button>
        </div>
      </div>

      {/* Search Bar & Action Filters Row */}
      <div className="w-full flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-6">
        {/* Search Bar */}
        <div className="relative w-full max-w-[632px] h-[48px]">
          <Search 
            className="w-5 h-5 text-[#7F7E83] absolute left-6 top-1/2 -translate-y-1/2 pointer-events-none" 
            strokeWidth={1.8}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search Products by name or category"
            className="w-full h-full pl-[56px] pr-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#414143] placeholder-[#414143] font-normal tracking-[-0.05em] bg-white focus:outline-none focus:border-[#000000] transition-colors"
          />
        </div>

        {/* Right Action Filter Buttons */}
        <div className="flex items-center gap-3">
          {/* Category Filter Dropdown */}
          <div className="relative">
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="h-[48px] px-5 pl-10 pr-8 rounded-[35px] border border-[#EEEEEE] bg-white hover:bg-[#FAFAFA] active:bg-[#F2F2F2] text-[14px] font-medium tracking-[-0.05em] text-[#000000] transition-colors cursor-pointer appearance-none outline-none"
            >
              <option value="All">Show All Products</option>
              {availableCategories.filter(c => c !== 'All').map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <Menu className="w-4 h-4 text-[#000000] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2} />
            <ChevronDown className="w-4 h-4 text-[#000000] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortOption}
              onChange={(e) => {
                setSortOption(e.target.value);
                setCurrentPage(1);
              }}
              className="h-[48px] px-5 pl-10 pr-8 rounded-[35px] border border-[#EEEEEE] bg-white hover:bg-[#FAFAFA] active:bg-[#F2F2F2] text-[14px] font-medium tracking-[-0.05em] text-[#000000] transition-colors cursor-pointer appearance-none outline-none"
            >
              <option value="name-asc">Sort by name A-Z</option>
              <option value="name-desc">Sort by name Z-A</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <Filter className="w-4 h-4 text-[#000000] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2} />
            <ChevronDown className="w-4 h-4 text-[#000000] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Products Table Card */}
      <div className="w-full bg-white rounded-[16px] overflow-hidden border border-[#ECECEC] shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex-1 flex flex-col justify-between">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8F8F8] border-b border-[#ECECEC] text-[14px] font-medium text-[#000000] tracking-[-0.02em]">
                <th className="py-4 px-6 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={selectedItems.length > 0 && selectedItems.length === paginatedProducts.length}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedItems(paginatedProducts.map((p) => p.id));
                      } else {
                        setSelectedItems([]);
                      }
                    }}
                    className="w-4 h-4 rounded border-[#D0D0D0] text-black focus:ring-black cursor-pointer"
                  />
                </th>
                <th className="py-4 px-6">Product</th>
                <th className="py-4 px-6 text-center">Status</th>
                <th className="py-4 px-6 text-left">Price</th>
                <th className="py-4 px-6 text-left">Inventory</th>
                <th className="py-4 px-6 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECECEC] bg-white text-[14px]">
              {paginatedProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-[#7F7E83] text-[14px]">
                    No products found matching your search or filters.
                  </td>
                </tr>
              ) : (
                paginatedProducts.map((product) => {
                  const isChecked = selectedItems.includes(product.id);
                  return (
                    <tr 
                      key={product.id} 
                      onClick={() => {
                        if (setEditingProduct) setEditingProduct(product.raw || product);
                        navigateTo('add-product');
                      }}
                      className="hover:bg-[#FAFAFA]/80 transition-colors cursor-pointer"
                    >
                      {/* Checkbox */}
                      <td className="py-4 px-6 text-center" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleSelectItem(product.id)}
                          className="w-4 h-4 rounded border-[#D0D0D0] text-black focus:ring-black cursor-pointer"
                        />
                      </td>

                      {/* Product Name & Category */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-14 bg-neutral-100 rounded-[8px] overflow-hidden shrink-0 border border-neutral-200">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-normal text-[15px] text-[#000000] leading-tight hover:underline">
                              {product.name}
                            </span>
                            <span className="text-[12px] text-[#7F7E83] mt-1 leading-tight">
                              {product.category}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Status Badge */}
                      <td className="py-4 px-6 text-center">
                        <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-[12px] font-normal bg-[#E8F8EE] text-[#1E9A4B]">
                          {product.status}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="py-4 px-6 text-[14px] text-[#000000] font-normal">
                        {product.price}
                      </td>

                      {/* Inventory */}
                      <td className="py-4 px-6 text-[14px] text-[#000000] font-normal">
                        {product.inventory}
                      </td>

                      {/* Action */}
                      <td className="py-4 px-6 text-center" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              if (setEditingProduct) setEditingProduct(product.raw || product);
                              navigateTo('add-product');
                            }}
                            className="w-8 h-8 rounded-full flex items-center justify-center text-[#7F7E83] hover:text-[#000000] hover:bg-neutral-100 transition-colors cursor-pointer border-none bg-transparent"
                            title="Edit Product"
                          >
                            <Edit3 className="w-4 h-4 stroke-[1.8]" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              showConfirm({
                                title: 'Delete Product',
                                message: `Are you sure you want to delete "${product.name}"? This action cannot be undone.`,
                                confirmText: 'Delete',
                                cancelText: 'Cancel',
                                type: 'danger',
                                onConfirm: async () => {
                                  await deleteProduct(product.id);
                                }
                              });
                            }}
                            className="w-8 h-8 rounded-full flex items-center justify-center text-[#7F7E83] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer border-none bg-transparent"
                            title="Delete Product"
                          >
                            <Trash2 className="w-4 h-4 stroke-[1.8]" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pages Bottom Pagination Footer */}
      <div className="w-full border-t border-[#EEEEEE] mt-6 pt-5 pb-2 flex items-center justify-between text-[14px] text-[#7F7E83]">
        {/* Left: Page count */}
        <div className="text-[14px] font-normal text-[#7F7E83]">
          Page {validCurrentPage} of {totalPages}
        </div>

        {/* Center: Pagination controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={validCurrentPage <= 1}
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            className="w-8 h-8 rounded-full border border-[#EEEEEE] bg-white hover:border-black flex items-center justify-center text-[#7F7E83] hover:text-black cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            title="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
            <button
              key={pNum}
              type="button"
              onClick={() => setCurrentPage(pNum)}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-medium cursor-pointer transition-colors ${
                validCurrentPage === pNum
                  ? 'bg-black text-white'
                  : 'text-[#7F7E83] hover:text-black hover:bg-neutral-100'
              }`}
            >
              {pNum}
            </button>
          ))}

          <button
            type="button"
            disabled={validCurrentPage >= totalPages}
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            className="w-8 h-8 rounded-full border border-[#EEEEEE] bg-white hover:border-black flex items-center justify-center text-[#7F7E83] hover:text-black cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Data per table selector with ChevronDown on the LEFT */}
        <div className="relative">
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="flex items-center h-[38px] pl-8 pr-4 rounded-[35px] border border-[#EEEEEE] text-[13px] text-[#000000] bg-white cursor-pointer hover:bg-neutral-50 transition-colors appearance-none outline-none font-medium"
          >
            <option value={6}>6 Data per table</option>
            <option value={8}>8 Data per table</option>
            <option value={10}>10 Data per table</option>
          </select>
          <ChevronDown className="w-4 h-4 text-[#000000] stroke-[1.8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
