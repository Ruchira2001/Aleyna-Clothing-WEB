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

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_user');
      return saved
        ? JSON.parse(saved)
        : {
            firstName: 'Vinod',
            lastName: 'Canda',
            email: 'vinodchand@gmail.com',
            phone: '+94 70 232 2222',
            country: 'Sri Lanka',
            city: 'Piliyandala',
            street: 'Piliyandala, 14 kanuwe',
            postalCode: '12000',
          };
    } catch {
      return null;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
        setProductsList(res.products.map(p => ({
          ...p,
          id: p._id || p.id,
          images: p.images && p.images.length 
            ? p.images.map(img => typeof img === 'string' && img.startsWith('/uploads') ? `http://localhost:5000${img}` : img)
            : (initialProducts.find(ip => ip.code === p.code)?.images || initialProducts[0].images)
        })));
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
      if (currentUser) {
        localStorage.setItem('aleyna_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('aleyna_user');
      }
    } catch (e) {
      console.error(e);
    }
  }, [currentUser]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast(null);
    }, 3000);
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
            code: product.code,
            category: product.category,
            price: product.price,
            formattedPrice: product.formattedPrice,
            image: product.images?.[0] || '',
            size,
            color: selectedColor,
            quantity
          }
        ];
      }
    });

    showToast(`Added "${product.name}" (${size}) to bag`);
    setIsCartOpen(true);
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

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from wishlist');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to wishlist');
        return [...prev, productId];
      }
    });
  };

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
        currentUser,
        setCurrentUser,
        logout,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        isMenuOpen,
        setIsMenuOpen,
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
