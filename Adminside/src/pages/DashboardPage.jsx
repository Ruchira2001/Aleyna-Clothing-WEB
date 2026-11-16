import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Menu, 
  Calendar, 
  Eye, 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown 
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export const DashboardPage = () => {
  const { navigateTo, dashboardStats = {}, orders: recentOrders = [], products = [] } = useAdmin();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('desc'); // 'desc' = newest first, 'asc' = oldest first
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  // Filter & Sort real orders
  const filteredOrders = recentOrders
    .filter((order) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        !q ||
        (order.id && order.id.toLowerCase().includes(q)) ||
        (order.customer && order.customer.toLowerCase().includes(q)) ||
        (order.status && order.status.toLowerCase().includes(q));
      const matchesStatus = statusFilter === 'All' || (order.status && order.status.toLowerCase() === statusFilter.toLowerCase());
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const dateA = new Date(a.date || a.raw?.createdAt || 0).getTime();
      const dateB = new Date(b.date || b.raw?.createdAt || 0).getTime();
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / pageSize));
  const validCurrentPage = Math.min(currentPage, totalPages);
  const paginatedOrders = filteredOrders.slice((validCurrentPage - 1) * pageSize, validCurrentPage * pageSize);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Shipped':
        return 'bg-[#E8F8EE] text-[#1E9A4B]';
      case 'Processing':
        return 'bg-[#FEF5ED] text-[#D97706]';
      case 'Delivering':
        return 'bg-[#EFF6FF] text-[#2563EB]';
      case 'Refunded':
        return 'bg-[#F3EFFE] text-[#7C3AED]';
      case 'Cancelled':
        return 'bg-[#FEECEC] text-[#DC2626]';
      case 'Completed':
        return 'text-[#111111] font-normal';
      default:
        return 'bg-[#E8F8EE] text-[#1E9A4B]';
    }
  };

  const getPaymentBadge = (payment) => {
    switch (payment) {
      case 'Paid':
        return 'text-[#1E9A4B] font-medium';
      case 'Unpaid':
        return 'text-[#D97706] font-medium';
      case 'Refunded':
        return 'text-[#7C3AED] font-medium';
      default:
        return 'text-[#1E9A4B] font-medium';
    }
  };

  return (
    <div 
      className="flex-1 h-screen bg-[#FFFFFF] flex flex-col p-6 sm:p-10 relative overflow-y-auto font-['Inter',sans-serif] text-[#111111] select-none"
    >
      {/* Top Header Row */}
      <div className="w-full flex items-center justify-between pb-6">
        <h1 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-none m-0">
          Overview
        </h1>

        {/* Top Right Add Product Button */}
        <button
          type="button"
          onClick={() => navigateTo('add-product')}
          className="h-[52px] px-6 rounded-[42px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white flex items-center gap-2 cursor-pointer transition-all shadow-xs"
        >
          <Plus className="w-5 h-5 text-white" strokeWidth={2.2} />
          <span className="text-[16px] font-normal tracking-[-0.05em] leading-none text-white">
            Add Product
          </span>
        </button>
      </div>

      {/* Stats Summary Cards Row (matching Orders & Returns overview style) */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Card 1: Total Revenue */}
        <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-normal text-[#7F7E83]">Total Revenue</span>
            <span className="text-[12px] font-normal text-[#000000]">All Time</span>
          </div>
          <div className="text-[28px] font-medium text-[#000000] tracking-tight mt-3">
            {dashboardStats?.totalRevenue || 'Rs.0'}
          </div>
        </div>

        {/* Card 2: Total Orders */}
        <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-normal text-[#7F7E83]">Total Orders</span>
            <span className="text-[12px] font-normal text-[#000000]">
              {dashboardStats?.todayOrders !== undefined && dashboardStats?.todayOrders > 0 
                ? `${dashboardStats.todayOrders} Today` 
                : 'All Time'}
            </span>
          </div>
          <div className="text-[28px] font-medium text-[#000000] tracking-tight mt-3">
            {dashboardStats?.totalOrders !== undefined ? dashboardStats.totalOrders : recentOrders.length}
          </div>
        </div>

        {/* Card 3: Active Catalog */}
        <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-normal text-[#7F7E83]">Active Catalog</span>
            <span className="text-[12px] font-normal text-[#000000]">Products</span>
          </div>
          <div className="text-[28px] font-medium text-[#000000] tracking-tight mt-3">
            {dashboardStats?.activeProducts || dashboardStats?.totalProducts || products.length || 0}
          </div>
        </div>

        {/* Card 4: Store Performance */}
        <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-normal text-[#7F7E83]">Store Performance</span>
            <span className="text-[12px] font-normal text-[#1E9A4B]">Healthy</span>
          </div>
          <div className="text-[28px] font-medium text-[#1E9A4B] tracking-tight mt-3">
            {dashboardStats?.storePerformance || '100%'}
          </div>
        </div>
      </div>

      {/* Search Bar & Action Filters Row */}
      <div className="w-full flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-6">
        {/* Search Bar */}
        <div className="relative w-full max-w-[632px] h-[48px]">
          <Search 
            className="w-5 h-5 text-[#7F7E83] absolute left-6 top-1/2 -translate-y-1/2 pointer-events-none" 
            strokeWidth={1.8}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search Overview / Orders..."
            className="w-full h-full pl-[56px] pr-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#414143] placeholder-[#414143] font-normal tracking-[-0.05em] bg-white focus:outline-none focus:border-[#000000] transition-colors"
          />
        </div>

        {/* Right Action Filter Buttons */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="h-[48px] px-5 pr-8 rounded-[35px] border border-[#EEEEEE] bg-white hover:bg-[#FAFAFA] active:bg-[#F2F2F2] text-[14px] font-medium tracking-[-0.05em] text-[#000000] transition-colors cursor-pointer appearance-none outline-none"
            >
              <option value="All">Show All Activity</option>
              <option value="Shipped">Shipped</option>
              <option value="Processing">Processing</option>
              <option value="Delivering">Delivering</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            <ChevronDown className="w-4 h-4 text-[#000000] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <button
            type="button"
            onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
            className="h-[48px] px-5 rounded-[35px] border border-[#EEEEEE] bg-white hover:bg-[#FAFAFA] active:bg-[#F2F2F2] flex items-center gap-2 text-[14px] font-medium tracking-[-0.05em] text-[#000000] transition-colors cursor-pointer"
            title="Toggle Sort Order"
          >
            <Calendar className="w-4 h-4 text-[#000000]" strokeWidth={2} />
            <span>Sort Date: {sortOrder === 'desc' ? 'Newest' : 'Oldest'}</span>
          </button>
        </div>
      </div>

      {/* Orders Table Card */}
      <div className="w-full bg-white rounded-[16px] overflow-hidden border border-[#ECECEC] shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex-1 flex flex-col justify-between">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8F8F8] border-b border-[#ECECEC] text-[14px] font-medium text-[#000000] tracking-[-0.02em]">
                <th className="py-4 px-6 text-left">Order ID</th>
                <th className="py-4 px-6 text-left">Customer</th>
                <th className="py-4 px-6 text-left">Date</th>
                <th className="py-4 px-6 text-left">Items</th>
                <th className="py-4 px-6 text-left">Total</th>
                <th className="py-4 px-6 text-center">Payment</th>
                <th className="py-4 px-6 text-center">Status</th>
                <th className="py-4 px-6 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECECEC] bg-white text-[14px]">
              {paginatedOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-[#7F7E83] text-[14px]">
                    No activity found matching your search or filter.
                  </td>
                </tr>
              ) : (
                paginatedOrders.map((order, index) => (
                  <tr 
                    key={`${order.id}-${index}`} 
                    onClick={() => navigateTo('order-detail', order.id)}
                    className="hover:bg-[#FAFAFA]/80 transition-colors cursor-pointer"
                  >
                    <td className="py-4 px-6 font-medium text-[14px] text-[#000000]">
                      {order.id}
                    </td>
                    <td className="py-4 px-6 text-[14px] text-[#000000] font-normal">
                      {order.customer}
                    </td>
                    <td className="py-4 px-6 text-[14px] text-[#000000] font-normal">
                      {order.date}
                    </td>
                    <td className="py-4 px-6 text-[14px] text-[#000000] font-normal">
                      {order.items}
                    </td>
                    <td className="py-4 px-6 text-[14px] text-[#000000] font-medium">
                      {order.total}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-[12px] ${getPaymentBadge(order.payment)}`}>
                        {order.payment}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-[12px] ${getStatusBadge(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateTo('order-detail', order.id);
                        }}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-[#7F7E83] hover:text-[#000000] hover:bg-neutral-100 transition-colors cursor-pointer border-none bg-transparent mx-auto"
                        title="View Order Details"
                      >
                        <Eye className="w-4 h-4 stroke-[1.8]" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pages Bottom Pagination Footer matching Figma specs */}
      <div className="w-full border-t border-[#EEEEEE] mt-6 pt-5 pb-2 flex items-center justify-between text-[14px] text-[#7F7E83]">
        <div className="text-[14px] font-normal text-[#7F7E83]">
          Page {validCurrentPage} of {totalPages}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={validCurrentPage <= 1}
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            className="w-8 h-8 rounded-full border border-[#EEEEEE] bg-white hover:border-black flex items-center justify-center text-[#7F7E83] hover:text-black cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            title="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
            <button
              key={pNum}
              type="button"
              onClick={() => setCurrentPage(pNum)}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-medium cursor-pointer transition-colors ${
                validCurrentPage === pNum
                  ? 'bg-black text-white'
                  : 'text-[#7F7E83] hover:text-black hover:bg-neutral-100'
              }`}
            >
              {pNum}
            </button>
          ))}

          <button
            type="button"
            disabled={validCurrentPage >= totalPages}
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            className="w-8 h-8 rounded-full border border-[#EEEEEE] bg-white hover:border-black flex items-center justify-center text-[#7F7E83] hover:text-black cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Data per table selector with ChevronDown on the LEFT */}
        <div className="relative">
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="flex items-center h-[38px] pl-8 pr-4 rounded-[35px] border border-[#EEEEEE] text-[13px] text-[#000000] bg-white cursor-pointer hover:bg-neutral-50 transition-colors appearance-none outline-none font-medium"
          >
            <option value={6}>6 Data per table</option>
            <option value={8}>8 Data per table</option>
            <option value={10}>10 Data per table</option>
          </select>
          <ChevronDown className="w-4 h-4 text-[#000000] stroke-[1.8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
