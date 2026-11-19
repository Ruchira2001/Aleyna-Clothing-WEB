import React, { useState, useRef, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { 
  Upload, 
  ChevronDown, 
  ChevronUp, 
  Plus, 
  MoreHorizontal,
  Check,
  X
} from 'lucide-react';
import cropFrontImg from '../assets/black-satin-crop-front.png';
import cropBackImg from '../assets/black-satin-crop-back.png';

export const AddProductPage = () => {
  const { navigateTo, addProduct, updateProduct, editingProduct, setEditingProduct, categories = [], collections = [] } = useAdmin();
  const fileInputRef = useRef(null);
  const initializedIdRef = useRef(null);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [cost, setCost] = useState('');
  const [discount, setDiscount] = useState('');
  
  // Product Details
  const [productCode, setProductCode] = useState('ALY-TOP-0001');
  const [material, setMaterial] = useState('100% Premium Silk');
  const [weight, setWeight] = useState('150g');
  const [modelStats, setModelStats] = useState('model is 175cm wearing S');
  const [delivery, setDelivery] = useState('Rs.350');
  const [careInstructions, setCareInstructions] = useState('Dry clean .........');
  const [shippingReturns, setShippingReturns] = useState('1 to 2 day delivery within colombo only.');

  // Right sidebar state
  const [status, setStatus] = useState('Published');
  const [category, setCategory] = useState('Tops');
  const [collection, setCollection] = useState('207 Summer Mood');
  const [tags, setTags] = useState('Western, Satin, Crops');

  // Media
  const [uploadedImage, setUploadedImage] = useState(null);
  const [sizeChartImage, setSizeChartImage] = useState(null);
  const sizeChartInputRef = useRef(null);

  // Variants
  const [selectedSizes, setSelectedSizes] = useState(['S']);
  const [selectedColors, setSelectedColors] = useState(['Black', 'Navy Blue']);
  const [stockQuantities, setStockQuantities] = useState({
    'S-Black': 5,
    'M-Black': 5,
    'L-Black': 5
  });

  useEffect(() => {
    const currentId = editingProduct ? (editingProduct._id || editingProduct.id) : null;
    if (editingProduct && initializedIdRef.current !== currentId) {
      initializedIdRef.current = currentId;
      setTitle(editingProduct.name || editingProduct.title || '');
      setDescription(editingProduct.description || '');
      setPrice(editingProduct.price ? String(editingProduct.price).replace(/[^0-9.]/g, '') : '');
      setCost(editingProduct.cost ? String(editingProduct.cost).replace(/[^0-9.]/g, '') : (editingProduct.costPrice || ''));
      setDiscount(editingProduct.discount ? String(editingProduct.discount).replace(/[^0-9.]/g, '') : (editingProduct.discountPercentage || ''));
      setProductCode(editingProduct.code || editingProduct.productCode || editingProduct.details?.productCode || 'ALY-TOP-0001');
      setMaterial(editingProduct.material || editingProduct.details?.material || '100% Premium Silk');
      setWeight(editingProduct.weight || editingProduct.details?.weight || '150g');
      setModelStats(editingProduct.modelStats || editingProduct.details?.modelInfo || 'model is 175cm wearing S');
      setDelivery(editingProduct.delivery || editingProduct.details?.delivery || 'Rs.350');
      setCareInstructions(editingProduct.care || editingProduct.careInstructions || 'Dry clean .........');
      setShippingReturns(editingProduct.shipping || editingProduct.shippingReturns || '1 to 2 day delivery within colombo only.');
      setStatus(editingProduct.status || 'Active');
      
      const matchedCat = categories.find(c => c.name.toLowerCase() === (editingProduct.category || '').toLowerCase());
      setCategory(matchedCat ? matchedCat.name : (editingProduct.category || 'Tops'));

      const matchedCol = collections.find(c => c.name.toLowerCase() === (editingProduct.collectionName || editingProduct.collection || '').toLowerCase());
      setCollection(matchedCol ? matchedCol.name : (editingProduct.collectionName || editingProduct.collection || 'New Arrivals'));

      setTags(Array.isArray(editingProduct.tags) ? editingProduct.tags.join(', ') : (editingProduct.tags || 'Western, Satin, Crops'));
      const rawImg = editingProduct.image || (Array.isArray(editingProduct.images) ? editingProduct.images[0] : null);
      setUploadedImage(rawImg ? (rawImg.startsWith('/uploads') ? `http://localhost:5000${rawImg}` : rawImg) : null);
      const rawSizeChart = editingProduct.sizeChart || null;
      setSizeChartImage(rawSizeChart ? (rawSizeChart.startsWith('/uploads') ? `http://localhost:5000${rawSizeChart}` : rawSizeChart) : null);

      if (Array.isArray(editingProduct.sizes) && editingProduct.sizes.length) {
        setSelectedSizes(editingProduct.sizes);
      }
      if (Array.isArray(editingProduct.colors) && editingProduct.colors.length) {
        setSelectedColors(editingProduct.colors.map(c => typeof c === 'object' ? c.name : c));
      }
      if (editingProduct.stockQuantities && Object.keys(editingProduct.stockQuantities).length) {
        setStockQuantities(editingProduct.stockQuantities);
      }
    } else if (!editingProduct && initializedIdRef.current !== 'new') {
      initializedIdRef.current = 'new';
      setTitle('');
      setDescription('');
      setPrice('');
      setCost('');
      setDiscount('');
      setUploadedImage(null);
      setSizeChartImage(null);
    }
  }, [editingProduct, categories, collections]);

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

  const handleSizeChartChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSizeChartImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      return;
    }
    const numericPrice = price ? (typeof price === 'string' ? parseFloat(price.replace(/[^0-9.]/g, '')) || 0 : price) : 0;
    const numericCost = cost ? (typeof cost === 'string' ? parseFloat(cost.replace(/[^0-9.]/g, '')) || 0 : cost) : 0;
    const numericDiscount = discount ? (typeof discount === 'string' ? parseFloat(discount.replace(/[^0-9.]/g, '')) || 0 : discount) : 0;
    const totalInventory = Object.values(stockQuantities).reduce((acc, curr) => acc + Number(curr || 0), 0) || 12;

    const cleanImage = uploadedImage ? (uploadedImage.startsWith('http://localhost:5000/uploads') ? uploadedImage.replace('http://localhost:5000', '') : uploadedImage) : null;

    const productPayload = {
      title,
      name: title,
      description,
      price: numericPrice,
      cost: numericCost,
      discount: numericDiscount,
      productCode,
      code: productCode,
      material,
      weight,
      modelStats,
      delivery,
      careInstructions,
      care: careInstructions,
      shippingReturns,
      shipping: shippingReturns,
      details: {
        productCode,
        material,
        weight,
        modelInfo: modelStats,
        delivery
      },
      status,
      category,
      collection,
      collectionName: collection,
      tags,
      image: cleanImage,
      images: cleanImage ? [cleanImage] : [],
      sizeChart: sizeChartImage,
      sizes: selectedSizes,
      colors: selectedColors,
      stockQuantities,
      inventory: totalInventory
    };

    if (editingProduct) {
      const editId = editingProduct._id || editingProduct.id;
      if (updateProduct) {
        await updateProduct(editId, productPayload);
      }
    } else {
      if (addProduct) {
        await addProduct(productPayload);
      }
    }
    if (setEditingProduct) setEditingProduct(null);
    navigateTo('products');
  };

  const handleDiscard = () => {
    if (setEditingProduct) setEditingProduct(null);
    navigateTo('products');
  };

  const updateQuantity = (key, delta) => {
    setStockQuantities((prev) => ({
      ...prev,
      [key]: Math.max(0, (prev[key] || 0) + delta)
    }));
  };

  return (
    <div 
      className="flex-1 h-screen bg-[#FFFFFF] flex flex-col overflow-y-auto font-['Inter',sans-serif] text-[#111111] select-none"
    >
      {/* Top Header Sticky Bar */}
      <div className="w-full bg-white sticky top-0 z-20 px-8 sm:px-12 pt-8 pb-4 border-b border-[#EEEEEE]">
        <div className="flex items-center justify-between">
          <h1 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-none m-0">
            {editingProduct ? 'Edit Product' : 'Add Products'}
          </h1>

          <div className="flex items-center gap-4">
            {/* Discard Button (width: 140px, height: 51px, border: 1px solid #EEEEEE, rounded: 88px) */}
            <button
              type="button"
              onClick={handleDiscard}
              className="w-[140px] h-[51px] rounded-[88px] border border-[#EEEEEE] bg-white hover:bg-neutral-50 active:bg-neutral-100 flex items-center justify-center cursor-pointer transition-all text-[#000000] text-[16px] font-normal tracking-[-0.05em]"
              style={{ width: '140px', height: '51px' }}
            >
              Discard
            </button>

            {/* Add / Save Changes Button (width: 140px, height: 51px, rounded: 88px, background: #1B1B1B) */}
            <button
              type="button"
              onClick={handleSaveProduct}
              className="w-[140px] h-[51px] rounded-[88px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] flex items-center justify-center cursor-pointer transition-all text-white text-[16px] font-normal tracking-[-0.05em] shadow-xs"
              style={{ width: '140px', height: '51px' }}
            >
              {editingProduct ? 'Save Changes' : 'Add'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Two Column Form Canvas */}
      <div className="w-full max-w-[1280px] px-8 sm:px-12 py-8 flex flex-col lg:flex-row gap-8 lg:gap-10 relative">
        {/* LEFT COLUMN: Main Form (~716px width) */}
        <div className="w-full max-w-[716px] flex flex-col gap-9">
          
          {/* SECTION: Product */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] font-medium text-[#000000] tracking-[-0.05em] leading-tight m-0">
              Product
            </h2>

            {/* Title */}
            <div className="flex flex-col gap-2 mt-1">
              <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter title"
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
                placeholder="Product Description"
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
                    alt="Uploaded Product" 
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

          <div className="w-full border-t border-[#ECECEC]" />

          {/* SECTION: Pricing */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-tight m-0">
              Pricing
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Price */}
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                  Price
                </label>
                <input
                  type="text"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0.00"
                  className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[16px] text-[#111111] placeholder-[#7F7E83] tracking-[-0.05em] bg-white focus:outline-none focus:border-black transition-colors"
                />
              </div>

              {/* Cost */}
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                  Cost
                </label>
                <input
                  type="text"
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                  placeholder="0.00"
                  className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[16px] text-[#111111] placeholder-[#7F7E83] tracking-[-0.05em] bg-white focus:outline-none focus:border-black transition-colors"
                />
              </div>

              {/* Discount */}
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                  Discount
                </label>
                <input
                  type="text"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                  placeholder="%"
                  className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[16px] text-[#111111] placeholder-[#7F7E83] tracking-[-0.05em] bg-white focus:outline-none focus:border-black transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="w-full border-t border-[#ECECEC]" />

          {/* SECTION: Product Details */}
          <div className="flex flex-col gap-5">
            <h2 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-tight m-0">
              Product Details
            </h2>

            {/* Row 1: Code & Material */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                  Product Code
                </label>
                <input
                  type="text"
                  value={productCode}
                  onChange={(e) => setProductCode(e.target.value)}
                  className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] tracking-[-0.05em] bg-white focus:outline-none focus:border-black"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                  Material
                </label>
                <input
                  type="text"
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] tracking-[-0.05em] bg-white focus:outline-none focus:border-black"
                />
              </div>
            </div>

            {/* Row 2: Weight, Model Stats, Delivery */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                  Product Weight
                </label>
                <input
                  type="text"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] tracking-[-0.05em] bg-white focus:outline-none focus:border-black"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                  Model Stats
                </label>
                <input
                  type="text"
                  value={modelStats}
                  onChange={(e) => setModelStats(e.target.value)}
                  className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] tracking-[-0.05em] bg-white focus:outline-none focus:border-black"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                  Delivery
                </label>
                <input
                  type="text"
                  value={delivery}
                  onChange={(e) => setDelivery(e.target.value)}
                  className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] tracking-[-0.05em] bg-white focus:outline-none focus:border-black"
                />
              </div>
            </div>

            {/* Care Instructions */}
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                Care Instructions
              </label>
              <textarea
                rows={3}
                value={careInstructions}
                onChange={(e) => setCareInstructions(e.target.value)}
                className="w-full h-[98px] p-5 rounded-[21px] border border-[#EEEEEE] bg-white text-[16px] text-[#0F0F0F] tracking-[-0.05em] focus:outline-none focus:border-black resize-none"
              />
            </div>

            {/* Shipping and Returns */}
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                Shipping and Returns
              </label>
              <textarea
                rows={3}
                value={shippingReturns}
                onChange={(e) => setShippingReturns(e.target.value)}
                className="w-full h-[98px] p-5 rounded-[21px] border border-[#EEEEEE] bg-white text-[16px] text-[#0F0F0F] tracking-[-0.05em] focus:outline-none focus:border-black resize-none"
              />
            </div>
          </div>

          <div className="w-full border-t border-[#ECECEC]" />

          {/* SECTION: Product Variants */}
          <div className="flex flex-col gap-6 pb-12">
            <h2 className="text-[20px] font-medium text-[#000000] tracking-[-0.05em] leading-tight m-0">
              Product Variants
            </h2>

            {/* Size & Color: Labels on TOP, aligned side-by-side in the same line */}
            <div className="flex flex-wrap items-start gap-12 sm:gap-16">
              {/* Size Group (Size on top of S) */}
              <div className="flex flex-col gap-2.5">
                <span className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                  Size
                </span>
                <div className="flex items-center gap-2.5">
                  {['S', 'M', 'L'].map((sz) => {
                    const isSelected = selectedSizes.includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => {
                          setSelectedSizes((prev) =>
                            prev.includes(sz) ? prev.filter((s) => s !== sz) : [...prev, sz]
                          );
                        }}
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-[14px] font-normal transition-colors cursor-pointer border ${
                          isSelected 
                            ? 'bg-black text-white border-black' 
                            : 'bg-white text-black border-[#EEEEEE] hover:border-black'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    className="h-9 px-4 rounded-[42px] border border-[#EEEEEE] bg-white hover:border-black text-[14px] text-neutral-800 flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>

              {/* Color Group (Color on top of Black) */}
              <div className="flex flex-col gap-2.5">
                <span className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                  Color
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    className="h-9 px-5 rounded-[42px] bg-black text-white text-[14px] font-normal flex items-center justify-center cursor-pointer border border-black"
                  >
                    <span>Black</span>
                  </button>
                  <button
                    type="button"
                    className="h-9 px-5 rounded-[42px] bg-[#00058A] text-white text-[14px] font-normal flex items-center justify-center cursor-pointer border border-[#00058A]"
                  >
                    <span>Navy Blue</span>
                  </button>
                  <button
                    type="button"
                    className="h-9 px-4 rounded-[42px] border border-[#EEEEEE] bg-white hover:border-black text-[14px] text-neutral-800 flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                  <button
                    type="button"
                    className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            </div>

            {/* Variants table with colored topic header & perfect alignments */}
            <div className="w-full bg-white rounded-[16px] overflow-hidden border border-[#ECECEC] mt-2 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8F8F8] border-b border-[#ECECEC]">
                    <th className="py-4 px-8 text-left text-[14px] font-medium text-[#000000] tracking-[-0.02em]">
                      Size
                    </th>
                    <th className="py-4 px-8 text-left text-[14px] font-medium text-[#000000] tracking-[-0.02em]">
                      Color
                    </th>
                    <th className="py-4 px-8 text-left text-[14px] font-medium text-[#000000] tracking-[-0.02em]">
                      SKU
                    </th>
                    <th className="py-4 px-8 text-center text-[14px] font-medium text-[#000000] tracking-[-0.02em]">
                      Stock Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECECEC] bg-white">
                  {['S', 'M', 'L'].map((sz) => {
                    const rowKey = `${sz}-Black`;
                    const qty = stockQuantities[rowKey] || 5;
                    return (
                      <tr key={rowKey} className="hover:bg-[#FAFAFA]/80 transition-colors">
                        <td className="py-5 px-8 text-[15px] font-normal text-[#000000]">
                          {sz}
                        </td>
                        <td className="py-5 px-8 text-[15px] font-normal text-[#000000]">
                          Black
                        </td>
                        <td className="py-5 px-8 text-[15px] font-normal text-[#000000]">
                          ALY-TOP-0001-BLK
                        </td>
                        <td className="py-3 px-8 text-center">
                          <div className="inline-flex flex-col items-center justify-center">
                            <button 
                              type="button"
                              onClick={() => updateQuantity(rowKey, 1)}
                              className="text-[#7F7E83] hover:text-[#000000] cursor-pointer p-0 bg-transparent border-none leading-none mb-1 transition-colors"
                              title="Increase units"
                            >
                              <ChevronUp className="w-4 h-4 stroke-[1.8]" />
                            </button>
                            <span className="font-normal text-[15px] leading-tight text-[#000000]">
                              {qty} units
                            </span>
                            <button 
                              type="button"
                              onClick={() => updateQuantity(rowKey, -1)}
                              className="text-[#7F7E83] hover:text-[#000000] cursor-pointer p-0 bg-transparent border-none leading-none mt-1 transition-colors"
                              title="Decrease units"
                            >
                              <ChevronDown className="w-4 h-4 stroke-[1.8]" />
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

          {/* SECTION: Size Chart (Added right under Product Variants per Figma Spec) */}
          <div className="flex flex-col gap-4 pb-12">
            <h2 className="text-[20px] font-medium text-[#000000] tracking-[-0.05em] leading-tight m-0">
              Size Chart
            </h2>

            {/* Size Chart Upload Box */}
            <div 
              onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
              onDrop={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                  const file = e.dataTransfer.files[0];
                  const reader = new FileReader();
                  reader.onload = () => setSizeChartImage(reader.result);
                  reader.readAsDataURL(file);
                }
              }}
              className="w-full rounded-[21px] border border-dashed border-[#E0E0E0] p-8 sm:p-12 flex flex-col items-center justify-center bg-white transition-all hover:border-[#BBBBBB]"
            >
              {sizeChartImage ? (
                <div className="flex flex-col items-center gap-4 w-full max-w-[340px]">
                  <div className="relative w-full h-[180px] rounded-[14px] overflow-hidden border border-[#ECECEC] bg-[#F9F9F9] flex items-center justify-center">
                    <img
                      src={sizeChartImage}
                      alt="Size Chart Preview"
                      className="w-full h-full object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => setSizeChartImage(null)}
                      className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center cursor-pointer transition-colors"
                      title="Remove Size Chart"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => sizeChartInputRef.current?.click()}
                    className="h-[36px] px-6 rounded-full border border-[#ECECEC] bg-white hover:border-black active:scale-[0.98] text-[13px] font-normal text-[#111111] transition-all cursor-pointer shadow-xs"
                  >
                    Change Image
                  </button>
                </div>
              ) : (
                <>
                  {/* Upload Icon */}
                  <div className="w-10 h-10 mb-3 flex items-center justify-center text-[#111111]">
                    <svg 
                      width="24" 
                      height="24" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="1.8" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                      <polyline points="16 9 12 5 8 9" />
                      <line x1="12" y1="5" x2="12" y2="17" />
                    </svg>
                  </div>

                  {/* Main text */}
                  <span className="text-[14px] font-normal text-[#111111] tracking-[-0.02em] mb-1">
                    Chose a file or drag and drop it here
                  </span>

                  {/* Subtext */}
                  <span className="text-[12px] font-normal text-[#8E8E93] tracking-[-0.02em] mb-4">
                    JPG or PNG formats, up to 5MB
                  </span>

                  {/* Browse Files Button */}
                  <button
                    type="button"
                    onClick={() => sizeChartInputRef.current?.click()}
                    className="h-[36px] px-6 rounded-full border border-[#ECECEC] bg-white hover:border-black active:scale-[0.98] text-[13px] font-normal text-[#111111] transition-all cursor-pointer shadow-xs"
                  >
                    Browse Files
                  </button>
                </>
              )}

              <input
                ref={sizeChartInputRef}
                type="file"
                accept="image/png, image/jpeg, image/jpg, image/webp"
                onChange={handleSizeChartChange}
                className="hidden"
              />
            </div>
          </div>
        </div>

        {/* Vertical Divider Line between Left Form and Right Panels */}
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
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                  <option value="Archived">Archived</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#7F7E83] absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="w-full border-t border-[#ECECEC]" />

          {/* Organization */}
          <div className="w-full flex flex-col gap-4">
            <h3 className="text-[18px] font-medium text-[#000000] tracking-[-0.05em] m-0">
              Organization
            </h3>

            {/* Category */}
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                Category
              </label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-[48px] px-6 pr-10 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] tracking-[-0.05em] bg-white focus:outline-none appearance-none cursor-pointer"
                >
                  {categories.map((c) => (
                    <option key={c.id || c.name} value={c.name}>{c.name}</option>
                  ))}
                  {!categories.some(c => c.name.toLowerCase() === (category || '').toLowerCase()) && category && (
                    <option value={category}>{category}</option>
                  )}
                </select>
                <ChevronDown className="w-4 h-4 text-[#7F7E83] absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Collection */}
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                Collection
              </label>
              <div className="relative">
                <select
                  value={collection}
                  onChange={(e) => setCollection(e.target.value)}
                  className="w-full h-[48px] px-6 pr-10 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] tracking-[-0.05em] bg-white focus:outline-none appearance-none cursor-pointer"
                >
                  {collections.map((col) => (
                    <option key={col.id || col.name} value={col.name}>{col.name}</option>
                  ))}
                  {!collections.some(col => col.name.toLowerCase() === (collection || '').toLowerCase()) && collection && (
                    <option value={collection}>{collection}</option>
                  )}
                </select>
                <ChevronDown className="w-4 h-4 text-[#7F7E83] absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                Tags
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full h-[48px] pl-6 pr-12 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] tracking-[-0.05em] bg-white focus:outline-none"
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black cursor-pointer border-none bg-transparent p-0"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="w-full border-t border-[#ECECEC]" />

          {/* You may also like */}
          <div className="w-full flex flex-col gap-4">
            <h3 className="text-[18px] font-medium text-[#000000] tracking-[-0.05em] m-0">
              You may also like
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
              <Plus className="w-4 h-4 text-white" strokeWidth={2.2} />
              <span>Add More Products</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProductPage;

