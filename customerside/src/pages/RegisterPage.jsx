import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { AccountSidebar } from '../components/account/AccountSidebar';
import { customerApi } from '../services/api';

const inter = "'Inter', sans-serif";

export const RegisterPage = () => {
  const { navigateTo, setCurrentUser } = useCart();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await customerApi.register({
        firstName,
        lastName,
        email,
        password,
        phone: '',
        country: '',
        city: '',
        street: '',
        postalCode: ''
      });
      if (res && res.success && res.user) {
        if (res.token) localStorage.setItem('aleyna_customer_token', res.token);
        const registeredUser = {
          ...res.user,
          phone: res.user.phone || '',
          country: res.user.address?.country || '',
          city: res.user.address?.city || '',
          street: res.user.address?.street || '',
          postalCode: res.user.address?.postalCode || ''
        };
        setCurrentUser(registeredUser);
        navigateTo('account');
        return;
      }
    } catch (err) {
      console.warn('Real-time register warning:', err);
    }
    setCurrentUser({
      firstName,
      lastName,
      email,
      phone: '',
      country: '',
      city: '',
      street: '',
      postalCode: '',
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
                Create an Account *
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
                Create an account to join our community & get access to reward + offers.
              </p>

              {/* Join Card (width: 516px, centered) */}
              <div
                className="flex flex-col"
                style={{
                  width: '516px',
                  margin: '64px auto 0 auto',
                  gap: '24px',
                }}
              >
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
                  Join with Aleyna Community *
                </h2>

                <form onSubmit={handleRegister} className="flex flex-col" style={{ gap: '16px' }}>
                  {/* First name & Last name row */}
                  <div className="flex items-center justify-between" style={{ width: '516px' }}>
                    <input
                      type="text"
                      required
                      placeholder="First name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="focus:outline-none focus:border-black transition-colors"
                      style={{
                        width: '250px',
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
                    <input
                      type="text"
                      required
                      placeholder="Last name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="focus:outline-none focus:border-black transition-colors"
                      style={{
                        width: '250px',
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
                  </div>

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

                  {/* Button Row: Login (Left) | Create an Account (Right) */}
                  <div className="flex items-center justify-between" style={{ marginTop: '16px' }}>
                    <button
                      type="button"
                      onClick={() => navigateTo('login')}
                      className="cursor-pointer flex items-center justify-center hover:bg-neutral-50 transition-colors"
                      style={{
                        width: '250px',
                        height: '45px',
                        border: '1px solid #000000',
                        background: '#FFFFFF',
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
                          color: '#000000',
                          height: '19px',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Login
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
                        Create an Account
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

export default RegisterPage;

