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

// Import image assets
import imgNewArrivals from '../assets/c6244399f9c277243b4c959e326dbd836518f19a.jpg';
import imgWorkwear from '../assets/4af984d1a0b3ff60c4dff1966332cc23b998a191.jpg';
import imgSummer from '../assets/hero section bckground image.jpg';
import imgEssentials from '../assets/b225eb4e59f8ea30bf0f314b7f77e992f1771f5b.png';

export const CollectionsPage = () => {
  const { navigateTo, collections = [], deleteCollection, setEditingCollection, showConfirm } = useAdmin();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOption, setSortOption] = useState('name-asc');
  const [selectedItems, setSelectedItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedItems(collections.map((c) => c.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (id) => {
    setSelectedItems((prev) => 
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredCollections = collections
    .filter((c) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        !q ||
        (c.name && c.name.toLowerCase().includes(q)) ||
        (c.description && c.description.toLowerCase().includes(q));
      const matchesStatus = statusFilter === 'All' || (c.status && c.status.toLowerCase() === statusFilter.toLowerCase());
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortOption === 'name-asc') {
        return (a.name || '').localeCompare(b.name || '');
      } else if (sortOption === 'name-desc') {
        return (b.name || '').localeCompare(a.name || '');
      }
      return 0;
    });

  const totalPages = Math.max(1, Math.ceil(filteredCollections.length / pageSize));
  const validCurrentPage = Math.min(currentPage, totalPages);
  const paginatedCollections = filteredCollections.slice((validCurrentPage - 1) * pageSize, validCurrentPage * pageSize);

  return (
    <div 
      className="flex-1 h-screen bg-[#FFFFFF] flex flex-col p-6 sm:p-10 relative overflow-y-auto font-['Inter',sans-serif] text-[#111111] select-none"
    >
      {/* Top Header Row */}
      <div className="w-full flex items-center justify-between pb-6">
        <h1 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-none m-0">
          Collections
        </h1>

        {/* Top Right Add Collections Button */}
        <button
          type="button"
          onClick={() => {
            if (setEditingCollection) setEditingCollection(null);
            navigateTo('add-collection');
          }}
          className="h-[52px] px-6 rounded-[42px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white flex items-center gap-2 cursor-pointer transition-all shadow-xs"
        >
          <Plus className="w-5 h-5 text-white" strokeWidth={2.2} />
          <span className="text-[16px] font-normal tracking-[-0.05em] leading-none text-white">
            Add Collections
          </span>
        </button>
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
            placeholder="Search Collections"
            className="w-full h-full pl-[56px] pr-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#414143] placeholder-[#414143] font-normal tracking-[-0.05em] bg-white focus:outline-none focus:border-[#000000] transition-colors"
          />
        </div>

        {/* Right Action Filter Buttons */}
        <div className="flex items-center gap-3">
          {/* Status Filter */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="h-[48px] px-5 pl-10 pr-8 rounded-[35px] border border-[#EEEEEE] bg-white hover:bg-[#FAFAFA] active:bg-[#F2F2F2] text-[14px] font-medium tracking-[-0.05em] text-[#000000] transition-colors cursor-pointer appearance-none outline-none"
            >
              <option value="All">Show All Collections</option>
              <option value="Active">Active</option>
              <option value="Drafts">Drafts</option>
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
            </select>
            <Filter className="w-4 h-4 text-[#000000] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2} />
            <ChevronDown className="w-4 h-4 text-[#000000] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Collections Table Card */}
      <div className="w-full bg-white rounded-[16px] overflow-hidden border border-[#ECECEC] shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex-1 flex flex-col justify-between">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8F8F8] border-b border-[#ECECEC] text-[14px] font-medium text-[#000000] tracking-[-0.02em]">
                <th className="py-4 px-6 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={selectedItems.length > 0 && selectedItems.length === paginatedCollections.length}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedItems(paginatedCollections.map((c) => c.id));
                      } else {
                        setSelectedItems([]);
                      }
                    }}
                    className="w-4 h-4 rounded border-[#D0D0D0] text-black focus:ring-black cursor-pointer"
                  />
                </th>
                <th className="py-4 px-6">Collection</th>
                <th className="py-4 px-6 text-center">Status</th>
                <th className="py-4 px-6 text-left">Inventory</th>
                <th className="py-4 px-6 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECECEC] bg-white text-[14px]">
              {paginatedCollections.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-[#7F7E83] text-[14px]">
                    No collections found matching your search or filters.
                  </td>
                </tr>
              ) : (
                paginatedCollections.map((col) => {
                  const isChecked = selectedItems.includes(col.id);
                  return (
                    <tr 
                      key={col.id} 
                      onClick={() => {
                        if (setEditingCollection) setEditingCollection(col.raw || col);
                        navigateTo('add-collection');
                      }}
                      className="hover:bg-[#FAFAFA]/80 transition-colors cursor-pointer"
                    >
                      {/* Checkbox */}
                      <td className="py-4 px-6 text-center" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleSelectItem(col.id)}
                          className="w-4 h-4 rounded border-[#D0D0D0] text-black focus:ring-black cursor-pointer"
                        />
                      </td>

                      {/* Collection Name & Description */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-14 bg-neutral-100 rounded-[8px] overflow-hidden shrink-0 border border-neutral-200">
                            <img
                              src={col.image}
                              alt={col.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-normal text-[15px] text-[#000000] leading-tight">
                              {col.name}
                            </span>
                            <span className="text-[12px] text-[#7F7E83] mt-1 leading-tight line-clamp-1 max-w-[500px]">
                              {col.description}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Status Badge */}
                      <td className="py-4 px-6 text-center">
                        <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-[12px] font-normal ${
                          col.status === 'Active' 
                            ? 'bg-[#E8F8EE] text-[#1E9A4B]' 
                            : 'bg-[#FDF2E9] text-[#E67E22]'
                        }`}>
                          {col.status}
                        </span>
                      </td>

                      {/* Inventory */}
                      <td className="py-4 px-6 text-[14px] text-[#000000] font-normal">
                        {col.inventory}
                      </td>

                      {/* Action */}
                      <td className="py-4 px-6 text-center" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              if (setEditingCollection) setEditingCollection(col.raw || col);
                              navigateTo('add-collection');
                            }}
                            className="w-8 h-8 rounded-full flex items-center justify-center text-[#7F7E83] hover:text-[#000000] hover:bg-neutral-100 transition-colors cursor-pointer border-none bg-transparent"
                            title="Edit Collection"
                          >
                            <Edit3 className="w-4 h-4 stroke-[1.8]" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              showConfirm({
                                title: 'Delete Collection',
                                message: `Are you sure you want to delete collection "${col.name}"? This action cannot be undone.`,
                                confirmText: 'Delete',
                                cancelText: 'Cancel',
                                type: 'danger',
                                onConfirm: async () => {
                                  await deleteCollection(col.id);
                                }
                              });
                            }}
                            className="w-8 h-8 rounded-full flex items-center justify-center text-[#7F7E83] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer border-none bg-transparent"
                            title="Delete Collection"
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

export default CollectionsPage;

