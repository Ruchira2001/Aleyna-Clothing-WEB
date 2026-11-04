import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Eye, EyeOff, Check } from 'lucide-react';
import sidebarImage from '../assets/editorial-sidebar.png';
import logoImage from '../assets/Aleyna-dark.png';

export const AdminLoginPage = () => {
  const { navigateTo } = useCart();
  const [email, setEmail] = useState('admin@aleyna.com');
  const [password, setPassword] = useState('admin123');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      navigateTo('home');
    }, 400);
  };

  return (
    <div className="min-h-screen w-full flex bg-[#FFFFFF] font-['Inter',sans-serif] select-none text-[#111111]">
      {/* Left Column: Image Card (500px wide, min-h-[900px], border-r 1px solid #E5E4DE) */}
      <div 
        className="hidden lg:block w-[500px] shrink-0 min-h-[900px] h-screen sticky top-0 border-r border-[#E5E4DE] bg-[#1111110D] overflow-hidden"
        style={{ minHeight: '900px' }}
      >
        <img
          src={sidebarImage}
          alt="Aleyna Editorial"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Right Column: Portal Container */}
      <div className="flex-1 min-h-[900px] flex flex-col justify-between items-center px-6 py-10 sm:px-12 relative overflow-y-auto">
        {/* Top Logo */}
        <header className="w-full flex justify-center pt-4 sm:pt-6">
          <img
            src={logoImage}
            alt="Aleyna"
            className="w-[162px] h-[68px] object-contain select-none"
            style={{ width: '162px', height: '68px' }}
          />
        </header>

        {/* Center: Login Card (width: 533px, min-h: 467px, border: 0.5px solid #E8E8E8, rounded: 21px) */}
        <div className="w-full max-w-[533px] my-auto py-8">
          <div className="w-full bg-[#FFFFFF] border-[0.5px] border-[#E8E8E8] rounded-[21px] p-8 sm:p-[48px] shadow-[0_4px_30px_rgba(0,0,0,0.02)]">
            
            {/* Header Text */}
            <div className="mb-8">
              <h1 
                className="text-[28px] font-normal text-[#000000] tracking-[-0.02em] leading-tight m-0"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Welcome Back
              </h1>
              <p 
                className="text-[12px] font-normal text-[#6E6D68] leading-tight mt-2 m-0"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Sign in to manage your store.
              </p>
            </div>

            {/* Error banner if triggered */}
            {errorMessage && (
              <div className="mb-5 p-3 rounded-[8px] bg-red-50 border border-red-200 text-red-700 text-[12px]">
                {errorMessage}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* EMAIL ADDRESS */}
              <div className="flex flex-col">
                <label 
                  htmlFor="customer-admin-email"
                  className="text-[12px] font-medium text-[#000000] tracking-normal mb-2 leading-none"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  EMAIL ADDRESS
                </label>
                <div className="w-full h-[48px] rounded-[8px] bg-[#FAFAFA] border-[0.5px] border-[#E8E8E8] flex items-center px-4 focus-within:border-[#111111] focus-within:bg-white transition-colors">
                  <input
                    id="customer-admin-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@aleyna.com"
                    className="w-full h-full bg-transparent text-[14px] text-[#111111] placeholder-[#A3A29D] font-normal focus:outline-none"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col">
                <label 
                  htmlFor="customer-admin-password"
                  className="text-[12px] font-medium text-[#000000] tracking-normal mb-2 leading-none"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Password
                </label>
                <div className="relative w-full h-[48px] rounded-[8px] bg-[#FAFAFA] border-[0.5px] border-[#E8E8E8] flex items-center px-4 focus-within:border-[#111111] focus-within:bg-white transition-colors">
                  <input
                    id="customer-admin-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full h-full bg-transparent text-[14px] text-[#111111] placeholder-[#111111] font-normal pr-7 focus:outline-none"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                    className="absolute right-4 text-[#6E6D68] hover:text-[#111111] transition-colors cursor-pointer border-none bg-transparent p-0 flex items-center justify-center"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Options: Remember me & Forgot password? */}
              <div className="flex items-center justify-between pt-1">
                <label 
                  onClick={() => setRememberMe(!rememberMe)}
                  className="flex items-center gap-2 cursor-pointer select-none"
                >
                  <div 
                    className={`w-4 h-4 rounded-[4px] border border-[#111111] flex items-center justify-center transition-colors ${
                      rememberMe ? 'bg-[#111111] text-white' : 'bg-white text-transparent'
                    }`}
                  >
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </div>
                  <span 
                    className="text-[12px] font-medium text-[#6E6D68] leading-none"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Remember me
                  </span>
                </label>

                <a
                  href="#forgot-password"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Password reset instructions sent to admin recovery email.');
                  }}
                  className="text-[12px] font-medium text-[#111111] underline hover:text-neutral-600 transition-colors cursor-pointer"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Forgot password?
                </a>
              </div>

              {/* LOG IN Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-[48px] rounded-[8px] bg-[#111111] hover:bg-black active:scale-[0.99] text-white text-[14px] font-normal tracking-[0.2em] uppercase transition-all cursor-pointer mt-4 flex items-center justify-center disabled:opacity-75"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {isLoading ? (
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <span>LOG IN</span>
                )}
              </button>

              {/* Return to Storefront button */}
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="w-full text-center text-[12px] text-neutral-500 hover:text-black mt-1 underline cursor-pointer bg-transparent border-none py-1 transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                ← Return to Storefront
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer Details */}
        <footer className="w-full max-w-[533px] flex items-center justify-between py-4 text-[12px] text-[#A3A29D]">
          <div className="flex items-center gap-1.5">
            <span 
              className="text-[12px] font-normal text-[#A3A29D]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Encrypted Session
            </span>
          </div>

          <a
            href="mailto:support@aleyna.com"
            className="text-[12px] font-normal text-[#A3A29D] hover:text-[#111111] transition-colors"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            support@aleyna.com
          </a>
        </footer>
      </div>
    </div>
  );
};

export default AdminLoginPage;
