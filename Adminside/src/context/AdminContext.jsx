/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [adminUser, setAdminUser] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_admin_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [currentView, setCurrentView] = useState(() => {
    try {
      const saved = localStorage.getItem('aleyna_admin_user');
      return saved ? 'products' : 'login';
    } catch {
      return 'login';
    }
  });

  useEffect(() => {
    try {
      if (adminUser) {
        localStorage.setItem('aleyna_admin_user', JSON.stringify(adminUser));
      } else {
        localStorage.removeItem('aleyna_admin_user');
      }
    } catch (e) {
      console.error(e);
    }
  }, [adminUser]);

  // Toast confirmation messages removed per design preference
  const showToast = () => {};

  const login = (email, password) => {
    // Basic verification - handles any standard admin credentials or custom input
    if (!email || !password) {
      return false;
    }

    const newAdmin = {
      name: email.split('@')[0].toUpperCase(),
      email: email,
      role: 'Super Administrator',
      lastLogin: new Date().toISOString()
    };

    setAdminUser(newAdmin);
    setCurrentView('products');
    return true;
  };

  const logout = () => {
    setAdminUser(null);
    setCurrentView('login');
  };

  const navigateTo = (view) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AdminContext.Provider
      value={{
        adminUser,
        isAuthenticated: !!adminUser,
        login,
        logout,
        currentView,
        setCurrentView,
        navigateTo,
        toast: null,
        showToast
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

// Compatibility hook matching customer side useCart interface for navigateTo & toast
export const useCart = () => {
  return useAdmin();
};

export default AdminContext;
