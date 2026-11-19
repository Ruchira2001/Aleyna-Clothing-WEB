import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { AccountSidebar } from '../components/account/AccountSidebar';
import { customerApi } from '../services/api';

const inter = "'Inter', sans-serif";

export const LoginPage = () => {
  const { navigateTo, setCurrentUser } = useCart();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await customerApi.login(email.trim().toLowerCase(), password);
      if (res && res.success && res.user) {
        if (res.token) localStorage.setItem('aleyna_customer_token', res.token);
        const userObj = {
          ...res.user,
          phone: res.user.phone || '',
          country: res.user.address?.country || '',
          city: res.user.address?.city || '',
          street: res.user.address?.street || '',
          postalCode: res.user.address?.postalCode || '',
        };
        setCurrentUser(userObj);
        navigateTo('account');
        return;
      } else {
        setErrorMsg(res?.message || 'Account not found. Please register an account first.');
      }
    } catch (err) {
      console.warn('Login request error:', err);
      setErrorMsg('Cannot sign in. Please verify your email and password or register first.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white select-none">
      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (md: and above - exact desktop specs unchanged)            */}
      {/* ========================================================================= */}
      <div className="hidden md:block w-full min-h-screen pt-[120px] pb-24">
        <div className="w-full max-w-[1440px] mx-auto px-[40px]">
          <div className="w-full flex items-start">
            {/* Left Sidebar */}
            <AccountSidebar activeTab="account" />

            {/* Right Content Area */}
            <main className="flex-1" style={{ paddingTop: '32px' }}>
              <div className="w-full flex flex-col">
                {/* Top Heading */}
                <h1
                  style={{
                    fontFamily: inter,
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    color: '#000000',
                    height: '19px',
                    margin: 0,
                  }}
                >
                  Login *
                </h1>
                <p
                  style={{
                    fontFamily: inter,
                    fontWeight: 400,
                    fontSize: '12px',
                    lineHeight: '100%',
                    letterSpacing: '-0.02em',
                    color: '#777777',
                    margin: '8px 0 0 0',
                    height: '15px',
                  }}
                >
                  Loign to access your order history and other personalised features!
                </p>

                {/* Login Card (width: 516px, centered or positioned per Figma) */}
                <div
                  className="flex flex-col"
                  style={{
                    width: '516px',
                    margin: '64px auto 0 auto',
                    gap: '24px',
                  }}
                >
                  {/* Welcome Back * */}
                  <h2
                    style={{
                      fontFamily: inter,
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '0%',
                      color: '#000000',
                      margin: 0,
                      height: '19px',
                    }}
                  >
                    Welcome Back *
                  </h2>

                  <form onSubmit={handleLogin} className="flex flex-col" style={{ gap: '16px' }}>
                    {errorMsg && (
                      <div className="w-full p-3 bg-red-50 border border-red-200 text-red-700 text-[12px]">
                        {errorMsg}
                      </div>
                    )}

                    {/* E-Mail input */}
                    <input
                      type="email"
                      required
                      placeholder="E-Mail"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="focus:outline-none focus:border-black transition-colors"
                      style={{
                        width: '516px',
                        height: '45px',
                        border: '1px solid #E1E1E1',
                        background: '#FFFFFF',
                        padding: '12px 16px',
                        fontFamily: inter,
                        fontWeight: 400,
                        fontSize: '12px',
                        lineHeight: '100%',
                        letterSpacing: '0%',
                        color: '#000000',
                        boxSizing: 'border-box',
                      }}
                    />

                    {/* Password input */}
                    <input
                      type="password"
                      required
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="focus:outline-none focus:border-black transition-colors"
                      style={{
                        width: '516px',
                        height: '45px',
                        border: '1px solid #E1E1E1',
                        background: '#FFFFFF',
                        padding: '12px 16px',
                        fontFamily: inter,
                        fontWeight: 400,
                        fontSize: '12px',
                        lineHeight: '100%',
                        letterSpacing: '0%',
                        color: '#000000',
                        boxSizing: 'border-box',
                      }}
                    />

                    {/* Forgot password */}
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => alert('Password reset link sent to your email!')}
                        className="cursor-pointer text-right hover:opacity-75 transition-opacity"
                        style={{
                          fontFamily: inter,
                          fontWeight: 400,
                          fontSize: '12px',
                          lineHeight: '100%',
                          letterSpacing: '-0.02em',
                          color: '#000000',
                          textDecoration: 'underline',
                          background: 'none',
                          border: 'none',
                          padding: 0,
                        }}
                      >
                        Forgot password
                      </button>
                    </div>

                    {/* Button Row: Create an Account (Left) | Login (Right) */}
                    <div className="flex items-center justify-between" style={{ marginTop: '16px' }}>
                      <button
                        type="button"
                        onClick={() => navigateTo('register')}
                        className="cursor-pointer flex items-center justify-center hover:bg-neutral-50 transition-colors"
                        style={{
                          width: '250px',
                          height: '45px',
                          border: '1px solid #000000',
                          background: '#FFFFFF',
                          padding: '12px 32px',
                          gap: '10px',
                          boxSizing: 'border-box',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: inter,
                            fontWeight: 400,
                            fontSize: '16px',
                            lineHeight: '100%',
                            letterSpacing: '-0.02em',
                            color: '#000000',
                            height: '19px',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Create an Account
                        </span>
                      </button>

                      <button
                        type="submit"
                        disabled={loading}
                        className="cursor-pointer flex items-center justify-center hover:bg-neutral-800 transition-colors disabled:opacity-60"
                        style={{
                          width: '250px',
                          height: '45px',
                          border: '1px solid #000000',
                          background: '#000000',
                          padding: '12px 25px',
                          gap: '10px',
                          boxSizing: 'border-box',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: inter,
                            fontWeight: 400,
                            fontSize: '16px',
                            lineHeight: '100%',
                            letterSpacing: '-0.02em',
                            color: '#FFFFFF',
                            height: '19px',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {loading ? 'Logging in...' : 'Login'}
                        </span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md) - Screenshot 1                                     */}
      {/* ========================================================================= */}
      <div 
        className="block md:hidden w-full min-h-screen bg-white select-none flex flex-col justify-between"
        style={{ fontFamily: inter }}
      >
        {/* Top Header */}
        <div className="w-full h-[56px] border-b border-[#ECECEC] px-5 flex items-center justify-between shrink-0">
          <span className="text-[16px] text-black font-normal" style={{ letterSpacing: '-0.02em' }}>
            Login
          </span>
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="p-1 cursor-pointer bg-transparent border-none text-black flex items-center justify-center hover:opacity-70 transition-opacity"
            aria-label="Close"
          >
            <X className="w-4 h-4 text-black stroke-[1.5]" />
          </button>
        </div>

        {/* Form Container (Middle inputs + Bottom pinned buttons) */}
        <form 
          onSubmit={handleLogin} 
          className="flex-1 flex flex-col justify-between px-5 pt-[140px] sm:pt-[180px] pb-4"
        >
          {/* Middle: Welcome Back * and input fields */}
          <div className="w-full flex flex-col">
            <h2 className="text-[16px] font-normal text-black m-0 mb-3" style={{ letterSpacing: '-0.02em' }}>
              Welcome Back *
            </h2>

            {errorMsg && (
              <div className="w-full p-2.5 mb-2.5 bg-red-50 border border-red-200 text-red-700 text-[11px]">
                {errorMsg}
              </div>
            )}

            <div className="flex flex-col gap-2.5">
              <input
                type="email"
                required
                placeholder="E-Mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-[44px] border border-[#E1E1E1] bg-white px-4 text-[12px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black transition-colors"
              />

              <input
                type="password"
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-[44px] border border-[#E1E1E1] bg-white px-4 text-[12px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black transition-colors"
              />
            </div>

            <div className="flex justify-end mt-1.5">
              <button
                type="button"
                onClick={() => alert('Password reset link sent to your email!')}
                className="text-[10px] text-black underline bg-transparent border-none p-0 cursor-pointer"
                style={{ letterSpacing: '-0.02em' }}
              >
                Forgot password
              </button>
            </div>
          </div>

          {/* Bottom Area: Action Buttons + Copyright + Indicator Bar */}
          <div className="w-full flex flex-col mt-8">
            {/* Buttons Row */}
            <div className="flex items-center gap-[11px] mb-6">
              <button
                type="button"
                onClick={() => navigateTo('register')}
                className="flex-1 h-[45px] border border-black bg-white text-black font-normal text-[16px] cursor-pointer hover:bg-neutral-50 active:scale-[0.99] transition-all flex items-center justify-center"
                style={{ letterSpacing: '-0.02em' }}
              >
                Create an Account
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 h-[45px] border border-black bg-black text-white font-normal text-[16px] cursor-pointer hover:bg-neutral-800 active:scale-[0.99] transition-all flex items-center justify-center disabled:opacity-60"
                style={{ letterSpacing: '-0.02em' }}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </div>

            {/* Copyright & Indicator Bar */}
            <div className="w-full text-center">
              <p
                className="text-center text-[#777777] font-normal m-0"
                style={{
                  fontSize: '8px',
                  lineHeight: '24px',
                  letterSpacing: '-0.02em'
                }}
              >
                © 2026 Aleyna Clothing
              </p>
              <div className="w-[134px] h-[5px] bg-black rounded-full mx-auto mt-1" />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;

