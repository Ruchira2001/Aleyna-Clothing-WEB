import React, { useState, useRef, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { Upload, ChevronDown, Plus, MoreHorizontal, X } from 'lucide-react';
import cropFrontImg from '../assets/black-satin-crop-front.png';
import cropBackImg from '../assets/black-satin-crop-back.png';

export const AddCollectionPage = () => {
  const { navigateTo, addCollection, updateCollection, editingCollection, setEditingCollection } = useAdmin();
  const fileInputRef = useRef(null);

  const [collectionName, setCollectionName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Active');
  const [uploadedImage, setUploadedImage] = useState(null);

  useEffect(() => {
    if (editingCollection) {
      setCollectionName(editingCollection.name || editingCollection.collectionName || '');
      setDescription(editingCollection.description || '');
      setStatus(editingCollection.status || 'Active');
      setUploadedImage(editingCollection.image || null);
    } else {
      setCollectionName('');
      setDescription('');
      setStatus('Active');
      setUploadedImage(null);
    }
  }, [editingCollection]);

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
    if (!collectionName.trim()) {
      return;
    }
    const payload = {
      collectionName,
      name: collectionName,
      description,
      status,
      image: uploadedImage
    };

    if (editingCollection) {
      const editId = editingCollection._id || editingCollection.id;
      if (updateCollection) {
        await updateCollection(editId, payload);
      }
    } else {
      if (addCollection) {
        await addCollection(payload);
      }
    }
    if (setEditingCollection) setEditingCollection(null);
    navigateTo('collections');
  };

  const handleDiscard = () => {
    if (setEditingCollection) setEditingCollection(null);
    navigateTo('collections');
  };

  return (
    <div 
      className="flex-1 h-screen bg-[#FFFFFF] flex flex-col overflow-y-auto font-['Inter',sans-serif] text-[#111111] select-none"
    >
      {/* Top Header Sticky Bar */}
      <div className="w-full bg-white sticky top-0 z-20 px-8 sm:px-12 pt-8 pb-4 border-b border-[#EEEEEE]">
        <div className="flex items-center justify-between">
          <h1 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-none m-0">
            {editingCollection ? 'Edit Collection' : 'Add New Collections'}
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
              {editingCollection ? 'Save Changes' : 'Add'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Two Column Form Canvas */}
      <div className="w-full max-w-[1280px] px-8 sm:px-12 py-8 flex flex-col lg:flex-row gap-8 lg:gap-10 relative">
        {/* LEFT COLUMN: Main Form (~716px width) */}
        <div className="w-full max-w-[716px] flex flex-col gap-9">
          
          {/* SECTION: Collections */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] font-medium text-[#000000] tracking-[-0.05em] leading-tight m-0">
              Collections
            </h2>

            {/* Collection Name */}
            <div className="flex flex-col gap-2 mt-1">
              <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                Collection Name
              </label>
              <input
                type="text"
                value={collectionName}
                onChange={(e) => setCollectionName(e.target.value)}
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
                placeholder="Collection Description"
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
                    alt="Uploaded Collection" 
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
          </div>

          <div className="w-full border-t border-[#ECECEC]" />

          {/* Add Products */}
          <div className="w-full flex flex-col gap-4">
            <h3 className="text-[18px] font-medium text-[#000000] tracking-[-0.05em] m-0">
              Add Products
            </h3>

            <div className="flex flex-col gap-3">
              {/* Product 1 */}
              <div className="flex items-center justify-between p-2 rounded-[12px] hover:bg-neutral-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-14 bg-neutral-100 rounded-[8px] overflow-hidden flex items-center justify-center shrink-0 border border-neutral-200">
                    <img 
                      src={cropFrontImg} 
                      alt="Black Satin Lace-up Crop Top" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div>
                    <h4 className="text-[13px] font-medium text-black line-clamp-1 leading-snug">
                      Black Satin Lace-up Crop Top
                    </h4>
                    <p className="text-[11px] text-neutral-400 mt-0.5 font-mono">
                      AL-0761
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="p-1.5 text-neutral-400 hover:text-black cursor-pointer border-none bg-transparent"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>

              {/* Product 2 */}
              <div className="flex items-center justify-between p-2 rounded-[12px] hover:bg-neutral-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-14 bg-neutral-100 rounded-[8px] overflow-hidden flex items-center justify-center shrink-0 border border-neutral-200">
                    <img 
                      src={cropBackImg} 
                      alt="Black Satin Lace-up Crop Top" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div>
                    <h4 className="text-[13px] font-medium text-black line-clamp-1 leading-snug">
                      Black Satin Lace-up Crop Top
                    </h4>
                    <p className="text-[11px] text-neutral-400 mt-0.5 font-mono">
                      AL-0761
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="p-1.5 text-neutral-400 hover:text-black cursor-pointer border-none bg-transparent"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Add More Products Button */}
            <button
              type="button"
              className="w-full h-[48px] rounded-[35px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white text-[14px] font-medium tracking-[-0.05em] transition-all cursor-pointer mt-2 flex items-center justify-center gap-2"
            >
              <span>Add More Products</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCollectionPage;

