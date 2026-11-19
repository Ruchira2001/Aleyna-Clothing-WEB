import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../../context/CartContext';

export const BottomNavbar = () => {
  const {
    currentView,
    navigateTo,
    setIsSearchOpen,
    setIsCartOpen,
    cartCount,
    isFilterOpen
  } = useCart();

  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // When user scrolls down -> hide navbar
      if (currentScrollY > lastScrollY.current + 5) {
        setVisible(false);
      } 
      // When user scrolls up (or is near the top) -> show navbar
      else if (currentScrollY < lastScrollY.current - 5 || currentScrollY <= 40) {
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // When view changes (e.g. entering shop page), ensure navbar is visible
    setVisible(true);
  }, [currentView]);

  // Do not render bottom navbar if filter page/drawer, checkout, login, or register is active
  if (isFilterOpen || ['checkout', 'login', 'register'].includes(currentView)) return null;

  const isHomeActive = currentView === 'home';
  const isShopActive = currentView === 'shop' || currentView === 'products';
  const isFavouritesActive = currentView === 'favourites';
  const isCartActive = currentView === 'cart';
  const isAccountActive = currentView === 'account';
  const isOrdersActive = currentView === 'orders';
  const is3IconBar = ['account', 'orders', 'favourites'].includes(currentView);

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed z-50 md:hidden transition-all duration-300 ease-in-out"
      style={{
        bottom: visible ? (is3IconBar ? '36px' : '20px') : '-80px',
        opacity: visible ? 1 : 0,
        transform: 'translateX(-50%)',
        left: '50%',
        width: 'calc(100% - 40px)',
        maxWidth: '353px',
        height: '56px',
        borderRadius: '60px',
        backgroundColor: '#FFFFFFE5',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04)',
        border: '1px solid rgba(225, 225, 225, 0.8)',
        pointerEvents: visible ? 'auto' : 'none'
      }}
    >
      {is3IconBar ? (
        /* 3-Icon Navigation Bar for Account, Orders, Favourites (Screenshots 3, 4, 5) */
        <div className="w-full h-full px-8 flex items-center justify-between">
          {/* 1. Account / User Icon */}
          <button
            type="button"
            onClick={() => {
              navigateTo('account');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex flex-col items-center justify-center p-2 cursor-pointer transition-transform active:scale-90"
            aria-label="Account"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="8"
                r="4"
                stroke={isAccountActive ? '#000000' : '#8E8E8E'}
                strokeWidth={isAccountActive ? 1.7 : 1.3}
              />
              <path
                d="M4 20C4 16.5 7.5 14 12 14C16.5 14 20 16.5 20 20"
                stroke={isAccountActive ? '#000000' : '#8E8E8E'}
                strokeWidth={isAccountActive ? 1.7 : 1.3}
                strokeLinecap="round"
              />
            </svg>
          </button>

          {/* 2. My Orders Icon */}
          <button
            type="button"
            onClick={() => {
              navigateTo('orders');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex flex-col items-center justify-center p-2 cursor-pointer transition-transform active:scale-90"
            aria-label="My Orders"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M2.5 5.5H5.5L7.8 14.5H17.2L19.5 7.5H6"
                stroke={isOrdersActive ? '#000000' : '#8E8E8E'}
                strokeWidth={isOrdersActive ? 1.7 : 1.3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="9"
                cy="18.5"
                r="1.2"
                stroke={isOrdersActive ? '#000000' : '#8E8E8E'}
                strokeWidth={isOrdersActive ? 1.7 : 1.3}
                fill="none"
              />
              <circle
                cx="16.5"
                cy="18.5"
                r="1.2"
                stroke={isOrdersActive ? '#000000' : '#8E8E8E'}
                strokeWidth={isOrdersActive ? 1.7 : 1.3}
                fill="none"
              />
            </svg>
          </button>

          {/* 3. Favourites / Heart Icon */}
          <button
            type="button"
            onClick={() => {
              navigateTo('favourites');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex flex-col items-center justify-center p-2 cursor-pointer transition-transform active:scale-90"
            aria-label="Favourites"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 20.5C11.5 20 4 14.8 4 9C4 6.2 6.2 4 9 4C10.5 4 11.5 4.8 12 5.6C12.5 4.8 13.5 4 15 4C17.8 4 20 6.2 20 9C20 14.8 12.5 20 12 20.5Z"
                stroke={isFavouritesActive ? '#000000' : '#8E8E8E'}
                strokeWidth={isFavouritesActive ? 1.7 : 1.3}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill={isFavouritesActive ? '#000000' : 'none'}
              />
            </svg>
          </button>
        </div>
      ) : (
        /* 5-Icon Navigation Bar for Home, Shop, etc. */
        <div className="w-full h-full px-6 flex items-center justify-between">
        {/* 1. Home Icon (House outline with centered door cutout) */}
        <button
          type="button"
          onClick={() => {
            navigateTo('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex flex-col items-center justify-center p-2 cursor-pointer transition-transform active:scale-90"
          aria-label="Home"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 10.5L12 3.2L21 10.5V20.5H3V10.5Z"
              stroke={isHomeActive ? '#000000' : '#8E8E8E'}
              strokeWidth={isHomeActive ? 1.7 : 1.3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9.5 20.5V15H14.5V20.5"
              stroke={isHomeActive ? '#000000' : '#8E8E8E'}
              strokeWidth={isHomeActive ? 1.7 : 1.3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* 2. Apparel / T-Shirt Icon (Short-sleeved shirt outline) */}
        <button
          type="button"
          onClick={() => {
            navigateTo('shop', 'All');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex flex-col items-center justify-center p-2 cursor-pointer transition-transform active:scale-90"
          aria-label="Shop Catalog"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 4C10 5.4 14 5.4 15 4L19.2 6.5L21.5 10.2L18.8 11.7L17.5 10V20H6.5V10L5.2 11.7L2.5 10.2L4.8 6.5L9 4Z"
              stroke={isShopActive ? '#000000' : '#8E8E8E'}
              strokeWidth={isShopActive ? 1.7 : 1.3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* 3. Search Icon (Round magnifying glass) */}
        <button
          type="button"
          onClick={() => setIsSearchOpen(true)}
          className="flex flex-col items-center justify-center p-2 cursor-pointer transition-transform active:scale-90"
          aria-label="Search"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle
              cx="10.5"
              cy="10.5"
              r="6.5"
              stroke="#8E8E8E"
              strokeWidth="1.3"
            />
            <path
              d="M15.5 15.5L20.5 20.5"
              stroke="#8E8E8E"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* 4. Heart / Favourites Icon */}
        <button
          type="button"
          onClick={() => {
            navigateTo('favourites');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex flex-col items-center justify-center p-2 cursor-pointer transition-transform active:scale-90"
          aria-label="Favourites"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 20.5C11.5 20 4 14.8 4 9C4 6.2 6.2 4 9 4C10.5 4 11.5 4.8 12 5.6C12.5 4.8 13.5 4 15 4C17.8 4 20 6.2 20 9C20 14.8 12.5 20 12 20.5Z"
              stroke={isFavouritesActive ? '#000000' : '#8E8E8E'}
              strokeWidth={isFavouritesActive ? 1.7 : 1.3}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill={isFavouritesActive ? '#000000' : 'none'}
            />
          </svg>
        </button>

        {/* 5. Cart Icon (Wireframe shopping cart with 2 wheels) */}
        <button
          type="button"
          onClick={() => {
            setIsCartOpen(false);
            navigateTo('checkout', 'All', 0);
          }}
          className="relative flex flex-col items-center justify-center p-2 cursor-pointer transition-transform active:scale-90"
          aria-label="Cart"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M2.5 5.5H5.5L7.8 14.5H17.2L19.5 7.5H6"
              stroke={isCartActive ? '#000000' : '#8E8E8E'}
              strokeWidth={isCartActive ? 1.7 : 1.3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="9"
              cy="18.5"
              r="1.2"
              stroke={isCartActive ? '#000000' : '#8E8E8E'}
              strokeWidth={isCartActive ? 1.7 : 1.3}
              fill="none"
            />
            <circle
              cx="16.5"
              cy="18.5"
              r="1.2"
              stroke={isCartActive ? '#000000' : '#8E8E8E'}
              strokeWidth={isCartActive ? 1.7 : 1.3}
              fill="none"
            />
          </svg>
          {cartCount > 0 && (
            <span 
              className="absolute top-1 right-1 bg-black text-white text-[8px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center"
            >
              {cartCount}
            </span>
          )}
        </button>
      </div>
      )}
    </nav>
  );
};

export default BottomNavbar;
