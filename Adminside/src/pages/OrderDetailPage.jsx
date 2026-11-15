import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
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
  const { navigateTo, updateDeliveryTracking, updateOrderStatus, selectedOrderId } = useAdmin();

  // Status and Modals
  const [orderStatus, setOrderStatus] = useState('Processing');
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [isDeliveryModalOpen, setIsDeliveryModalOpen] = useState(false);

  // Delivery details modal state
  const [deliveryService, setDeliveryService] = useState('FDR');
  const [trackingId, setTrackingId] = useState('WXhv556t');
  const [deliveryStatusChoice, setDeliveryStatusChoice] = useState('Mark as Shipped');

  // Customer details
  const [customerName, setCustomerName] = useState('Vinod Canda');
  const [shippingAddress, setShippingAddress] = useState('colombo 3, SL');
  const [emailAddress, setEmailAddress] = useState('test@gmail.com');
  const [contactNumber, setContactNumber] = useState('+94 77 123 4567');
  const [deliveryTracking, setDeliveryTracking] = useState('LK-9292-FDR');
  const [paymentInfo, setPaymentInfo] = useState('Paid');

  const handlePrint = () => {
    window.print();
  };

  const handleStatusConfirm = () => {
    setIsStatusModalOpen(false);
    if (deliveryStatusChoice === 'Mark as Shipped') {
      setIsDeliveryModalOpen(true);
    } else {
      setOrderStatus('Delivering');
      if (updateOrderStatus) {
        updateOrderStatus(selectedOrderId || 'AL11025', 'Delivering');
      }
    }
  };

  const handleDeliveryConfirm = () => {
    setIsDeliveryModalOpen(false);
    setOrderStatus('Shipped');
    setDeliveryTracking(trackingId);
    if (updateDeliveryTracking) {
      updateDeliveryTracking(selectedOrderId || 'AL11025', {
        service: deliveryService,
        trackingId,
        status: 'Shipped'
      });
    }
  };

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
                Order #AL11025
              </h1>
              <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-[12px] font-normal ${
                orderStatus === 'Shipped' 
                  ? 'bg-[#E8F8EE] text-[#1E9A4B]' 
                  : orderStatus === 'Processing'
                  ? 'bg-[#E8F8EE] text-[#1E9A4B]'
                  : 'bg-[#FEF5ED] text-[#D97706]'
              }`}>
                {orderStatus}
              </span>
            </div>
            <span className="text-[13px] text-[#7F7E83] mt-2 font-normal">
              Nov 20, 2026 at 4:36PM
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
              onClick={() => setIsStatusModalOpen(true)}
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
              Order Items
            </h2>

            <div className="w-full bg-white rounded-[16px] border border-[#ECECEC] p-5 flex flex-col gap-4">
              {/* Item 1 */}
              <div className="flex items-center justify-between py-2 border-b border-[#ECECEC] last:border-b-0">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-16 bg-neutral-100 rounded-[8px] overflow-hidden shrink-0 border border-neutral-200">
                    <img 
                      src={cropFrontImg} 
                      alt="Black Satin Lace-up Crop Top" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-[15px] font-normal text-black m-0 leading-snug">
                      Black Satin Lace-up Crop Top
                    </h3>
                    <span className="text-[12px] text-[#7F7E83] mt-1 font-normal">
                      Size: M / Color: Black
                    </span>
                    <span className="text-[11px] text-[#7F7E83] font-mono mt-0.5">
                      ALY-TOP-0001-BLK
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <span className="text-[13px] text-[#7F7E83] font-normal">
                    Qty 1
                  </span>
                  <span className="text-[15px] font-medium text-black">
                    Rs.6500
                  </span>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-16 bg-neutral-100 rounded-[8px] overflow-hidden shrink-0 border border-neutral-200">
                    <img 
                      src={yellowDressImg} 
                      alt="Yellow Tie-Up Dress" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-[15px] font-normal text-black m-0 leading-snug">
                      Yellow Tie-Up Dress
                    </h3>
                    <span className="text-[12px] text-[#7F7E83] mt-1 font-normal">
                      Size: M / Color: Yellow
                    </span>
                    <span className="text-[11px] text-[#7F7E83] font-mono mt-0.5">
                      ALY-DRE-0002-YEL
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <span className="text-[13px] text-[#7F7E83] font-normal">
                    Qty 1
                  </span>
                  <span className="text-[15px] font-medium text-black">
                    Rs.6500
                  </span>
                </div>
              </div>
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
                    onChange={(e) => setDeliveryTracking(e.target.value)}
                    className="w-full h-[48px] pl-6 pr-12 rounded-[35px] border border-[#EEEEEE] text-[14px] text-[#111111] bg-white focus:outline-none focus:border-black"
                  />
                  <button
                    type="button"
                    onClick={() => setIsDeliveryModalOpen(true)}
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
                <span className="font-medium text-black">Rs.13,000</span>
              </div>
              <div className="flex items-center justify-between text-neutral-600">
                <span>Shipping Est</span>
                <span className="font-medium text-black">Rs.350</span>
              </div>
              <div className="flex items-center justify-between text-neutral-600">
                <span>Applied Discount</span>
                <span className="font-medium text-black">Rs.0</span>
              </div>

              <div className="w-full border-t border-[#ECECEC] my-1" />

              <div className="flex items-center justify-between text-[16px] font-medium text-black">
                <span>Applied Discount</span>
                <span className="text-[18px] font-semibold text-black">Rs.13,350</span>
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
                  <span className="text-[11px] text-[#7F7E83]">Nov 20, 5:30 PM</span>
                </div>
                <p className="text-[12px] text-[#7F7E83] m-0 mt-0.5">Successfully Submitted by customer</p>
              </div>

              {/* Step 2: Payment Confirmed */}
              <div className="relative">
                <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-black ring-4 ring-white" />
                <div className="flex items-center justify-between">
                  <h4 className="text-[14px] font-medium text-black m-0 leading-tight">Payment Confirmed</h4>
                  <span className="text-[11px] text-[#7F7E83]">Nov 20, 5:30 PM</span>
                </div>
                <p className="text-[12px] text-[#7F7E83] m-0 mt-0.5">Visa gateway authorisation approved</p>
              </div>

              {/* Step 3: Processing (Current) */}
              <div className="relative">
                <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full border-2 border-black bg-white ring-4 ring-white" />
                <div className="flex items-center justify-between">
                  <h4 className="text-[14px] font-medium text-black m-0 leading-tight">Processing</h4>
                  <span className="text-[11px] text-[#7F7E83]">Current</span>
                </div>
                <p className="text-[12px] text-[#7F7E83] m-0 mt-0.5">Awaiting quality check and packing</p>
              </div>

              {/* Step 4: Shipped (Upcoming) */}
              <div className="relative">
                <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-neutral-300 ring-4 ring-white" />
                <div className="flex items-center justify-between">
                  <h4 className="text-[14px] font-normal text-neutral-400 m-0 leading-tight">Shipped</h4>
                  <span className="text-[11px] text-[#7F7E83]">Upcoming</span>
                </div>
                <p className="text-[12px] text-[#7F7E83] m-0 mt-0.5">Awaiting quality check and packing</p>
              </div>

              {/* Step 5: Delivery (Upcoming) */}
              <div className="relative">
                <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-neutral-300 ring-4 ring-white" />
                <div className="flex items-center justify-between">
                  <h4 className="text-[14px] font-normal text-neutral-400 m-0 leading-tight">Delivery</h4>
                  <span className="text-[11px] text-[#7F7E83]">Upcoming</span>
                </div>
                <p className="text-[12px] text-[#7F7E83] m-0 mt-0.5">Awaiting quality check and packing</p>
              </div>
            </div>

            {/* Update Button in Status Card */}
            <button
              type="button"
              onClick={() => setIsStatusModalOpen(true)}
              className="w-full h-[48px] rounded-[35px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white text-[14px] font-medium tracking-[-0.05em] transition-all cursor-pointer mt-2"
            >
              Update
            </button>
          </div>

          {/* Atelier Operations Card */}
          <div className="w-full flex flex-col gap-3">
            <h3 className="text-[18px] font-medium text-[#000000] tracking-[-0.05em] m-0">
              Atelier Operations
            </h3>

            {/* Refund */}
            <button
              type="button"
              onClick={() => {
                setOrderStatus('Refunded');
              }}
              className="w-full h-[48px] rounded-[35px] border border-red-200 text-red-600 bg-white hover:bg-red-50 active:scale-[0.99] text-[14px] font-medium tracking-[-0.05em] transition-all cursor-pointer"
            >
              Refund
            </button>

            {/* Cancel Order */}
            <button
              type="button"
              onClick={() => {
                setOrderStatus('Cancelled');
              }}
              className="w-full h-[48px] rounded-[35px] bg-[#FEECEC] hover:bg-red-100 text-[#DC2626] active:scale-[0.99] text-[14px] font-medium tracking-[-0.05em] transition-all cursor-pointer"
            >
              Cancel Order
            </button>

            {/* Complete Order */}
            <button
              type="button"
              onClick={() => {
                setOrderStatus('Completed');
              }}
              className="w-full h-[48px] rounded-[35px] bg-[#E8F8EE] hover:bg-green-100 text-[#1E9A4B] active:scale-[0.99] text-[14px] font-medium tracking-[-0.05em] transition-all cursor-pointer"
            >
              Complete Order
            </button>
          </div>
        </div>
      </div>

      {/* MODAL 1: Order Status Modal (Screenshot 3) */}
      {isStatusModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-[480px] bg-white rounded-[24px] p-8 shadow-2xl border border-[#EEEEEE] flex flex-col relative">
            <button
              type="button"
              onClick={() => setIsStatusModalOpen(false)}
              className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center absolute right-6 top-6 hover:bg-neutral-800 transition-colors cursor-pointer border-none"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <h3 className="text-[20px] font-semibold text-black tracking-[-0.03em] m-0">
                Order Status
              </h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] bg-[#E8F8EE] text-[#1E9A4B]">
                {orderStatus}
              </span>
            </div>
            <p className="text-[13px] text-neutral-400 mt-1 mb-6">
              Nov 20, 2026 at 4:36PM
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {/* Option 1: Mark as Shipped */}
              <button
                type="button"
                onClick={() => setDeliveryStatusChoice('Mark as Shipped')}
                className={`h-[48px] rounded-[35px] text-[14px] font-medium tracking-[-0.05em] transition-all cursor-pointer flex items-center justify-center ${
                  deliveryStatusChoice === 'Mark as Shipped'
                    ? 'bg-[#1B1B1B] text-white'
                    : 'bg-white border border-[#EEEEEE] text-black hover:bg-neutral-50'
                }`}
              >
                Mark as Shipped
              </button>

              {/* Option 2: Mark as Delivering */}
              <button
                type="button"
                onClick={() => setDeliveryStatusChoice('Mark as Delivering')}
                className={`h-[48px] rounded-[35px] text-[14px] font-medium tracking-[-0.05em] transition-all cursor-pointer flex items-center justify-center ${
                  deliveryStatusChoice === 'Mark as Delivering'
                    ? 'bg-[#1B1B1B] text-white'
                    : 'bg-white border border-[#EEEEEE] text-black hover:bg-neutral-50'
                }`}
              >
                Mark as Delivering
              </button>
            </div>

            {/* Confirm */}
            <button
              type="button"
              onClick={handleStatusConfirm}
              className="w-full h-[48px] rounded-[35px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white text-[14px] font-medium tracking-[-0.05em] transition-all cursor-pointer"
            >
              Confirm
            </button>
          </div>
        </div>
      )}

      {/* MODAL 2: Delivery Details Modal (Screenshot 4) */}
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
              Nov 20, 2026 at 4:36PM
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

