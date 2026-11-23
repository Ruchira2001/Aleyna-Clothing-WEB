import React, { useState, useRef, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { 
  Upload, 
  ChevronDown, 
  ChevronUp, 
  Plus, 
  MoreHorizontal,
  Check,
  X,
  Trash2
} from 'lucide-react';
import cropFrontImg from '../assets/black-satin-crop-front.png';
import cropBackImg from '../assets/black-satin-crop-back.png';

const DEFAULT_SIZES = ['S', 'M', 'L'];

const DEFAULT_COLORS = [
  { name: 'Black', hex: '#000000' },
  { name: 'Navy Blue', hex: '#00058A' },
  { name: 'Ivory White', hex: '#FDFBF7' },
  { name: 'Beige', hex: '#D4B996' }
];

const COLOR_PRESETS = {
  'black': '#000000',
  'navy': '#00058A',
  'navy blue': '#00058A',
  'blue': '#1D4ED8',
  'white': '#FFFFFF',
  'ivory': '#FDFBF7',
  'ivory white': '#FDFBF7',
  'beige': '#D4B996',
  'cream': '#FFFDD0',
  'red': '#DC2626',
  'crimson': '#991B1B',
  'crimson red': '#991B1B',
  'green': '#15803D',
  'sage green': '#879883',
  'sage': '#879883',
  'olive': '#556B2F',
  'pink': '#EC4899',
  'rose pink': '#E8A598',
  'rose': '#E8A598',
  'brown': '#5A3D28',
  'charcoal': '#333333',
  'grey': '#6B7280',
  'gray': '#6B7280',
  'yellow': '#EAB308',
  'purple': '#7E22CE',
  'orange': '#EA580C',
  'gold': '#D4AF37',
  'silver': '#C0C0C0'
};

const getContrastColor = (hexColor) => {
  if (!hexColor) return '#FFFFFF';
  let hex = hexColor.replace('#', '');
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  if (hex.length !== 6) return '#FFFFFF';
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? '#111111' : '#FFFFFF';
};

export const AddProductPage = () => {
  const { navigateTo, addProduct, updateProduct, editingProduct, setEditingProduct, categories = [], collections = [], showToast } = useAdmin();
  const fileInputRef0 = useRef(null);
  const fileInputRef1 = useRef(null);
  const fileInputRef2 = useRef(null);
  const slotRefs = [fileInputRef0, fileInputRef1, fileInputRef2];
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

  // Media (up to 3 images)
  const [uploadedImages, setUploadedImages] = useState([null, null, null]);
  const [sizeChartImage, setSizeChartImage] = useState(null);
  const sizeChartInputRef = useRef(null);

  // Variants state (single select per time + manual add via checkmark)
  const [availableSizes, setAvailableSizes] = useState(DEFAULT_SIZES);
  const [selectedSize, setSelectedSize] = useState(null);
  const [isAddingSize, setIsAddingSize] = useState(false);
  const [newSizeInput, setNewSizeInput] = useState('');

  const [availableColors, setAvailableColors] = useState(DEFAULT_COLORS);
  const [selectedColor, setSelectedColor] = useState(null);
  const [isAddingColor, setIsAddingColor] = useState(false);
  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#000000');

  const [variantList, setVariantList] = useState([]);
  const [stockQuantities, setStockQuantities] = useState({});
  const [editingQtyKey, setEditingQtyKey] = useState(null);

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
      const rawImgs = Array.isArray(editingProduct.images) && editingProduct.images.length > 0
        ? editingProduct.images
        : (editingProduct.image ? [editingProduct.image] : []);
      
      const mappedImgs = [
        rawImgs[0] ? (rawImgs[0].startsWith('/uploads') ? `http://localhost:5000${rawImgs[0]}` : rawImgs[0]) : null,
        rawImgs[1] ? (rawImgs[1].startsWith('/uploads') ? `http://localhost:5000${rawImgs[1]}` : rawImgs[1]) : null,
        rawImgs[2] ? (rawImgs[2].startsWith('/uploads') ? `http://localhost:5000${rawImgs[2]}` : rawImgs[2]) : null,
      ];
      setUploadedImages(mappedImgs);
      const rawSizeChart = editingProduct.sizeChart || null;
      setSizeChartImage(rawSizeChart ? (rawSizeChart.startsWith('/uploads') ? `http://localhost:5000${rawSizeChart}` : rawSizeChart) : null);

      const loadedSizes = Array.isArray(editingProduct.sizes) ? editingProduct.sizes : [];
      const loadedColors = Array.isArray(editingProduct.colors) 
        ? editingProduct.colors.map(c => typeof c === 'object' ? c.name : c) 
        : [];

      if (loadedSizes.length) {
        setSelectedSize(loadedSizes[0]);
        setAvailableSizes(prev => Array.from(new Set([...prev, ...loadedSizes])));
      }
      if (loadedColors.length) {
        setSelectedColor(loadedColors[0]);
        setAvailableColors(prev => {
          const map = new Map();
          prev.forEach(c => map.set(c.name.toLowerCase(), c));
          editingProduct.colors.forEach(c => {
            if (typeof c === 'object' && c.name) {
              map.set(c.name.toLowerCase(), { name: c.name, hex: c.hex || '#000000' });
            } else if (typeof c === 'string') {
              if (!map.has(c.toLowerCase())) {
                map.set(c.toLowerCase(), { name: c, hex: COLOR_PRESETS[c.toLowerCase()] || '#000000' });
              }
            }
          });
          return Array.from(map.values());
        });
      }

      const loadedVariants = [];
      if (editingProduct.stockQuantities && Object.keys(editingProduct.stockQuantities).length) {
        setStockQuantities(editingProduct.stockQuantities);
        Object.keys(editingProduct.stockQuantities).forEach(k => {
          const parts = k.split('-');
          if (parts.length >= 2) {
            loadedVariants.push({ size: parts[0], color: parts.slice(1).join('-'), key: k });
          } else {
            loadedVariants.push({ size: k, color: 'Default', key: k });
          }
        });
      } else if (loadedSizes.length && loadedColors.length) {
        loadedSizes.forEach(sz => {
          loadedColors.forEach(col => {
            loadedVariants.push({ size: sz, color: col, key: `${sz}-${col}` });
          });
        });
      }
      setVariantList(loadedVariants);
    } else if (!editingProduct && initializedIdRef.current !== 'new') {
      initializedIdRef.current = 'new';
      setTitle('');
      setDescription('');
      setPrice('');
      setCost('');
      setDiscount('');
      setUploadedImages([null, null, null]);
      setSizeChartImage(null);
      setSelectedSize(null);
      setSelectedColor(null);
      setAvailableSizes(DEFAULT_SIZES);
      setAvailableColors(DEFAULT_COLORS);
      setVariantList([]);
      setStockQuantities({});
    }
  }, [editingProduct, categories, collections]);

  const handleSlotImageChange = (index, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImages((prev) => {
        const next = [...prev];
        next[index] = reader.result;
        return next;
      });
      if (showToast) showToast(`Image ${index + 1} uploaded successfully!`, 'success');
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveSlotImage = (index) => {
    setUploadedImages((prev) => {
      const next = [...prev];
      next[index] = null;
      return next;
    });
    if (showToast) showToast(`Image ${index + 1} removed.`, 'info');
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

  // Size & Color manipulation handlers (Single Select)
  const handleAddSize = () => {
    const trimmed = newSizeInput.trim().toUpperCase();
    if (!trimmed) return;
    if (!availableSizes.includes(trimmed)) {
      setAvailableSizes((prev) => [...prev, trimmed]);
    }
    setSelectedSize(trimmed);
    setNewSizeInput('');
    setIsAddingSize(false);
    if (showToast) showToast(`Size "${trimmed}" added and selected.`, 'success');
  };

  const removeCustomSize = (e, sz) => {
    e.stopPropagation();
    setAvailableSizes((prev) => prev.filter((s) => s !== sz));
    if (selectedSize === sz) {
      setSelectedSize(availableSizes.find(s => s !== sz) || 'S');
    }
  };

  const handleColorNameChange = (name) => {
    setNewColorName(name);
    const lower = name.trim().toLowerCase();
    if (COLOR_PRESETS[lower]) {
      setNewColorHex(COLOR_PRESETS[lower]);
    }
  };

  const handleAddColor = () => {
    const trimmed = newColorName.trim();
    if (!trimmed) return;
    const formattedName = trimmed.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

    const existing = availableColors.find(
      (c) => c.name.toLowerCase() === formattedName.toLowerCase()
    );
    if (!existing) {
      setAvailableColors((prev) => [...prev, { name: formattedName, hex: newColorHex || '#000000' }]);
    }
    setSelectedColor(formattedName);
    setNewColorName('');
    setNewColorHex('#000000');
    setIsAddingColor(false);
    if (showToast) showToast(`Color "${formattedName}" added and selected.`, 'success');
  };

  const removeCustomColor = (e, colorName) => {
    e.stopPropagation();
    setAvailableColors((prev) => prev.filter((c) => c.name !== colorName));
    if (selectedColor === colorName) {
      setSelectedColor(availableColors.find(c => c.name !== colorName)?.name || 'Black');
    }
  };

  // Add a specific variant when clicking the checkmark ("correct mark")
  const handleAddVariant = () => {
    if (!selectedSize) {
      if (showToast) showToast('Please select a size first.', 'error');
      return;
    }
    if (!selectedColor) {
      if (showToast) showToast('Please select a color first.', 'error');
      return;
    }

    const key = `${selectedSize}-${selectedColor}`;
    const exists = variantList.some((v) => v.key.toLowerCase() === key.toLowerCase());

    if (exists) {
      if (showToast) showToast(`Variant "${selectedSize} - ${selectedColor}" is already in the list!`, 'info');
      return;
    }

    setVariantList((prev) => [...prev, { size: selectedSize, color: selectedColor, key }]);
    setStockQuantities((prev) => ({
      ...prev,
      [key]: prev[key] !== undefined ? prev[key] : 5
    }));

    if (showToast) {
      showToast(`Added variant: Size ${selectedSize} • Color ${selectedColor}`, 'success');
    }
  };

  // Delete single variant row from the list
  const handleDeleteVariant = (keyToDelete) => {
    setVariantList((prev) => prev.filter((v) => v.key !== keyToDelete));
    setStockQuantities((prev) => {
      const next = { ...prev };
      delete next[keyToDelete];
      return next;
    });
    if (showToast) showToast('Variant removed from list.', 'info');
  };

  const updateQuantity = (key, delta) => {
    setStockQuantities((prev) => {
      const current = prev[key] !== undefined ? prev[key] : 5;
      return {
        ...prev,
        [key]: Math.max(0, current + delta)
      };
    });
  };

  const setDirectQuantity = (key, val) => {
    const num = Math.max(0, parseInt(val, 10) || 0);
    setStockQuantities((prev) => ({
      ...prev,
      [key]: num
    }));
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      if (showToast) showToast('Please enter a product title.', 'error');
      return;
    }
    if (variantList.length === 0) {
      if (showToast) showToast('Please add at least one product variant (size & color) before saving.', 'error');
      return;
    }
    const numericPrice = price ? (typeof price === 'string' ? parseFloat(price.replace(/[^0-9.]/g, '')) || 0 : price) : 0;
    const numericCost = cost ? (typeof cost === 'string' ? parseFloat(cost.replace(/[^0-9.]/g, '')) || 0 : cost) : 0;
    const numericDiscount = discount ? (typeof discount === 'string' ? parseFloat(discount.replace(/[^0-9.]/g, '')) || 0 : discount) : 0;

    // Real-time active inventory mapping
    const activeStock = {};
    variantList.forEach((v) => {
      activeStock[v.key] = stockQuantities[v.key] !== undefined ? Number(stockQuantities[v.key]) : 5;
    });
    const totalInventory = Object.values(activeStock).reduce((acc, curr) => acc + Number(curr || 0), 0) || 12;

    const cleanImages = uploadedImages
      .filter(Boolean)
      .map(img => img.startsWith('http://localhost:5000/uploads') ? img.replace('http://localhost:5000', '') : img);
    const primaryImage = cleanImages[0] || null;
    const cleanSizeChart = sizeChartImage 
      ? (sizeChartImage.startsWith('http://localhost:5000/uploads') ? sizeChartImage.replace('http://localhost:5000', '') : sizeChartImage) 
      : null;

    // Derive only the true active sizes and colors that exist in the non-deleted variant rows
    const activeSizes = Array.from(new Set(variantList.map((v) => v.size).filter((s) => s && s !== 'Standard')));
    const activeColorNames = Array.from(new Set(variantList.map((v) => v.color).filter((c) => c && c !== 'Standard')));

    const finalSizes = activeSizes.length > 0 ? activeSizes : (selectedSize ? [selectedSize] : ['S']);
    const finalColorNames = activeColorNames.length > 0 ? activeColorNames : (selectedColor ? [selectedColor] : ['Black']);

    const formattedColors = finalColorNames.map((cName) => {
      const match = availableColors.find(
        (c) => c.name.toLowerCase() === (cName || '').toLowerCase()
      );
      return {
        name: cName,
        hex: match ? match.hex : (COLOR_PRESETS[cName.toLowerCase()] || '#000000')
      };
    });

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
      image: primaryImage,
      images: cleanImages,
      sizeChart: cleanSizeChart,
      sizes: finalSizes,
      colors: formattedColors,
      stockQuantities: activeStock,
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

          {/* SECTION: Media (3 Images) */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-tight m-0">
                  Media
                </h2>
                <p className="text-[13px] text-[#7F7E83] m-0 mt-0.5">
                  Add 3 product images: Front/Main view, Side angle, and Back/Detail view
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[12px] font-medium text-neutral-600 bg-[#F4F4F4] px-3 py-1 rounded-full border border-[#EEEEEE]">
                  {uploadedImages.filter(Boolean).length}/3 Images
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { title: 'Main View', desc: 'Front / Cover image', badge: 'Primary' },
                { title: 'Side View', desc: 'Side angle view', badge: 'Angle' },
                { title: 'Back View', desc: 'Back / Details view', badge: 'Back' }
              ].map((slot, idx) => {
                const img = uploadedImages[idx];
                const inputRef = slotRefs[idx];

                return (
                  <div key={idx} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="font-medium text-[#111111]">
                        {slot.title}
                      </span>
                      <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                        idx === 0 
                          ? 'bg-black text-white' 
                          : 'bg-[#F0F0F0] text-[#555555]'
                      }`}>
                        {slot.badge}
                      </span>
                    </div>

                    <div
                      onClick={() => {
                        if (!img) inputRef.current?.click();
                      }}
                      className={`w-full h-[210px] rounded-[18px] border transition-all flex flex-col items-center justify-center relative overflow-hidden group ${
                        img 
                          ? 'border-[#ECECEC] bg-[#FDFDFD]' 
                          : 'border-dashed border-[#D1D1D1] bg-[#FAFAFA]/70 hover:bg-[#F5F5F5] hover:border-black cursor-pointer'
                      }`}
                    >
                      <input
                        ref={inputRef}
                        type="file"
                        accept="image/png, image/jpeg, image/webp"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleSlotImageChange(idx, file);
                        }}
                      />

                      {img ? (
                        <div className="relative w-full h-full flex items-center justify-center p-3 bg-[#FAFAFA]">
                          <img
                            src={img}
                            alt={`Product image ${idx + 1}`}
                            className="max-h-full max-w-full object-contain rounded-[10px]"
                          />
                          <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                inputRef.current?.click();
                              }}
                              className="px-2.5 py-1 rounded-full bg-black/80 hover:bg-black text-white text-[11px] font-medium cursor-pointer shadow-xs transition-colors"
                              title="Replace this image"
                            >
                              Change
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveSlotImage(idx);
                              }}
                              className="w-7 h-7 rounded-full bg-red-600/90 hover:bg-red-600 text-white flex items-center justify-center cursor-pointer shadow-xs transition-colors"
                              title="Remove image"
                            >
                              <X className="w-3.5 h-3.5 stroke-[2.5]" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center gap-1.5 p-4 text-center pointer-events-none">
                          <div className="w-9 h-9 rounded-full bg-white border border-[#E5E5E5] flex items-center justify-center shadow-2xs mb-0.5">
                            <Upload className="w-4 h-4 text-[#111111] stroke-[2]" />
                          </div>
                          <span className="text-[13px] font-medium text-[#111111]">
                            Upload {slot.title}
                          </span>
                          <span className="text-[11px] text-[#7F7E83]">
                            {slot.desc}
                          </span>
                          <span className="text-[12px] font-medium text-black underline mt-0.5">
                            Browse
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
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
                <div className="flex flex-wrap items-center gap-2.5">
                  {availableSizes.map((sz) => {
                    const isSelected = selectedSize === sz;
                    const isCustom = !DEFAULT_SIZES.includes(sz);
                    return (
                      <div key={sz} className="relative group">
                        <button
                          type="button"
                          onClick={() => setSelectedSize((prev) => (prev === sz ? null : sz))}
                          className={`min-w-9 h-9 px-3.5 rounded-full flex items-center justify-center text-[14px] font-normal transition-all cursor-pointer border ${
                            isSelected 
                              ? 'bg-black text-white border-black shadow-xs ring-2 ring-black ring-offset-2 font-medium' 
                              : 'bg-white text-black border-[#EEEEEE] hover:border-black'
                          }`}
                        >
                          {sz}
                        </button>
                        {isCustom && (
                          <button
                            type="button"
                            onClick={(e) => removeCustomSize(e, sz)}
                            className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-neutral-600 hover:bg-black text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer border-none shadow-xs"
                            title={`Remove size ${sz}`}
                          >
                            <X className="w-2.5 h-2.5" />
                          </button>
                        )}
                      </div>
                    );
                  })}

                  {isAddingSize ? (
                    <div className="flex items-center gap-1.5 bg-[#F8F8F8] border border-black rounded-[42px] px-2 py-1 shadow-xs animate-in fade-in duration-200">
                      <input
                        type="text"
                        value={newSizeInput}
                        onChange={(e) => setNewSizeInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddSize();
                          } else if (e.key === 'Escape') {
                            setIsAddingSize(false);
                            setNewSizeInput('');
                          }
                        }}
                        autoFocus
                        placeholder="e.g. XL, 38"
                        className="w-20 h-7 px-2 text-[13px] bg-white border border-[#E0E0E0] rounded-full outline-none uppercase font-medium text-center text-[#111111]"
                      />
                      <button
                        type="button"
                        onClick={handleAddSize}
                        className="h-7 px-3 bg-black hover:bg-neutral-800 text-white text-[12px] font-medium rounded-full cursor-pointer transition-colors"
                      >
                        Add
                      </button>
                      <button
                        type="button"
                        onClick={() => { setIsAddingSize(false); setNewSizeInput(''); }}
                        className="w-6 h-6 flex items-center justify-center text-neutral-400 hover:text-black cursor-pointer rounded-full border-none bg-transparent"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsAddingSize(true)}
                      className="h-9 px-4 rounded-[42px] border border-[#EEEEEE] bg-white hover:border-black active:scale-[0.98] text-[14px] text-neutral-800 flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Color Group (Color on top of Black) */}
              <div className="flex flex-col gap-2.5">
                <span className="text-[14px] font-normal text-[#414143] tracking-[-0.05em]">
                  Color
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {availableColors.map((col) => {
                    const isSelected = selectedColor === col.name;
                    const textColor = isSelected ? getContrastColor(col.hex) : '#111111';
                    const isLight = isSelected ? textColor === '#111111' : false;
                    const isCustom = !DEFAULT_COLORS.some(dc => dc.name === col.name);

                    return (
                      <div key={col.name} className="relative group">
                        <button
                          type="button"
                          onClick={() => setSelectedColor((prev) => (prev === col.name ? null : col.name))}
                          className={`h-9 px-4 rounded-[42px] text-[14px] flex items-center gap-2 cursor-pointer transition-all border ${
                            isSelected
                              ? 'ring-2 ring-black ring-offset-2 font-medium shadow-xs'
                              : 'bg-white hover:border-black text-[#111111] border-[#EEEEEE] opacity-80 hover:opacity-100'
                          } ${isLight ? 'border-[#D1D1D1]' : ''}`}
                          style={{
                            backgroundColor: isSelected ? col.hex : '#FFFFFF',
                            color: textColor
                          }}
                          title={`${col.name} (${isSelected ? 'Selected - Click to deselect' : 'Click to select'})`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0 border"
                            style={{
                              backgroundColor: col.hex,
                              borderColor: (isSelected && !isLight) ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.15)'
                            }}
                          />
                          <span>{col.name}</span>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" style={{ color: textColor }} />
                          )}
                        </button>
                        {isCustom && (
                          <button
                            type="button"
                            onClick={(e) => removeCustomColor(e, col.name)}
                            className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-neutral-600 hover:bg-black text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer border-none shadow-xs"
                            title={`Remove color ${col.name}`}
                          >
                            <X className="w-2.5 h-2.5" />
                          </button>
                        )}
                      </div>
                    );
                  })}

                  {isAddingColor ? (
                    <div className="flex items-center gap-2 bg-[#F8F8F8] border border-black rounded-[42px] px-3 py-1 shadow-xs animate-in fade-in duration-200">
                      <div className="relative flex items-center">
                        <input
                          type="color"
                          value={newColorHex}
                          onChange={(e) => setNewColorHex(e.target.value)}
                          className="w-6 h-6 rounded-full border border-[#CCCCCC] cursor-pointer overflow-hidden p-0 m-0 bg-transparent"
                          title="Pick custom color"
                        />
                      </div>
                      <input
                        type="text"
                        value={newColorName}
                        onChange={(e) => handleColorNameChange(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddColor();
                          } else if (e.key === 'Escape') {
                            setIsAddingColor(false);
                            setNewColorName('');
                          }
                        }}
                        autoFocus
                        placeholder="Color name (e.g. Red, Beige)"
                        className="w-32 sm:w-36 h-7 px-2.5 text-[13px] bg-white border border-[#E0E0E0] rounded-full outline-none text-[#111111]"
                      />
                      <button
                        type="button"
                        onClick={handleAddColor}
                        className="h-7 px-3 bg-black hover:bg-neutral-800 text-white text-[12px] font-medium rounded-full cursor-pointer transition-colors"
                      >
                        Add
                      </button>
                      <button
                        type="button"
                        onClick={() => { setIsAddingColor(false); setNewColorName(''); }}
                        className="w-6 h-6 flex items-center justify-center text-neutral-400 hover:text-black cursor-pointer rounded-full border-none bg-transparent"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsAddingColor(true)}
                      className="h-9 px-4 rounded-[42px] border border-[#EEEEEE] bg-white hover:border-black active:scale-[0.98] text-[14px] text-neutral-800 flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleAddVariant}
                    className="w-9 h-9 rounded-full bg-black text-white hover:bg-neutral-800 active:scale-95 flex items-center justify-center shrink-0 shadow-xs cursor-pointer transition-all"
                    title={selectedSize && selectedColor ? `Add variant: Size ${selectedSize} • Color ${selectedColor}` : 'Select a size and color, then click to add'}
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
                    <th className="py-4 px-6 text-center text-[14px] font-medium text-[#000000] tracking-[-0.02em]">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECECEC] bg-white">
                  {variantList.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-[14px] text-[#7F7E83]">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <span>No variants added yet.</span>
                          <span className="text-[12px] text-neutral-400">
                            Select a size and color above, then click the checkmark button (✓) to add.
                          </span>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    variantList.map((v) => {
                      const rowKey = v.key;
                      const qty = stockQuantities[rowKey] !== undefined ? stockQuantities[rowKey] : 5;
                      const matchedCol = availableColors.find(
                        (c) => c.name.toLowerCase() === v.color.toLowerCase()
                      ) || { name: v.color, hex: '#000000' };
                      const colorAbbr = v.color ? v.color.replace(/[^a-zA-Z0-9]/g, '').substring(0, 3).toUpperCase() : 'DEF';
                      const sizeAbbr = v.size.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
                      const rowSku = `${productCode?.trim() || 'ALY-TOP-0001'}-${sizeAbbr}-${colorAbbr}`;

                      return (
                        <tr key={rowKey} className="hover:bg-[#FAFAFA]/80 transition-colors">
                          <td className="py-4 px-8 text-[15px] font-normal text-[#000000]">
                            <span className="inline-flex items-center justify-center min-w-[32px] h-7 px-2.5 rounded-full bg-[#F5F5F5] border border-[#EEEEEE] text-[13px] font-medium text-[#111111]">
                              {v.size}
                            </span>
                          </td>
                          <td className="py-4 px-8 text-[15px] font-normal text-[#000000]">
                            <div className="flex items-center gap-2.5">
                              <span 
                                className="w-3.5 h-3.5 rounded-full border shrink-0 shadow-2xs"
                                style={{ 
                                  backgroundColor: matchedCol.hex,
                                  borderColor: matchedCol.hex.toLowerCase() === '#ffffff' ? '#D1D1D1' : 'rgba(0,0,0,0.1)'
                                }}
                              />
                              <span className="font-normal text-[15px] text-[#111111]">{v.color}</span>
                            </div>
                          </td>
                          <td className="py-4 px-8 text-[14px] font-mono text-[#555555]">
                            {rowSku}
                          </td>
                          <td className="py-3 px-8 text-center">
                            <div className="inline-flex flex-col items-center justify-center select-none">
                              <button 
                                type="button"
                                onClick={() => updateQuantity(rowKey, 1)}
                                className="text-[#111111] hover:text-black cursor-pointer p-0 bg-transparent border-none leading-none mb-1 transition-colors"
                                title="Increase units"
                              >
                                <ChevronUp className="w-4 h-4 stroke-[1.8]" />
                              </button>

                              {editingQtyKey === rowKey ? (
                                <div className="flex items-center justify-center gap-1">
                                  <input
                                    type="number"
                                    min="0"
                                    autoFocus
                                    value={qty}
                                    onChange={(e) => setDirectQuantity(rowKey, e.target.value)}
                                    onBlur={() => setEditingQtyKey(null)}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === 'Escape') setEditingQtyKey(null);
                                    }}
                                    className="w-12 h-6 text-center text-[15px] font-normal border-b border-black outline-none bg-transparent text-[#000000]"
                                  />
                                  <span className="text-[15px] font-normal text-[#000000]">units</span>
                                </div>
                              ) : (
                                <span 
                                  onClick={() => setEditingQtyKey(rowKey)}
                                  className="font-normal text-[15px] leading-tight text-[#000000] cursor-pointer hover:opacity-75 transition-opacity"
                                  title="Click to edit quantity"
                                >
                                  {qty} units
                                </span>
                              )}

                              <button 
                                type="button"
                                onClick={() => updateQuantity(rowKey, -1)}
                                className="text-[#111111] hover:text-black cursor-pointer p-0 bg-transparent border-none leading-none mt-1 transition-colors"
                                title="Decrease units"
                              >
                                <ChevronDown className="w-4 h-4 stroke-[1.8]" />
                              </button>
                            </div>
                          </td>
                          <td className="py-3 px-6 text-center">
                            <button
                              type="button"
                              onClick={() => handleDeleteVariant(rowKey)}
                              className="w-8 h-8 rounded-full hover:bg-red-50 text-neutral-400 hover:text-red-600 flex items-center justify-center transition-all cursor-pointer border-none bg-transparent mx-auto group/del active:scale-95"
                              title="Delete this variant row"
                            >
                              <Trash2 className="w-4 h-4 transition-transform group-hover/del:scale-110" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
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

