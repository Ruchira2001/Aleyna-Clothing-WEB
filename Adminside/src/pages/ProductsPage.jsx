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
  const { navigateTo, products = [], deleteProduct, bulkDeleteProducts, setEditingProduct } = useAdmin();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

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

  const filteredProducts = products.filter((p) => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              onClick={async () => {
                if (window.confirm(`Delete ${selectedItems.length} selected products?`)) {
                  await bulkDeleteProducts(selectedItems);
                  setSelectedItems([]);
                }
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
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Products"
            className="w-full h-full pl-[56px] pr-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#414143] placeholder-[#414143] font-normal tracking-[-0.05em] bg-white focus:outline-none focus:border-[#000000] transition-colors"
          />
        </div>

        {/* Right Action Filter Buttons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="h-[48px] px-5 rounded-[35px] border border-[#EEEEEE] bg-white hover:bg-[#FAFAFA] active:bg-[#F2F2F2] flex items-center gap-2 text-[14px] font-medium tracking-[-0.05em] text-[#000000] transition-colors cursor-pointer"
          >
            <Menu className="w-4 h-4 text-[#000000]" strokeWidth={2} />
            <span>Show All Products</span>
          </button>

          <button
            type="button"
            className="h-[48px] px-5 rounded-[35px] border border-[#EEEEEE] bg-white hover:bg-[#FAFAFA] active:bg-[#F2F2F2] flex items-center gap-2 text-[14px] font-medium tracking-[-0.05em] text-[#000000] transition-colors cursor-pointer"
          >
            <Filter className="w-4 h-4 text-[#000000]" strokeWidth={2} />
            <span>Sort by name A-Z</span>
          </button>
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
                    checked={selectedItems.length === products.length}
                    onChange={handleSelectAll}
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
              {filteredProducts.map((product) => {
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
                          onClick={async () => {
                            if (window.confirm(`Delete product "${product.name}"?`)) {
                              await deleteProduct(product.id);
                            }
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
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pages Bottom Pagination Footer matching Screenshot */}
      <div className="w-full border-t border-[#EEEEEE] mt-6 pt-5 pb-2 flex items-center justify-between text-[14px] text-[#7F7E83]">
        {/* Left: Page count */}
        <div className="text-[14px] font-normal text-[#7F7E83]">
          Page of 1 of 8
        </div>

        {/* Center: Pagination controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="w-8 h-8 rounded-full border border-[#EEEEEE] bg-white hover:border-black flex items-center justify-center text-[#7F7E83] hover:text-black cursor-pointer transition-colors"
            title="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-[13px] font-medium"
          >
            1
          </button>
          {[2, 3, 4, 5, 6].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setCurrentPage(num)}
              className="w-8 h-8 rounded-full text-[#7F7E83] hover:text-black flex items-center justify-center text-[13px] cursor-pointer hover:bg-neutral-100 transition-colors"
            >
              {num}
            </button>
          ))}
          <button
            type="button"
            className="w-8 h-8 rounded-full border border-[#EEEEEE] bg-white hover:border-black flex items-center justify-center text-[#7F7E83] hover:text-black cursor-pointer transition-colors"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Data per table with ChevronDown on the LEFT */}
        <button
          type="button"
          className="flex items-center gap-2.5 h-[38px] px-4 rounded-[35px] border border-[#EEEEEE] text-[13px] text-[#000000] bg-white cursor-pointer hover:bg-neutral-50 transition-colors"
        >
          <ChevronDown className="w-4 h-4 text-[#000000] stroke-[1.8]" />
          <span>6 Data per table</span>
        </button>
      </div>
    </div>
  );
};

export default ProductsPage;
