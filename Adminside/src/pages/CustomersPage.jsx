import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Menu, 
  Calendar, 
  Eye, 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown,
  X,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  Trash2,
  Edit2,
  Check,
  AlertCircle,
  Loader2,
  Copy,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { adminApi } from '../services/api';

export const CustomersPage = () => {
  const { customers = [], orders = [], addCustomer, updateCustomer, deleteCustomer, navigateTo } = useAdmin();

  // Tab State: 'customers' or 'subscribers'
  const [activeTab, setActiveTab] = useState('customers');

  // Subscribers State
  const [subscribers, setSubscribers] = useState([]);
  const [subscribersLoading, setSubscribersLoading] = useState(false);
  const [subscribersSearch, setSubscribersSearch] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);
  const [deleteSubId, setDeleteSubId] = useState(null);

  const fetchSubscribers = async () => {
    setSubscribersLoading(true);
    try {
      const res = await adminApi.getNewsletterSubscribers();
      if (res && res.success) {
        setSubscribers(res.subscribers || []);
      }
    } catch (e) {
      console.error('Failed to fetch newsletter subscribers:', e);
    } finally {
      setSubscribersLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const handleCopyAllEmails = () => {
    if (!subscribers.length) return;
    const emailList = subscribers.map(s => s.email).join(', ');
    navigator.clipboard.writeText(emailList);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 3000);
  };

  const handleDeleteSubscriber = async (id) => {
    try {
      const res = await adminApi.deleteNewsletterSubscriber(id);
      if (res && res.success) {
        setSubscribers(prev => prev.filter(s => s._id !== id));
        setDeleteSubId(null);
        setFeedbackMsg({ type: 'success', text: 'Subscriber deleted successfully.' });
      } else {
        setFeedbackMsg({ type: 'error', text: res?.message || 'Failed to delete subscriber.' });
      }
    } catch {
      setFeedbackMsg({ type: 'error', text: 'Error deleting subscriber.' });
    }
  };

  const filteredSubscribers = subscribers.filter(s => 
    !subscribersSearch || s.email.toLowerCase().includes(subscribersSearch.toLowerCase())
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOption, setSortOption] = useState('date-desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewCustomer, setViewCustomer] = useState(null);
  const [editCustomer, setEditCustomer] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState(null);

  // Add form fields
  const [addForm, setAddForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: 'Colombo',
    country: 'Sri Lanka',
    street: '',
    postalCode: ''
  });

  // Calculate live stats
  const totalCustomersCount = customers.length;
  const activeCustomersCount = customers.filter(c => (c.ordersCount || 0) > 0).length;
  const totalCustomerOrders = customers.reduce((sum, c) => sum + (c.ordersCount || 0), 0);
  const totalCustomerSpendNum = customers.reduce((sum, c) => sum + (c.totalSpent || 0), 0);
  const totalCustomerSpend = `Rs.${totalCustomerSpendNum.toLocaleString()}`;

  // Filtering & Sorting
  const filteredCustomers = customers
    .filter((c) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        !q ||
        (c.customerId && c.customerId.toLowerCase().includes(q)) ||
        (c.name && c.name.toLowerCase().includes(q)) ||
        (c.email && c.email.toLowerCase().includes(q)) ||
        (c.phone && c.phone.toLowerCase().includes(q)) ||
        (c.contact && c.contact.toLowerCase().includes(q)) ||
        (c.city && c.city.toLowerCase().includes(q));

      const matchesStatus = 
        statusFilter === 'All' || 
        (c.status && c.status.toLowerCase() === statusFilter.toLowerCase());

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortOption === 'date-desc') {
        const dA = new Date(a.createdAt || 0).getTime();
        const dB = new Date(b.createdAt || 0).getTime();
        return dB - dA;
      } else if (sortOption === 'date-asc') {
        const dA = new Date(a.createdAt || 0).getTime();
        const dB = new Date(b.createdAt || 0).getTime();
        return dA - dB;
      } else if (sortOption === 'orders-desc') {
        return (b.ordersCount || 0) - (a.ordersCount || 0);
      } else if (sortOption === 'spend-desc') {
        return (b.totalSpent || 0) - (a.totalSpent || 0);
      } else if (sortOption === 'name-asc') {
        return (a.name || '').localeCompare(b.name || '');
      }
      return 0;
    });

  const totalPages = Math.max(1, Math.ceil(filteredCustomers.length / pageSize));
  const validCurrentPage = Math.min(currentPage, totalPages);
  const paginatedCustomers = filteredCustomers.slice((validCurrentPage - 1) * pageSize, validCurrentPage * pageSize);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'VIP':
        return 'bg-[#F3EFFE] text-[#7C3AED] font-medium';
      case 'Active':
        return 'bg-[#E8F8EE] text-[#1E9A4B] font-medium';
      case 'New':
        return 'bg-[#FEF5ED] text-[#D97706] font-medium';
      default:
        return 'bg-[#F6F6F6] text-[#7F7E83] font-medium';
    }
  };

  // Add Customer Handler
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!addForm.firstName || !addForm.lastName || !addForm.email) {
      setFeedbackMsg({ type: 'error', text: 'Please fill in First Name, Last Name, and Email.' });
      return;
    }

    setActionLoading(true);
    setFeedbackMsg(null);
    try {
      const res = await addCustomer(addForm);
      if (res && res.success) {
        setIsAddModalOpen(false);
        setAddForm({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          city: 'Colombo',
          country: 'Sri Lanka',
          street: '',
          postalCode: ''
        });
        setFeedbackMsg({ type: 'success', text: 'Customer created successfully!' });
      } else {
        setFeedbackMsg({ type: 'error', text: res?.message || 'Failed to create customer.' });
      }
    } catch (err) {
      setFeedbackMsg({ type: 'error', text: err.message || 'Error creating customer.' });
    } finally {
      setActionLoading(false);
    }
  };

  // Update Customer Handler
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editCustomer) return;

    setActionLoading(true);
    try {
      const res = await updateCustomer(editCustomer.id || editCustomer._id, editCustomer);
      if (res && res.success) {
        setEditCustomer(null);
        setFeedbackMsg({ type: 'success', text: 'Customer details updated successfully!' });
      } else {
        setFeedbackMsg({ type: 'error', text: res?.message || 'Failed to update customer.' });
      }
    } catch (err) {
      setFeedbackMsg({ type: 'error', text: err.message });
    } finally {
      setActionLoading(false);
    }
  };

  // Delete Customer Handler
  const handleDeleteCustomer = async (id, name) => {
    if (!window.confirm(`Are you sure you want to remove customer "${name}"?`)) return;

    setActionLoading(true);
    try {
      const res = await deleteCustomer(id);
      if (res && res.success) {
        if (viewCustomer && (viewCustomer.id === id || viewCustomer._id === id)) {
          setViewCustomer(null);
        }
        setFeedbackMsg({ type: 'success', text: `Customer "${name}" removed successfully.` });
      }
    } catch (err) {
      setFeedbackMsg({ type: 'error', text: err.message });
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div 
      className="flex-1 h-screen bg-[#FFFFFF] flex flex-col p-6 sm:p-10 relative overflow-y-auto font-['Inter',sans-serif] text-[#111111] select-none"
    >
      {/* Top Header Row */}
      <div className="w-full flex items-center justify-between pb-6">
        <div>
          <h1 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-none m-0">
            {activeTab === 'customers' ? 'Customers' : 'Newsletter Subscribers'}
          </h1>
          <p className="text-[13px] text-[#7F7E83] mt-1 mb-0">
            {activeTab === 'customers'
              ? 'Manage your store customers, order histories, and contact info in real-time.'
              : 'View, search, and export email subscribers collected from your store newsletter.'}
          </p>
        </div>

        {/* Top Right Action Button(s) */}
        {activeTab === 'customers' ? (
          <button
            type="button"
            onClick={() => {
              setFeedbackMsg(null);
              setIsAddModalOpen(true);
            }}
            className="h-[52px] px-6 rounded-[42px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white flex items-center gap-2 cursor-pointer transition-all shadow-xs"
          >
            <Plus className="w-5 h-5 text-white" strokeWidth={2.2} />
            <span className="text-[16px] font-normal tracking-[-0.05em] leading-none text-white">
              Add New Customer
            </span>
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={fetchSubscribers}
              disabled={subscribersLoading}
              className="h-[44px] px-4 rounded-[42px] border border-[#E5E5E5] bg-white hover:bg-neutral-50 text-[#111111] flex items-center gap-2 cursor-pointer transition-colors text-[13px]"
            >
              <RefreshCw className={`w-4 h-4 ${subscribersLoading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleCopyAllEmails}
              disabled={!subscribers.length}
              className="h-[44px] px-5 rounded-[42px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white flex items-center gap-2 cursor-pointer transition-all text-[13px] disabled:opacity-50"
            >
              {copySuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Copied {subscribers.length} Emails!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy All Emails</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 mb-6 border-b border-[#ECECEC] pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('customers')}
          className={`px-4 py-2 rounded-[8px] text-[13px] font-medium transition-colors cursor-pointer border-none ${
            activeTab === 'customers'
              ? 'bg-[#111111] text-white'
              : 'bg-transparent text-[#7F7E83] hover:text-[#111111] hover:bg-neutral-100'
          }`}
        >
          Customers ({customers.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('subscribers');
            fetchSubscribers();
          }}
          className={`px-4 py-2 rounded-[8px] text-[13px] font-medium transition-colors cursor-pointer border-none flex items-center gap-2 ${
            activeTab === 'subscribers'
              ? 'bg-[#111111] text-white'
              : 'bg-transparent text-[#7F7E83] hover:text-[#111111] hover:bg-neutral-100'
          }`}
        >
          <span>Newsletter Subscribers</span>
          <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
            activeTab === 'subscribers' ? 'bg-white/20 text-white' : 'bg-[#EAEAEA] text-[#333333]'
          }`}>
            {subscribers.length}
          </span>
        </button>
      </div>

      {/* Notification Banner */}
      {feedbackMsg && (
        <div className={`mb-6 p-4 rounded-[12px] flex items-center justify-between text-[14px] ${
          feedbackMsg.type === 'success' 
            ? 'bg-[#EBFBF0] text-[#1E9A4B] border border-[#BDECC9]' 
            : 'bg-[#FEECEC] text-[#DC2626] border border-[#FECACA]'
        }`}>
          <div className="flex items-center gap-2">
            {feedbackMsg.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            <span>{feedbackMsg.text}</span>
          </div>
          <button 
            type="button" 
            onClick={() => setFeedbackMsg(null)}
            className="text-current font-bold hover:opacity-75 cursor-pointer ml-4"
          >
            ×
          </button>
        </div>
      )}

      {/* Main Tab Content */}
      {activeTab === 'customers' ? (
        <>
          {/* Stats Summary Cards Row (matching Orders Page design) */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Card 1: Total Customers */}
        <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-normal text-[#7F7E83]">Total Customers</span>
            <span className="text-[12px] font-normal text-[#000000]">All time</span>
          </div>
          <div className="text-[28px] font-medium text-[#000000] tracking-tight mt-3">
            {totalCustomersCount}
          </div>
        </div>

        {/* Card 2: Active Buyers */}
        <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-normal text-[#7F7E83]">Active Customers</span>
            <span className="text-[12px] font-normal text-[#000000]">With orders</span>
          </div>
          <div className="text-[28px] font-medium text-[#000000] tracking-tight mt-3">
            {activeCustomersCount}
          </div>
        </div>

        {/* Card 3: Total Orders */}
        <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-normal text-[#7F7E83]">Total Orders</span>
            <span className="text-[12px] font-normal text-[#000000]">Completed</span>
          </div>
          <div className="text-[28px] font-medium text-[#000000] tracking-tight mt-3">
            {totalCustomerOrders}
          </div>
        </div>

        {/* Card 4: Customer Spend */}
        <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-normal text-[#7F7E83]">Total Spend</span>
            <span className="text-[12px] font-normal text-[#000000]">From buyers</span>
          </div>
          <div className="text-[28px] font-medium text-[#000000] tracking-tight mt-3">
            {totalCustomerSpend}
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
            placeholder="Search Customers by ID (e.g. CUS001), name, email or phone"
            className="w-full h-full pl-[56px] pr-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#414143] placeholder-[#414143] font-normal tracking-[-0.05em] bg-white focus:outline-none focus:border-[#000000] transition-colors"
          />
        </div>

        {/* Right Action Filter Buttons */}
        <div className="flex items-center gap-3">
          {/* Status Filter Dropdown */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="h-[48px] px-5 pl-10 pr-8 rounded-[35px] border border-[#EEEEEE] bg-white hover:bg-[#FAFAFA] active:bg-[#F2F2F2] text-[14px] font-medium tracking-[-0.05em] text-[#000000] transition-colors cursor-pointer appearance-none outline-none"
            >
              <option value="All">Show All Customers</option>
              <option value="VIP">VIP</option>
              <option value="Active">Active</option>
              <option value="New">New</option>
            </select>
            <Menu className="w-4 h-4 text-[#000000] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2} />
            <ChevronDown className="w-4 h-4 text-[#000000] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortOption}
              onChange={(e) => {
                setSortOption(e.target.value);
                setCurrentPage(1);
              }}
              className="h-[48px] px-5 pl-10 pr-8 rounded-[35px] border border-[#EEEEEE] bg-white hover:bg-[#FAFAFA] active:bg-[#F2F2F2] text-[14px] font-medium tracking-[-0.05em] text-[#000000] transition-colors cursor-pointer appearance-none outline-none"
            >
              <option value="date-desc">Sort by Joined: Newest</option>
              <option value="date-asc">Sort by Joined: Oldest</option>
              <option value="orders-desc">Orders: High to Low</option>
              <option value="spend-desc">Spend: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
            <Calendar className="w-4 h-4 text-[#000000] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2} />
            <ChevronDown className="w-4 h-4 text-[#000000] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Customers Table Card (Matching Orders Table Layout) */}
      <div className="w-full bg-white rounded-[16px] overflow-hidden border border-[#ECECEC] shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex-1 flex flex-col justify-between">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8F8F8] border-b border-[#ECECEC] text-[14px] font-medium text-[#000000] tracking-[-0.02em]">
                <th className="py-4 px-6 text-left">Customer ID</th>
                <th className="py-4 px-6 text-left">Name</th>
                <th className="py-4 px-6 text-left">Contact</th>
                <th className="py-4 px-6 text-left">Email</th>
                <th className="py-4 px-6 text-center">Number of Orders</th>
                <th className="py-4 px-6 text-left">Total Spent</th>
                <th className="py-4 px-6 text-center">Status</th>
                <th className="py-4 px-6 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECECEC] bg-white text-[14px]">
              {paginatedCustomers.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-[#7F7E83] text-[14px]">
                    No customers found matching your search or filters.
                  </td>
                </tr>
              ) : (
                paginatedCustomers.map((cust) => (
                  <tr 
                    key={cust.id || cust._id}
                    onClick={() => setViewCustomer(cust)}
                    className="hover:bg-[#FAFAFA]/80 transition-colors cursor-pointer"
                  >
                    {/* Customer ID */}
                    <td className="py-4 px-6 font-semibold text-[14px] text-[#000000]">
                      {cust.customerId || 'CUS001'}
                    </td>

                    {/* Customer Name */}
                    <td className="py-4 px-6 text-[14px] text-[#000000] font-medium">
                      {cust.name}
                    </td>

                    {/* Contact */}
                    <td className="py-4 px-6 text-[14px] text-[#414143] font-normal">
                      {cust.contact || cust.phone || 'N/A'}
                    </td>

                    {/* Email */}
                    <td className="py-4 px-6 text-[14px] text-[#414143] font-normal">
                      {cust.email}
                    </td>

                    {/* Number of Orders */}
                    <td className="py-4 px-6 text-center text-[14px] text-[#000000] font-medium">
                      <span className="inline-block px-3 py-1 rounded-full bg-neutral-100 text-[#111111] text-[12px]">
                        {cust.ordersCount || 0} Orders
                      </span>
                    </td>

                    {/* Total Spent */}
                    <td className="py-4 px-6 text-[14px] text-[#000000] font-medium">
                      {cust.formattedSpent || `Rs.${(cust.totalSpent || 0).toLocaleString()}`}
                    </td>

                    {/* Status */}
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-[12px] ${getStatusBadge(cust.status)}`}>
                        {cust.status || 'Active'}
                      </span>
                    </td>

                    {/* Action Buttons */}
                    <td className="py-4 px-6 text-center">
                      <div className="flex items-center justify-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => setViewCustomer(cust)}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-[#7F7E83] hover:text-[#000000] hover:bg-neutral-100 transition-colors cursor-pointer border-none bg-transparent"
                          title="View Customer Orders & Profile"
                        >
                          <Eye className="w-4 h-4 stroke-[1.8]" />
                        </button>

                        <button
                          type="button"
                          onClick={() => setEditCustomer({ ...cust })}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-[#7F7E83] hover:text-[#000000] hover:bg-neutral-100 transition-colors cursor-pointer border-none bg-transparent"
                          title="Edit Customer"
                        >
                          <Edit2 className="w-3.5 h-3.5 stroke-[1.8]" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteCustomer(cust.id || cust._id, cust.name)}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-[#7F7E83] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer border-none bg-transparent"
                          title="Delete Customer"
                        >
                          <Trash2 className="w-3.5 h-3.5 stroke-[1.8]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pages Bottom Pagination Footer (Matching Orders Page footer) */}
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

        {/* Right: Data per table selector */}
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
      </>
    ) : (
      <div className="w-full flex flex-col">
        {/* Subscribers Stats Summary Row */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-normal text-[#7F7E83]">Total Subscribers</span>
              <span className="text-[12px] font-normal text-[#000000]">All time</span>
            </div>
            <div className="text-[28px] font-medium text-[#000000] tracking-tight mt-3">
              {subscribers.length}
            </div>
          </div>

          <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-normal text-[#7F7E83]">Active Subscribers</span>
              <span className="text-[12px] font-normal text-[#1E9A4B]">Active</span>
            </div>
            <div className="text-[28px] font-medium text-[#000000] tracking-tight mt-3">
              {subscribers.filter(s => s.status === 'active').length}
            </div>
          </div>

          <div className="bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-normal text-[#7F7E83]">Signup Source</span>
              <span className="text-[12px] font-normal text-[#000000]">Store Footer</span>
            </div>
            <div className="text-[28px] font-medium text-[#000000] tracking-tight mt-3">
              {subscribers.filter(s => s.source === 'footer').length}
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div className="relative w-full max-w-[480px] h-[48px] mb-6">
          <Search 
            className="w-5 h-5 text-[#7F7E83] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" 
            strokeWidth={1.8}
          />
          <input
            type="text"
            value={subscribersSearch}
            onChange={(e) => setSubscribersSearch(e.target.value)}
            placeholder="Search subscriber by email address..."
            className="w-full h-full pl-12 pr-4 bg-[#F8F8F8] border border-transparent rounded-[35px] text-[13px] text-[#000000] placeholder-[#7F7E83] focus:outline-none focus:border-[#CCCCCC] focus:bg-white transition-all font-medium"
          />
        </div>

        {/* Subscribers Table */}
        <div className="w-full bg-white border border-[#ECECEC] rounded-[16px] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          {subscribersLoading ? (
            <div className="py-20 flex flex-col items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-[#111111] mb-2" />
              <span className="text-[14px] text-[#7F7E83]">Loading subscribers...</span>
            </div>
          ) : filteredSubscribers.length === 0 ? (
            <div className="py-20 flex flex-col items-center justify-center text-center px-4">
              <div className="w-12 h-12 rounded-full bg-[#FAF5F1] flex items-center justify-center mb-3">
                <Mail className="w-6 h-6 text-[#111111]" />
              </div>
              <h3 className="text-[16px] font-medium text-[#111111] m-0">No subscribers found</h3>
              <p className="text-[13px] text-[#7F7E83] mt-1 max-w-[360px]">
                {subscribersSearch 
                  ? `No subscribers matching "${subscribersSearch}".`
                  : 'Subscribers will appear here when customers enter their email in the website footer.'}
              </p>
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#ECECEC] bg-[#FAFAFA] text-[12px] font-semibold text-[#7F7E83]">
                    <th className="py-3.5 px-6">Email Address</th>
                    <th className="py-3.5 px-6">Date Subscribed</th>
                    <th className="py-3.5 px-6">Source</th>
                    <th className="py-3.5 px-6">Status</th>
                    <th className="py-3.5 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECECEC] text-[13px]">
                  {filteredSubscribers.map((sub) => (
                    <tr key={sub._id} className="hover:bg-[#FDFDFD] transition-colors">
                      <td className="py-4 px-6 font-medium text-[#111111]">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-[#F6F6F6] flex items-center justify-center shrink-0">
                            <Mail className="w-4 h-4 text-[#7F7E83]" />
                          </div>
                          <span>{sub.email}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-[#7F7E83]">
                        {new Date(sub.subscribedAt || sub.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </td>
                      <td className="py-4 px-6 text-[#111111] font-medium">
                        {sub.source === 'footer' ? 'Website Footer' : sub.source || 'Store'}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                          sub.status === 'active' 
                            ? 'bg-[#E8F8EE] text-[#1E9A4B]' 
                            : 'bg-[#FEECEC] text-[#DC2626]'
                        }`}>
                          {sub.status === 'active' ? 'Active' : 'Unsubscribed'}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          type="button"
                          onClick={() => setDeleteSubId(sub._id)}
                          className="p-1.5 rounded-[6px] text-[#7F7E83] hover:text-[#DC2626] hover:bg-[#FEECEC] transition-colors cursor-pointer border-none bg-transparent"
                          title="Delete Subscriber"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    )}

    {/* Delete Subscriber Confirmation Modal */}
    {deleteSubId && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
        <div className="bg-white rounded-[18px] max-w-[420px] w-full p-6 shadow-2xl animate-scaleUp">
          <h3 className="text-[18px] font-medium text-[#111111] m-0">Remove Subscriber?</h3>
          <p className="text-[13px] text-[#7F7E83] mt-2 mb-6">
            Are you sure you want to remove this subscriber from your newsletter list? They will no longer receive marketing emails.
          </p>
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setDeleteSubId(null)}
              className="px-4 py-2 rounded-[8px] border border-[#E5E5E5] text-[13px] font-medium text-[#111111] hover:bg-neutral-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => handleDeleteSubscriber(deleteSubId)}
              className="px-4 py-2 rounded-[8px] bg-[#DC2626] text-white text-[13px] font-medium hover:bg-red-700 cursor-pointer border-none"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    )}

      {/* MODAL 1: ADD NEW CUSTOMER MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-[20px] max-w-[560px] w-full p-6 sm:p-8 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between pb-4 border-b border-[#ECECEC]">
              <h2 className="text-[20px] font-medium text-[#111111] m-0">Add New Customer</h2>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-neutral-100 text-[#7F7E83] hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="mt-6 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px] font-medium text-[#7F7E83] block mb-1.5">First Name *</label>
                  <input
                    type="text"
                    required
                    value={addForm.firstName}
                    onChange={(e) => setAddForm({ ...addForm, firstName: e.target.value })}
                    placeholder="e.g. Kasun"
                    className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#ECECEC] text-[14px] text-[#111111] focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-[#7F7E83] block mb-1.5">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={addForm.lastName}
                    onChange={(e) => setAddForm({ ...addForm, lastName: e.target.value })}
                    placeholder="e.g. Silva"
                    className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#ECECEC] text-[14px] text-[#111111] focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="text-[12px] font-medium text-[#7F7E83] block mb-1.5">Email Address *</label>
                <input
                  type="email"
                  required
                  value={addForm.email}
                  onChange={(e) => setAddForm({ ...addForm, email: e.target.value })}
                  placeholder="e.g. kasun@gmail.com"
                  className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#ECECEC] text-[14px] text-[#111111] focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="text-[12px] font-medium text-[#7F7E83] block mb-1.5">Contact Phone</label>
                <input
                  type="text"
                  value={addForm.phone}
                  onChange={(e) => setAddForm({ ...addForm, phone: e.target.value })}
                  placeholder="e.g. +94 77 123 4567"
                  className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#ECECEC] text-[14px] text-[#111111] focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px] font-medium text-[#7F7E83] block mb-1.5">City</label>
                  <input
                    type="text"
                    value={addForm.city}
                    onChange={(e) => setAddForm({ ...addForm, city: e.target.value })}
                    placeholder="e.g. Colombo"
                    className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#ECECEC] text-[14px] text-[#111111] focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-[#7F7E83] block mb-1.5">Country</label>
                  <input
                    type="text"
                    value={addForm.country}
                    onChange={(e) => setAddForm({ ...addForm, country: e.target.value })}
                    placeholder="e.g. Sri Lanka"
                    className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#ECECEC] text-[14px] text-[#111111] focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#ECECEC] mt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-5 h-[44px] rounded-[8px] border border-[#ECECEC] text-[#111111] text-[14px] font-medium hover:bg-neutral-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="px-6 h-[44px] rounded-[8px] bg-black text-white text-[14px] font-medium hover:bg-neutral-800 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {actionLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  <span>Add Customer</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: VIEW CUSTOMER PROFILE & ORDER HISTORY */}
      {viewCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-[20px] max-w-[650px] w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto animate-scaleUp">
            <div className="flex items-center justify-between pb-4 border-b border-[#ECECEC]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-medium text-[16px]">
                  {viewCustomer.firstName?.[0] || 'C'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-[20px] font-medium text-[#111111] m-0">{viewCustomer.name}</h2>
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] ${getStatusBadge(viewCustomer.status)}`}>
                      {viewCustomer.status}
                    </span>
                  </div>
                  <span className="text-[13px] font-medium text-[#7F7E83]">
                    Customer ID: <strong className="text-black">{viewCustomer.customerId}</strong>
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setViewCustomer(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-neutral-100 text-[#7F7E83] hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Customer Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 p-4 rounded-[12px] bg-[#F9F9F9] border border-[#EFEFEF]">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#7F7E83]" />
                <div>
                  <div className="text-[11px] text-[#7F7E83]">Email Address</div>
                  <div className="text-[13px] font-medium text-[#111111]">{viewCustomer.email}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#7F7E83]" />
                <div>
                  <div className="text-[11px] text-[#7F7E83]">Contact Phone</div>
                  <div className="text-[13px] font-medium text-[#111111]">{viewCustomer.contact || viewCustomer.phone || 'N/A'}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#7F7E83]" />
                <div>
                  <div className="text-[11px] text-[#7F7E83]">Location</div>
                  <div className="text-[13px] font-medium text-[#111111]">
                    {viewCustomer.city || 'Colombo'}, {viewCustomer.country || 'Sri Lanka'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-[#7F7E83]" />
                <div>
                  <div className="text-[11px] text-[#7F7E83]">Total Spend</div>
                  <div className="text-[13px] font-medium text-[#111111]">
                    {viewCustomer.formattedSpent || `Rs.${(viewCustomer.totalSpent || 0).toLocaleString()}`} ({viewCustomer.ordersCount || 0} Orders)
                  </div>
                </div>
              </div>
            </div>

            {/* Related Orders */}
            <div className="mb-6">
              <h3 className="text-[15px] font-medium text-[#111111] mb-3">Order History</h3>
              {(() => {
                const customerOrders = orders.filter(
                  o => o.customer?.email?.toLowerCase() === viewCustomer.email?.toLowerCase() ||
                       (o.user && o.user.toString() === (viewCustomer.id || viewCustomer._id)?.toString())
                );

                if (customerOrders.length === 0) {
                  return (
                    <div className="p-4 rounded-[8px] bg-neutral-50 text-[13px] text-[#7F7E83] text-center">
                      No orders placed by this customer yet.
                    </div>
                  );
                }

                return (
                  <div className="divide-y divide-[#ECECEC] border border-[#ECECEC] rounded-[10px] overflow-hidden">
                    {customerOrders.map(ord => (
                      <div 
                        key={ord.id} 
                        onClick={() => {
                          setViewCustomer(null);
                          navigateTo('order-detail', ord.id);
                        }}
                        className="p-3.5 flex items-center justify-between hover:bg-neutral-50 cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="text-[13px] font-semibold text-black">{ord.id}</div>
                          <div className="text-[12px] text-[#7F7E83]">{ord.date || ord.items}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[13px] font-medium text-black">{ord.total}</div>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-medium">
                            {ord.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#ECECEC]">
              <button
                type="button"
                onClick={() => {
                  setEditCustomer({ ...viewCustomer });
                  setViewCustomer(null);
                }}
                className="px-5 h-[40px] rounded-[8px] border border-[#ECECEC] text-[#111111] text-[13px] font-medium hover:bg-neutral-50"
              >
                Edit Customer Details
              </button>
              <button
                type="button"
                onClick={() => setViewCustomer(null)}
                className="px-6 h-[40px] rounded-[8px] bg-black text-white text-[13px] font-medium hover:bg-neutral-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: EDIT CUSTOMER */}
      {editCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-[20px] max-w-[560px] w-full p-6 sm:p-8 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between pb-4 border-b border-[#ECECEC]">
              <h2 className="text-[20px] font-medium text-[#111111] m-0">Edit Customer ({editCustomer.customerId})</h2>
              <button
                type="button"
                onClick={() => setEditCustomer(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-neutral-100 text-[#7F7E83] hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="mt-6 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px] font-medium text-[#7F7E83] block mb-1.5">First Name</label>
                  <input
                    type="text"
                    required
                    value={editCustomer.firstName || ''}
                    onChange={(e) => setEditCustomer({ ...editCustomer, firstName: e.target.value })}
                    className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#ECECEC] text-[14px] text-[#111111] focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-[#7F7E83] block mb-1.5">Last Name</label>
                  <input
                    type="text"
                    value={editCustomer.lastName || ''}
                    onChange={(e) => setEditCustomer({ ...editCustomer, lastName: e.target.value })}
                    className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#ECECEC] text-[14px] text-[#111111] focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="text-[12px] font-medium text-[#7F7E83] block mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  value={editCustomer.email || ''}
                  onChange={(e) => setEditCustomer({ ...editCustomer, email: e.target.value })}
                  className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#ECECEC] text-[14px] text-[#111111] focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="text-[12px] font-medium text-[#7F7E83] block mb-1.5">Contact Phone</label>
                <input
                  type="text"
                  value={editCustomer.phone || editCustomer.contact || ''}
                  onChange={(e) => setEditCustomer({ ...editCustomer, phone: e.target.value, contact: e.target.value })}
                  className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#ECECEC] text-[14px] text-[#111111] focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px] font-medium text-[#7F7E83] block mb-1.5">City</label>
                  <input
                    type="text"
                    value={editCustomer.city || ''}
                    onChange={(e) => setEditCustomer({ ...editCustomer, city: e.target.value })}
                    className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#ECECEC] text-[14px] text-[#111111] focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-[#7F7E83] block mb-1.5">Country</label>
                  <input
                    type="text"
                    value={editCustomer.country || ''}
                    onChange={(e) => setEditCustomer({ ...editCustomer, country: e.target.value })}
                    className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#ECECEC] text-[14px] text-[#111111] focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#ECECEC] mt-2">
                <button
                  type="button"
                  onClick={() => setEditCustomer(null)}
                  className="px-5 h-[44px] rounded-[8px] border border-[#ECECEC] text-[#111111] text-[14px] font-medium hover:bg-neutral-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="px-6 h-[44px] rounded-[8px] bg-black text-white text-[14px] font-medium hover:bg-neutral-800 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {actionLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomersPage;

