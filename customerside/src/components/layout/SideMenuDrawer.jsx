import React, { useState } from 'react';
import { X, Minus, Plus, Search, User, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const SideMenuDrawer = () => {
  const { 
    isMenuOpen, 
    setIsMenuOpen, 
    navigateTo, 
    cartCount, 
    setIsCartOpen, 
    setIsSearchOpen,
    currentUser
  } = useCart();
  const [isClothingOpen, setIsClothingOpen] = useState(true);

  if (!isMenuOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop with top-right icons matching Image 5 */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity flex justify-end p-8"
        onClick={() => setIsMenuOpen(false)}
      >
        {/* Top-Right Navbar Icons on the overlay */}
        <div 
          className="hidden md:flex items-center gap-6 text-white h-10 pr-2 pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            onClick={() => { setIsMenuOpen(false); setIsSearchOpen(true); }}
            className="cursor-pointer hover:opacity-75 transition-opacity"
            aria-label="Search"
          >
            <Search className="w-4 h-4" strokeWidth={1.8} />
          </button>
          <button 
            onClick={() => {
              setIsMenuOpen(false);
              navigateTo(currentUser ? 'account' : 'login');
            }}
            className="cursor-pointer hover:opacity-75 transition-opacity"
            aria-label="Account"
          >
            <User className="w-4 h-4" strokeWidth={1.8} />
          </button>
          <button 
            onClick={() => {
              setIsMenuOpen(false);
              setIsCartOpen(false);
              navigateTo('checkout', 'All', 0);
            }}
            className="cursor-pointer hover:opacity-75 transition-opacity relative"
            aria-label="Cart"
          >
            <ShoppingCart className="w-4 h-4" strokeWidth={1.8} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-black text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Card Drawer Panel (width: 583px, height: 100%, background: #FFFFFF) */}
      <aside 
        className="relative w-full bg-[#FFFFFF] h-full shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-left duration-300 select-none overflow-y-auto"
        style={{
          width: '583px',
          maxWidth: '100%',
          padding: '40px'
        }}
      >
        {/* Main Content Area */}
        <div className="w-full">
          {/* Header Row: MENU + Close Button (width: 503px) */}
          <div 
            className="w-full flex items-center justify-between"
            style={{
              height: '39px',
              marginBottom: '40px'
            }}
          >
            {/* MENU Title (width: 96px, height: 39px, Inter 32px 400, letter-spacing -2%) */}
            <h2 
              style={{
                width: '96px',
                height: '39px',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: '32px',
                lineHeight: '100%',
                letterSpacing: '-0.02em',
                color: '#000000',
                margin: 0
              }}
            >
              MENU
            </h2>

            {/* Close Button (width: 20px, height: 20px) */}
            <button
              onClick={() => setIsMenuOpen(false)}
              className="cursor-pointer text-[#000000] hover:opacity-60 transition-opacity flex items-center justify-center p-0 bg-transparent border-none"
              style={{ width: '20px', height: '20px' }}
              aria-label="Close menu"
            >
              <X style={{ width: '20px', height: '20px' }} strokeWidth={1.2} />
            </button>
          </div>

          {/* Navigation Items (width: 503px) */}
          <div 
            className="w-full flex flex-col"
            style={{ width: '100%', maxWidth: '503px' }}
          >
            {/* Clothing Accordion Row */}
            <div className="w-full">
              <button
                onClick={() => setIsClothingOpen(!isClothingOpen)}
                className="w-full flex items-center justify-between text-left cursor-pointer p-0 bg-transparent border-none"
                style={{
                  height: '19px'
                }}
              >
                {/* Clothing Title (width: 64px, height: 19px, Inter 16px 400) */}
                <span
                  style={{
                    width: '64px',
                    height: '19px',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    color: '#000000'
                  }}
                >
                  Clothing
                </span>

                {/* Minus / Plus Icon (width: 16px, height: 16px) */}
                <span 
                  className="flex items-center justify-center text-[#000000]"
                  style={{ width: '16px', height: '16px' }}
                >
                  {isClothingOpen ? (
                    <Minus style={{ width: '16px', height: '16px' }} strokeWidth={1.5} />
                  ) : (
                    <Plus style={{ width: '16px', height: '16px' }} strokeWidth={1.5} />
                  )}
                </span>
              </button>

              {/* Sub-items (top: 16px, font: Inter 12px 400, color: #565656) */}
              {isClothingOpen && (
                <div 
                  className="flex flex-col space-y-[12px]"
                  style={{
                    marginTop: '16px',
                    marginBottom: '28px'
                  }}
                >
                  {[
                    { label: 'View All', category: 'All' },
                    { label: 'Dresses', category: 'DRESSES' },
                    { label: 'Mini Dresses', category: 'MINI DRESSES' },
                    { label: 'Pants', category: 'PANTS' },
                    { label: 'Shorts', category: 'All' },
                    { label: 'Skirts', category: 'SKIRTS' },
                    { label: 'Tops', category: 'TOPS' }
                  ].map((subItem) => (
                    <button
                      key={subItem.label}
                      onClick={() => {
                        navigateTo('shop', subItem.category);
                        setIsMenuOpen(false);
                      }}
                      className="cursor-pointer text-left hover:text-black transition-colors block p-0 bg-transparent border-none"
                      style={{
                        height: '15px',
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 400,
                        fontSize: '12px',
                        lineHeight: '100%',
                        letterSpacing: '0%',
                        color: '#565656'
                      }}
                    >
                      {subItem.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Direct Links with 28px gap & divider lines */}
            <div 
              className="w-full flex flex-col"
              style={{
                gap: '28px',
                marginTop: isClothingOpen ? '0px' : '28px'
              }}
            >
              {/* Bestsellers */}
              <div 
                className="w-full pb-[12px]"
                style={{ borderBottom: '0.5px solid #EBEBEB' }}
              >
                <button
                  onClick={() => {
                    navigateTo('shop', 'Bestsellers');
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left cursor-pointer hover:opacity-75 transition-opacity p-0 bg-transparent border-none block"
                  style={{
                    height: '19px',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    color: '#000000'
                  }}
                >
                  Bestsellers
                </button>
              </div>

              {/* About Us */}
              <div 
                className="w-full pb-[12px]"
                style={{ borderBottom: '0.5px solid #EBEBEB' }}
              >
                <button
                  onClick={() => {
                    navigateTo('about');
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left cursor-pointer hover:opacity-75 transition-opacity p-0 bg-transparent border-none block"
                  style={{
                    height: '19px',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    color: '#000000'
                  }}
                >
                  About Us
                </button>
              </div>

              {/* FAQ's */}
              <div 
                className="w-full pb-[12px]"
                style={{ borderBottom: '0.5px solid #EBEBEB' }}
              >
                <button
                  onClick={() => {
                    navigateTo('faq');
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left cursor-pointer hover:opacity-75 transition-opacity p-0 bg-transparent border-none block"
                  style={{
                    height: '19px',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    color: '#000000'
                  }}
                >
                  FAQ's
                </button>
              </div>

              {/* Contact Us */}
              <div 
                className="w-full pb-[12px]"
                style={{ borderBottom: '0.5px solid #EBEBEB' }}
              >
                <button
                  onClick={() => {
                    navigateTo('contact');
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left cursor-pointer hover:opacity-75 transition-opacity p-0 bg-transparent border-none block"
                  style={{
                    height: '19px',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    color: '#000000'
                  }}
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Section (width: 136px, height: 56px, left: 40px, bottom: 40px) */}
        <div 
          onClick={() => {
            setIsMenuOpen(false);
            navigateTo(currentUser ? 'account' : 'login');
          }}
          className="flex items-center pt-8 mt-12 cursor-pointer hover:opacity-80 transition-opacity"
          style={{
            width: '136px',
            height: '56px',
            gap: '12px'
          }}
        >
          {/* Avatar Profile (56x56) */}
          <div 
            className="rounded-full overflow-hidden shrink-0"
            style={{
              width: '56px',
              height: '56px'
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
              alt={currentUser ? `${currentUser.firstName || 'User'}` : 'Guest'}
              className="w-full h-full object-cover"
              style={{ width: '56px', height: '56px' }}
            />
          </div>

          {/* Text Stack */}
          <div className="flex flex-col justify-center shrink-0">
            <p 
              className="m-0"
              style={{
                width: '64px',
                height: '19px',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0%',
                color: '#000000'
              }}
            >
              {currentUser ? (currentUser.firstName || 'User') : 'Log In'}
            </p>
            <p 
              className="m-0 mt-1"
              style={{
                width: '64px',
                height: '15px',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: '12px',
                lineHeight: '100%',
                letterSpacing: '0%',
                color: '#969696'
              }}
            >
              {currentUser ? 'My Account' : 'Welcome'}
            </p>
          </div>
        </div>

      </aside>
    </div>
  );
};

export default SideMenuDrawer;
