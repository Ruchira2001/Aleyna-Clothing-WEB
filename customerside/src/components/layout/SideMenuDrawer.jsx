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
    currentUser,
    logout
  } = useCart();
  const [isClothingOpen, setIsClothingOpen] = useState(true);

  if (!isMenuOpen) return null;

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (md: and above - exact 583px Figma desktop drawer)         */}
      {/* ========================================================================= */}
      <div className="hidden md:flex fixed inset-0 z-50">
        {/* Backdrop with top-right icons */}
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity flex justify-end p-8"
          onClick={() => setIsMenuOpen(false)}
        >
          {/* Top-Right Navbar Icons on the overlay */}
          <div 
            className="flex items-center gap-6 text-white h-10 pr-2 pointer-events-auto"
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
            {/* Header Row: MENU + Close Button */}
            <div 
              className="w-full flex items-center justify-between"
              style={{
                height: '39px',
                marginBottom: '40px'
              }}
            >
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

              <button
                onClick={() => setIsMenuOpen(false)}
                className="cursor-pointer text-[#000000] hover:opacity-60 transition-opacity flex items-center justify-center p-0 bg-transparent border-none"
                style={{ width: '20px', height: '20px' }}
                aria-label="Close menu"
              >
                <X style={{ width: '20px', height: '20px' }} strokeWidth={1.2} />
              </button>
            </div>

            {/* Navigation Items */}
            <div 
              className="w-full flex flex-col"
              style={{ width: '100%', maxWidth: '503px' }}
            >
              {/* Clothing Accordion Row */}
              <div className="w-full">
                <button
                  onClick={() => setIsClothingOpen(!isClothingOpen)}
                  className="w-full flex items-center justify-between text-left cursor-pointer p-0 bg-transparent border-none"
                  style={{ height: '19px' }}
                >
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

                {/* Sub-items */}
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

              {/* Direct Links with divider lines */}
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

          {/* Desktop Profile Section */}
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

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md) - Exact Figma Mobile Menu: 353px width, top 60px     */}
      {/* Matches user screenshot & specs: 16px MENU, 16px X, 12px sub-items, etc.  */}
      {/* ========================================================================= */}
      <div className="block md:hidden fixed inset-0 z-50 bg-white w-full h-full overflow-y-auto select-none animate-in slide-in-from-left duration-300">
        <div 
          className="w-full max-w-[393px] mx-auto min-h-full flex flex-col justify-between"
          style={{
            paddingTop: '60px',
            paddingLeft: '20px',
            paddingRight: '20px',
            paddingBottom: '20px'
          }}
        >
          {/* Main Content Area (width: 353px, gap: 32px) */}
          <div className="w-full flex flex-col" style={{ gap: '32px' }}>
            
            {/* Header Row: MENU + Close Button */}
            <div className="w-full flex items-center justify-between" style={{ height: '19px' }}>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '100%',
                  letterSpacing: '-2%',
                  color: '#000000'
                }}
              >
                MENU
              </span>

              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="cursor-pointer text-[#000000] hover:opacity-60 transition-opacity p-0 bg-transparent border-none flex items-center justify-center"
                style={{ width: '16px', height: '16px' }}
                aria-label="Close menu"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M12 4L4 12" stroke="#000000" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M4 4L12 12" stroke="#000000" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Clothing Collapsible Section */}
            <div className="w-full flex flex-col">
              <button
                type="button"
                onClick={() => setIsClothingOpen(!isClothingOpen)}
                className="w-full flex items-center justify-between text-left cursor-pointer p-0 bg-transparent border-none"
                style={{ height: '19px' }}
              >
                <span
                  style={{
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

                <span 
                  className="flex items-center justify-center text-[#000000]"
                  style={{ width: '16px', height: '16px' }}
                >
                  {isClothingOpen ? (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <line x1="2" y1="8" x2="14" y2="8" stroke="#000000" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <line x1="2" y1="8" x2="14" y2="8" stroke="#000000" strokeWidth="1.2" strokeLinecap="round" />
                      <line x1="8" y1="2" x2="8" y2="14" stroke="#000000" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  )}
                </span>
              </button>

              {/* Sub-items List (12px, Inter 300 Light, #565656) */}
              {isClothingOpen && (
                <div 
                  className="flex flex-col space-y-[14px]"
                  style={{ marginTop: '16px' }}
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
                      type="button"
                      onClick={() => {
                        navigateTo('shop', subItem.category);
                        setIsMenuOpen(false);
                      }}
                      className="cursor-pointer text-left hover:text-black transition-colors block p-0 bg-transparent border-none"
                      style={{
                        height: '15px',
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 300,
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

            {/* Direct Links (Bestsellers, About Us, FAQ's, Contact Us) */}
            <div className="w-full flex flex-col space-y-[24px]">
              {/* Bestsellers */}
              <div className="w-full pb-[12px] border-b border-[#F0F0F0]">
                <button
                  type="button"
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
              <div className="w-full pb-[12px] border-b border-[#F0F0F0]">
                <button
                  type="button"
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
              <div className="w-full pb-[12px] border-b border-[#F0F0F0]">
                <button
                  type="button"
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
              <div className="w-full pb-[12px] border-b border-[#F0F0F0]">
                <button
                  type="button"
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

          {/* Bottom Area: Profile Row & Home Indicator */}
          <div className="w-full pt-10 flex flex-col">
            <div className="w-full flex items-center justify-between pb-6">
              {/* Left: Avatar + Name Stack */}
              <div 
                onClick={() => {
                  setIsMenuOpen(false);
                  navigateTo(currentUser ? 'account' : 'login');
                }}
                className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
              >
                <div className="w-[50px] h-[50px] rounded-full overflow-hidden shrink-0 border border-neutral-200">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
                    alt={currentUser?.firstName || 'S.Perera'}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span 
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      color: '#000000'
                    }}
                  >
                    {currentUser?.firstName 
                      ? `${currentUser.firstName} ${currentUser.lastName || ''}`.trim() 
                      : 'S.Perera'}
                  </span>
                  <span 
                    className="mt-1"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      fontSize: '12px',
                      lineHeight: '100%',
                      color: '#8E8E8E'
                    }}
                  >
                    Level 01
                  </span>
                </div>
              </div>

              {/* Right: Exit / Logout icon */}
              <button
                type="button"
                onClick={() => {
                  if (currentUser) {
                    logout();
                  }
                  setIsMenuOpen(false);
                  navigateTo('login');
                }}
                className="cursor-pointer text-[#000000] hover:opacity-60 transition-opacity p-2 flex items-center justify-center"
                aria-label="Logout"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </button>
            </div>

            {/* Centered iOS Home Indicator Bar */}
            <div className="w-full flex justify-center pb-2 pt-1">
              <div 
                className="rounded-full bg-black"
                style={{ width: '134px', height: '5px' }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SideMenuDrawer;
