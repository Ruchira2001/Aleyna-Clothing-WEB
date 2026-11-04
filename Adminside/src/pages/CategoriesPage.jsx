import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Menu, 
  Filter, 
  Edit3, 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown 
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

// Import image assets
import imgTops from '../assets/5f2708abded80f0ceaf3faf5aa06391ac5f53ab0.png';
import imgDresses from '../assets/a456b251672cba4a315e8739ce7a6c65303b764b.png';
import imgMiniDresses from '../assets/fc49194681546aa7cacc109422a03630f69fa4ec.jpg';
import imgPants from '../assets/b225eb4e59f8ea30bf0f314b7f77e992f1771f5b.png';
import imgShorts from '../assets/d5173723af181338cd32456aa5ed6c9d81ca8177.png';
import imgSkirts from '../assets/adfd034fbf26ab4c252909694d39d359abd861fd.png';

export const CategoriesPage = () => {
  const { navigateTo } = useAdmin();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);

  const categories = [
    {
      id: 1,
      name: 'Tops',
      description: 'Lace-up crop tops, linen shirts, lightweight knits, and silk camisoles.',
      status: 'Active',
      inventory: '12 Products',
      image: imgTops
    },
    {
      id: 2,
      name: 'Dresses',
      description: 'Flowing maxi dresses, fitted midis, effortless minis.',
      status: 'Active',
      inventory: '12 Products',
      image: imgDresses
    },
    {
      id: 3,
      name: 'Mini Dresses',
      description: 'Flirty silhouettes, fitted minis, soft fabrics.',
      status: 'Active',
      inventory: '12 Products',
      image: imgMiniDresses
    },
    {
      id: 4,
      name: 'Pants',
      description: 'Tailored trousers, wide-leg pants, relaxed fits.',
      status: 'Active',
      inventory: '12 Products',
      image: imgPants
    },
    {
      id: 5,
      name: 'Shorts',
      description: 'Tailored shorts, relaxed linen styles, high-waisted fits.',
      status: 'Active',
      inventory: '12 Products',
      image: imgShorts
    },
    {
      id: 6,
      name: 'Skirts',
      description: 'Mini skirts, flowing midis, tailored silhouettes.',
      status: 'Active',
      inventory: '12 Products',
      image: imgSkirts
    }
  ];

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedItems(categories.map((c) => c.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (id) => {
    setSelectedItems((prev) => 
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredCategories = categories.filter((c) => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div 
      className="flex-1 h-screen bg-[#FFFFFF] flex flex-col p-6 sm:p-10 relative overflow-y-auto font-['Inter',sans-serif] text-[#111111] select-none"
    >
      {/* Top Header Row */}
      <div className="w-full flex items-center justify-between pb-6">
        <h1 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-none m-0">
          Categories
        </h1>

        {/* Top Right Add Categories Button */}
        <button
          type="button"
          onClick={() => navigateTo('add-category')}
          className="h-[52px] px-6 rounded-[42px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white flex items-center gap-2 cursor-pointer transition-all shadow-xs"
        >
          <Plus className="w-5 h-5 text-white" strokeWidth={2.2} />
          <span className="text-[16px] font-normal tracking-[-0.05em] leading-none text-white">
            Add Categories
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
            <span>Show All Categories</span>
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

      {/* Categories Table Card */}
      <div className="w-full bg-white rounded-[16px] overflow-hidden border border-[#ECECEC] shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex-1 flex flex-col justify-between">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8F8F8] border-b border-[#ECECEC] text-[14px] font-medium text-[#000000] tracking-[-0.02em]">
                <th className="py-4 px-6 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={selectedItems.length === categories.length}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded border-[#D0D0D0] text-black focus:ring-black cursor-pointer"
                  />
                </th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6 text-center">Status</th>
                <th className="py-4 px-6 text-left">Inventory</th>
                <th className="py-4 px-6 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECECEC] bg-white text-[14px]">
              {filteredCategories.map((cat) => {
                const isChecked = selectedItems.includes(cat.id);
                return (
                  <tr key={cat.id} className="hover:bg-[#FAFAFA]/80 transition-colors">
                    {/* Checkbox */}
                    <td className="py-4 px-6 text-center">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleSelectItem(cat.id)}
                        className="w-4 h-4 rounded border-[#D0D0D0] text-black focus:ring-black cursor-pointer"
                      />
                    </td>

                    {/* Category Name & Description */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-14 bg-neutral-100 rounded-[8px] overflow-hidden shrink-0 border border-neutral-200">
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-normal text-[15px] text-[#000000] leading-tight">
                            {cat.name}
                          </span>
                          <span className="text-[12px] text-[#7F7E83] mt-1 leading-tight line-clamp-1 max-w-[500px]">
                            {cat.description}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-6 text-center">
                      <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-[12px] font-normal bg-[#E8F8EE] text-[#1E9A4B]">
                        {cat.status}
                      </span>
                    </td>

                    {/* Inventory */}
                    <td className="py-4 px-6 text-[14px] text-[#000000] font-normal">
                      {cat.inventory}
                    </td>

                    {/* Action */}
                    <td className="py-4 px-6 text-center">
                      <button
                        type="button"
                        onClick={() => navigateTo('add-category')}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-[#7F7E83] hover:text-[#000000] hover:bg-neutral-100 transition-colors cursor-pointer border-none bg-transparent mx-auto"
                        title="Edit Category"
                      >
                        <Edit3 className="w-4 h-4 stroke-[1.8]" />
                      </button>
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
          Page of 1 of 1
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

export default CategoriesPage;

