import React, { useState, useEffect } from 'react';
import { Search, User, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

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

  const [isVisible, setIsVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 20) {
        // At the very top
        setIsVisible(true);
        setScrolled(false);
      } else {
        setScrolled(true);
        if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 6) {
          // Scrolling down -> hide navbar
          setIsVisible(false);
        } else if (currentScrollY < lastScrollY && lastScrollY - currentScrollY > 6) {
          // Scrolling up -> show navbar
          setIsVisible(true);
        }
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const isLightHero = currentView === 'home' && !scrolled;
  const textColorClass = isLightHero ? 'text-white' : 'text-[#111111]';
  const strokeColor = isLightHero ? '#ffffff' : '#111111';
  const navBgClass = isLightHero
    ? 'bg-transparent'
    : 'bg-white/95 backdrop-blur-md shadow-xs';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-transform duration-300 ease-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${navBgClass}`}
      style={{ height: '88px', opacity: 1 }}
    >
      {/* Exact Figma Spec: 1440 max-width container, top 36px, left 40px, right 40px */}
      <div 
        className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-[40px] pt-[36px]"
      >
        <div 
          className="w-full max-w-[1360px] mx-auto flex items-center justify-between"
          style={{ height: '16px', opacity: 1 }}
        >
          
          {/* LEFT GROUP: Logo + 64px gap + Navlinks (Exact Figma Spec: width 436px, height 15px, gap 64px) */}
          <div 
            className="flex items-center"
            style={{ width: '436px', height: '15px', gap: '64px', opacity: 1 }}
          >
            {/* Logo / 3 Lines (width 51px, height 10px) */}
            <button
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
                {/* 1st Line: width 51px, 2px border */}
                <line
                  x1="0"
                  y1="1"
                  x2="51"
                  y2="1"
                  stroke={strokeColor}
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                {/* 2nd Line: width 40px, 2px border, top ~5px */}
                <line
                  x1="0"
                  y1="5"
                  x2="40"
                  y2="5"
                  stroke={strokeColor}
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                {/* 3rd Line: width 51px, 2px border, bottom ~9px */}
                <line
                  x1="0"
                  y1="9"
                  x2="51"
                  y2="9"
                  stroke={strokeColor}
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              </svg>
            </button>

            {/* Navlinks (width 321px, height 15px, gap 24px) */}
            <nav
              className="hidden sm:flex items-center gap-[24px] shrink-0"
              style={{
                width: '321px',
                height: '15px',
                opacity: 1
              }}
            >
              <button
                onClick={() => navigateTo('home')}
                className={`cursor-pointer transition-opacity hover:opacity-75 ${textColorClass} ${
                  currentView === 'home' ? 'font-medium' : 'font-normal'
                }`}
                style={{
                  width: '34px',
                  height: '15px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '12px',
                  fontWeight: 400,
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  textAlign: 'left'
                }}
              >
                Home
              </button>
              <button
                onClick={() => navigateTo('shop', 'All')}
                className={`cursor-pointer transition-opacity hover:opacity-75 ${textColorClass} ${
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
                onClick={() => navigateTo('shop', 'Bestsellers')}
                className={`cursor-pointer transition-opacity hover:opacity-75 ${textColorClass} ${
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
                onClick={() => navigateTo('about')}
                className={`cursor-pointer transition-opacity hover:opacity-75 ${textColorClass}`}
                style={{
                  height: '15px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '12px',
                  fontWeight: 400,
                  lineHeight: '100%',
                  letterSpacing: '0%'
                }}
              >
                About Us
              </button>
              <button
                onClick={() => navigateTo('contact')}
                className={`cursor-pointer transition-opacity hover:opacity-75 ${textColorClass}`}
                style={{
                  height: '15px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '12px',
                  fontWeight: 400,
                  lineHeight: '100%',
                  letterSpacing: '0%'
                }}
              >
                Contact
              </button>
            </nav>
          </div>

          {/* RIGHT: Action Icons (Exact Figma Spec: width 96px, height 16px, icon size 16x16, gap 24px) */}
          <div
            className="flex items-center justify-end gap-[24px]"
            style={{ width: '96px', height: '16px', opacity: 1 }}
          >
            {/* Search Icon (16x16) */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className={`cursor-pointer transition-transform hover:scale-110 focus:outline-none flex items-center justify-center ${textColorClass}`}
              style={{ width: '16px', height: '16px' }}
              aria-label="Search"
              title="Search"
            >
              <Search style={{ width: '16px', height: '16px' }} strokeWidth={1.8} />
            </button>

            {/* User Icon (16x16) */}
            <button
              onClick={() => navigateTo(currentUser ? 'account' : 'login')}
              className={`cursor-pointer transition-transform hover:scale-110 focus:outline-none flex items-center justify-center ${textColorClass}`}
              style={{ width: '16px', height: '16px' }}
              aria-label="Account"
              title="Account"
            >
              <User style={{ width: '16px', height: '16px' }} strokeWidth={1.8} />
            </button>

            {/* Shopping Cart Icon (16x16) - opens checkout page Information section directly */}
            <button
              onClick={() => {
                setIsCartOpen(false);
                navigateTo('checkout', 'All', 0);
              }}
              className={`relative cursor-pointer transition-transform hover:scale-110 focus:outline-none flex items-center justify-center ${textColorClass}`}
              style={{ width: '16px', height: '16px' }}
              aria-label={`Cart (${cartCount})`}
              title="Cart"
            >
              <ShoppingCart style={{ width: '16px', height: '16px' }} strokeWidth={1.8} />
              {cartCount > 0 && (
                <span
                  className="absolute -top-2 -right-2.5 bg-white text-black text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center shadow-xs"
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;

