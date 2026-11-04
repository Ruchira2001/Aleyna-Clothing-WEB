import React, { useState } from 'react';
import { ChevronUp } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import logoImg from '../../assets/Aleyna image.png';

export const Footer = () => {
  const { navigateTo } = useCart();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      className="w-full text-[#111111] select-none"
      style={{
        background: '#FBFAF8',
        borderTop: '0.5px solid #E5E5E5',
        opacity: 1
      }}
    >
      {/* 1440px Canvas Container */}
      <div 
        className="w-full max-w-[1440px] mx-auto flex flex-col justify-between"
        style={{
          minHeight: '542px',
          paddingTop: '63px'
        }}
      >
        {/* TOP SECTION: Logo + Social (Left), Pitch text (Middle), Newsletter Form (Right) - Height: 232px */}
        <div 
          className="w-full px-5 sm:px-8 md:px-[40px] flex flex-col lg:flex-row items-start justify-between gap-8 pb-10"
          style={{
            minHeight: '232px'
          }}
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

            {/* Social Media Box (width: 147px, height: 20px, gap: 22px) */}
            <div 
              className="flex items-center"
              style={{
                width: '147px',
                height: '20px',
                gap: '22px'
              }}
            >
              {/* Facebook */}
              <a href="#" className="text-black hover:opacity-70 transition-opacity" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              {/* Instagram */}
              <a href="#" className="text-black hover:opacity-70 transition-opacity" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* TikTok */}
              <a href="#" className="text-black hover:opacity-70 transition-opacity" aria-label="TikTok">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47 6.27 6.27 0 0 0 1.95-4.47V8.01a8.16 8.16 0 0 0 4.82 1.57V6.69z" />
                </svg>
              </a>

              {/* YouTube */}
              <a href="#" className="text-black hover:opacity-70 transition-opacity" aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Middle: Newsletter Pitch Text (width: 539, height: 15) */}
          <div 
            className="flex-1 flex items-center lg:pt-11"
            style={{ maxWidth: '539px' }}
          >
            <p 
              className="text-[#8E8E8E]"
              style={{
                width: '100%',
                maxWidth: '539px',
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

          {/* Right: Newsletter Form (width: 441) */}
          <div 
            className="flex flex-col"
            style={{ width: '441px', maxWidth: '100%' }}
          >
            {/* Our Newsletter Heading (width: 441, height: 17) */}
            <h3 
              className="text-[#111111] mb-2"
              style={{
                width: '441px',
                maxWidth: '100%',
                height: '17px',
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

            {/* Email Card (width: 441, height: 41, gap: 8) */}
            <form 
              onSubmit={handleNewsletter}
              className="flex items-center"
              style={{
                width: '441px',
                maxWidth: '100%',
                height: '41px',
                gap: '8px'
              }}
            >
              {/* Email Box (width: 355, height: 41, background: #FAF5F1) */}
              <input 
                type="email"
                required
                placeholder="Your Email Address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="focus:outline-none flex-1 text-[#111111] placeholder-[#8E8E8E]"
                style={{
                  width: '355px',
                  maxWidth: 'calc(100% - 86px)',
                  height: '41px',
                  background: '#FAF5F1',
                  border: 'none',
                  paddingLeft: '16px',
                  paddingRight: '16px',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '12px',
                  lineHeight: '100%',
                  letterSpacing: '0%'
                }}
              />

              {/* Submit Button (width: 78, height: 41, gap: 10, padding: 11px 15px, border: 1px) */}
              <button
                type="submit"
                className="cursor-pointer hover:bg-black hover:text-white transition-colors flex items-center justify-center bg-transparent text-[#111111]"
                style={{
                  width: '78px',
                  height: '41px',
                  border: '1px solid #111111',
                  paddingTop: '11px',
                  paddingBottom: '11px',
                  paddingLeft: '15px',
                  paddingRight: '15px',
                  gap: '10px'
                }}
              >
                <span
                  style={{
                    width: '46px',
                    height: '17px',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: '14px',
                    lineHeight: '100%',
                    letterSpacing: '-0.02em',
                    whiteSpace: 'nowrap'
                  }}
                >
                  Submit
                </span>
              </button>
            </form>

            {subscribed && (
              <p className="text-[12px] text-emerald-700 mt-2 font-medium">
                Thank you for subscribing to Aleyna!
              </p>
            )}
          </div>

        </div>

        {/* DIRECTORY SECTION (width: 1440, height: 310, top: 232px, border-top: 0.5px solid #E1E1E1, padding-top: 84px) */}
        <div 
          className="w-full px-5 sm:px-8 md:px-[40px] flex flex-col lg:flex-row items-start justify-between"
          style={{
            minHeight: '310px',
            borderTop: '0.5px solid #E1E1E1',
            paddingTop: '84px',
            paddingBottom: '36px'
          }}
        >
          {/* Navlinks Box: Account, Help, Shop (width: 680px, height: 190px, gap: 187px) */}
          <div 
            className="flex flex-wrap sm:flex-nowrap items-start"
            style={{
              width: '680px',
              maxWidth: '100%',
              minHeight: '190px',
              columnGap: '187px',
              rowGap: '32px'
            }}
          >
            {/* Column 1: Account (width: 87, height: 157) */}
            <div 
              className="flex flex-col shrink-0"
              style={{ width: '87px' }}
            >
              <h4 
                className="text-[#000000] mb-[18px]"
                style={{
                  width: '87px',
                  height: '17px',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: '14px',
                  lineHeight: '100%',
                  letterSpacing: '-0.02em',
                  color: '#000000',
                  margin: '0 0 18px 0',
                  whiteSpace: 'nowrap'
                }}
              >
                Account
              </h4>
              <ul className="flex flex-col space-y-[18px] p-0 m-0 list-none">
                <li>
                  <button 
                    onClick={() => navigateTo('about')} 
                    className="hover:text-black transition-colors cursor-pointer text-left block"
                    style={{
                      width: '87px',
                      height: '17px',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigateTo('contact')} 
                    className="hover:text-black transition-colors cursor-pointer text-left block"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:text-black transition-colors block"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:text-black transition-colors block"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    Sustainability
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Help (width: 137, height: 190) */}
            <div 
              className="flex flex-col shrink-0"
              style={{ width: '137px' }}
            >
              <h4 
                className="text-[#000000] mb-[18px]"
                style={{
                  height: '17px',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: '14px',
                  lineHeight: '100%',
                  letterSpacing: '-0.02em',
                  color: '#000000',
                  margin: '0 0 18px 0',
                  whiteSpace: 'nowrap'
                }}
              >
                Help
              </h4>
              <ul className="flex flex-col space-y-[18px] p-0 m-0 list-none">
                <li>
                  <a 
                    href="#" 
                    className="hover:text-black transition-colors block"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:text-black transition-colors block"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    Shipping
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:text-black transition-colors block"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    Returns & Exchanges
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:text-black transition-colors block"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    Order Status
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:text-black transition-colors block"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    Size Guide
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Shop (width: 82, height: 190) */}
            <div 
              className="flex flex-col shrink-0"
              style={{ width: '82px' }}
            >
              <h4 
                className="text-[#000000] mb-[18px]"
                style={{
                  height: '17px',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: '14px',
                  lineHeight: '100%',
                  letterSpacing: '-0.02em',
                  color: '#000000',
                  margin: '0 0 18px 0',
                  whiteSpace: 'nowrap'
                }}
              >
                Shop
              </h4>
              <ul className="flex flex-col space-y-[18px] p-0 m-0 list-none">
                <li>
                  <button 
                    onClick={() => navigateTo('shop', 'All')} 
                    className="hover:text-black transition-colors cursor-pointer text-left block"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    New Arrivals
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigateTo('shop', 'DRESSES')} 
                    className="hover:text-black transition-colors cursor-pointer text-left block"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    Dresses
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigateTo('shop', 'TOPS')} 
                    className="hover:text-black transition-colors cursor-pointer text-left block"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    Tops
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigateTo('shop', 'SKIRTS')} 
                    className="hover:text-black transition-colors cursor-pointer text-left block"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    Bottoms
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigateTo('shop', 'Bestsellers')} 
                    className="hover:text-black transition-colors cursor-pointer text-left block"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#777777',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    Best Sellers
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: About & Scroll-to-top button (width: 441px, left: 959px) */}
          <div 
            className="flex flex-col justify-between mt-8 lg:mt-0"
            style={{
              width: '441px',
              maxWidth: '100%'
            }}
          >
            <div>
              <h4 
                className="text-[#000000] mb-[18px]"
                style={{
                  width: '40px',
                  height: '17px',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: '14px',
                  lineHeight: '100%',
                  letterSpacing: '-0.02em',
                  color: '#000000',
                  margin: '0 0 18px 0',
                  whiteSpace: 'nowrap'
                }}
              >
                About
              </h4>
              <p 
                className="text-[#777777] leading-relaxed"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '14px',
                  lineHeight: '22px',
                  letterSpacing: '-0.02em',
                  color: '#777777',
                  margin: 0
                }}
              >
                At Aleyna Clothing, we believe every woman deserves to feel confident, beautiful, and comfortable in what she wears. Discover thoughtfully designed pieces made to fit effortlessly into your everyday style.
              </p>
            </div>

            {/* Scroll to Top square black button */}
            <div className="flex justify-end pt-6">
              <button
                onClick={scrollToTop}
                className="w-8 h-8 bg-black text-white flex items-center justify-center hover:bg-neutral-800 transition-colors cursor-pointer"
                aria-label="Scroll to top"
                title="Back to top"
                style={{
                  width: '32px',
                  height: '32px',
                  background: '#000000'
                }}
              >
                <ChevronUp className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM LINE: Full width 1440px, height 48px, top 542px, border-top 0.5px solid #E1E1E1 */}
      <div 
        className="w-full flex items-center justify-center"
        style={{
          height: '48px',
          borderTop: '0.5px solid #E1E1E1'
        }}
      >
        <p 
          className="text-center m-0"
          style={{
            width: '132px',
            height: '24px',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: '12px',
            lineHeight: '24px',
            letterSpacing: '-0.02em',
            color: '#777777'
          }}
        >
          © 2026 Aleyna Clothing
        </p>
      </div>
    </footer>
  );
};

export default Footer;


