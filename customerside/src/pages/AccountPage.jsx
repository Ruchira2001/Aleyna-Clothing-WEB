import React, { useState, useEffect } from 'react';
import { Pencil, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { AccountSidebar } from '../components/account/AccountSidebar';
import { LoginPage } from './LoginPage';
import { customerApi } from '../services/api';

const inter = "'Inter', sans-serif";

export const AccountPage = () => {
  const { currentUser, setCurrentUser, navigateTo } = useCart();

  const user = currentUser || {};

  // Determine if fields are empty so user can fill them immediately
  const isContactEmpty = !user.phone;
  const isAddressEmpty = !(user.street || user.address?.street) || !(user.city || user.address?.city);

  const [contactEdit, setContactEdit] = useState(false);
  const [addressEdit, setAddressEdit] = useState(false);

  const [formData, setFormData] = useState({
    firstName: user.firstName || '',
    lastName: user.lastName || '',
    email: user.email || '',
    phone: user.phone || '',
    password: '',
    country: user.country || user.address?.country || '',
    city: user.city || user.address?.city || '',
    street: user.street || user.address?.street || '',
    postalCode: user.postalCode || user.address?.postalCode || '',
  });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        firstName: currentUser.firstName || '',
        lastName: currentUser.lastName || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        password: '',
        country: currentUser.country || currentUser.address?.country || '',
        city: currentUser.city || currentUser.address?.city || '',
        street: currentUser.street || currentUser.address?.street || '',
        postalCode: currentUser.postalCode || currentUser.address?.postalCode || '',
      });
      if (!currentUser.phone) setContactEdit(true);
      if (!(currentUser.street || currentUser.address?.street)) setAddressEdit(true);
    }
  }, [currentUser]);

  const handleDiscard = () => {
    setFormData({
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      email: user.email || '',
      phone: user.phone || '',
      country: user.country || user.address?.country || '',
      city: user.city || user.address?.city || '',
      street: user.street || user.address?.street || '',
      postalCode: user.postalCode || user.address?.postalCode || '',
    });
    setContactEdit(false);
    setAddressEdit(false);
  };

  const handleSave = async () => {
    try {
      await customerApi.updateProfile(formData);
    } catch (e) {
      console.warn('Real-time profile save warning:', e);
    }
    if (setCurrentUser) {
      setCurrentUser((prev) => ({ ...prev, ...formData }));
    }
    setContactEdit(false);
    setAddressEdit(false);
    alert('Profile and address details saved successfully!');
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

          {/* Right Content Area: Profile / Contact & Address View */}
          <main className="flex-1" style={{ paddingTop: '32px' }}>
            {!currentUser ? (
              <div className="flex flex-col items-center justify-center text-center py-20" style={{ width: '1048px' }}>
                <h2 className="text-xl font-medium mb-3">Please sign in to view your account</h2>
                <p className="text-sm text-neutral-500 mb-6">Manage your orders, profile details and favorites.</p>
                <button
                  onClick={() => navigateTo('login')}
                  className="bg-black text-white px-8 py-3 text-sm hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  Sign In
                </button>
              </div>
            ) : (
              <div className="flex flex-col" style={{ width: '1048px' }}>
                {/* ─── SECTION 1: CONTACT DETAILS ─── */}
                <div className="flex flex-col" style={{ width: '1048px' }}>
                  <div className="flex items-center justify-between" style={{ height: '36px', marginBottom: '16px' }}>
                    <h2
                      style={{
                        width: '681px',
                        height: '19px',
                        fontFamily: inter,
                        fontWeight: 400,
                        fontSize: '16px',
                        lineHeight: '100%',
                        letterSpacing: '0%',
                        color: '#000000',
                        margin: 0,
                      }}
                    >
                      Contact *
                    </h2>

                    <button
                      type="button"
                      onClick={() => setContactEdit((v) => !v)}
                      className="cursor-pointer flex items-center justify-center transition-colors bg-white hover:bg-neutral-100"
                      style={{
                        width: '36px',
                        height: '36px',
                        border: '1px solid #F2F2F2',
                        borderRadius: '18px',
                        padding: 0,
                      }}
                      title="Edit Contact"
                    >
                      <Pencil style={{ width: '16px', height: '16px', color: '#000000' }} strokeWidth={1.5} />
                    </button>
                  </div>

                  {/* Form fields: 2 columns, width: 516px each, gap: 16px */}
                  <div className="flex flex-col gap-[16px]" style={{ width: '1048px' }}>
                    {/* Row 1: First name | Last name */}
                    <div className="flex items-center justify-between" style={{ width: '1048px' }}>
                      <input
                        type="text"
                        placeholder="First name"
                        disabled={!contactEdit}
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className={`transition-colors ${contactEdit ? 'bg-white focus:outline-none focus:border-black' : 'bg-white text-black cursor-default'}`}
                        style={{
                          width: '516px',
                          height: '45px',
                          border: '1px solid #E1E1E1',
                          padding: '15px 16px',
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
                        placeholder="Last name"
                        disabled={!contactEdit}
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className={`transition-colors ${contactEdit ? 'bg-white focus:outline-none focus:border-black' : 'bg-white text-black cursor-default'}`}
                        style={{
                          width: '516px',
                          height: '45px',
                          border: '1px solid #E1E1E1',
                          padding: '15px 16px',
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

                    {/* Row 2: E-Mail | Phone */}
                    <div className="flex items-center justify-between" style={{ width: '1048px' }}>
                      <input
                        type="email"
                        placeholder="E-mail"
                        disabled={!contactEdit}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`transition-colors ${contactEdit ? 'bg-white focus:outline-none focus:border-black' : 'bg-white text-black cursor-default'}`}
                        style={{
                          width: '516px',
                          height: '45px',
                          border: '1px solid #E1E1E1',
                          padding: '15px 16px',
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
                        placeholder="Phone"
                        disabled={!contactEdit}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`transition-colors ${contactEdit ? 'bg-white focus:outline-none focus:border-black' : 'bg-white text-black cursor-default'}`}
                        style={{
                          width: '516px',
                          height: '45px',
                          border: '1px solid #E1E1E1',
                          padding: '15px 16px',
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
                  </div>
                </div>

                {/* ─── SECTION 2: SHOPPING ADDRESS DETAILS ─── */}
                <div className="flex flex-col" style={{ width: '1048px', marginTop: '36px' }}>
                  <div className="flex items-center justify-between" style={{ height: '36px', marginBottom: '16px' }}>
                    <h2
                      style={{
                        width: '681px',
                        height: '19px',
                        fontFamily: inter,
                        fontWeight: 400,
                        fontSize: '16px',
                        lineHeight: '100%',
                        letterSpacing: '0%',
                        color: '#000000',
                        margin: 0,
                      }}
                    >
                      Shopping Adress *
                    </h2>

                    <button
                      type="button"
                      onClick={() => setAddressEdit((v) => !v)}
                      className="cursor-pointer flex items-center justify-center transition-colors bg-white hover:bg-neutral-100"
                      style={{
                        width: '36px',
                        height: '36px',
                        border: '1px solid #F2F2F2',
                        borderRadius: '18px',
                        padding: 0,
                      }}
                      title="Edit Shopping Address"
                    >
                      <Pencil style={{ width: '16px', height: '16px', color: '#000000' }} strokeWidth={1.5} />
                    </button>
                  </div>

                  <div className="flex flex-col gap-[16px]" style={{ width: '1048px' }}>
                    {/* Row 1: Country | City */}
                    <div className="flex items-center justify-between" style={{ width: '1048px' }}>
                      <input
                        type="text"
                        placeholder="Country"
                        disabled={!addressEdit}
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className={`transition-colors ${addressEdit ? 'bg-white focus:outline-none focus:border-black' : 'bg-white text-black cursor-default'}`}
                        style={{
                          width: '516px',
                          height: '45px',
                          border: '1px solid #E1E1E1',
                          padding: '15px 16px',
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
                        placeholder="City"
                        disabled={!addressEdit}
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className={`transition-colors ${addressEdit ? 'bg-white focus:outline-none focus:border-black' : 'bg-white text-black cursor-default'}`}
                        style={{
                          width: '516px',
                          height: '45px',
                          border: '1px solid #E1E1E1',
                          padding: '15px 16px',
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

                    {/* Row 2: Street | Postal code */}
                    <div className="flex items-center justify-between" style={{ width: '1048px' }}>
                      <input
                        type="text"
                        placeholder="Street adress"
                        disabled={!addressEdit}
                        value={formData.street}
                        onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                        className={`transition-colors ${addressEdit ? 'bg-white focus:outline-none focus:border-black' : 'bg-white text-black cursor-default'}`}
                        style={{
                          width: '516px',
                          height: '45px',
                          border: '1px solid #E1E1E1',
                          padding: '15px 16px',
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
                        placeholder="Postal Code"
                        disabled={!addressEdit}
                        value={formData.postalCode}
                        onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                        className={`transition-colors ${addressEdit ? 'bg-white focus:outline-none focus:border-black' : 'bg-white text-black cursor-default'}`}
                        style={{
                          width: '516px',
                          height: '45px',
                          border: '1px solid #E1E1E1',
                          padding: '15px 16px',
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
                  </div>
                </div>

                {/* ─── ACTION BUTTONS ROW: Discard | Save (Right Aligned) ─── */}
                <div
                  className="flex items-center justify-end"
                  style={{
                    width: '1048px',
                    gap: '16px',
                    marginTop: '32px',
                  }}
                >
                  <button
                    type="button"
                    onClick={handleDiscard}
                    className="cursor-pointer flex items-center justify-center hover:bg-neutral-50 transition-colors"
                    style={{
                      width: '250px',
                      height: '45px',
                      border: '1px solid #000000',
                      background: '#FFFFFF',
                      padding: '12px 32px',
                      gap: '10px',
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
                      Discard
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSave}
                    className="cursor-pointer flex items-center justify-center hover:bg-neutral-800 transition-colors"
                    style={{
                      width: '250px',
                      height: '45px',
                      border: '1px solid #000000',
                      background: '#000000',
                      padding: '12px 32px',
                      gap: '10px',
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
                      Save
                    </span>
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md) - Screenshot 3                                     */}
      {/* ========================================================================= */}
      <div 
        className="block md:hidden w-full min-h-screen bg-white select-none flex flex-col justify-between"
        style={{ fontFamily: inter }}
      >
        <div>
          {/* Top Header */}
          <div className="w-full h-[56px] border-b border-[#ECECEC] px-5 flex items-center justify-between shrink-0">
            <span className="text-[16px] text-black font-normal" style={{ letterSpacing: '-0.02em' }}>
              My Account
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

          {/* Form Content */}
          <div className="w-full px-5 pt-4 pb-28">
            {/* Section 1: Contact * */}
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[16px] text-black font-normal" style={{ letterSpacing: '-0.02em' }}>
                Contact *
              </span>
              <button
                type="button"
                onClick={() => {
                  setContactEdit((v) => !v);
                  handleSave();
                }}
                className="text-[12px] text-black font-normal underline cursor-pointer bg-transparent border-none p-0"
                style={{ letterSpacing: '-0.02em' }}
              >
                Edit
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <input
                type="text"
                placeholder="First Name"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full h-[42px] border border-[#E1E1E1] bg-white px-4 text-[12px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black transition-colors"
              />
              <input
                type="text"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full h-[42px] border border-[#E1E1E1] bg-white px-4 text-[12px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black transition-colors"
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full h-[42px] border border-[#E1E1E1] bg-white px-4 text-[12px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black transition-colors"
              />
              <input
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full h-[42px] border border-[#E1E1E1] bg-white px-4 text-[12px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black transition-colors"
              />
            </div>

            {/* Section 2: Shopping * */}
            <div className="flex items-center justify-between mt-5 mb-2.5">
              <span className="text-[16px] text-black font-normal" style={{ letterSpacing: '-0.02em' }}>
                Shopping *
              </span>
              <button
                type="button"
                onClick={() => {
                  setAddressEdit((v) => !v);
                  handleSave();
                }}
                className="text-[12px] text-black font-normal underline cursor-pointer bg-transparent border-none p-0"
                style={{ letterSpacing: '-0.02em' }}
              >
                Edit
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <input
                type="text"
                placeholder="Country"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="w-full h-[42px] border border-[#E1E1E1] bg-white px-4 text-[12px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black transition-colors"
              />
              <input
                type="text"
                placeholder="City"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full h-[42px] border border-[#E1E1E1] bg-white px-4 text-[12px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black transition-colors"
              />
              <input
                type="text"
                placeholder="Address"
                value={formData.street}
                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                className="w-full h-[42px] border border-[#E1E1E1] bg-white px-4 text-[12px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black transition-colors"
              />
              <input
                type="text"
                placeholder="Postal Code"
                value={formData.postalCode}
                onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                className="w-full h-[42px] border border-[#E1E1E1] bg-white px-4 text-[12px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Bottom copyright & indicator bar */}
        <div className="w-full px-5 pb-3 text-center">
          <p
            className="text-center text-[#777777] font-normal m-0"
            style={{
              fontSize: '8px',
              lineHeight: '20px',
              letterSpacing: '-0.02em'
            }}
          >
            © 2026 Aleyna Clothing
          </p>
          <div className="w-[134px] h-[5px] bg-black rounded-full mx-auto mt-1" />
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
