import React, { useState, useRef, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { Upload, ChevronDown, X } from 'lucide-react';

export const AddCategoryPage = () => {
  const { navigateTo, addCategory, updateCategory, editingCategory, setEditingCategory } = useAdmin();
  const fileInputRef = useRef(null);

  const [categoryName, setCategoryName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Active');
  const [displayOrder, setDisplayOrder] = useState('01');
  const [uploadedImage, setUploadedImage] = useState(null);

  useEffect(() => {
    if (editingCategory) {
      setCategoryName(editingCategory.name || editingCategory.categoryName || '');
      setDescription(editingCategory.description || '');
      setStatus(editingCategory.status || 'Active');
      setDisplayOrder(editingCategory.displayOrder || '01');
      setUploadedImage(editingCategory.image || null);
    } else {
      setCategoryName('');
      setDescription('');
      setStatus('Active');
      setDisplayOrder('01');
      setUploadedImage(null);
    }
  }, [editingCategory]);

  const handleImageChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!categoryName.trim()) {
      return;
    }
    const payload = {
      categoryName,
      name: categoryName,
      description,
      status,
      displayOrder,
      image: uploadedImage
    };

    if (editingCategory) {
      const editId = editingCategory._id || editingCategory.id;
      if (updateCategory) {
        await updateCategory(editId, payload);
      }
    } else {
      if (addCategory) {
        await addCategory(payload);
      }
    }
    if (setEditingCategory) setEditingCategory(null);
    navigateTo('categories');
  };

  const handleDiscard = () => {
    if (setEditingCategory) setEditingCategory(null);
    navigateTo('categories');
  };

  return (
    <div 
      className="flex-1 h-screen bg-[#FFFFFF] flex flex-col overflow-y-auto font-['Inter',sans-serif] text-[#111111] select-none"
    >
      {/* Top Header Sticky Bar */}
      <div className="w-full bg-white sticky top-0 z-20 px-8 sm:px-12 pt-8 pb-4 border-b border-[#EEEEEE]">
        <div className="flex items-center justify-between">
          <h1 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-none m-0">
            {editingCategory ? 'Edit Category' : 'Add New Category'}
          </h1>

          <div className="flex items-center gap-4">
            {/* Discard */}
            <button
              type="button"
              onClick={handleDiscard}
              className="w-[140px] h-[51px] rounded-[88px] border border-[#EEEEEE] bg-white hover:bg-neutral-50 active:bg-neutral-100 flex items-center justify-center cursor-pointer transition-all text-[#000000] text-[16px] font-normal tracking-[-0.05em]"
              style={{ width: '140px', height: '51px' }}
            >
              Discard
            </button>

            {/* Save / Add */}
            <button
              type="button"
              onClick={handleSave}
              className="w-[140px] h-[51px] rounded-[88px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] flex items-center justify-center cursor-pointer transition-all text-white text-[16px] font-normal tracking-[-0.05em] shadow-xs"
              style={{ width: '140px', height: '51px' }}
            >
              {editingCategory ? 'Save Changes' : 'Add'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Two Column Form Canvas */}
      <div className="w-full max-w-[1280px] px-8 sm:px-12 py-8 flex flex-col lg:flex-row gap-8 lg:gap-10 relative">
        {/* LEFT COLUMN: Main Form (~716px width) */}
        <div className="w-full max-w-[716px] flex flex-col gap-9">
          
          {/* SECTION: Category */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] font-medium text-[#000000] tracking-[-0.05em] leading-tight m-0">
              Category
            </h2>

            {/* Category Name */}
            <div className="flex flex-col gap-2 mt-1">
              <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                Category Name
              </label>
              <input
                type="text"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder="Resort Knitwear"
                className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[16px] text-[#111111] placeholder-[#7F7E83] tracking-[-0.05em] bg-white focus:outline-none focus:border-black transition-colors"
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2 mt-2">
              <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                Description
              </label>
              <textarea
                rows={6}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Category Description"
                className="w-full h-[196px] p-6 rounded-[21px] bg-[#F6F6F6] border border-[#EEEEEE] text-[16px] text-[#111111] placeholder-[#7F7E83] tracking-[-0.05em] focus:outline-none focus:bg-white focus:border-black transition-colors resize-none"
              />
            </div>
          </div>

          <div className="w-full border-t border-[#ECECEC]" />

          {/* SECTION: Media */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-tight m-0">
              Media
            </h2>

            <div 
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-[196px] rounded-[21px] border border-dashed border-[#EEEEEE] bg-[#FAFAFA]/70 hover:bg-[#F5F5F5] transition-colors flex flex-col items-center justify-center p-6 cursor-pointer relative overflow-hidden group"
            >
              <input 
                ref={fileInputRef}
                type="file" 
                accept="image/png, image/jpeg" 
                className="hidden" 
                onChange={handleImageChange}
              />

              {uploadedImage ? (
                <div className="relative w-full h-full flex items-center justify-center">
                  <img 
                    src={uploadedImage} 
                    alt="Uploaded Category" 
                    className="max-h-full max-w-full object-contain"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setUploadedImage(null);
                    }}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-white hover:bg-black transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 text-center pointer-events-none">
                  <Upload className="w-6 h-6 text-[#111111] stroke-[1.8] mb-1" />
                  <span className="text-[16px] font-normal text-[#000000] tracking-[-0.05em]">
                    Chose a file or drag and drop it here
                  </span>
                  <span className="text-[14px] font-normal text-[#7F7E83] tracking-[-0.05em]">
                    JPG or PNG formats, up to 5MB
                  </span>
                  <span className="text-[14px] font-normal text-[#000000] tracking-[-0.05em] underline mt-1">
                    Browse Files
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Vertical Divider Line */}
        <div 
          className="hidden lg:block w-[1px] bg-[#ECECEC] self-stretch shrink-0 -my-8"
          style={{ width: '1px', backgroundColor: '#ECECEC' }}
        />

        {/* RIGHT COLUMN: Sidebar Panels (~340px width) */}
        <div className="w-full lg:w-[340px] shrink-0 flex flex-col gap-6">
          {/* Product Status */}
          <div className="w-full flex flex-col gap-3">
            <h3 className="text-[18px] font-medium text-[#000000] tracking-[-0.05em] m-0">
              Product Status
            </h3>

            {/* Status */}
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                Status
              </label>
              <div className="relative">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full h-[48px] px-6 pr-10 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] tracking-[-0.05em] bg-white focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                  <option value="Archived">Archived</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#7F7E83] absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Display Order */}
            <div className="flex flex-col gap-2 mt-2">
              <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                Display Order
              </label>
              <input
                type="text"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(e.target.value)}
                placeholder="06"
                className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] tracking-[-0.05em] bg-white focus:outline-none focus:border-black"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCategoryPage;

