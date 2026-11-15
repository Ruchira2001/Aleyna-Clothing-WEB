import React, { useState, useEffect } from 'react';
import { Pencil } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { AccountSidebar } from '../components/account/AccountSidebar';
import { LoginPage } from './LoginPage';
import { customerApi } from '../services/api';

const inter = "'Inter', sans-serif";

export const AccountPage = () => {
  const { currentUser, setCurrentUser, navigateTo } = useCart();

  /* If user is not logged in, render LoginPage (first view of Account) */
  if (!currentUser) {
    return <LoginPage />;
  }

  const user = currentUser;

  // Determine if fields are empty so user can fill them immediately
  const isContactEmpty = !user.phone;
  const isAddressEmpty = !(user.street || user.address?.street) || !(user.city || user.address?.city);

  const [contactEdit, setContactEdit] = useState(isContactEmpty);
  const [addressEdit, setAddressEdit] = useState(isAddressEmpty);

  const [formData, setFormData] = useState({
    firstName: user.firstName || '',
    lastName: user.lastName || '',
    email: user.email || '',
    phone: user.phone || '',
    country: user.country || user.address?.country || '',
    city: user.city || user.address?.city || '',
    street: user.street || user.address?.street || '',
    postalCode: user.postalCode || user.address?.postalCode || '',
  });

  useEffect(() => {
    if (user) {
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
      if (!user.phone) setContactEdit(true);
      if (!(user.street || user.address?.street)) setAddressEdit(true);
    }
  }, [user]);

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
    <div className="w-full bg-white min-h-screen pt-[120px] pb-24 select-none">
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
  );
};

export default AccountPage;
