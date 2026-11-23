import React, { useState, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { adminApi } from '../services/api';
import { 
  ArrowLeft, 
  Printer, 
  Edit2, 
  X, 
  LogOut,
  CheckCircle2,
  Clock
} from 'lucide-react';
import cropFrontImg from '../assets/black-satin-crop-front.png';
import yellowDressImg from '../assets/5f2708abded80f0ceaf3faf5aa06391ac5f53ab0.png';

export const OrderDetailPage = () => {
  const { navigateTo, updateDeliveryTracking, updateOrderStatus, selectedOrderId, orders = [], showToast, showConfirm } = useAdmin();

  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Status and Modals
  const [orderStatus, setOrderStatus] = useState('Processing');
  const [isDeliveryModalOpen, setIsDeliveryModalOpen] = useState(false);

  // Delivery details modal state
  const [deliveryService, setDeliveryService] = useState('FDR');
  const [trackingId, setTrackingId] = useState('WXhv556t');

  // Customer details
  const [customerName, setCustomerName] = useState('Vinod Canda');
  const [shippingAddress, setShippingAddress] = useState('Colombo 3, SL');
  const [emailAddress, setEmailAddress] = useState('vinodchand@gmail.com');
  const [contactNumber, setContactNumber] = useState('+94 70 232 2222');
  const [deliveryTracking, setDeliveryTracking] = useState('LK-9292-FDR');
  const [paymentInfo, setPaymentInfo] = useState('Paid');

  // Load real-time order data
  useEffect(() => {
    let isMounted = true;
    const fetchOrder = async () => {
      setLoading(true);
      const targetId = selectedOrderId || 'AL11025';
      try {
        const res = await adminApi.getOrderById(targetId);
        if (isMounted && res && res.success && res.order) {
          const ord = res.order;
          setOrderData(ord);
          setOrderStatus(ord.status || 'Processing');
          setCustomerName(ord.customer?.name || `${ord.customer?.firstName || ''} ${ord.customer?.lastName || ''}`.trim() || 'Vinod Canda');
          setShippingAddress(`${ord.shippingAddress?.street || ''}, ${ord.shippingAddress?.city || ''}, ${ord.shippingAddress?.country || ''}`.replace(/^, /, '') || 'Colombo 3, SL');
          setEmailAddress(ord.customer?.email || 'vinodchand@gmail.com');
          setContactNumber(ord.customer?.phone || '+94 70 232 2222');
          setDeliveryTracking(ord.deliveryTracking?.trackingId || 'LK-9292-FDR');
          setDeliveryService(ord.deliveryTracking?.service || 'FDR');
          setTrackingId(ord.deliveryTracking?.trackingId || 'LK-9292-FDR');
          setPaymentInfo(ord.payment?.status || 'Paid');
        } else if (isMounted) {
          const fallback = orders.find(o => o.id === targetId)?.raw;
          if (fallback) {
            setOrderData(fallback);
            setOrderStatus(fallback.status || 'Processing');
            setCustomerName(fallback.customer?.name || 'Vinod Canda');
            setShippingAddress(`${fallback.shippingAddress?.street || ''}, ${fallback.shippingAddress?.city || ''}`);
            setEmailAddress(fallback.customer?.email || 'vinodchand@gmail.com');
            setContactNumber(fallback.customer?.phone || '+94 70 232 2222');
            setDeliveryTracking(fallback.deliveryTracking?.trackingId || 'LK-9292-FDR');
            setPaymentInfo(fallback.payment?.status || 'Paid');
          }
        }
      } catch (e) {
        console.warn('Real-time order detail load warning:', e);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchOrder();
    return () => { isMounted = false; };
  }, [selectedOrderId, orders]);

  const handlePrint = () => {
    window.print();
  };

  const openDeliveryModal = () => {
    setTrackingId(deliveryTracking || orderData?.deliveryTracking?.trackingId || 'WXhv556t');
    setDeliveryService(orderData?.deliveryTracking?.service || deliveryService || 'FDR');
    setIsDeliveryModalOpen(true);
  };

  const handleDeliveryConfirm = async () => {
    const finalTrackingId = (trackingId || deliveryTracking || '').trim();
    const finalService = (deliveryService || 'FDR').trim();
    setIsDeliveryModalOpen(false);
    setOrderStatus('Shipped');
    setDeliveryTracking(finalTrackingId);
    setDeliveryService(finalService);
    setOrderData(prev => prev ? ({
      ...prev,
      status: 'Shipped',
      deliveryTracking: {
        ...(prev.deliveryTracking || {}),
        service: finalService,
        trackingId: finalTrackingId,
        shippedAt: new Date()
      }
    }) : prev);

    const targetId = orderData?.orderNumber || orderData?._id || selectedOrderId || 'AL11025';
    if (updateDeliveryTracking) {
      try {
        const res = await updateDeliveryTracking(targetId, {
          service: finalService,
          trackingId: finalTrackingId,
          status: 'Shipped'
        });
        if (res && res.order) {
          setOrderData(res.order);
          setDeliveryTracking(res.order.deliveryTracking?.trackingId || finalTrackingId);
          setDeliveryService(res.order.deliveryTracking?.service || finalService);
          setOrderStatus(res.order.status || 'Shipped');
        }
        if (showToast) {
          showToast(`Tracking ID "${finalTrackingId}" updated successfully! Order marked as Shipped.`, 'success');
        }
      } catch (err) {
        console.error('Failed to update tracking:', err);
        if (showToast) showToast('Failed to update tracking ID', 'error');
      }
    } else if (showToast) {
      showToast(`Tracking ID "${finalTrackingId}" updated successfully!`, 'success');
    }
  };

  const handleAtelierStatus = async (newStatus, paymentStatus = null) => {
    setOrderStatus(newStatus);
    if (paymentStatus) setPaymentInfo(paymentStatus);
    const targetId = orderData?.orderNumber || selectedOrderId || 'AL11025';
    if (updateOrderStatus) {
      await updateOrderStatus(targetId, newStatus, paymentStatus);
    }
    if (showToast) {
      if (newStatus === 'Completed') {
        showToast(`Order #${targetId} completed successfully! Payment status updated to Paid.`, 'success');
      } else if (newStatus === 'Cancelled') {
        showToast(`Order #${targetId} has been cancelled.`, 'info');
      } else {
        showToast(`Order #${targetId} status updated to ${newStatus}.`, 'success');
      }
    }
  };

  const orderItems = orderData?.items && orderData.items.length > 0 ? orderData.items : [
    {
      name: 'Black Satin Lace-up Crop Top',
      size: 'M',
      color: 'Black',
      code: 'ALY-TOP-0001',
      quantity: 1,
      price: 6500,
      image: cropFrontImg
    },
    {
      name: 'Yellow Tie-Up Dress',
      size: 'M',
      color: 'Yellow',
      code: 'AYN-10026/D',
      quantity: 1,
      price: 5900,
      image: yellowDressImg
    }
  ];

  const subtotal = orderData?.subtotal || orderItems.reduce((acc, i) => acc + (i.price * i.quantity), 0);
  const shippingCost = orderData?.shippingCost !== undefined ? orderData.shippingCost : 350;
  const totalAmount = orderData?.totalAmount || (subtotal + shippingCost);

  return (
    <div 
      className="flex-1 h-screen bg-[#FFFFFF] flex flex-col overflow-y-auto font-['Inter',sans-serif] text-[#111111] select-none"
    >
      {/* Top Header Sticky Bar */}
      <div className="w-full bg-white sticky top-0 z-20 px-8 sm:px-12 pt-8 pb-4 border-b border-[#EEEEEE]">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-3">
              <h1 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-none m-0">
                Order #{orderData?.orderNumber || selectedOrderId || 'AL11025'}
              </h1>
              <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-[12px] font-normal ${
                orderStatus === 'Shipped' 
                  ? 'bg-[#E8F8EE] text-[#1E9A4B]' 
                  : orderStatus === 'Processing'
                  ? 'bg-[#E8F8EE] text-[#1E9A4B]'
                  : orderStatus === 'Completed'
                  ? 'bg-[#E8F8EE] text-[#1E9A4B]'
                  : orderStatus === 'Cancelled'
                  ? 'bg-[#FEECEC] text-[#DC2626]'
                  : 'bg-[#FEF5ED] text-[#D97706]'
              }`}>
                {orderStatus}
              </span>
            </div>
            <span className="text-[13px] text-[#7F7E83] mt-2 font-normal">
              {orderData?.createdAt ? new Date(orderData.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Nov 20, 2026 at 4:36PM'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Print Button */}
            <button
              type="button"
              onClick={handlePrint}
              className="h-[44px] px-6 rounded-[88px] border border-[#EEEEEE] bg-white hover:bg-neutral-50 active:bg-neutral-100 flex items-center justify-center cursor-pointer transition-all text-[#000000] text-[14px] font-normal tracking-[-0.05em]"
            >
              Print
            </button>

            {/* Update Button */}
            <button
              type="button"
              onClick={openDeliveryModal}
              className="h-[44px] px-6 rounded-[88px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] flex items-center justify-center cursor-pointer transition-all text-white text-[14px] font-normal tracking-[-0.05em] shadow-xs"
            >
              Update
            </button>

            {/* Exit / Return to Orders */}
            <button
              type="button"
              onClick={() => navigateTo('orders')}
              className="w-[44px] h-[44px] rounded-full bg-[#1B1B1B] hover:bg-black text-white flex items-center justify-center cursor-pointer transition-colors shadow-xs ml-1"
              title="Return to Orders"
            >
              <LogOut className="w-4 h-4 stroke-[2]" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Two Column Canvas */}
      <div className="w-full max-w-[1280px] px-8 sm:px-12 py-8 flex flex-col lg:flex-row gap-8 lg:gap-12 relative">
        {/* LEFT COLUMN: Order Items, Details, Financial Summary */}
        <div className="w-full max-w-[720px] flex flex-col gap-9">
          
          {/* SECTION: Order Items */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[20px] font-medium text-[#000000] tracking-[-0.05em] leading-tight m-0">
              Order Items ({orderItems.length})
            </h2>

            <div className="w-full bg-white rounded-[16px] border border-[#ECECEC] p-5 flex flex-col gap-4">
              {orderItems.map((item, idx) => {
                const itemImg = item.image 
                  ? (item.image.startsWith('/uploads') ? `http://localhost:5000${item.image}` : item.image)
                  : (item.images && item.images[0] ? (item.images[0].startsWith('/uploads') ? `http://localhost:5000${item.images[0]}` : item.images[0]) : (idx === 1 ? yellowDressImg : cropFrontImg));
                return (
                  <div key={idx} className="flex items-center justify-between py-2 border-b border-[#ECECEC] last:border-b-0">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-16 bg-neutral-100 rounded-[8px] overflow-hidden shrink-0 border border-neutral-200">
                        <img 
                          src={itemImg} 
                          alt={item.name} 
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = idx === 1 ? yellowDressImg : cropFrontImg;
                          }}
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <div className="flex flex-col">
                        <h3 className="text-[15px] font-normal text-black m-0 leading-snug">
                          {item.name}
                        </h3>
                        <span className="text-[12px] text-[#7F7E83] mt-1 font-normal">
                          Size: {item.size || 'M'} / Color: {item.color || 'Default'}
                        </span>
                        <span className="text-[11px] text-[#7F7E83] font-mono mt-0.5">
                          {item.code || 'ALY-TOP-0001'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-8">
                      <span className="text-[13px] text-[#7F7E83] font-normal">
                        Qty {item.quantity || 1}
                      </span>
                      <span className="text-[15px] font-medium text-black">
                        Rs.{((item.price || 0) * (item.quantity || 1)).toLocaleString()}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="w-full border-t border-[#ECECEC]" />

          {/* SECTION: Delivery and Customer Details */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[20px] font-medium text-[#000000] tracking-[-0.05em] leading-tight m-0">
              Delivery and Customer Details
            </h2>

            {/* Row 1: Customer name & Shipping address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-normal text-[#414143] tracking-[-0.05em]">
                  Customer name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] bg-white focus:outline-none focus:border-black"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-normal text-[#414143] tracking-[-0.05em]">
                  Shipping address
                </label>
                <input
                  type="text"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] bg-white focus:outline-none focus:border-black"
                />
              </div>
            </div>

            {/* Row 2: Email address & Contact number */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-normal text-[#414143] tracking-[-0.05em]">
                  Email address
                </label>
                <input
                  type="email"
                  value={emailAddress}
                  onChange={(e) => setEmailAddress(e.target.value)}
                  className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] bg-white focus:outline-none focus:border-black"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-normal text-[#414143] tracking-[-0.05em]">
                  Contact number
                </label>
                <input
                  type="text"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] bg-white focus:outline-none focus:border-black"
                />
              </div>
            </div>

            {/* Row 3: Delivery Tracking & Payment Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-normal text-[#414143] tracking-[-0.05em]">
                  Delivery Tracking
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={deliveryTracking}
                    onChange={(e) => {
                      setDeliveryTracking(e.target.value);
                      setTrackingId(e.target.value);
                    }}
                    onBlur={async () => {
                      const val = (deliveryTracking || '').trim();
                      if (val && val !== orderData?.deliveryTracking?.trackingId) {
                        const targetId = orderData?.orderNumber || orderData?._id || selectedOrderId || 'AL11025';
                        if (updateDeliveryTracking) {
                          await updateDeliveryTracking(targetId, {
                            service: deliveryService || 'FDR',
                            trackingId: val,
                            status: orderStatus
                          });
                          setOrderData(prev => prev ? ({
                            ...prev,
                            deliveryTracking: {
                              ...(prev.deliveryTracking || {}),
                              service: deliveryService || 'FDR',
                              trackingId: val
                            }
                          }) : prev);
                          if (showToast) showToast('Delivery tracking saved successfully', 'success');
                        }
                      }
                    }}
                    className="w-full h-[48px] pl-6 pr-12 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] bg-white focus:outline-none focus:border-black"
                  />
                  <button
                    type="button"
                    onClick={openDeliveryModal}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black cursor-pointer border-none bg-transparent"
                    title="Edit tracking"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-normal text-[#414143] tracking-[-0.05em]">
                  Payment Information
                </label>
                <input
                  type="text"
                  value={paymentInfo}
                  onChange={(e) => setPaymentInfo(e.target.value)}
                  className="w-full h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] bg-white focus:outline-none focus:border-black"
                />
              </div>
            </div>
          </div>

          <div className="w-full border-t border-[#ECECEC]" />

          {/* SECTION: Financial Summary */}
          <div className="flex flex-col gap-4 pb-12">
            <h2 className="text-[20px] font-medium text-[#000000] tracking-[-0.05em] leading-tight m-0">
              Financial Summary
            </h2>

            <div className="w-full bg-white rounded-[16px] border border-[#ECECEC] p-6 flex flex-col gap-3 text-[14px]">
              <div className="flex items-center justify-between text-neutral-600">
                <span>Subtotal</span>
                <span className="font-medium text-black">Rs.{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-neutral-600">
                <span>Shipping Est</span>
                <span className="font-medium text-black">Rs.{shippingCost.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-neutral-600">
                <span>Applied Discount</span>
                <span className="font-medium text-black">Rs.0</span>
              </div>

              <div className="w-full border-t border-[#ECECEC] my-1" />

              <div className="flex items-center justify-between text-[16px] font-medium text-black">
                <span>Total Amount</span>
                <span className="text-[18px] font-semibold text-black">Rs.{totalAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Product Status Timeline & Atelier Operations */}
        <div className="w-full lg:w-[350px] shrink-0 flex flex-col gap-8">
          
          {/* Product Status Timeline Card */}
          <div className="w-full bg-white rounded-[16px] border border-[#ECECEC] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex flex-col gap-6">
            <h3 className="text-[18px] font-medium text-[#000000] tracking-[-0.05em] m-0">
              Product Status
            </h3>

            {/* Stepper Timeline */}
            <div className="flex flex-col relative pl-6 border-l-2 border-black ml-2 space-y-6">
              {/* Step 1: Order Placed */}
              <div className="relative">
                <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-black ring-4 ring-white" />
                <div className="flex items-center justify-between">
                  <h4 className="text-[14px] font-medium text-black m-0 leading-tight">Order Placed</h4>
                  <span className="text-[11px] text-[#7F7E83]">Confirmed</span>
                </div>
                <p className="text-[12px] text-[#7F7E83] m-0 mt-0.5">Successfully submitted by customer</p>
              </div>

              {/* Step 2: Payment Confirmed */}
              <div className="relative">
                <span className={`absolute -left-[31px] top-1 w-3 h-3 rounded-full ring-4 ring-white ${paymentInfo === 'Paid' ? 'bg-black' : 'bg-neutral-300'}`} />
                <div className="flex items-center justify-between">
                  <h4 className="text-[14px] font-medium text-black m-0 leading-tight">Payment Status</h4>
                  <span className="text-[11px] text-[#7F7E83]">{paymentInfo}</span>
                </div>
                <p className="text-[12px] text-[#7F7E83] m-0 mt-0.5">{paymentInfo === 'Paid' ? 'Payment approved & settled' : 'Cash on delivery / pending'}</p>
              </div>

              {/* Step 3: Processing */}
              <div className="relative">
                <span className={`absolute -left-[31px] top-1 w-3 h-3 rounded-full ring-4 ring-white ${
                  orderStatus === 'Processing' ? 'border-2 border-black bg-white' : orderStatus === 'Shipped' || orderStatus === 'Completed' || orderStatus === 'Delivering' ? 'bg-black' : 'bg-neutral-300'
                }`} />
                <div className="flex items-center justify-between">
                  <h4 className="text-[14px] font-medium text-black m-0 leading-tight">Processing</h4>
                  <span className="text-[11px] text-[#7F7E83]">{orderStatus === 'Processing' ? 'Current' : 'Completed'}</span>
                </div>
                <p className="text-[12px] text-[#7F7E83] m-0 mt-0.5">Quality check and luxury packaging</p>
              </div>

              {/* Step 4: Shipped */}
              <div className="relative">
                <span className={`absolute -left-[31px] top-1 w-3 h-3 rounded-full ring-4 ring-white ${
                  orderStatus === 'Shipped' || orderStatus === 'Completed' ? 'bg-black' : 'bg-neutral-300'
                }`} />
                <div className="flex items-center justify-between">
                  <h4 className="text-[14px] font-normal text-neutral-800 m-0 leading-tight">Shipped</h4>
                  <span className="text-[11px] text-[#7F7E83]">{orderStatus === 'Shipped' ? 'In Transit' : orderStatus === 'Completed' ? 'Delivered' : 'Upcoming'}</span>
                </div>
                <p className="text-[12px] text-[#7F7E83] m-0 mt-0.5">
                  Dispatched with {deliveryService || 'FDR'} courier{deliveryTracking ? ` (${deliveryTracking})` : ''}
                </p>
              </div>

              {/* Step 5: Completed */}
              <div className="relative">
                <span className={`absolute -left-[31px] top-1 w-3 h-3 rounded-full ring-4 ring-white ${
                  orderStatus === 'Completed' ? 'bg-black' : 'bg-neutral-300'
                }`} />
                <div className="flex items-center justify-between">
                  <h4 className="text-[14px] font-normal text-neutral-800 m-0 leading-tight">Completed</h4>
                  <span className="text-[11px] text-[#7F7E83]">{orderStatus === 'Completed' ? 'Finished' : 'Pending'}</span>
                </div>
                <p className="text-[12px] text-[#7F7E83] m-0 mt-0.5">Customer received and signed</p>
              </div>
            </div>

            {/* Update Button in Status Card */}
            <button
              type="button"
              onClick={openDeliveryModal}
              className="w-full h-[48px] rounded-[35px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white text-[14px] font-medium tracking-[-0.05em] transition-all cursor-pointer mt-2"
            >
              Update Status
            </button>
          </div>

          {/* Atelier Operations Card */}
          <div className="w-full flex flex-col gap-3">
            <h3 className="text-[18px] font-medium text-[#000000] tracking-[-0.05em] m-0">
              Atelier Operations
            </h3>

            {/* Cancel Order */}
            <button
              type="button"
              onClick={() => {
                showConfirm({
                  title: 'Cancel Order',
                  message: `Are you sure you want to cancel Order #${orderData?.orderNumber || selectedOrderId || 'AL11025'}? This will mark the order as cancelled.`,
                  confirmText: 'Yes, Cancel Order',
                  cancelText: 'Keep Order',
                  type: 'danger',
                  onConfirm: () => handleAtelierStatus('Cancelled')
                });
              }}
              className="w-full h-[48px] rounded-[35px] bg-[#FEECEC] hover:bg-red-100 text-[#DC2626] active:scale-[0.99] text-[14px] font-medium tracking-[-0.05em] transition-all cursor-pointer"
            >
              Cancel Order
            </button>

            {/* Complete Order */}
            <button
              type="button"
              onClick={() => {
                showConfirm({
                  title: 'Complete Order',
                  message: `Are you sure you want to mark Order #${orderData?.orderNumber || selectedOrderId || 'AL11025'} as Completed? Payment will be settled as Paid.`,
                  confirmText: 'Yes, Complete Order',
                  cancelText: 'Cancel',
                  type: 'success',
                  onConfirm: () => handleAtelierStatus('Completed', 'Paid')
                });
              }}
              className="w-full h-[48px] rounded-[35px] bg-[#E8F8EE] hover:bg-green-100 text-[#1E9A4B] active:scale-[0.99] text-[14px] font-medium tracking-[-0.05em] transition-all cursor-pointer"
            >
              Complete Order
            </button>
          </div>
        </div>
      </div>

      {/* DELIVERY DETAILS MODAL (Image 2) */}
      {isDeliveryModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-[480px] bg-white rounded-[24px] p-8 shadow-2xl border border-[#EEEEEE] flex flex-col relative">
            <button
              type="button"
              onClick={() => setIsDeliveryModalOpen(false)}
              className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center absolute right-6 top-6 hover:bg-neutral-800 transition-colors cursor-pointer border-none"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <h3 className="text-[20px] font-semibold text-black tracking-[-0.03em] m-0">
                Delivery Details
              </h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] bg-[#E8F8EE] text-[#1E9A4B]">
                Shipped
              </span>
            </div>
            <p className="text-[13px] text-neutral-400 mt-1 mb-6">
              {orderData?.createdAt 
                ? new Date(orderData.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }) 
                : 'Nov 20, 2026 at 4:36PM'}
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-normal text-[#414143]">
                  Delivery Service
                </label>
                <input
                  type="text"
                  value={deliveryService}
                  onChange={(e) => setDeliveryService(e.target.value)}
                  placeholder="FDR"
                  className="w-full h-[48px] px-5 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] bg-white focus:outline-none focus:border-black"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-normal text-[#414143]">
                  Tracking ID
                </label>
                <input
                  type="text"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  placeholder="WXhv556t"
                  className="w-full h-[48px] px-5 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] bg-white focus:outline-none focus:border-black"
                />
              </div>
            </div>

            {/* Confirm */}
            <button
              type="button"
              onClick={handleDeliveryConfirm}
              className="w-full h-[48px] rounded-[35px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white text-[14px] font-medium tracking-[-0.05em] transition-all cursor-pointer"
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderDetailPage;
