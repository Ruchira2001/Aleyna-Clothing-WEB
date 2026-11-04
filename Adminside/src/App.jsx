import React from 'react';
import { useAdmin } from './context/AdminContext';
import { 
  AdminLoginPage, 
  DashboardPage, 
  ProductsPage, 
  AddProductPage,
  CategoriesPage,
  AddCategoryPage,
  CollectionsPage,
  AddCollectionPage,
  OrdersPage,
  OrderDetailPage,
  ReturnsPage,
  ReturnDetailPage
} from './pages';
import { AdminSidebar } from './components/layout/AdminSidebar';

function App() {
  const { currentView, isAuthenticated } = useAdmin();

  // If not authenticated or on login page, show Login View
  if (!isAuthenticated || currentView === 'login') {
    return (
      <div className="w-full h-screen bg-[#FFFFFF] text-[#111111] font-sans antialiased overflow-hidden m-0 p-0">
        <AdminLoginPage />
      </div>
    );
  }

  // Authenticated Admin Shell - Edge to edge, zero outer spaces
  return (
    <div className="w-full h-screen bg-[#FFFFFF] flex font-['Inter',sans-serif] text-[#111111] antialiased m-0 p-0 overflow-hidden">
      {/* Sidebar (width 282px, full height, bg #F6F6F6) */}
      <AdminSidebar />

      {/* Main View Area */}
      <main className="flex-1 flex flex-col min-w-0 h-screen bg-[#FFFFFF] overflow-y-auto">
        {currentView === 'products' && <ProductsPage />}
        {currentView === 'add-product' && <AddProductPage />}
        {currentView === 'categories' && <CategoriesPage />}
        {currentView === 'add-category' && <AddCategoryPage />}
        {currentView === 'collections' && <CollectionsPage />}
        {currentView === 'add-collection' && <AddCollectionPage />}
        {currentView === 'orders' && <OrdersPage />}
        {currentView === 'order-detail' && <OrderDetailPage />}
        {currentView === 'returns' && <ReturnsPage />}
        {currentView === 'return-detail' && <ReturnDetailPage />}
        {currentView === 'dashboard' && <DashboardPage />}
      </main>
    </div>
  );
}

export default App;
