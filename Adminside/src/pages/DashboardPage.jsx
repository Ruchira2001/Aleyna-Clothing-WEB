import React, { useState, useMemo } from 'react';
import {
  Search,
  ChevronDown,
  Eye,
  Check
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import cropFrontImg from '../assets/black-satin-crop-front.png';
import cropBackImg from '../assets/black-satin-crop-back.png';

export const DashboardPage = () => {
  const {
    navigateTo,
    orders = [],
    products = [],
    categories = [],
    returns = [],
    dashboardStats = {},
    setSelectedOrderId,
    setEditingProduct
  } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [userSelectedDayIdx, setUserSelectedDayIdx] = useState(null);
  const [timeRange, setTimeRange] = useState('7d');

  // ─── 1. REALTIME METRICS COMPUTATION (100% REAL DATA) ───
  const metrics = useMemo(() => {
    // Total Sales: Sum from real orders totalAmount / total, or backend stats
    let totalSalesNum = 0;
    if (orders.length > 0) {
      totalSalesNum = orders.reduce((sum, o) => {
        const rawAmt = o.raw?.totalAmount !== undefined
          ? o.raw.totalAmount
          : (typeof o.total === 'string' ? parseFloat(o.total.replace(/[^0-9.]/g, '')) || 0 : (Number(o.total) || 0));
        return sum + rawAmt;
      }, 0);
    } else if (dashboardStats?.rawTotalRevenue) {
      totalSalesNum = dashboardStats.rawTotalRevenue;
    }

    const totalSalesFormatted = totalSalesNum > 0
      ? `Rs ${totalSalesNum.toLocaleString('en-US')}`
      : (dashboardStats?.totalRevenue || 'Rs 0');

    // Total Orders count
    const totalOrdersCount = orders.length > 0
      ? orders.length
      : (dashboardStats?.totalOrders || 0);

    // Total Products count
    const totalProductsCount = products.length > 0
      ? products.length
      : (dashboardStats?.totalProducts || 0);

    // Return Rate: (real returns count / real orders count) * 100
    const rawRate = (totalOrdersCount > 0 && returns.length > 0)
      ? ((returns.length / totalOrdersCount) * 100).toFixed(1)
      : (dashboardStats?.returnRate ? parseFloat(dashboardStats.returnRate).toFixed(1) : '0.0');

    return {
      totalSales: totalSalesFormatted,
      totalOrders: totalOrdersCount,
      totalProducts: totalProductsCount,
      returnRate: `${rawRate}%`,
      isHealthy: parseFloat(rawRate) < 5
    };
  }, [orders, products, returns, dashboardStats]);

  // ─── 2. REALTIME 7-DAY LINE CHART (100% REAL DATA FROM ORDERS) ───
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const realWeeklyData = useMemo(() => {
    // Calculate 7 days of the current week (Monday to Sunday)
    const now = new Date();
    const currentDay = now.getDay();
    const diffToMonday = (currentDay + 6) % 7; // Monday = 0
    const monday = new Date(now);
    monday.setDate(now.getDate() - diffToMonday);
    monday.setHours(0, 0, 0, 0);

    return daysOfWeek.map((dayName, idx) => {
      const targetDate = new Date(monday);
      targetDate.setDate(monday.getDate() + idx);
      const nextDate = new Date(targetDate);
      nextDate.setDate(targetDate.getDate() + 1);

      // Sum all real orders that were created on this day
      let daySum = 0;
      let matchingOrdersCount = 0;

      orders.forEach(o => {
        const orderDateStr = o.raw?.createdAt || o.createdAt || o.date;
        if (orderDateStr) {
          const d = new Date(orderDateStr);
          // Check if same calendar day or matching day of week
          const isSameDayOfWeek = (d.getDay() + 6) % 7 === idx;
          const isSameDate = d >= targetDate && d < nextDate;

          if (isSameDate || isSameDayOfWeek) {
            const rawAmt = o.raw?.totalAmount !== undefined
              ? o.raw.totalAmount
              : (typeof o.total === 'string' ? parseFloat(o.total.replace(/[^0-9.]/g, '')) || 0 : (Number(o.total) || 0));
            daySum += rawAmt;
            matchingOrdersCount++;
          }
        }
      });

      return {
        day: dayName,
        amount: daySum,
        ordersCount: matchingOrdersCount,
        date: targetDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
      };
    });
  }, [orders]);

  // Determine active/highlighted day (peak sales day or user selected day)
  const peakDayIdx = useMemo(() => {
    let maxIdx = 2; // Default Wednesday
    let maxAmt = -1;
    realWeeklyData.forEach((d, i) => {
      if (d.amount > maxAmt) {
        maxAmt = d.amount;
        maxIdx = i;
      }
    });
    return maxIdx;
  }, [realWeeklyData]);

  const activeDayIdx = userSelectedDayIdx !== null ? userSelectedDayIdx : peakDayIdx;
  const activeDay = realWeeklyData[activeDayIdx] || realWeeklyData[2];

  // SVG Curve generation based on real data
  const maxDayAmount = useMemo(() => {
    const highest = Math.max(...realWeeklyData.map(d => d.amount));
    return highest > 0 ? highest * 1.2 : 1000;
  }, [realWeeklyData]);

  const chartPoints = useMemo(() => {
    return realWeeklyData.map((d, i) => {
      const x = 50 + i * 100;
      // y ranges from 155 (0 sales) to 40 (max sales)
      const y = 155 - (d.amount / maxDayAmount) * 115;
      return { x, y };
    });
  }, [realWeeklyData, maxDayAmount]);

  const pathD = useMemo(() => {
    return chartPoints.reduce((acc, pt, i, arr) => {
      if (i === 0) return `M ${pt.x} ${pt.y}`;
      const prev = arr[i - 1];
      const cpX = (prev.x + pt.x) / 2;
      return `${acc} C ${cpX} ${prev.y}, ${cpX} ${pt.y}, ${pt.x} ${pt.y}`;
    }, '');
  }, [chartPoints]);

  // ─── 3. REALTIME PIE / DONUT CHART (100% REAL DATA FROM PRODUCTS) ───
  const catColorPalette = ['#991B1B', '#F59E0B', '#10B981', '#0D9488', '#3B82F6', '#7C3AED', '#6B7280'];

  const categoryBreakdown = useMemo(() => {
    // Count real products grouped by category
    const countMap = {};
    products.forEach(p => {
      let rawCat = (p.category || 'Other').trim();
      // Clean title case (e.g. "TOPS" -> "Tops", "MINI DRESSES" -> "Mini Dresses")
      const cat = rawCat
        .toLowerCase()
        .split(' ')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');

      countMap[cat] = (countMap[cat] || 0) + 1;
    });

    // Also include any categories defined in the admin catalog that might have 0 products
    categories.forEach(c => {
      const cat = c.name
        .toLowerCase()
        .split(' ')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');

      if (countMap[cat] === undefined) {
        countMap[cat] = 0;
      }
    });

    const entries = Object.entries(countMap);
    // Sort descending by count
    entries.sort((a, b) => b[1] - a[1]);

    return entries.slice(0, 6).map(([name, count], idx) => ({
      name,
      count,
      color: catColorPalette[idx % catColorPalette.length]
    }));
  }, [products, categories]);

  const totalProductsInDonut = useMemo(() => {
    return products.length > 0
      ? products.length
      : categoryBreakdown.reduce((sum, c) => sum + c.count, 0);
  }, [products, categoryBreakdown]);

  // Donut circumference and segments calculation
  const donutCircumference = 2 * Math.PI * 38; // ~238.76
  const donutSegments = useMemo(() => {
    let accumulatedOffset = 0;
    return categoryBreakdown.map(cat => {
      const percentage = totalProductsInDonut > 0 ? cat.count / totalProductsInDonut : 0;
      const strokeLength = percentage * donutCircumference;
      const offset = -accumulatedOffset;
      accumulatedOffset += strokeLength;

      return {
        ...cat,
        strokeDasharray: strokeLength > 0 ? `${Math.max(1, strokeLength - 1.5)} ${donutCircumference - strokeLength + 1.5}` : `0 ${donutCircumference}`,
        strokeDashoffset: offset
      };
    });
  }, [categoryBreakdown, totalProductsInDonut, donutCircumference]);

  // ─── 4. REALTIME RECENT ORDERS (100% REAL DATA FROM ORDERS) ───
  const displayOrders = useMemo(() => {
    let list = orders.map(o => ({
      id: o.id || o.orderNumber || 'AL00000',
      customer: o.customer?.name || o.customer || 'Customer',
      price: o.total ? (String(o.total).startsWith('Rs') ? o.total : `Rs.${o.total}`) : (o.raw?.totalAmount ? `Rs.${o.raw.totalAmount.toLocaleString('en-US')}` : 'Rs.0'),
      status: o.status || 'Pending',
      raw: o
    }));

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(o =>
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.status.toLowerCase().includes(q)
      );
    }

    return list.slice(0, 5);
  }, [orders, searchQuery]);

  const toggleSelectOrder = (id) => {
    setSelectedOrders(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSelectAllOrders = () => {
    if (selectedOrders.length === displayOrders.length && displayOrders.length > 0) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(displayOrders.map((_, i) => i));
    }
  };

  // ─── 5. REALTIME RESTOCK ALERTS (100% REAL DATA FROM PRODUCTS) ───
  const restockAlerts = useMemo(() => {
    // Sort actual products by inventory ascending to highlight low stock items
    const parsedProducts = products.map(p => {
      let invNum = 0;
      if (typeof p.inventory === 'number') {
        invNum = p.inventory;
      } else if (typeof p.inventory === 'string') {
        invNum = parseInt(p.inventory.replace(/[^0-9]/g, '')) || 0;
      }
      return {
        id: p._id || p.id,
        name: p.name || p.title || 'Product',
        stock: invNum,
        left: `${invNum} Left`,
        isLow: invNum <= 5,
        image: p.image || p.images?.[0] || cropFrontImg,
        raw: p
      };
    });

    parsedProducts.sort((a, b) => a.stock - b.stock);
    return parsedProducts.slice(0, 7);
  }, [products]);

  return (
    <div className="flex-1 min-h-screen bg-[#FFFFFF] flex flex-col p-6 sm:p-8 font-['Inter',sans-serif] text-[#111111] select-none overflow-y-auto">
      {/* ─── TOP BAR: Clean Title & Search (Live indicator & refresh button removed) ─── */}
      <div className="w-full flex items-center justify-between mb-6">
        <h1 className="text-[26px] font-semibold text-[#111111] tracking-[-0.03em] m-0">
          Overview
        </h1>

        {/* Right Search Input (Pill shape) */}
          <div className="relative w-full max-w-[280px]">
            <Search className="w-4 h-4 text-[#8E8E93] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.8} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Products"
              className="w-full h-[40px] pl-10 pr-4 rounded-full border border-[#ECECEC] bg-white text-[13px] text-[#111111] placeholder:text-[#8E8E93] focus:outline-none focus:border-black transition-colors"
            />
          </div>
        </div>

        {/* ─── ROW 1: TOP 4 METRICS CARDS (REAL DATA) ─── */}
        <div className="w-full bg-white border border-[#EFEFEF] rounded-[16px] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.02)] mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#ECECEC]">
            {/* 1. Total Sales */}
            <div className="flex flex-col justify-between sm:pr-6 pb-4 sm:pb-0">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#7F7E83] font-normal">Total Sales</span>
                <span className="text-[12px] font-medium text-[#111111]">All Time</span>
              </div>
              <div className="text-[28px] font-medium text-[#111111] mt-3 tracking-[-0.03em]">
                {metrics.totalSales}
              </div>
            </div>

            {/* 2. Orders */}
            <div className="flex flex-col justify-between sm:px-6 py-4 sm:py-0">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#7F7E83] font-normal">Orders</span>
                <span className="text-[12px] font-medium text-[#111111]">All Time</span>
              </div>
              <div className="text-[28px] font-medium text-[#111111] mt-3 tracking-[-0.03em]">
                {metrics.totalOrders}
              </div>
            </div>

            {/* 3. Products */}
            <div className="flex flex-col justify-between sm:px-6 py-4 sm:py-0">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#7F7E83] font-normal">Products</span>
                <span className="text-[12px] font-medium text-[#111111]">All Time</span>
              </div>
              <div className="text-[28px] font-medium text-[#111111] mt-3 tracking-[-0.03em]">
                {metrics.totalProducts}
              </div>
            </div>

            {/* 4. Active Return Rate */}
            <div className="flex flex-col justify-between sm:pl-6 pt-4 sm:pt-0">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#7F7E83] font-normal">Active Return Rate</span>
                <span className={`text-[12px] font-medium ${metrics.isHealthy ? 'text-[#10B981]' : 'text-[#DC2626]'}`}>
                  {metrics.isHealthy ? 'Healthy' : 'Needs Review'}
                </span>
              </div>
                <div className={`text-[28px] font-medium mt-3 tracking-[-0.03em] ${metrics.isHealthy ? 'text-[#10B981]' : 'text-[#DC2626]'}`}>
                  {metrics.returnRate}
                </div>
              </div>
            </div>
          </div>

          {/* ─── ROW 2: SALES OVERVIEW (REAL LINE CHART) & PRODUCTS (REAL PIE/DONUT CHART) ─── */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Left: Real-time Sales Line Chart (2 Columns) */}
            <div className="lg:col-span-2 bg-white border border-[#EFEFEF] rounded-[16px] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex flex-col justify-between">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[15px] font-medium text-[#111111] m-0">
                  Sales Overview
                </h2>
                  <div className="relative">
                    <select
                      value={timeRange}
                      onChange={(e) => setTimeRange(e.target.value)}
                      className="h-[28px] px-2.5 pr-6 rounded-[6px] border border-[#EEEEEE] bg-white text-[12px] text-[#555555] cursor-pointer hover:border-black appearance-none outline-none transition-colors"
                    >
                      <option value="7d">7d</option>
                      <option value="30d">30d</option>
                      <option value="all">All</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#777777] absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Line Chart Area */}
                <div className="relative w-full h-[220px] flex flex-col justify-between">
                  {/* Grid background lines */}
                  <div className="absolute inset-0 flex justify-between pointer-events-none">
              {
                        daysOfWeek.map((d, i) => (
                          <div
                            key={d}
                            className={`h-full border-r ${i === activeDayIdx ? 'border-purple-200 bg-purple-50/15' : 'border-[#F5F5F5]'} flex-1 last:border-r-0 transition-colors`}
                          />
                        ))
                      }
            </div>

                  {/* SVG Smooth Curve from Real Sales Data */}
                  <svg className="w-full h-[180px] overflow-visible relative z-10" viewBox="0 0 700 180" preserveAspectRatio="none">
                    <path
                      d={pathD}
                      fill="none"
                      stroke="#8B5CF6"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Active Day Vertical Indicator Line */}
                    {chartPoints[activeDayIdx] && (
                      <line
                        x1={chartPoints[activeDayIdx].x}
                        y1={chartPoints[activeDayIdx].y}
                        x2={chartPoints[activeDayIdx].x}
                        y2="180"
                        stroke="#8B5CF6"
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                        opacity="0.6"
                      />
                    )}

                    {/* Point on Active Day */}
                    {chartPoints[activeDayIdx] && (
                      <circle
                        cx={chartPoints[activeDayIdx].x}
                        cy={chartPoints[activeDayIdx].y}
                        r="5"
                        fill="#7C3AED"
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                      />
                    )}
                  </svg>

                  {/* Dynamic Tooltip Popup on Selected Day */}
                  {chartPoints[activeDayIdx] && (
                    <div
                      className="absolute z-20 bg-[#000000] text-white px-3 py-1.5 rounded-[6px] shadow-lg flex flex-col items-center pointer-events-none transition-all duration-200"
                      style={{
                        left: `${(activeDayIdx * (100 / 7)) + (100 / 14)}%`,
                        top: `${Math.max(10, chartPoints[activeDayIdx].y - 45)}px`,
                        transform: 'translateX(-50%)'
                      }}
                    >
                      <span className="text-[12px] font-semibold text-white leading-tight whitespace-nowrap">
                        Rs {activeDay.amount.toLocaleString('en-US')}.00
                      </span>
                      <span className="text-[9px] text-[#A1A1AA] leading-tight mt-0.5 whitespace-nowrap">
                        {activeDay.date}
                      </span>
                    </div>
                  )}

                  {/* Bottom Day Buttons/Labels (Interactive) */}
                  <div className="w-full flex items-center justify-between text-[12px] pt-3 border-t border-[#F0F0F0] relative z-10">
                    {daysOfWeek.map((d, idx) => {
                      const isActive = idx === activeDayIdx;
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setUserSelectedDayIdx(idx)}
                          className={`flex-1 text-center bg-transparent border-none p-0 cursor-pointer transition-colors ${isActive ? 'text-[#7C3AED] font-semibold' : 'text-[#A1A1AA] hover:text-[#555555] font-normal'
                            }`}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right: Real-time Products Donut / Pie Chart (1 Column) */}
              <div className="bg-white border border-[#EFEFEF] rounded-[16px] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-[15px] font-medium text-[#111111] m-0">
                    Products
                  </h2>
                  <span className="text-[12px] font-normal text-[#7F7E83]">
                    {categoryBreakdown.length} Categories
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  {/* Donut Chart with real category percentages */}
                  <div className="relative w-[130px] h-[130px] shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                      {donutSegments.map((seg, i) => (
                        <circle
                          key={i}
                          cx="50"
                          cy="50"
                          r="38"
                          fill="none"
                          stroke={seg.color}
                          strokeWidth="10"
                          strokeDasharray={seg.strokeDasharray}
                          strokeDashoffset={seg.strokeDashoffset}
                          className="transition-all duration-500 ease-out"
                        />
                      ))}
                    </svg>
                    {/* Centered Total Real Products Count */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="text-[26px] font-semibold text-[#111111]">
                        {totalProductsInDonut}
                      </span>
                    </div>
                  </div>

                  {/* Real Category Legend List */}
                  <div className="flex flex-col gap-2.5 flex-1 pr-1">
                        {categoryBreakdown.map((cat) => (
                          <div
                            key={cat.name}
                            onClick={() => navigateTo('products')}
                            className="flex items-center justify-between text-[12px] cursor-pointer hover:opacity-80 transition-opacity"
                            title={`View ${cat.name} products`}
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: cat.color }}
                              />
                              <span className="text-[#666666] font-normal truncate">
                                {cat.name}
                              </span>
                            </div>
                            <span className="font-medium text-[#111111]">
                              {cat.count}
                            </span>
                          </div>
                        ))}
                      </div>
          </div>
                </div>
              </div>

              {/* ─── ROW 3: REAL RECENT ORDERS TABLE & REAL RESTOCK ALERTS ─── */}
              <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Real Orders Table (2 Columns) */}
                <div className="lg:col-span-2 bg-white border border-[#EFEFEF] rounded-[16px] shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex flex-col overflow-hidden">
                  <div className="p-4 px-6 border-b border-[#F0F0F0] flex items-center justify-between">
                    <span className="text-[14px] font-medium text-[#111111]">
                      Recent Activity
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo('orders')}
                      className="text-[12px] font-medium text-[#7C3AED] hover:underline cursor-pointer bg-transparent border-none p-0"
                    >
                      View All Orders ({orders.length})
                    </button>
                  </div>

                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#F0F0F0] text-[13px] font-medium text-[#111111]">
                        <th className="py-4 pl-6 pr-2 w-10">
                          <div
                            onClick={handleSelectAllOrders}
                            className={`w-4 h-4 rounded-[4px] border flex items-center justify-center cursor-pointer transition-colors ${selectedOrders.length === displayOrders.length && displayOrders.length > 0
                                ? 'bg-black border-black text-white'
                                : 'border-[#D1D5DB]'
                              }`}
                          >
                            {selectedOrders.length === displayOrders.length && displayOrders.length > 0 && (
                              <Check className="w-3 h-3 stroke-[3]" />
                            )}
                          </div>
                        </th>
                        <th className="py-4 px-4 font-medium text-[#111111]">Order ID</th>
                        <th className="py-4 px-4 font-medium text-[#111111]">Customer</th>
                        <th className="py-4 px-4 font-medium text-[#111111]">Price</th>
                        <th className="py-4 px-4 font-medium text-[#111111]">Status</th>
                        <th className="py-4 pr-6 pl-4 text-center font-medium text-[#111111]">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F6F6F6] text-[13px]">
                            {displayOrders.length === 0 ? (
                              <tr>
                                <td colSpan={6} className="py-10 text-center text-[#7F7E83] text-[13px]">
                                  No recent orders found.
                                </td>
                              </tr>
                            ) : (
                              displayOrders.map((order, idx) => {
                                const isSelected = selectedOrders.includes(idx);
                                return (
                                  <tr key={order.id || idx} className="hover:bg-[#FAFAFA] transition-colors">
                                    {/* Checkbox */}
                                    <td className="py-4 pl-6 pr-2">
                                      <div
                                        onClick={() => toggleSelectOrder(idx)}
                                        className={`w-4 h-4 rounded-[4px] border flex items-center justify-center cursor-pointer transition-colors ${isSelected ? 'bg-black border-black text-white' : 'border-[#D1D5DB] hover:border-black'
                                          }`}
                                      >
                                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                      </div>
                                    </td>

                                    {/* Order ID */}
                                    <td className="py-4 px-4 font-normal text-[#111111]">
                                      {order.id}
                                    </td>

                                    {/* Customer */}
                                    <td className="py-4 px-4 font-normal text-[#111111]">
                                      {order.customer}
                                    </td>

                                    {/* Price */}
                                    <td className="py-4 px-4 font-normal text-[#111111]">
                                      {order.price}
                                    </td>

                                    {/* Status */}
                                    <td className="py-4 px-4">
                                      <span className={`font-normal ${order.status === 'Cancelled' ? 'text-[#DC2626]' :
                                          order.status === 'Processing' ? 'text-[#D97706]' :
                                            order.status === 'Delivering' ? 'text-[#2563EB]' :
                                              order.status === 'Pending' ? 'text-[#D97706]' :
                                                'text-[#10B981]'
                                        }`}>
                                        {order.status}
                                      </span>
                                    </td>

                            {/* Action Eye Button */}
                            <td className="py-4 pr-6 pl-4 text-center">
                              <button
                                type="button"
                                onClick={() => {
                                  if (setSelectedOrderId) setSelectedOrderId(order.id);
                                  navigateTo('order-detail', order.id);
                                }}
                                className="w-7 h-7 rounded-full border border-[#ECECEC] bg-white hover:border-black active:scale-95 text-[#777777] hover:text-black inline-flex items-center justify-center transition-all cursor-pointer"
                                title="View Order Details"
                              >
                                <Eye className="w-3.5 h-3.5" strokeWidth={1.8} />
                              </button>
                            </td>
                          </tr>
                        );
                      })
              )}
                    </tbody>
                  </table>
                </div>

                {/* Right: Real Restock Alerts (2 Columns) */}
                <div className="bg-white border border-[#EFEFEF] rounded-[16px] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-[15px] font-medium text-[#111111] m-0">
                      Restock Alerts
                    </h2>
                    <button
                      type="button"
                      onClick={() => navigateTo('products')}
                      className="text-[12px] font-medium text-[#7C3AED] hover:underline cursor-pointer bg-transparent border-none p-0"
                    >
                      Inventory ({products.length})
                    </button>
                  </div>

                  <div className="flex flex-col divide-y divide-[#F6F6F6]">
                            {restockAlerts.length === 0 ? (
                              <div className="py-8 text-center text-[#7F7E83] text-[12px]">
                                All products well stocked.
                              </div>
                            ) : (
                              restockAlerts.map((item, idx) => (
                                <div key={item.id || idx} className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                                  {/* Thumbnail & Title */}
                                  <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-8 h-10 bg-[#F5F5F5] rounded-[4px] overflow-hidden shrink-0 flex items-center justify-center">
                                      <img
                                        src={item.image}
                                        alt=""
                                        className="w-full h-full object-cover object-top"
                                      />
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                      <span className="text-[12px] font-normal text-[#111111] truncate" title={item.name}>
                                        {item.name}
                                      </span>
                                      <span className={`text-[11px] font-medium ${item.isLow ? 'text-[#DC2626]' : 'text-[#16A34A]'} mt-0.5`}>
                                        {item.left}
                                      </span>
                                    </div>
                                  </div>

                                  {/* View Action Eye Button */}
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (item.raw && setEditingProduct) {
                                        setEditingProduct(item.raw);
                                        navigateTo('add-product');
                                      } else {
                                        navigateTo('products');
                                      }
                                    }}
                                    className="w-7 h-7 rounded-full border border-[#ECECEC] bg-white hover:border-black active:scale-95 text-[#777777] hover:text-black inline-flex items-center justify-center transition-all cursor-pointer shrink-0"
                                    title="View / Edit Product"
                                  >
                                    <Eye className="w-3.5 h-3.5" strokeWidth={1.8} />
                                  </button>
                                </div>
                        ))
            )}
                      </div>
        </div>
                </div>
              </div>
              );
};
