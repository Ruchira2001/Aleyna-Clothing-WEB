import React from 'react';
import { LogOut } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const inter = "'Inter', sans-serif";

export const AccountSidebar = ({ activeTab = 'account' }) => {
  const { currentUser, setCurrentUser, logout, navigateTo } = useCart();

  return (
    <aside
      style={{
        width: '312px',
        minHeight: '732px',
        paddingTop: '32px',
        flexShrink: 0,
      }}
      className="flex flex-col justify-between select-none"
    >
      <div className="flex flex-col" style={{ gap: '8px' }}>
        {/* Button 1: My Account */}
        <button
          onClick={() => navigateTo(currentUser ? 'account' : 'login')}
          className="cursor-pointer flex items-center transition-all text-left"
          style={{
            width: '232px',
            height: '39px',
            paddingTop: '12px',
            paddingBottom: '12px',
            paddingLeft: '16px',
            paddingRight: activeTab === 'account' ? '149px' : '178px',
            background: activeTab === 'account' ? '#000000' : 'transparent',
            border: 'none',
          }}
        >
          <span
            style={{
              fontFamily: inter,
              fontWeight: 400,
              fontSize: '12px',
              lineHeight: '100%',
              letterSpacing: '0%',
              color: activeTab === 'account' ? '#FFFFFF' : '#000000',
              height: '15px',
              whiteSpace: 'nowrap',
            }}
          >
            My Account
          </span>
        </button>

        {/* Button 2: Orders */}
        <button
          onClick={() => navigateTo('orders')}
          className="cursor-pointer flex items-center transition-all text-left"
          style={{
            width: '232px',
            height: '39px',
            paddingTop: '12px',
            paddingBottom: '12px',
            paddingLeft: '16px',
            paddingRight: '16px',
            background: activeTab === 'orders' ? '#000000' : 'transparent',
            border: 'none',
          }}
        >
          <span
            style={{
              fontFamily: inter,
              fontWeight: 400,
              fontSize: '12px',
              lineHeight: '100%',
              letterSpacing: '0%',
              color: activeTab === 'orders' ? '#FFFFFF' : '#000000',
              height: '15px',
              whiteSpace: 'nowrap',
            }}
          >
            Orders
          </span>
        </button>

        {/* Button 3: Favourites */}
        <button
          onClick={() => navigateTo('favourites')}
          className="cursor-pointer flex items-center transition-all text-left"
          style={{
            width: '232px',
            height: '39px',
            paddingTop: '12px',
            paddingBottom: '12px',
            paddingLeft: '16px',
            paddingRight: '16px',
            background: activeTab === 'favourites' ? '#000000' : 'transparent',
            border: 'none',
          }}
        >
          <span
            style={{
              fontFamily: inter,
              fontWeight: 400,
              fontSize: '12px',
              lineHeight: '100%',
              letterSpacing: '0%',
              color: activeTab === 'favourites' ? '#FFFFFF' : '#000000',
              height: '15px',
              whiteSpace: 'nowrap',
            }}
          >
            Favourites
          </span>
        </button>
      </div>

      {/* Bottom session switcher */}
      <div className="pr-12 pt-8">
        {currentUser ? (
          <button
            onClick={logout}
            className="cursor-pointer flex items-center gap-2 text-[12px] text-neutral-500 hover:text-black transition-colors pl-4"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out ({currentUser.firstName})</span>
          </button>
        ) : (
          <button
            onClick={() => {
              setCurrentUser({
                firstName: 'Vinod',
                lastName: 'Canda',
                email: 'vinodchand@gmail.com',
                phone: '+94 70 232 2222',
                country: 'Sri Lanka',
                city: 'Piliyandala',
                street: 'Piliyandala, 14 kanuwe',
                postalCode: '12000',
              });
              navigateTo('account');
            }}
            className="cursor-pointer text-[11px] text-neutral-400 hover:text-black underline pl-4"
          >
            Quick Preview: Switch to Logged In
          </button>
        )}
      </div>
    </aside>
  );
};

export default AccountSidebar;

