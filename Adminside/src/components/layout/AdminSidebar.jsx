import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  LayoutGrid, 
  Folder, 
  ShoppingBag, 
  ChevronUp, 
  ChevronDown,
  LogOut
} from 'lucide-react';
import logoImage from '../../assets/Aleyna-dark.png';

export const AdminSidebar = () => {
  const { currentView, navigateTo, logout } = useAdmin();
  const [catalogOpen, setCatalogOpen] = useState(
    currentView === 'products' || currentView === 'categories' || currentView === 'collections' || currentView === 'add-product' || currentView === 'add-category' || currentView === 'add-collection'
  );
  const [ordersOpen, setOrdersOpen] = useState(
    currentView === 'orders' || currentView === 'order-detail' || currentView === 'returns'
  );

  return (
    <aside 
      className="w-[282px] shrink-0 h-screen bg-[#F6F6F6] flex flex-col justify-between p-4 select-none border-r border-[#ECECEC] overflow-y-auto"
      style={{
        width: '282px',
        fontFamily: "'Inter', sans-serif"
      }}
    >
      <div className="flex flex-col">
        {/* Sidebar Logo */}
        <div className="pt-2 pb-6 px-1">
          <img
            src={logoImage}
            alt="Aleyna"
            className="w-[93px] h-[39px] object-contain cursor-pointer"
            style={{ width: '93px', height: '39px' }}
            onClick={() => navigateTo('products')}
          />
        </div>

        {/* Section Label: Menu */}
        <div className="px-2.5 pb-2 pt-1">
          <span 
            className="text-[10px] font-medium text-[#333333] leading-none"
            style={{ 
              fontFamily: "'Inter', sans-serif",
              letterSpacing: '0.15em' 
            }}
          >
            Menu
          </span>
        </div>

        {/* Nav Items List */}
        <nav className="flex flex-col gap-1.5 mt-1">
          {/* Overview Button */}
          <button
            type="button"
            onClick={() => navigateTo('dashboard')}
            className={`w-[250px] h-[32px] px-2.5 rounded-[8px] flex items-center gap-2.5 text-[12px] font-medium tracking-[-0.05em] transition-colors cursor-pointer border-none text-left ${
              currentView === 'dashboard'
                ? 'bg-white text-[#0F0F0F] shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
                : 'bg-transparent text-[#7F7E83] hover:text-[#0F0F0F] hover:bg-neutral-200/50'
            }`}
          >
            <LayoutGrid className={`w-4 h-4 shrink-0 ${currentView === 'dashboard' ? 'text-[#0F0F0F]' : 'text-[#7F7E83]'}`} strokeWidth={1.8} />
            <span className={currentView === 'dashboard' ? 'text-[#0F0F0F]' : 'text-[#7F7E83]'}>Overview</span>
          </button>

          {/* Catalog Accordion Card (Inventory removed as requested) */}
          <div className={`w-[250px] rounded-[10px] p-1 border transition-colors ${
            catalogOpen
              ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)] border-[#EFEFEF]'
              : 'bg-transparent border-transparent'
          }`}>
            {/* Catalog Header */}
            <button
              type="button"
              onClick={() => setCatalogOpen(!catalogOpen)}
              className="w-full h-[32px] px-2 rounded-[6px] flex items-center justify-between text-[12px] font-medium tracking-[-0.05em] text-[#0F0F0F] cursor-pointer border-none bg-transparent"
            >
              <div className="flex items-center gap-2">
                <Folder className="w-4 h-4 text-[#0F0F0F]" />
                <span>Catalog</span>
              </div>
              {catalogOpen ? (
                <ChevronUp className="w-4 h-4 text-[#7F7E83]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#7F7E83]" />
              )}
            </button>

            {/* Catalog Submenu items */}
            {catalogOpen && (
              <div className="flex flex-col gap-0.5 mt-0.5 pl-6 pr-1 pb-1">
                {/* Products Item */}
                <button
                  type="button"
                  onClick={() => navigateTo('products')}
                  className={`w-full h-[28px] px-2 rounded-[6px] flex items-center text-[12px] font-medium tracking-[-0.05em] transition-colors cursor-pointer border-none text-left ${
                    currentView === 'products' || currentView === 'add-product'
                      ? 'bg-[#F6F6F6] text-[#0F0F0F] font-semibold'
                      : 'text-[#7F7E83] hover:text-[#0F0F0F] hover:bg-[#FAFAFA]'
                  }`}
                >
                  Products
                </button>

                {/* Categories */}
                <button
                  type="button"
                  onClick={() => navigateTo('categories')}
                  className={`w-full h-[28px] px-2 rounded-[6px] flex items-center text-[12px] font-medium tracking-[-0.05em] transition-colors cursor-pointer border-none text-left ${
                    currentView === 'categories' || currentView === 'add-category'
                      ? 'bg-[#F6F6F6] text-[#0F0F0F] font-semibold'
                      : 'text-[#7F7E83] hover:text-[#0F0F0F] hover:bg-[#FAFAFA]'
                  }`}
                >
                  Categories
                </button>

                {/* Collections */}
                <button
                  type="button"
                  onClick={() => navigateTo('collections')}
                  className={`w-full h-[28px] px-2 rounded-[6px] flex items-center text-[12px] font-medium tracking-[-0.05em] transition-colors cursor-pointer border-none text-left ${
                    currentView === 'collections' || currentView === 'add-collection'
                      ? 'bg-[#F6F6F6] text-[#0F0F0F] font-semibold'
                      : 'text-[#7F7E83] hover:text-[#0F0F0F] hover:bg-[#FAFAFA]'
                  }`}
                >
                  Collections
                </button>
              </div>
            )}
          </div>

          {/* Orders Accordion Card (matching Screenshot 1) */}
          <div className={`w-[250px] rounded-[10px] p-1 border transition-colors ${
            ordersOpen || currentView === 'orders' || currentView === 'order-detail' || currentView === 'returns'
              ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)] border-[#EFEFEF]'
              : 'bg-transparent border-transparent'
          }`}>
            <button
              type="button"
              onClick={() => {
                setOrdersOpen(!ordersOpen);
                navigateTo('orders');
              }}
              className="w-full h-[32px] px-2 rounded-[6px] flex items-center justify-between text-[12px] font-medium tracking-[-0.05em] text-[#0F0F0F] cursor-pointer border-none bg-transparent"
            >
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#0F0F0F]" />
                <span>Orders</span>
              </div>
              {ordersOpen ? (
                <ChevronUp className="w-4 h-4 text-[#7F7E83]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#7F7E83]" />
              )}
            </button>

            {ordersOpen && (
              <div className="flex flex-col gap-0.5 mt-0.5 pl-6 pr-1 pb-1">
                <button
                  type="button"
                  onClick={() => navigateTo('orders')}
                  className={`w-full h-[28px] px-2 rounded-[6px] flex items-center text-[12px] font-medium tracking-[-0.05em] transition-colors cursor-pointer border-none text-left ${
                    currentView === 'orders' || currentView === 'order-detail'
                      ? 'bg-[#F6F6F6] text-[#0F0F0F] font-semibold'
                      : 'text-[#7F7E83] hover:text-[#0F0F0F] hover:bg-[#FAFAFA]'
                  }`}
                >
                  Orders
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('returns')}
                  className={`w-full h-[28px] px-2 rounded-[6px] flex items-center text-[12px] font-medium tracking-[-0.05em] transition-colors cursor-pointer border-none text-left ${
                    currentView === 'returns'
                      ? 'bg-[#F6F6F6] text-[#0F0F0F] font-semibold'
                      : 'text-[#7F7E83] hover:text-[#0F0F0F] hover:bg-[#FAFAFA]'
                  }`}
                >
                  Returns
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* Sidebar Footer: Quick Sign out */}
      <div className="pt-4 border-t border-[#ECECEC] px-1">
        <button
          type="button"
          onClick={logout}
          className="w-full h-[32px] px-2 rounded-[6px] flex items-center gap-2 text-[12px] font-medium text-[#7F7E83] hover:text-red-600 hover:bg-red-50/60 transition-colors cursor-pointer border-none bg-transparent"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
