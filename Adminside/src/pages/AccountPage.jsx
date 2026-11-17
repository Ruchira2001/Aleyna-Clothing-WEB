import React, { useState, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { Check, AlertCircle, Eye, EyeOff, Loader2 } from 'lucide-react';

export const AccountPage = () => {
  const { adminUser, updateAdminProfile } = useAdmin();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (adminUser) {
      setName(adminUser.name || 'S.Perera');
      setEmail(adminUser.email || 'admin@aleyna.com');
      setPhone(adminUser.phone || '+94 77 123 4567');
    }
  }, [adminUser]);

  const handleDiscard = () => {
    if (adminUser) {
      setName(adminUser.name || 'S.Perera');
      setEmail(adminUser.email || 'admin@aleyna.com');
      setPhone(adminUser.phone || '+94 77 123 4567');
    }
    setNewPassword('');
    setConfirmPassword('');
    setNotification(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setNotification(null);

    if (!name.trim()) {
      setNotification({ type: 'error', message: 'Name cannot be empty' });
      return;
    }

    if (!email.trim()) {
      setNotification({ type: 'error', message: 'Email cannot be empty' });
      return;
    }

    if (newPassword || confirmPassword) {
      if (newPassword.length < 6) {
        setNotification({ type: 'error', message: 'New password must be at least 6 characters' });
        return;
      }
      if (newPassword !== confirmPassword) {
        setNotification({ type: 'error', message: 'Passwords do not match' });
        return;
      }
    }

    setLoading(true);
    try {
      const payload = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim()
      };
      if (newPassword) {
        payload.newPassword = newPassword;
      }

      const res = await updateAdminProfile(payload);
      if (res && res.success) {
        setNotification({
          type: 'success',
          message: 'Account details updated successfully in real time!'
        });
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setNotification({
          type: 'error',
          message: res?.message || 'Failed to update account details'
        });
      }
    } catch (err) {
      setNotification({
        type: 'error',
        message: err.message || 'An unexpected error occurred'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="flex-1 h-screen bg-[#FFFFFF] flex flex-col p-8 sm:p-12 relative overflow-y-auto select-none"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Top Page Heading: Manage Account */}
      <div className="w-full max-w-[1056px] mb-8">
        <h1 
          className="text-[24px] font-medium text-[#000000] tracking-[-0.03em] m-0"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Manage Account
        </h1>
      </div>

      {/* Notification Toast/Banner */}
      {notification && (
        <div 
          className={`w-full max-w-[1056px] mb-6 p-4 rounded-[6px] flex items-center justify-between text-[14px] transition-all animate-fadeIn ${
            notification.type === 'success'
              ? 'bg-[#EBFBF0] text-[#1E9A4B] border border-[#BDECC9]'
              : 'bg-[#FEECEC] text-[#DC2626] border border-[#FECACA]'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {notification.type === 'success' ? (
              <Check className="w-5 h-5 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0" />
            )}
            <span>{notification.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotification(null)}
            className="text-current hover:opacity-70 font-semibold text-[13px] ml-4 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Form Area with exact 1056px width (516px + 24px gap + 516px = 1056px) */}
      <form onSubmit={handleSave} className="w-full max-w-[1056px] flex flex-col">
        {/* Section 1: Admin Details */}
        <div className="mb-8">
          <h2 
            className="text-[16px] font-normal text-[#000000] mb-4 leading-none"
            style={{ 
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '19px',
              letterSpacing: '0%'
            }}
          >
            Admin Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Input 1: Name */}
            <div className="w-full max-w-[516px]">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                className="w-full max-w-[516px] h-[45px] px-[16px] rounded-[2px] border border-[#E1E1E1] bg-white text-[#000000] text-[12px] font-normal placeholder-[#000000] focus:outline-none focus:border-[#000000] transition-colors"
                style={{
                  height: '45px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '12px',
                  lineHeight: '100%',
                  borderColor: '#E1E1E1'
                }}
              />
            </div>

            {/* Input 2: Phone Number */}
            <div className="w-full max-w-[516px]">
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                className="w-full max-w-[516px] h-[45px] px-[16px] rounded-[2px] border border-[#E1E1E1] bg-white text-[#000000] text-[12px] font-normal placeholder-[#000000] focus:outline-none focus:border-[#000000] transition-colors"
                style={{
                  height: '45px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '12px',
                  lineHeight: '100%',
                  borderColor: '#E1E1E1'
                }}
              />
            </div>

            {/* Input 3: Email Address (Added alongside Phone Number) */}
            <div className="w-full max-w-[516px]">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full max-w-[516px] h-[45px] px-[16px] rounded-[2px] border border-[#E1E1E1] bg-white text-[#000000] text-[12px] font-normal placeholder-[#000000] focus:outline-none focus:border-[#000000] transition-colors"
                style={{
                  height: '45px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '12px',
                  lineHeight: '100%',
                  borderColor: '#E1E1E1'
                }}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Reset Password */}
        <div className="mb-8 mt-2">
          <div className="flex items-center justify-between max-w-[1056px] mb-4">
            <h2 
              className="text-[16px] font-normal text-[#000000] m-0 leading-none"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '19px',
                letterSpacing: '0%'
              }}
            >
              Reset Password
            </h2>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-[12px] text-[#7F7E83] hover:text-[#000000] flex items-center gap-1 cursor-pointer bg-transparent border-none"
            >
              {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showPassword ? 'Hide password' : 'Show password'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Input: New Password */}
            <div className="w-full max-w-[516px]">
              <input
                type={showPassword ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New Password"
                className="w-full max-w-[516px] h-[45px] px-[16px] rounded-[2px] border border-[#E1E1E1] bg-white text-[#000000] text-[12px] font-normal placeholder-[#000000] focus:outline-none focus:border-[#000000] transition-colors"
                style={{
                  height: '45px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '12px',
                  lineHeight: '100%',
                  borderColor: '#E1E1E1'
                }}
              />
            </div>

            {/* Input: Confirm Password */}
            <div className="w-full max-w-[516px]">
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
                className="w-full max-w-[516px] h-[45px] px-[16px] rounded-[2px] border border-[#E1E1E1] bg-white text-[#000000] text-[12px] font-normal placeholder-[#000000] focus:outline-none focus:border-[#000000] transition-colors"
                style={{
                  height: '45px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '12px',
                  lineHeight: '100%',
                  borderColor: '#E1E1E1'
                }}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons Row matching Figma: width: 250px, height: 45px, padding: 12px 32px */}
        <div className="w-full max-w-[1056px] flex items-center justify-end gap-6 mt-4">
          {/* Discard Button: border 1px solid #000000, bg white, color #000000, font-size 16px, letter-spacing -2% */}
          <button
            type="button"
            onClick={handleDiscard}
            disabled={loading}
            className="w-[250px] h-[45px] rounded-[2px] border border-[#000000] bg-white hover:bg-neutral-50 active:bg-neutral-100 text-[#000000] flex items-center justify-center cursor-pointer transition-colors disabled:opacity-50"
            style={{
              width: '250px',
              height: '45px',
              padding: '12px 32px',
              gap: '10px',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-2%',
              border: '1px solid #000000',
              backgroundColor: '#FFFFFF',
              color: '#000000'
            }}
          >
            Discard
          </button>

          {/* Save Button: border 1px solid #000000, bg #000000, color #FFFFFF, font-size 16px, letter-spacing -2% */}
          <button
            type="submit"
            disabled={loading}
            className="w-[250px] h-[45px] rounded-[2px] border border-[#000000] bg-[#000000] hover:bg-neutral-800 active:scale-[0.99] text-[#FFFFFF] flex items-center justify-center gap-2 cursor-pointer transition-all shadow-xs disabled:opacity-50"
            style={{
              width: '250px',
              height: '45px',
              padding: '12px 32px',
              gap: '10px',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-2%',
              border: '1px solid #000000',
              backgroundColor: '#000000',
              color: '#FFFFFF'
            }}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Saving...</span>
              </>
            ) : (
              <span>Save</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AccountPage;
