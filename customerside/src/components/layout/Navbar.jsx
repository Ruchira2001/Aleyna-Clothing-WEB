import React, { useState, useEffect, useRef } from 'react';
import { Search, User, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import logoDark from '../../assets/Aleyna-dark.png';

export const Navbar = () => {
  const {
    cartCount,
    setIsCartOpen,
    setIsSearchOpen,
    setIsMenuOpen,
    navigateTo,
    currentView,
    activeCategory,
    currentUser
  } = useCart();

  const [scrollY, setScrollY] = useState(0);
  const [isDesktopVisible, setIsDesktopVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);

      if (currentScrollY <= 50) {
        setIsDesktopVisible(true);
      } else if (currentScrollY > lastScrollY.current + 6) {
        setIsDesktopVisible(false);
      } else if (currentScrollY < lastScrollY.current - 6) {
        setIsDesktopVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Desktop header styles
  const isDesktopHomeTop = currentView === 'home' && scrollY <= 20;
  const isDesktopLightHero = currentView === 'home' && scrollY <= 20;
  const desktopTextColorClass = isDesktopLightHero ? 'text-white' : 'text-[#111111]';
  const desktopStrokeColor = isDesktopLightHero ? '#ffffff' : '#111111';
  const desktopNavBgClass = isDesktopLightHero
    ? 'bg-transparent'
    : 'bg-white/95 backdrop-blur-md shadow-xs';

  // Mobile Top Navbar logic:
  // On Home page: do not show in the hero section (scrollY <= 80px).
  // Show as soon as user scrolls towards/into the best seller section (scrollY > 80px).
  // On pages with custom mobile headers (login, register, account, orders, favourites): do not show mobile navbar.
  // On all other pages: always show.
  const isCustomHeaderView = ['login', 'register', 'account', 'orders', 'favourites'].includes(currentView);
  const showMobileNavbar = !isCustomHeaderView && (currentView !== 'home' || scrollY > 80);

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (md: and above - exact 1440px Figma specs unchanged)       */}
      {/* ========================================================================= */}
      <header
        className={`hidden md:block fixed top-0 left-0 right-0 z-40 transition-transform duration-300 ease-out ${
          isDesktopVisible ? 'translate-y-0' : '-translate-y-full'
        } ${desktopNavBgClass}`}
        style={{ height: '88px', opacity: 1 }}
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-[40px] pt-[36px]">
          <div 
            className="w-full max-w-[1360px] mx-auto flex items-center justify-between"
            style={{ height: '16px', opacity: 1 }}
          >
            {/* LEFT GROUP: 3 Lines Menu + 64px gap + Navlinks */}
            <div 
              className="flex items-center"
              style={{ width: '436px', height: '15px', gap: '64px', opacity: 1 }}
            >
              <button
                type="button"
                onClick={() => setIsMenuOpen(true)}
                className="cursor-pointer focus:outline-none flex flex-col justify-between group transition-transform hover:scale-105 shrink-0"
                style={{ width: '51px', height: '10px' }}
                aria-label="Toggle Navigation Menu"
                title="Menu"
              >
                <svg
                  width="51"
                  height="10"
                  viewBox="0 0 51 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[51px] h-[10px]"
                >
                  <line x1="0" y1="1" x2="51" y2="1" stroke={desktopStrokeColor} strokeWidth="2" strokeLinecap="square" />
                  <line x1="0" y1="5" x2="40" y2="5" stroke={desktopStrokeColor} strokeWidth="2" strokeLinecap="square" />
                  <line x1="0" y1="9" x2="51" y2="9" stroke={desktopStrokeColor} strokeWidth="2" strokeLinecap="square" />
                </svg>
              </button>

              <nav
                className="flex items-center gap-[24px] shrink-0"
                style={{ width: '321px', height: '15px', opacity: 1 }}
              >
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className={`cursor-pointer transition-opacity hover:opacity-75 ${desktopTextColorClass} ${
                    currentView === 'home' ? 'font-medium' : 'font-normal'
                  }`}
                  style={{
                    width: '34px',
                    height: '15px',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '12px',
                    lineHeight: '100%',
                    letterSpacing: '0%'
                  }}
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('shop', 'All')}
                  className={`cursor-pointer transition-opacity hover:opacity-75 ${desktopTextColorClass} ${
                    currentView === 'shop' && activeCategory !== 'Bestsellers' ? 'font-medium' : 'font-normal'
                  }`}
                  style={{
                    height: '15px',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '12px',
                    lineHeight: '100%',
                    letterSpacing: '0%'
                  }}
                >
                  Shop
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('shop', 'Bestsellers')}
                  className={`cursor-pointer transition-opacity hover:opacity-75 ${desktopTextColorClass} ${
                    currentView === 'shop' && activeCategory === 'Bestsellers' ? 'font-medium' : 'font-normal'
                  }`}
                  style={{
                    height: '15px',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '12px',
                    lineHeight: '100%',
                    letterSpacing: '0%'
                  }}
                >
                  Bestsellers
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('about')}
                  className={`cursor-pointer transition-opacity hover:opacity-75 ${desktopTextColorClass}`}
                  style={{
                    height: '15px',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '12px',
                    lineHeight: '100%',
                    letterSpacing: '0%'
                  }}
                >
                  About Us
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className={`cursor-pointer transition-opacity hover:opacity-75 ${desktopTextColorClass}`}
                  style={{
                    height: '15px',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '12px',
                    lineHeight: '100%',
                    letterSpacing: '0%'
                  }}
                >
                  Contact
                </button>
              </nav>
            </div>

            {/* RIGHT GROUP: Search, User, Cart */}
            <div
              className="flex items-center justify-end gap-[24px]"
              style={{ width: '96px', height: '16px', opacity: 1 }}
            >
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className={`cursor-pointer transition-transform hover:scale-110 focus:outline-none flex items-center justify-center ${desktopTextColorClass}`}
                style={{ width: '16px', height: '16px' }}
                aria-label="Search"
              >
                <Search style={{ width: '16px', height: '16px' }} strokeWidth={1.8} />
              </button>

              <button
                type="button"
                onClick={() => navigateTo(currentUser ? 'account' : 'login')}
                className={`cursor-pointer transition-transform hover:scale-110 focus:outline-none flex items-center justify-center ${desktopTextColorClass}`}
                style={{ width: '16px', height: '16px' }}
                aria-label="Account"
              >
                <User style={{ width: '16px', height: '16px' }} strokeWidth={1.8} />
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('checkout', 'All', 0);
                }}
                className={`relative cursor-pointer transition-transform hover:scale-110 focus:outline-none flex items-center justify-center ${desktopTextColorClass}`}
                style={{ width: '16px', height: '16px' }}
                aria-label={`Cart (${cartCount})`}
              >
                <ShoppingCart style={{ width: '16px', height: '16px' }} strokeWidth={1.8} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2.5 bg-white text-black text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center shadow-xs">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md) - Clean White Top Header                            */}
      {/* Hidden in Hero section; Shown from Bestsellers downwards (scrollY > 80px) */}
      {/* Matches user screenshot: 3 lines (left), Aleyna logo (center), User (right)*/}
      {/* ========================================================================= */}
      <header
        className={`block md:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-[#F0F0F0] shadow-xs transition-all duration-300 ease-out ${
          showMobileNavbar
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
        style={{ height: '56px' }}
      >
        <div className="w-full h-full px-5 flex items-center justify-between">
          {/* Left: 3 lines hamburger menu */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className="cursor-pointer focus:outline-none p-1.5 -ml-1 text-black active:opacity-60 flex items-center justify-center"
            aria-label="Toggle Navigation Menu"
          >
            <svg width="25" height="10" viewBox="0 0 25 10" fill="none">
              <line x1="0" y1="1" x2="25" y2="1" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="0" y1="5.5" x2="19" y2="5.5" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="0" y1="10" x2="25" y2="10" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>

          {/* Center: Aleyna Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              navigateTo('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer focus:outline-none flex items-center justify-center active:opacity-80"
            aria-label="Aleyna Home"
          >
            <img
              src={logoDark}
              alt="Aleyna"
              className="h-[22px] w-auto object-contain"
            />
          </button>

          {/* Right: Cart icon on checkout (matching ss 1), or User icon on other pages */}
          {currentView === 'checkout' ? (
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="cursor-pointer focus:outline-none p-1.5 -mr-1 text-black active:opacity-60 flex items-center justify-center relative"
              aria-label="Shopping Cart"
            >
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="#000000" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[8px] rounded-full w-3.5 h-3.5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigateTo(currentUser ? 'account' : 'login')}
              className="cursor-pointer focus:outline-none p-1.5 -mr-1 text-black active:opacity-60 flex items-center justify-center"
              aria-label="User Account"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="7" r="4" stroke="#000000" strokeWidth="1.4" />
                <path
                  d="M5.5 21C5.5 17.5 8.5 15 12 15C15.5 15 18.5 17.5 18.5 21"
                  stroke="#000000"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          )}
        </div>
      </header>
    </>
  );
};

export default Navbar;
