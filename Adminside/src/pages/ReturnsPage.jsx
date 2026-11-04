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

export const ReturnsPage = () => {
  const { navigateTo } = useAdmin();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Return claims mock data matching Screenshot 1
  const returnClaims = [
    {
      id: 'RT11025',
      customer: 'Vinod Canda',
      date: '20 Nov 2026',
      items: '2 Items',
      total: 'Rs.12,400',
      status: 'Awaiting Product'
    },
    {
      id: 'RT11025',
      customer: 'Vinod Canda',
      date: '20 Nov 2026',
      items: '2 Items',
      total: 'Rs.12,400',
      status: 'Inspecting'
    },
    {
      id: 'RT11027',
      customer: 'Vinod Canda',
      date: '20 Nov 2026',
      items: '3 Items',
      total: 'Rs.12,400',
      status: 'Completed'
    },
    {
      id: 'RT11025',
      customer: 'Vinod Canda',
      date: '20 Nov 2026',
      items: '2 Items',
      total: 'Rs.12,400',
      status: 'Awaiting Product'
    },
    {
      id: 'RT11027',
      customer: 'Vinod Canda',
      date: '20 Nov 2026',
      items: '3 Items',
      total: 'Rs.12,400',
      status: 'Completed'
    }
  ];

  const filteredClaims = returnClaims.filter((claim) =>
    claim.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    claim.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    claim.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Awaiting Product':
        return 'bg-[#FEF5ED] text-[#D97706]';
      case 'Inspecting':
        return 'bg-[#F3EFFE] text-[#7C3AED]';
      case 'Completed':
        return 'bg-[#E8F8EE] text-[#1E9A4B]';
      default:
        return 'bg-[#FEF5ED] text-[#D97706]';
    }
  };

  return (
    <div 
      className="flex-1 h-screen bg-[#FFFFFF] flex flex-col p-6 sm:p-10 relative overflow-y-auto font-['Inter',sans-serif] text-[#111111] select-none"
    >
      {/* Top Header Row */}
      <div className="w-full flex items-center justify-between pb-6">
        <h1 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-none m-0">
          Return Orders
        </h1>

        {/* Top Right Add New Order Button */}
        <button
          type="button"
          onClick={() => navigateTo('return-detail')}
          className="h-[52px] px-6 rounded-[42px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white flex items-center gap-2 cursor-pointer transition-all shadow-xs"
        >
          <Plus className="w-5 h-5 text-white" strokeWidth={2.2} />
          <span className="text-[16px] font-normal tracking-[-0.05em] leading-none text-white">
            Add New Order
          </span>
        </button>
      </div>

      {/* Stats Summary Cards Row (matching Screenshot 1) */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Card 1: Total Return Orders */}
        <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-normal text-[#7F7E83]">Total Return Orders</span>
            <span className="text-[12px] font-normal text-[#000000]">All Time</span>
          </div>
          <div className="text-[28px] font-medium text-[#000000] tracking-tight mt-3">
            20
          </div>
        </div>

        {/* Card 2: Return Orders Pending */}
        <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-normal text-[#7F7E83]">Return Orders</span>
            <span className="text-[12px] font-normal text-[#000000]">Pending</span>
          </div>
          <div className="text-[28px] font-medium text-[#000000] tracking-tight mt-3">
            7
          </div>
        </div>

        {/* Card 3: Refund Total */}
        <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-normal text-[#7F7E83]">Refund Total</span>
            <span className="text-[12px] font-normal text-[#000000]">Monthly</span>
          </div>
          <div className="text-[28px] font-medium text-[#000000] tracking-tight mt-3">
            Rs 28,200
          </div>
        </div>

        {/* Card 4: Active Return Rate */}
        <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-normal text-[#7F7E83]">Active Return Rate</span>
            <span className="text-[12px] font-normal text-[#1E9A4B]">Healthy</span>
          </div>
          <div className="text-[28px] font-medium text-[#1E9A4B] tracking-tight mt-3">
            1.4%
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
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Return ID / Customer"
            className="w-full h-full pl-[56px] pr-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#414143] placeholder-[#414143] font-normal tracking-[-0.05em] bg-white focus:outline-none focus:border-[#000000] transition-colors"
          />
        </div>

        {/* Right Action Filter Buttons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="h-[48px] px-5 rounded-[35px] border border-[#EEEEEE] bg-white hover:bg-[#FAFAFA] active:bg-[#F2F2F2] flex items-center gap-2 text-[14px] font-medium tracking-[-0.05em] text-[#000000] transition-colors cursor-pointer"
          >
            <Menu className="w-4 h-4 text-[#000000]" strokeWidth={2} />
            <span>Show All Returns</span>
          </button>

          <button
            type="button"
            className="h-[48px] px-5 rounded-[35px] border border-[#EEEEEE] bg-white hover:bg-[#FAFAFA] active:bg-[#F2F2F2] flex items-center gap-2 text-[14px] font-medium tracking-[-0.05em] text-[#000000] transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#000000]" strokeWidth={2} />
            <span>Sort by Date</span>
          </button>
        </div>
      </div>

      {/* Returns Table Card */}
      <div className="w-full bg-white rounded-[16px] overflow-hidden border border-[#ECECEC] shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex-1 flex flex-col justify-between">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8F8F8] border-b border-[#ECECEC] text-[14px] font-medium text-[#000000] tracking-[-0.02em]">
                <th className="py-4 px-6 text-left">Claim ID</th>
                <th className="py-4 px-6 text-left">Customer</th>
                <th className="py-4 px-6 text-left">Date</th>
                <th className="py-4 px-6 text-left">Items</th>
                <th className="py-4 px-6 text-left">Total</th>
                <th className="py-4 px-6 text-center">Status</th>
                <th className="py-4 px-6 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECECEC] bg-white text-[14px]">
              {filteredClaims.map((claim, index) => (
                <tr key={`${claim.id}-${index}`} className="hover:bg-[#FAFAFA]/80 transition-colors">
                  <td className="py-4 px-6 font-medium text-[14px] text-[#000000]">
                    {claim.id}
                  </td>
                  <td className="py-4 px-6 text-[14px] text-[#000000] font-normal">
                    {claim.customer}
                  </td>
                  <td className="py-4 px-6 text-[14px] text-[#000000] font-normal">
                    {claim.date}
                  </td>
                  <td className="py-4 px-6 text-[14px] text-[#000000] font-normal">
                    {claim.items}
                  </td>
                  <td className="py-4 px-6 text-[14px] text-[#000000] font-medium">
                    {claim.total}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-[12px] font-normal ${getStatusBadge(claim.status)}`}>
                      {claim.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <button
                      type="button"
                      onClick={() => navigateTo('return-detail')}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[#7F7E83] hover:text-[#000000] hover:bg-neutral-100 transition-colors cursor-pointer border-none bg-transparent mx-auto"
                      title="View Return Claim Details"
                    >
                      <Eye className="w-4 h-4 stroke-[1.8]" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pages Bottom Pagination Footer matching Screenshot */}
      <div className="w-full border-t border-[#EEEEEE] mt-6 pt-5 pb-2 flex items-center justify-between text-[14px] text-[#7F7E83]">
        <div className="text-[14px] font-normal text-[#7F7E83]">
          Page of 1 of 8
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="w-8 h-8 rounded-full border border-[#EEEEEE] bg-white hover:border-black flex items-center justify-center text-[#7F7E83] hover:text-black cursor-pointer transition-colors"
            title="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-[13px] font-medium"
          >
            1
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage(2)}
            className="w-8 h-8 rounded-full text-[#7F7E83] hover:text-black flex items-center justify-center text-[13px] cursor-pointer hover:bg-neutral-100 transition-colors"
          >
            2
          </button>
          <button
            type="button"
            className="w-8 h-8 rounded-full border border-[#EEEEEE] bg-white hover:border-black flex items-center justify-center text-[#7F7E83] hover:text-black cursor-pointer transition-colors"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          className="flex items-center gap-2.5 h-[38px] px-4 rounded-[35px] border border-[#EEEEEE] text-[13px] text-[#000000] bg-white cursor-pointer hover:bg-neutral-50 transition-colors"
        >
          <ChevronDown className="w-4 h-4 text-[#000000] stroke-[1.8]" />
          <span>6 Data per table</span>
        </button>
      </div>
    </div>
  );
};

export default ReturnsPage;

