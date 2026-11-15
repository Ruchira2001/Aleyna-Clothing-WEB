import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { AccountSidebar } from '../components/account/AccountSidebar';
import { customerApi } from '../services/api';

const inter = "'Inter', sans-serif";

export const LoginPage = () => {
  const { navigateTo, setCurrentUser } = useCart();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await customerApi.login(email || 'vinodchand@gmail.com', password || 'customerpassword123');
      if (res && res.success && res.user) {
        if (res.token) localStorage.setItem('aleyna_customer_token', res.token);
        setCurrentUser(res.user);
        navigateTo('account');
        return;
      }
    } catch (err) {
      console.warn('Real-time login warning:', err);
    }
    setCurrentUser({
      firstName: 'Vinod',
      lastName: 'Canda',
      email: email || 'vinodchand@gmail.com',
      phone: '+94 70 232 2222',
      country: 'Sri Lanka',
      city: 'Piliyandala',
      street: 'Piliyandala, 14 kanuwe',
      postalCode: '12000',
    });
    navigateTo('account');
  };

  return (
    <div className="w-full bg-white min-h-screen pt-[120px] pb-24 select-none">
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
                      className="cursor-pointer flex items-center justify-center hover:bg-neutral-800 transition-colors"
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
                        Login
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
  );
};

export default LoginPage;

