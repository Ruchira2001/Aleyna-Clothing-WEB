import React from 'react';
import { useCart } from './context/CartContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import SideMenuDrawer from './components/layout/SideMenuDrawer';
import CartDrawer from './components/cart/CartDrawer';
import SearchModal from './components/cart/SearchModal';

// Page Views from pages/
import {
  HomePage,
  ProductsPage,
  ProductDetailPage,
  AboutPage,
  ContactPage,
  CheckoutPage,
  AccountPage,
  LoginPage,
  RegisterPage,
  OrdersPage,
  FavouritesPage,
  AdminLoginPage
} from './pages';

function App() {
  const { currentView, toast, checkoutStep } = useCart();

  const isAdminView = currentView && currentView.startsWith('admin');

  if (isAdminView) {
    return (
      <div className="min-h-screen bg-[#ffffff] text-[#111111] font-sans antialiased">
        {currentView === 'admin-login' && <AdminLoginPage />}

        {/* Toast Notification Pill */}
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 bg-black text-white px-5 py-3 text-xs uppercase tracking-wider font-medium shadow-2xl flex items-center gap-2 border border-neutral-700 animate-in fade-in slide-in-from-bottom-3 duration-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>{toast}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#ffffff] text-[#111111] font-sans antialiased">
      {/* Exact Figma Spec Top Navbar */}
      <Navbar />

      {/* Main View Router */}
      <main className="flex-grow">
        {currentView === 'home' && <HomePage />}
        {currentView === 'shop' && <ProductsPage />}
        {currentView === 'product-detail' && <ProductDetailPage />}
        {currentView === 'about' && <AboutPage />}
        {(currentView === 'contact' || currentView === 'faq') && <ContactPage />}
        {currentView === 'checkout' && <CheckoutPage key={checkoutStep} />}
        {currentView === 'account' && <AccountPage />}
        {currentView === 'login' && <LoginPage />}
        {currentView === 'register' && <RegisterPage />}
        {currentView === 'orders' && <OrdersPage />}
        {currentView === 'favourites' && <FavouritesPage />}
      </main>

      {/* Luxury Footer */}
      <Footer />

      {/* Modals and Drawers */}
      <SideMenuDrawer />
      <CartDrawer />
      <SearchModal />

      {/* Toast Notification Pill */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-black text-white px-5 py-3 text-xs uppercase tracking-wider font-medium shadow-2xl flex items-center gap-2 border border-neutral-700 animate-in fade-in slide-in-from-bottom-3 duration-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
