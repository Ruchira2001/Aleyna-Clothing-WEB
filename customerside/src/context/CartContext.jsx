/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { products as initialProducts } from '../data/products';
import { customerApi } from '../services/api';
import { getSocket } from '../services/socket';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [productsList, setProductsList] = useState(initialProducts);

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistProducts, setWishlistProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_wishlist_products');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const token = localStorage.getItem('aleyna_customer_token');
      const saved = localStorage.getItem('aleyna_user');
      if (token && saved) {
        return JSON.parse(saved);
      }
      return null;
    } catch {
      return null;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Navigation & filtering state
  const [currentView, setCurrentView] = useState('home');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [checkoutStep, setCheckoutStep] = useState(0);
  
  // Notification Toast
  const [toast, setToast] = useState(null);

  // Fetch real-time products from backend API
  const refreshProducts = useCallback(async () => {
    try {
      const res = await customerApi.getProducts();
      if (res && res.success && res.products && res.products.length > 0) {
        const mapped = res.products.map(p => ({
          ...p,
          id: p._id || p.id,
          images: p.images && p.images.length 
            ? p.images.map(img => typeof img === 'string' && img.startsWith('/uploads') ? `http://localhost:5000${img}` : img)
            : (initialProducts.find(ip => ip.code === p.code)?.images || initialProducts[0].images),
          sizeChart: p.sizeChart && typeof p.sizeChart === 'string' && p.sizeChart.startsWith('/uploads')
            ? `http://localhost:5000${p.sizeChart}`
            : (p.sizeChart || null)
        }));
        setProductsList(mapped);

        setSelectedProduct(prev => {
          if (!prev) return prev;
          const fresh = mapped.find(p => 
            String(p.id) === String(prev.id || prev._id) || 
            String(p._id) === String(prev.id || prev._id) || 
            (p.code && p.code === prev.code)
          );
          return fresh ? fresh : prev;
        });
      }
    } catch (e) {
      console.warn('Backend products offline fallback:', e.message);
    }
  }, []);

  useEffect(() => {
    refreshProducts();

    const socket = getSocket();
    const handleProductsChange = () => {
      console.log('⚡ [Customer Real-Time] products:changed event received');
      refreshProducts();
    };

    socket.on('products:changed', handleProductsChange);
    const interval = setInterval(refreshProducts, 5000);

    return () => {
      socket.off('products:changed', handleProductsChange);
      clearInterval(interval);
    };
  }, [refreshProducts]);

  useEffect(() => {
    try {
      localStorage.setItem('aleyna_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('aleyna_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('aleyna_wishlist_products', JSON.stringify(wishlistProducts));
    } catch (e) {
      console.error(e);
    }
  }, [wishlistProducts]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('aleyna_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('aleyna_user');
      }
    } catch (e) {
      console.error(e);
    }
  }, [currentUser]);

  const showToast = () => {
    // Toast messages disabled per user request
  };

  const addToCart = (product, size = 'S', color = null, quantity = 1) => {
    const selectedColor = color || (product.colors && product.colors[0]?.name) || 'Default';
    const itemKey = `${product.id}-${size}-${selectedColor}`;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.key === itemKey);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prevCart,
          {
            key: itemKey,
            id: product.id,
            name: product.name,
            code: product.code || product.details?.productCode || 'ANA-10033/T',
            category: product.category,
            price: product.price,
            formattedPrice: product.formattedPrice,
            image: product.images?.[0] || product.image || '',
            size,
            color: selectedColor,
            quantity
          }
        ];
      }
    });

    setIsCartOpen(false);
    showToast('Added to cart');
  };

  const updateQuantity = (key, delta) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.key === key) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const removeFromCart = (key) => {
    setCart((prevCart) => prevCart.filter((item) => item.key !== key));
    showToast('Item removed from your bag');
  };

  const clearCart = () => {
    setCart([]);
  };

  const isWishlisted = useCallback((productOrId) => {
    if (!productOrId) return false;
    const targetId = typeof productOrId === 'object'
      ? String(productOrId.id || productOrId._id || productOrId.code || '')
      : String(productOrId);
    if (!targetId) return false;

    return wishlist.some((id) => {
      const sId = String(id);
      if (sId === targetId) return true;
      if (typeof productOrId === 'object') {
        if (productOrId.id && sId === String(productOrId.id)) return true;
        if (productOrId._id && sId === String(productOrId._id)) return true;
        if (productOrId.code && sId === String(productOrId.code)) return true;
      }
      return false;
    });
  }, [wishlist]);

  const toggleWishlist = useCallback((productOrId) => {
    if (!productOrId) return;

    let productObj = null;
    let targetId = '';

    if (typeof productOrId === 'object') {
      productObj = productOrId;
      targetId = String(productOrId.id || productOrId._id || productOrId.code || '');
    } else {
      targetId = String(productOrId);
      productObj =
        productsList.find((p) => String(p.id) === targetId || String(p._id) === targetId || String(p.code) === targetId) ||
        initialProducts.find((p) => String(p.id) === targetId || String(p._id) === targetId || String(p.code) === targetId) ||
        wishlistProducts.find((p) => String(p.id) === targetId || String(p._id) === targetId || String(p.code) === targetId);
    }

    if (!targetId) return;

    setWishlist((prev) => {
      const exists = prev.some((id) => {
        const sId = String(id);
        if (sId === targetId) return true;
        if (productObj?._id && sId === String(productObj._id)) return true;
        if (productObj?.id && sId === String(productObj.id)) return true;
        return false;
      });

      if (exists) {
        showToast('Removed from favourites');
        return prev.filter((id) => {
          const sId = String(id);
          if (sId === targetId) return false;
          if (productObj?._id && sId === String(productObj._id)) return false;
          if (productObj?.id && sId === String(productObj.id)) return false;
          return true;
        });
      } else {
        showToast('Saved to favourites');
        return [...prev, targetId];
      }
    });

    if (productObj) {
      setWishlistProducts((prev) => {
        const exists = prev.some((p) => {
          const pId = String(p.id || p._id || p.code || '');
          return (
            pId === targetId ||
            (productObj._id && String(p._id) === String(productObj._id)) ||
            (productObj.id && String(p.id) === String(productObj.id))
          );
        });

        if (exists) {
          return prev.filter((p) => {
            const pId = String(p.id || p._id || p.code || '');
            if (pId === targetId) return false;
            if (productObj._id && String(p._id) === String(productObj._id)) return false;
            if (productObj.id && String(p.id) === String(productObj.id)) return false;
            return true;
          });
        } else {
          return [...prev, productObj];
        }
      });
    }
  }, [productsList, wishlistProducts]);

  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTo = (view, category = 'All', step = 0) => {
    setCurrentView(view);
    if (category) {
      setActiveCategory(category);
    }
    if (view === 'checkout') {
      setCheckoutStep(typeof step === 'number' ? step : 0);
    }
    setIsMenuOpen(false);
    setIsCartOpen(false);
    setIsFilterOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const logout = () => {
    localStorage.removeItem('aleyna_customer_token');
    setCurrentUser(null);
    setCurrentView('login');
    showToast('Logged out successfully');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        wishlist,
        wishlistProducts,
        isWishlisted,
        currentUser,
        setCurrentUser,
        logout,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        isMenuOpen,
        setIsMenuOpen,
        isFilterOpen,
        setIsFilterOpen,
        selectedProduct,
        setSelectedProduct,
        currentView,
        setCurrentView,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        openProductDetail,
        navigateTo,
        checkoutStep,
        setCheckoutStep,
        toast,
        // Real-time backend products
        productsList,
        refreshProducts
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext;
