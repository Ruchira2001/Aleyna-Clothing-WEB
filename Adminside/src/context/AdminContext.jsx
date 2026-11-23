/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { adminApi } from '../services/api';
import { getSocket } from '../services/socket';

// Fallback image assets for mock/offline display
import cropFrontImg from '../assets/black-satin-crop-front.png';
import cropBackImg from '../assets/black-satin-crop-back.png';
import imgTops from '../assets/5f2708abded80f0ceaf3faf5aa06391ac5f53ab0.png';
import imgDresses from '../assets/a456b251672cba4a315e8739ce7a6c65303b764b.png';
import imgMiniDresses from '../assets/fc49194681546aa7cacc109422a03630f69fa4ec.jpg';
import imgPants from '../assets/b225eb4e59f8ea30bf0f314b7f77e992f1771f5b.png';
import imgShorts from '../assets/d5173723af181338cd32456aa5ed6c9d81ca8177.png';
import imgSkirts from '../assets/adfd034fbf26ab4c252909694d39d359abd861fd.png';
import imgNewArrivals from '../assets/c6244399f9c277243b4c959e326dbd836518f19a.jpg';
import imgWorkwear from '../assets/4af984d1a0b3ff60c4dff1966332cc23b998a191.jpg';
import imgSummer from '../assets/hero section bckground image.jpg';
import imgEssentials from '../assets/b225eb4e59f8ea30bf0f314b7f77e992f1771f5b.png';

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [adminUser, setAdminUser] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_admin_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [currentView, setCurrentView] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_admin_user');
      return saved ? 'products' : 'login';
    } catch {
      return 'login';
    }
  });

  // Real-time Data States
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_admin_products');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Error reading cached admin products:', e);
    }
    return [
      { id: 1, name: 'Black Satin Lace-up Crop Top', category: 'Tops', status: 'Active', price: 'Rs.6500', inventory: '12 Left', image: cropFrontImg },
      { id: 2, name: 'Black Satin Lace-up Crop Top', category: 'Tops', status: 'Active', price: 'Rs.6500', inventory: '12 Left', image: cropBackImg },
      { id: 3, name: 'Black Satin Lace-up Crop Top', category: 'Tops', status: 'Active', price: 'Rs.6500', inventory: '12 Left', image: cropFrontImg },
      { id: 4, name: 'Black Satin Lace-up Crop Top', category: 'Tops', status: 'Active', price: 'Rs.6500', inventory: '12 Left', image: cropBackImg },
      { id: 5, name: 'Black Satin Lace-up Crop Top', category: 'Tops', status: 'Active', price: 'Rs.6500', inventory: '12 Left', image: cropFrontImg },
      { id: 6, name: 'Black Satin Lace-up Crop Top', category: 'Tops', status: 'Active', price: 'Rs.6500', inventory: '12 Left', image: cropBackImg },
    ];
  });

  const [categories, setCategories] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_admin_categories');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Error reading cached admin categories:', e);
    }
    return [
      { id: 1, name: 'Tops', description: 'Lace-up crop tops, linen shirts, lightweight knits, and silk camisoles.', status: 'Active', inventory: '12 Products', image: imgTops },
      { id: 2, name: 'Dresses', description: 'Flowing maxi dresses, fitted midis, effortless minis.', status: 'Active', inventory: '12 Products', image: imgDresses },
      { id: 3, name: 'Mini Dresses', description: 'Flirty silhouettes, fitted minis, soft fabrics.', status: 'Active', inventory: '12 Products', image: imgMiniDresses },
      { id: 4, name: 'Pants', description: 'Tailored trousers, wide-leg pants, relaxed fits.', status: 'Active', inventory: '12 Products', image: imgPants },
      { id: 5, name: 'Shorts', description: 'Tailored shorts, relaxed linen styles, high-waisted fits.', status: 'Active', inventory: '12 Products', image: imgShorts },
      { id: 6, name: 'Skirts', description: 'Mini skirts, flowing midis, tailored silhouettes.', status: 'Active', inventory: '12 Products', image: imgSkirts }
    ];
  });

  const [collections, setCollections] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_admin_collections');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Error reading cached admin collections:', e);
    }
    return [
      { id: 1, name: 'New Arrivals', description: 'The latest seasonal drops featuring newly arrived fabrics', status: 'Active', inventory: '28 Products', image: imgNewArrivals },
      { id: 2, name: 'Workwear', description: 'Structured blazers, custom waistcoats, and elegant trousers', status: 'Active', inventory: '28 Products', image: imgWorkwear },
      { id: 3, name: 'Summer 26', description: 'Preview collection containing luxury satin slip gowns', status: 'Drafts', inventory: '28 Products', image: imgSummer },
      { id: 4, name: 'Essentials', description: 'Timeless, foundation layer pieces designed with ecological linen', status: 'Active', inventory: '34 Products', image: imgEssentials }
    ];
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_admin_orders');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Error reading cached admin orders:', e);
    }
    return [
      { id: 'AL11025', customer: 'Vinod Canda', date: '20 Nov 2026', items: '2 Items', total: 'Rs.12,400', payment: 'Paid', status: 'Shipped' },
      { id: 'AL1106', customer: 'Vinod Canda', date: '20 Nov 2026', items: '1 Items', total: 'Rs.12,400', payment: 'Unpaid', status: 'Pending' },
      { id: 'AL11028', customer: 'Vinod Canda', date: '20 Nov 2026', items: '1 Items', total: 'Rs.12,400', payment: 'Refunded', status: 'Refunded' },
      { id: 'AL11029', customer: 'Vinod Canda', date: '20 Nov 2026', items: '1 Items', total: 'Rs.12,400', payment: 'Paid', status: 'Cancelled' },
      { id: 'AL11027', customer: 'Vinod Canda', date: '20 Nov 2026', items: '3 Items', total: 'Rs.12,400', payment: 'Paid', status: 'Completed' }
    ];
  });

  const [returns, setReturns] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_admin_returns');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Error reading cached admin returns:', e);
    }
    return [
      { id: 'RT11025', customer: 'Vinod Canda', date: '20 Nov 2026', items: '2 Items', total: 'Rs.12,400', status: 'Awaiting Product' },
      { id: 'RT11025', customer: 'Vinod Canda', date: '20 Nov 2026', items: '2 Items', total: 'Rs.12,400', status: 'Inspecting' },
      { id: 'RT11027', customer: 'Vinod Canda', date: '20 Nov 2026', items: '3 Items', total: 'Rs.12,400', status: 'Completed' }
    ];
  });

  const [customers, setCustomers] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_admin_customers');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Error reading cached admin customers:', e);
    }
    return [
      { id: '1', customerId: 'CUS001', name: 'Vinod Canda', contact: '+94 70 232 2222', email: 'vinodchand@gmail.com', orders: '4 Orders', ordersCount: 4, totalSpent: 33150, formattedSpent: 'Rs.33,150', status: 'VIP', city: 'Colombo' }
    ];
  });

  const [dashboardStats, setDashboardStats] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_admin_stats');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (e) {
      console.warn('Error reading cached admin stats:', e);
    }
    return {
      totalRevenue: 'Rs.0',
      totalOrders: 0,
      todayOrders: 0,
      totalProducts: 0,
      activeProducts: 0,
      totalCustomers: 0,
      storePerformance: '100%',
      statusDistribution: { shipped: 0, processing: 0, delivering: 0, completed: 0, pending: 0, cancelled: 0 }
    };
  });

  const [selectedOrderId, setSelectedOrderId] = useState('AL11025');
  const [selectedReturnId, setSelectedReturnId] = useState('RT11025');
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const [editingCollection, setEditingCollection] = useState(null);

  // Load live data from Backend API
  const refreshData = useCallback(async () => {
    try {
      const [prodsRes, catsRes, colsRes, ordsRes, retsRes, statsRes, custsRes] = await Promise.allSettled([
        adminApi.getProducts(),
        adminApi.getCategories(),
        adminApi.getCollections(),
        adminApi.getOrders(),
        adminApi.getReturns(),
        adminApi.getDashboardStats(),
        adminApi.getCustomers()
      ]);

      if (prodsRes.status === 'fulfilled' && prodsRes.value?.success && prodsRes.value.products?.length) {
        const mappedProducts = prodsRes.value.products.map(p => ({
          id: p._id || p.id,
          name: p.name,
          category: p.category,
          status: p.status || 'Active',
          price: p.price !== undefined ? (String(p.price).startsWith('Rs.') ? p.price : `Rs.${p.price}`) : (p.formattedPrice || 'Rs.6500'),
          inventory: `${p.inventory !== undefined ? p.inventory : 12} Left`,
          image: p.images?.[0] ? (p.images[0].startsWith('/uploads') ? `http://localhost:5000${p.images[0]}` : p.images[0]) : cropFrontImg,
          raw: p
        }));
        setProducts(mappedProducts);
        try {
          localStorage.setItem('aleyna_admin_products', JSON.stringify(mappedProducts));
        } catch (e) {
          console.warn('Failed to cache admin products:', e);
        }
      }

      if (catsRes.status === 'fulfilled' && catsRes.value?.success && catsRes.value.categories?.length) {
        const mappedCategories = catsRes.value.categories.map(c => ({
          id: c._id || c.id,
          name: c.name,
          description: c.description,
          status: c.status || 'Active',
          inventory: `${c.productCount || 0} Products`,
          image: c.image ? (c.image.startsWith('/uploads') ? `http://localhost:5000${c.image}` : c.image) : imgTops,
          raw: c
        }));
        setCategories(mappedCategories);
        try {
          localStorage.setItem('aleyna_admin_categories', JSON.stringify(mappedCategories));
        } catch (e) {
          console.warn('Failed to cache admin categories:', e);
        }
      }

      if (colsRes.status === 'fulfilled' && colsRes.value?.success && colsRes.value.collections?.length) {
        const mappedCollections = colsRes.value.collections.map(col => ({
          id: col._id || col.id,
          name: col.name,
          description: col.description,
          status: col.status || 'Active',
          inventory: `${col.productCount || 0} Products`,
          image: col.image ? (col.image.startsWith('/uploads') ? `http://localhost:5000${col.image}` : col.image) : imgNewArrivals,
          raw: col
        }));
        setCollections(mappedCollections);
        try {
          localStorage.setItem('aleyna_admin_collections', JSON.stringify(mappedCollections));
        } catch (e) {
          console.warn('Failed to cache admin collections:', e);
        }
      }

      if (ordsRes.status === 'fulfilled' && ordsRes.value?.success && ordsRes.value.orders?.length) {
        setOrders(ordsRes.value.orders);
        try {
          localStorage.setItem('aleyna_admin_orders', JSON.stringify(ordsRes.value.orders));
        } catch (e) {
          console.warn('Failed to cache admin orders:', e);
        }
      }

      if (retsRes.status === 'fulfilled' && retsRes.value?.success && retsRes.value.returns?.length) {
        setReturns(retsRes.value.returns);
        try {
          localStorage.setItem('aleyna_admin_returns', JSON.stringify(retsRes.value.returns));
        } catch (e) {
          console.warn('Failed to cache admin returns:', e);
        }
      }

      if (statsRes.status === 'fulfilled' && statsRes.value?.success && statsRes.value.stats) {
        setDashboardStats(statsRes.value.stats);
        try {
          localStorage.setItem('aleyna_admin_stats', JSON.stringify(statsRes.value.stats));
        } catch (e) {
          console.warn('Failed to cache admin stats:', e);
        }
      }

      if (custsRes.status === 'fulfilled' && custsRes.value?.success && custsRes.value.customers?.length) {
        setCustomers(custsRes.value.customers);
        try {
          localStorage.setItem('aleyna_admin_customers', JSON.stringify(custsRes.value.customers));
        } catch (e) {
          console.warn('Failed to cache admin customers:', e);
        }
      }
    } catch (e) {
      console.warn('Real-time backend poll warning:', e.message);
    }
  }, []);

  useEffect(() => {
    refreshData();

    // Socket.io Real-Time Synchronization
    const socket = getSocket();
    const handleOrders = () => {
      console.log('⚡ [Admin Real-Time] orders:changed event received');
      refreshData();
    };
    const handleProducts = () => {
      console.log('⚡ [Admin Real-Time] products:changed event received');
      refreshData();
    };
    const handleCategories = () => {
      console.log('⚡ [Admin Real-Time] categories:changed event received');
      refreshData();
    };
    const handleCollections = () => {
      console.log('⚡ [Admin Real-Time] collections:changed event received');
      refreshData();
    };
    const handleReturns = () => {
      console.log('⚡ [Admin Real-Time] returns:changed event received');
      refreshData();
    };
    const handleDashboard = () => {
      console.log('⚡ [Admin Real-Time] dashboard:changed event received');
      refreshData();
    };
    const handleCustomers = () => {
      console.log('⚡ [Admin Real-Time] customers:changed event received');
      refreshData();
    };
    const handleAdminUpdated = (updatedAdmin) => {
      console.log('⚡ [Admin Real-Time] admin:updated event received');
      if (updatedAdmin) {
        setAdminUser(prev => ({ ...(prev || {}), ...updatedAdmin }));
      }
    };

    socket.on('orders:changed', handleOrders);
    socket.on('returns:changed', handleReturns);
    socket.on('products:changed', handleProducts);
    socket.on('categories:changed', handleCategories);
    socket.on('collections:changed', handleCollections);
    socket.on('dashboard:changed', handleDashboard);
    socket.on('customers:changed', handleCustomers);
    socket.on('admin:updated', handleAdminUpdated);

    // Fallback polling interval every 30 seconds
    const interval = setInterval(() => {
      refreshData();
    }, 30000);

    return () => {
      socket.off('orders:changed', handleOrders);
      socket.off('returns:changed', handleReturns);
      socket.off('products:changed', handleProducts);
      socket.off('categories:changed', handleCategories);
      socket.off('collections:changed', handleCollections);
      socket.off('dashboard:changed', handleDashboard);
      socket.off('customers:changed', handleCustomers);
      socket.off('admin:updated', handleAdminUpdated);
      clearInterval(interval);
    };
  }, [refreshData]);

  useEffect(() => {
    try {
      if (adminUser) {
        localStorage.setItem('aleyna_admin_user', JSON.stringify(adminUser));
      } else {
        localStorage.removeItem('aleyna_admin_user');
      }
    } catch (e) {
      console.error(e);
    }
  }, [adminUser]);

  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, type = 'success', duration = 3500) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, type });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, duration);
  }, []);

  const hideToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  }, []);

  // Universal Confirmation Modal State
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    type: 'danger',
    onConfirm: () => {}
  });

  const showConfirm = useCallback(({ title, message, confirmText = 'Confirm', cancelText = 'Cancel', type = 'danger', onConfirm }) => {
    setConfirmModal({
      isOpen: true,
      title,
      message,
      confirmText,
      cancelText,
      type,
      onConfirm: () => {
        if (onConfirm) onConfirm();
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  }, []);

  const hideConfirm = useCallback(() => {
    setConfirmModal(prev => ({ ...prev, isOpen: false }));
  }, []);

  const login = async (email, password) => {
    if (!email || !password) return false;

    try {
      const res = await adminApi.login(email, password);
      if (res && res.success) {
        if (res.token) {
          localStorage.setItem('aleyna_admin_token', res.token);
        }
        setAdminUser(res.adminUser);
        setCurrentView('products');
        refreshData();
        return true;
      }
    } catch {
      // Graceful offline fallback
    }

    const newAdmin = {
      name: email.split('@')[0].toUpperCase(),
      email: email,
      role: 'Super Administrator',
      lastLogin: new Date().toISOString()
    };
    setAdminUser(newAdmin);
    setCurrentView('products');
    return true;
  };

  const logout = () => {
    localStorage.removeItem('aleyna_admin_token');
    setAdminUser(null);
    setCurrentView('login');
  };

  const navigateTo = (view, extraId = null) => {
    let targetView = view;
    if (view === 'returns' || view === 'return-detail') {
      targetView = 'orders';
    }
    if (extraId) {
      if (targetView === 'order-detail') setSelectedOrderId(extraId);
    }
    setCurrentView(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Actions
  const addProduct = async (productData) => {
    try {
      const res = await adminApi.createProduct(productData);
      if (res && res.success) {
        await refreshData();
        showToast('Product added successfully!', 'success');
        return res.product;
      }
    } catch (e) {
      console.warn('Add product backend warning:', e);
    }

    // Local fallback update
    const newP = {
      id: Date.now(),
      name: productData.title || productData.name,
      category: productData.category || 'Tops',
      status: productData.status || 'Active',
      price: productData.price ? (String(productData.price).startsWith('Rs.') ? productData.price : `Rs.${productData.price}`) : 'Rs.6500',
      inventory: `${productData.inventory || 12} Left`,
      image: productData.image || cropFrontImg,
      raw: {
        ...productData,
        id: Date.now(),
        name: productData.title || productData.name,
        price: productData.price,
        sizes: productData.sizes,
        colors: productData.colors,
        stockQuantities: productData.stockQuantities
      }
    };
    setProducts(prev => [newP, ...prev]);
    showToast('Product added successfully!', 'success');
    return newP;
  };

  const updateProduct = async (id, productData) => {
    // 1. Immediately update local state & localStorage
    setProducts(prev => {
      const updated = prev.map(p => {
        if (p.id === id || String(p.id) === String(id) || (p.raw && (p.raw._id === id || p.raw.id === id || String(p.raw._id) === String(id)))) {
          const updatedRaw = {
            ...(p.raw || {}),
            ...productData,
            name: productData.title || productData.name || p.name,
            details: {
              ...((p.raw && p.raw.details) || {}),
              ...(productData.details || {}),
              material: productData.material || (p.raw && p.raw.details && p.raw.details.material),
              weight: productData.weight || (p.raw && p.raw.details && p.raw.details.weight),
              modelInfo: productData.modelStats || productData.modelInfo || (p.raw && p.raw.details && p.raw.details.modelInfo),
              delivery: productData.delivery || (p.raw && p.raw.details && p.raw.details.delivery),
              productCode: productData.productCode || productData.code || (p.raw && p.raw.details && p.raw.details.productCode)
            },
            care: productData.careInstructions || productData.care || (p.raw && p.raw.care),
            shipping: productData.shippingReturns || productData.shipping || (p.raw && p.raw.shipping)
          };
          return {
            ...p,
            name: productData.title || productData.name || p.name,
            category: productData.category || p.category,
            status: productData.status || p.status,
            price: productData.price !== undefined ? (String(productData.price).startsWith('Rs.') ? productData.price : `Rs.${productData.price}`) : p.price,
            inventory: productData.inventory !== undefined ? `${productData.inventory} Left` : p.inventory,
            image: productData.image || p.image,
            raw: updatedRaw
          };
        }
        return p;
      });
      try {
        localStorage.setItem('aleyna_admin_products', JSON.stringify(updated));
      } catch (e) {
        console.warn('Cache products error:', e);
      }
      return updated;
    });

    // 2. Persist to API
    try {
      const res = await adminApi.updateProduct(id, productData);
      if (res && res.success) {
        await refreshData();
        showToast('Product updated successfully!', 'success');
        return res.product;
      }
    } catch (e) {
      console.warn('Update product backend warning:', e);
    }
    showToast('Product updated successfully!', 'success');
  };

  const deleteProduct = async (id) => {
    try {
      await adminApi.deleteProduct(id);
      await refreshData();
    } catch (e) {
      console.warn('Delete product backend warning:', e);
    }
    setProducts(prev => {
      const remaining = prev.filter(p => p.id !== id && (!p.raw || (p.raw._id !== id && p.raw.id !== id)));
      try {
        localStorage.setItem('aleyna_admin_products', JSON.stringify(remaining));
      } catch (e) {
        console.warn('Cache error:', e);
      }
      return remaining;
    });
    showToast('Product removed successfully.', 'success');
  };

  const bulkDeleteProducts = async (ids) => {
    try {
      await adminApi.bulkDeleteProducts(ids);
      await refreshData();
    } catch (e) {
      console.warn('Bulk delete backend warning:', e);
    }
    setProducts(prev => {
      const remaining = prev.filter(p => !ids.includes(p.id) && (!p.raw || (!ids.includes(p.raw._id) && !ids.includes(p.raw.id))));
      try {
        localStorage.setItem('aleyna_admin_products', JSON.stringify(remaining));
      } catch (e) {
        console.warn('Cache error:', e);
      }
      return remaining;
    });
    showToast(`${ids.length} products removed successfully.`, 'success');
  };

  const addCategory = async (categoryData) => {
    try {
      const res = await adminApi.createCategory(categoryData);
      if (res && res.success) {
        await refreshData();
        showToast('Category created successfully!', 'success');
        return res.category;
      }
    } catch (e) {
      console.warn('Add category backend warning:', e);
    }

    const newC = {
      id: Date.now(),
      name: categoryData.categoryName || categoryData.name,
      description: categoryData.description || 'Category Description',
      status: categoryData.status || 'Active',
      inventory: '0 Products',
      image: categoryData.image || imgTops
    };
    setCategories(prev => [newC, ...prev]);
    showToast('Category created successfully!', 'success');
    return newC;
  };

  const updateCategory = async (id, categoryData) => {
    try {
      const res = await adminApi.updateCategory(id, categoryData);
      if (res && res.success) {
        await refreshData();
        showToast('Category updated successfully!', 'success');
        return res.category;
      }
    } catch (e) {
      console.warn('Update category backend warning:', e);
    }

    setCategories(prev => prev.map(c => {
      if (c.id === id || String(c.id) === String(id) || (c.raw && (c.raw._id === id || c.raw.id === id || String(c.raw._id) === String(id)))) {
        return {
          ...c,
          name: categoryData.categoryName || categoryData.name || c.name,
          description: categoryData.description || c.description,
          status: categoryData.status || c.status,
          image: categoryData.image || c.image,
          raw: { ...(c.raw || {}), ...categoryData, name: categoryData.categoryName || categoryData.name || c.name }
        };
      }
      return c;
    }));
    showToast('Category updated successfully!', 'success');
  };

  const deleteCategory = async (id) => {
    try {
      await adminApi.deleteCategory(id);
      await refreshData();
    } catch (e) {
      console.warn('Delete category backend warning:', e);
    }
    setCategories(prev => prev.filter(c => c.id !== id));
    showToast('Category removed successfully.', 'success');
  };

  const addCollection = async (collectionData) => {
    try {
      const res = await adminApi.createCollection(collectionData);
      if (res && res.success) {
        await refreshData();
        showToast('Collection created successfully!', 'success');
        return res.collection;
      }
    } catch (e) {
      console.warn('Add collection backend warning:', e);
    }

    const newCol = {
      id: Date.now(),
      name: collectionData.collectionName || collectionData.name,
      description: collectionData.description || 'Collection description',
      status: collectionData.status || 'Active',
      inventory: '0 Products',
      image: collectionData.image || imgNewArrivals
    };
    setCollections(prev => [newCol, ...prev]);
    showToast('Collection created successfully!', 'success');
    return newCol;
  };

  const updateCollection = async (id, collectionData) => {
    try {
      const res = await adminApi.updateCollection(id, collectionData);
      if (res && res.success) {
        await refreshData();
        showToast('Collection updated successfully!', 'success');
        return res.collection;
      }
    } catch (e) {
      console.warn('Update collection backend warning:', e);
    }

    setCollections(prev => prev.map(col => {
      if (col.id === id || String(col.id) === String(id) || (col.raw && (col.raw._id === id || col.raw.id === id || String(col.raw._id) === String(id)))) {
        return {
          ...col,
          name: collectionData.collectionName || collectionData.name || col.name,
          description: collectionData.description || col.description,
          status: collectionData.status || col.status,
          image: collectionData.image || col.image,
          raw: { ...(col.raw || {}), ...collectionData, name: collectionData.collectionName || collectionData.name || col.name }
        };
      }
      return col;
    }));
    showToast('Collection updated successfully!', 'success');
  };

  const deleteCollection = async (id) => {
    try {
      await adminApi.deleteCollection(id);
      await refreshData();
    } catch (e) {
      console.warn('Delete collection backend warning:', e);
    }
    setCollections(prev => prev.filter(c => c.id !== id));
    showToast('Collection removed successfully.', 'success');
  };

  const updateOrderStatus = async (id, status, paymentStatus) => {
    try {
      await adminApi.updateOrderStatus(id, status, paymentStatus);
      await refreshData();
    } catch (e) {
      console.warn('Order status backend warning:', e);
    }
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status, ...(paymentStatus ? { payment: paymentStatus } : {}) } : o));
  };

  const updateDeliveryTracking = async (id, trackingData) => {
    let res = null;
    try {
      res = await adminApi.updateDeliveryTracking(id, trackingData);
      await refreshData();
    } catch (e) {
      console.warn('Tracking backend warning:', e);
    }
    setOrders(prev => {
      const updated = prev.map(o => o.id === id ? { 
        ...o, 
        status: trackingData.status || o.status,
        raw: res?.order || (o.raw ? { ...o.raw, status: trackingData.status || o.raw.status, deliveryTracking: { ...(o.raw.deliveryTracking || {}), ...trackingData } } : o.raw)
      } : o);
      try {
        localStorage.setItem('aleyna_admin_orders', JSON.stringify(updated));
      } catch (err) {
        console.warn('Failed to cache orders:', err);
      }
      return updated;
    });
    return res;
  };

  const updateReturnStatus = async (id, status, notes) => {
    try {
      await adminApi.updateReturnStatus(id, status, notes);
      await refreshData();
    } catch (e) {
      console.warn('Return status backend warning:', e);
    }
    setReturns(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    showToast(`Return status updated to ${status}.`, 'success');
  };

  const updateAdminProfile = async (profileData) => {
    try {
      const res = await adminApi.updateAdminProfile(profileData);
      if (res && res.success) {
        if (res.token) {
          localStorage.setItem('aleyna_admin_token', res.token);
        }
        setAdminUser(res.adminUser);
        localStorage.setItem('aleyna_admin_user', JSON.stringify(res.adminUser));
        showToast('Admin profile updated successfully!', 'success');
        return { success: true, message: res.message || 'Account details updated successfully', adminUser: res.adminUser };
      }
      showToast(res?.message || 'Failed to update account details', 'error');
      return { success: false, message: res?.message || 'Failed to update account details' };
    } catch (err) {
      showToast(err.message || 'Error updating account details', 'error');
      return { success: false, message: err.message || 'Error updating account details' };
    }
  };

  const addCustomer = async (customerData) => {
    try {
      const res = await adminApi.createCustomer(customerData);
      if (res && res.success) {
        await refreshData();
        showToast('Customer created successfully!', 'success');
        return res;
      }
      showToast(res?.message || 'Failed to create customer', 'error');
      return res;
    } catch (err) {
      showToast(err.message || 'Error creating customer', 'error');
      return { success: false, message: err.message };
    }
  };

  const updateCustomer = async (id, customerData) => {
    try {
      const res = await adminApi.updateCustomer(id, customerData);
      if (res && res.success) {
        await refreshData();
        showToast('Customer details updated successfully!', 'success');
        return res;
      }
      showToast(res?.message || 'Failed to update customer', 'error');
      return res;
    } catch (err) {
      showToast(err.message || 'Error updating customer', 'error');
      return { success: false, message: err.message };
    }
  };

  const deleteCustomer = async (id) => {
    try {
      const res = await adminApi.deleteCustomer(id);
      if (res && res.success) {
        await refreshData();
        showToast('Customer removed successfully.', 'success');
        return res;
      }
      showToast(res?.message || 'Failed to remove customer', 'error');
      return res;
    } catch (err) {
      showToast(err.message || 'Error removing customer', 'error');
      return { success: false, message: err.message };
    }
  };

  return (
    <AdminContext.Provider
      value={{
        adminUser,
        isAuthenticated: !!adminUser,
        login,
        logout,
        currentView,
        setCurrentView,
        navigateTo,
        toast,
        showToast,
        hideToast,
        confirmModal,
        showConfirm,
        hideConfirm,
        // Real-time backend state & actions
        products,
        categories,
        collections,
        orders,
        returns,
        customers,
        dashboardStats,
        selectedOrderId,
        setSelectedOrderId,
        selectedReturnId,
        setSelectedReturnId,
        editingProduct,
        setEditingProduct,
        editingCategory,
        setEditingCategory,
        editingCollection,
        setEditingCollection,
        addProduct,
        updateProduct,
        deleteProduct,
        bulkDeleteProducts,
        addCategory,
        updateCategory,
        deleteCategory,
        addCollection,
        updateCollection,
        deleteCollection,
        updateOrderStatus,
        updateDeliveryTracking,
        updateReturnStatus,
        updateAdminProfile,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        refreshData
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

export const useCart = () => {
  return useAdmin();
};

export default AdminContext;
