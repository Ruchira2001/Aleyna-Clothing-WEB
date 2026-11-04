import React from 'react';
import { useAdmin } from '../../context/AdminContext';
import { Shield, LogOut, ExternalLink } from 'lucide-react';

export const AdminNavbar = () => {
  const { adminUser, logout } = useAdmin();

  return (
    <header className="w-full bg-white border-b border-[#E1E1E1] px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center">
          <Shield className="w-4 h-4" />
        </div>
        <div>
          <span className="font-semibold text-[15px] tracking-tight text-black">
            Aleyna Admin Portal
          </span>
        </div>
      </div>

      {adminUser && (
        <div className="flex items-center gap-4">
          <a
            href="http://localhost:5173"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] text-neutral-600 hover:text-black flex items-center gap-1.5"
          >
            <span>Customer Site</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 text-[12px] text-neutral-500 hover:text-red-600 cursor-pointer bg-transparent border-none"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      )}
    </header>
  );
};

export default AdminNavbar;

