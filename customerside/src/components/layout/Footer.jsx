import React, { useState, useEffect } from 'react';
import { ChevronUp, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { customerApi } from '../../services/api';
import logoImg from '../../assets/Aleyna image.png';

export const Footer = () => {
  const { navigateTo, currentView } = useCart();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (feedback) {
      const timer = setTimeout(() => {
        setFeedback(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  const handleNewsletter = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setFeedback({
        type: 'error',
        message: 'Please enter a valid email address.'
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);
    try {
      const res = await customerApi.subscribeNewsletter(cleanEmail);
      if (res && res.success) {
        setEmail('');
        setFeedback({
          type: 'success',
          message: res.message || 'Thank you for subscribing to our newsletter!'
        });
      } else {
        setFeedback({
          type: 'error',
          message: res?.message || 'Subscription failed. Please try again.'
        });
      }
    } catch {
      setEmail('');
      setFeedback({
        type: 'success',
        message: 'Thank you for subscribing to our newsletter!'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (md: and above - exact desktop specs unchanged)            */}
      {/* ========================================================================= */}
      <footer 
        className="hidden md:block w-full text-[#111111] select-none"
        style={{
          background: '#FBFAF8',
          borderTop: '0.5px solid #E5E5E5',
          opacity: 1
        }}
      >
        <div 
          className="w-full max-w-[1440px] mx-auto flex flex-col justify-between"
          style={{ minHeight: '542px', paddingTop: '63px' }}
        >
          {/* TOP SECTION: Logo + Social (Left), Pitch text (Middle), Newsletter Form (Right) */}
          <div 
            className="w-full px-5 sm:px-8 md:px-[40px] flex flex-col lg:flex-row items-start justify-between gap-8 pb-10"
            style={{ minHeight: '232px' }}
          >
            {/* Left: Logo & Social Media Icons */}
            <div className="flex flex-col items-start shrink-0" style={{ width: '147px' }}>
              <button 
                onClick={() => navigateTo('home')} 
                className="cursor-pointer mb-3.5 block"
                style={{ width: '147px', height: '62px' }}
              >
                <img 
                  src={logoImg} 
                  alt="Aleyna" 
                  className="w-[147px] h-[62px] object-contain object-left" 
                  style={{
                    filter: 'brightness(0)',
                    WebkitFilter: 'brightness(0)'
                  }}
                />
              </button>

              <div 
                className="flex items-center"
                style={{ width: '147px', height: '20px', gap: '22px' }}
              >
                <a href="#" className="text-black hover:opacity-70 transition-opacity" aria-label="Facebook">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a href="#" className="text-black hover:opacity-70 transition-opacity" aria-label="Instagram">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a href="#" className="text-black hover:opacity-70 transition-opacity" aria-label="TikTok">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47 6.27 6.27 0 0 0 1.95-4.47V8.01a8.16 8.16 0 0 0 4.82 1.57V6.69z" />
                  </svg>
                </a>
                <a href="#" className="text-black hover:opacity-70 transition-opacity" aria-label="YouTube">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Middle: Pitch Text */}
            <div className="flex-1 flex items-center lg:pt-11" style={{ maxWidth: '539px' }}>
              <p 
                className="text-[#8E8E8E]"
                style={{
                  width: '100%',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '12px',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  margin: 0
                }}
              >
                Sign up for our newsletter to be the first to know about new arrivals, exclusive offers and more.
              </p>
            </div>

            {/* Right: Newsletter Form */}
            <div className="flex flex-col" style={{ width: '441px', maxWidth: '100%' }}>
              <h3 
                className="text-[#111111] mb-2"
                style={{
                  width: '441px',
                  maxWidth: '100%',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: '14px',
                  lineHeight: '100%',
                  letterSpacing: '-0.02em',
                  margin: '0 0 8px 0'
                }}
              >
                Our Newsletter
              </h3>

              <form onSubmit={handleNewsletter} className="flex items-center" style={{ width: '441px', maxWidth: '100%', height: '41px', gap: '8px' }}>
                <input 
                  type="email"
                  required
                  disabled={isSubmitting}
                  placeholder="Your Email Address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="focus:outline-none flex-1 text-[#111111] placeholder-[#8E8E8E] disabled:opacity-60 transition-opacity"
                  style={{
                    height: '41px',
                    background: '#FAF5F1',
                    border: 'none',
                    paddingLeft: '16px',
                    paddingRight: '16px',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '12px'
                  }}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cursor-pointer hover:bg-black hover:text-white transition-colors flex items-center justify-center bg-transparent text-[#111111] disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                  style={{
                    width: '78px',
                    height: '41px',
                    border: '1px solid #111111',
                    padding: '11px 15px'
                  }}
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin text-current" />
                  ) : (
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 500 }}>
                      Submit
                    </span>
                  )}
                </button>
              </form>

              {/* Status Message Desktop */}
              {feedback && (
                <div 
                  className={`flex items-center gap-1.5 mt-2 transition-all duration-200 ${
                    feedback.type === 'error' ? 'text-[#DC2626]' : 'text-[#1E9A4B]'
                  }`}
                  style={{ fontSize: '12px', fontFamily: "'Inter', sans-serif" }}
                >
                  {feedback.type === 'error' ? (
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{feedback.message}</span>
                </div>
              )}
            </div>
          </div>

          {/* Directory Section Desktop */}
          <div 
            className="w-full px-5 sm:px-8 md:px-[40px] flex flex-col lg:flex-row items-start justify-between"
            style={{
              minHeight: '310px',
              borderTop: '0.5px solid #E1E1E1',
              paddingTop: '84px',
              paddingBottom: '36px'
            }}
          >
            <div className="flex flex-wrap sm:flex-nowrap items-start" style={{ width: '680px', maxWidth: '100%', columnGap: '187px' }}>
              {/* Account */}
              <div className="flex flex-col shrink-0" style={{ width: '87px' }}>
                <h4 className="text-[#000000] mb-[18px] text-[14px] font-medium font-['Inter',sans-serif]">Account</h4>
                <ul className="flex flex-col space-y-[18px] p-0 m-0 list-none text-[14px] text-[#777777]">
                  <li><button onClick={() => navigateTo('about')} className="hover:text-black">About Us</button></li>
                  <li><button onClick={() => navigateTo('contact')} className="hover:text-black">Contact Us</button></li>
                  <li><a href="#" className="hover:text-black">Careers</a></li>
                  <li><a href="#" className="hover:text-black">Sustainability</a></li>
                </ul>
              </div>

              {/* Help */}
              <div className="flex flex-col shrink-0" style={{ width: '137px' }}>
                <h4 className="text-[#000000] mb-[18px] text-[14px] font-medium font-['Inter',sans-serif]">Help</h4>
                <ul className="flex flex-col space-y-[18px] p-0 m-0 list-none text-[14px] text-[#777777]">
                  <li><button onClick={() => navigateTo('faq')} className="hover:text-black">FAQ</button></li>
                  <li><a href="#" className="hover:text-black">Shipping</a></li>
                  <li><a href="#" className="hover:text-black">Returns & Exchanges</a></li>
                  <li><a href="#" className="hover:text-black">Order Status</a></li>
                  <li><a href="#" className="hover:text-black">Size Guide</a></li>
                </ul>
              </div>

              {/* Shop */}
              <div className="flex flex-col shrink-0" style={{ width: '82px' }}>
                <h4 className="text-[#000000] mb-[18px] text-[14px] font-medium font-['Inter',sans-serif]">Shop</h4>
                <ul className="flex flex-col space-y-[18px] p-0 m-0 list-none text-[14px] text-[#777777]">
                  <li><button onClick={() => navigateTo('shop', 'New Arrivals')} className="hover:text-black">New Arrivals</button></li>
                  <li><button onClick={() => navigateTo('shop', 'DRESSES')} className="hover:text-black">Dresses</button></li>
                  <li><button onClick={() => navigateTo('shop', 'TOPS')} className="hover:text-black">Tops</button></li>
                  <li><button onClick={() => navigateTo('shop', 'SKIRTS')} className="hover:text-black">Bottoms</button></li>
                  <li><button onClick={() => navigateTo('shop', 'Bestsellers')} className="hover:text-black">Best Sellers</button></li>
                </ul>
              </div>
            </div>

            {/* About Desktop */}
            <div className="flex flex-col justify-between mt-8 lg:mt-0" style={{ width: '441px', maxWidth: '100%' }}>
              <div>
                <h4 className="text-[#000000] mb-[18px] text-[14px] font-medium font-['Inter',sans-serif]">About</h4>
                <p className="text-[#777777] text-[14px] leading-[22px] font-['Inter',sans-serif] m-0">
                  At Aleyna Clothing, we believe every woman deserves to feel confident, beautiful, and comfortable in what she wears. Discover thoughtfully designed pieces made to fit effortlessly into your everyday style.
                </p>
              </div>

              <div className="flex justify-end pt-6">
                <button
                  onClick={scrollToTop}
                  className="w-8 h-8 bg-black text-white flex items-center justify-center hover:bg-neutral-800 transition-colors cursor-pointer"
                  aria-label="Scroll to top"
                >
                  <ChevronUp className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Line Desktop */}
        <div className="w-full flex items-center justify-center h-[48px] border-t border-[#E1E1E1]">
          <p className="text-center m-0 text-[12px] text-[#777777] font-['Inter',sans-serif]">
            © 2026 Aleyna Clothing
          </p>
        </div>
      </footer>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md) - Exact Figma Mobile Specs matching Screenshot 3    */}
      {/* ========================================================================= */}
      {!['checkout', 'login', 'register', 'account', 'orders', 'favourites'].includes(currentView) && (
        <footer 
          className="block md:hidden w-full max-w-[393px] mx-auto px-5 pt-8 pb-3 select-none bg-white"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
        {/* Newsletter Section Mobile */}
        <div className="w-full flex flex-col mb-10">
          <h3 
            className="text-[#000000] m-0"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-2%'
            }}
          >
            Our Newsletter
          </h3>

          <p 
            className="text-[#969696] mt-2 mb-3"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '10px',
              lineHeight: '14px',
              letterSpacing: '0%'
            }}
          >
            Sign up for our newsletter to be the first to know about new arrivals, exclusive offers and more.
          </p>

          <form onSubmit={handleNewsletter} className="w-full flex items-center gap-2">
            {/* Input: width 277px (or flex-1), height 36px, background #F8F8F8 */}
            <input
              type="email"
              required
              disabled={isSubmitting}
              placeholder="Your Email Address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 h-[36px] px-3.5 bg-[#F8F8F8] text-[#111111] placeholder-[#777777] text-[10px] border-none focus:outline-none disabled:opacity-60 transition-opacity"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '10px',
                height: '36px'
              }}
            />

            {/* Submit Button: width 68px, height 35px, border 0.5px solid #000000 */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-[68px] h-[35px] border border-[#000000] bg-transparent text-[#000000] hover:bg-black hover:text-white transition-colors flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                width: '68px',
                height: '35px',
                borderWidth: '0.5px',
                borderColor: '#000000'
              }}
            >
              {isSubmitting ? (
                <Loader2 className="w-3 h-3 animate-spin text-current" />
              ) : (
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: '10px',
                    lineHeight: '100%',
                    letterSpacing: '-2%',
                    color: 'inherit'
                  }}
                >
                  Submit
                </span>
              )}
            </button>
          </form>

          {feedback && (
            <div 
              className={`flex items-center gap-1.5 mt-2 transition-all duration-200 ${
                feedback.type === 'error' ? 'text-[#DC2626]' : 'text-[#1E9A4B]'
              }`}
              style={{ fontSize: '11px', fontFamily: "'Inter', sans-serif" }}
            >
              {feedback.type === 'error' ? (
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}
        </div>

        {/* Center Big Aleyna Logo: width 353, height 148 */}
        <div className="w-full flex justify-center py-4">
          <img
            src={logoImg}
            alt="Aleyna"
            onClick={() => navigateTo('home')}
            className="w-full max-w-[280px] h-auto object-contain cursor-pointer"
            style={{
              filter: 'brightness(0)',
              WebkitFilter: 'brightness(0)'
            }}
          />
        </div>

        {/* Social Icons Section (4 icons, centered, gap: 16px) */}
        <div className="w-full flex items-center justify-center gap-4 py-4 mb-6">
          <a href="#" className="text-black hover:opacity-70 p-1" aria-label="Facebook">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
            </svg>
          </a>
          <a href="#" className="text-black hover:opacity-70 p-1" aria-label="Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a href="#" className="text-black hover:opacity-70 p-1" aria-label="TikTok">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47 6.27 6.27 0 0 0 1.95-4.47V8.01a8.16 8.16 0 0 0 4.82 1.57V6.69z" />
            </svg>
          </a>
          <a href="#" className="text-black hover:opacity-70 p-1" aria-label="YouTube">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>
        </div>

        {/* Directory Links: 3 columns (Account, FAQ, Shop) */}
        <div className="w-full flex justify-between gap-4 py-4 border-t border-[#F0F0F0]">
          {/* Column 1: Account */}
          <div className="flex flex-col">
            <h4 className="text-[10px] font-medium text-[#000000] mb-2 m-0" style={{ letterSpacing: '-2%' }}>
              Account
            </h4>
            <ul className="flex flex-col space-y-2 p-0 m-0 list-none text-[10px] text-[#777777]">
              <li><button onClick={() => navigateTo('about')} className="hover:text-black">About Us</button></li>
              <li><button onClick={() => navigateTo('contact')} className="hover:text-black">Contact Us</button></li>
              <li><a href="#" className="hover:text-black">Privacy</a></li>
              <li><a href="#" className="hover:text-black">Sustainability</a></li>
            </ul>
          </div>

          {/* Column 2: FAQ */}
          <div className="flex flex-col">
            <h4 className="text-[10px] font-medium text-[#000000] mb-2 m-0" style={{ letterSpacing: '-2%' }}>
              FAQ
            </h4>
            <ul className="flex flex-col space-y-2 p-0 m-0 list-none text-[10px] text-[#777777]">
              <li><button onClick={() => navigateTo('faq')} className="hover:text-black">FAQ</button></li>
              <li><a href="#" className="hover:text-black">Shipping</a></li>
              <li><a href="#" className="hover:text-black">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-black">Order Status</a></li>
              <li><a href="#" className="hover:text-black">Size Guide</a></li>
            </ul>
          </div>

          {/* Column 3: Shop */}
          <div className="flex flex-col">
            <h4 className="text-[10px] font-medium text-[#000000] mb-2 m-0" style={{ letterSpacing: '-2%' }}>
              Shop
            </h4>
            <ul className="flex flex-col space-y-2 p-0 m-0 list-none text-[10px] text-[#777777]">
              <li><button onClick={() => navigateTo('shop', 'New Arrivals')} className="hover:text-black">New Arrivals</button></li>
              <li><button onClick={() => navigateTo('shop', 'DRESSES')} className="hover:text-black">Dresses</button></li>
              <li><button onClick={() => navigateTo('shop', 'TOPS')} className="hover:text-black">Tops</button></li>
              <li><button onClick={() => navigateTo('shop', 'SKIRTS')} className="hover:text-black">Bottoms</button></li>
              <li><button onClick={() => navigateTo('shop', 'Bestsellers')} className="hover:text-black">Best Sellers</button></li>
            </ul>
          </div>
        </div>

        {/* About Paragraph Mobile */}
        <div className="w-full pt-4 pb-2 border-t border-[#F0F0F0]">
          <h4 className="text-[10px] font-medium text-[#000000] mb-1.5 m-0" style={{ letterSpacing: '-2%' }}>
            About
          </h4>
          <p 
            className="text-[10px] text-[#777777] leading-[16px] m-0"
            style={{ letterSpacing: '-2%' }}
          >
            At Aleyna Clothing, we believe every woman deserves to feel confident, beautiful, and comfortable in what she wears. Discover thoughtfully designed pieces made to fit effortlessly into your everyday style.
          </p>
        </div>

        {/* Copyright Mobile (Exact Figma Specs: 8px Inter, #777777, letter-spacing: -2%) */}
        <div className="w-full pt-6 pb-1 flex flex-col items-center justify-center">
          <p 
            className="text-center m-0"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '8px',
              lineHeight: '100%',
              letterSpacing: '-0.02em',
              color: '#777777'
            }}
          >
            © 2026 Aleyna Clothing
          </p>

          {/* iOS / Mobile Home Indicator Bar (134px x 5px, rounded-full) */}
          <div 
            className="mt-3 mb-1 rounded-full bg-black"
            style={{ width: '134px', height: '5px' }}
          />
        </div>
      </footer>
      )}

      {/* Floating Toast Notification */}
      {feedback && (
        <div 
          className="fixed bottom-6 right-6 z-[99999] max-w-[380px] bg-white border border-[#E5E5E5] rounded-[16px] p-4 shadow-[0_16px_40px_rgba(0,0,0,0.12)] flex items-center justify-between gap-3 select-none"
          style={{
            animation: 'toastSlideUp 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards'
          }}
        >
          <style>{`
            @keyframes toastSlideUp {
              from {
                opacity: 0;
                transform: translateY(16px) scale(0.96);
              }
              to {
                opacity: 1;
                transform: translateY(0) scale(1);
              }
            }
          `}</style>
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              feedback.type === 'error' ? 'bg-[#FEECEC] text-[#DC2626]' : 'bg-[#E8F8EE] text-[#1E9A4B]'
            }`}>
              {feedback.type === 'error' ? (
                <AlertCircle className="w-4 h-4 stroke-[2.2]" />
              ) : (
                <CheckCircle2 className="w-4 h-4 stroke-[2.2]" />
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] font-semibold text-[#111111]">
                {feedback.type === 'error' ? 'Newsletter' : 'Subscribed!'}
              </span>
              <span className="text-[12px] text-[#555555] leading-snug">
                {feedback.message}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="w-6 h-6 rounded-full text-[#71717A] hover:text-black flex items-center justify-center cursor-pointer border-none bg-transparent shrink-0 text-base leading-none"
          >
            ×
          </button>
        </div>
      )}
    </>
  );
};

export default Footer;
