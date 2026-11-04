import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { 
  ArrowLeft, 
  Printer, 
  X, 
  LogOut,
  CheckCircle2,
  Clock
} from 'lucide-react';
import cropFrontImg from '../assets/black-satin-crop-front.png';
import yellowDressImg from '../assets/5f2708abded80f0ceaf3faf5aa06391ac5f53ab0.png';

export const ReturnDetailPage = () => {
  const { navigateTo } = useAdmin();

  // Status and Modals
  // 'Awaiting Product' | 'Inspecting' | 'Refund Approved'
  const [returnStatus, setReturnStatus] = useState('Awaiting Product');
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [selectedModalAction, setSelectedModalAction] = useState('Mark as Recieved');
  const [isRefundApproved, setIsRefundApproved] = useState(false);

  // Customer details
  const [customerName] = useState('Vinod Canda');
  const [shippingAddress] = useState('colombo 3, SL');
  const [emailAddress] = useState('test@gmail.com');
  const [contactNumber] = useState('+94 77 123 4567');
  const [returnReason] = useState('Size did not fit');
  const [paymentInfo] = useState('Paid');

  const handlePrint = () => {
    window.print();
  };

  const handleStatusConfirm = () => {
    setIsStatusModalOpen(false);
    if (selectedModalAction === 'Mark as Recieved') {
      setReturnStatus('Awaiting Product');
    } else {
      setReturnStatus('Inspecting');
    }
  };

  const handleApproveRefund = () => {
    setIsRefundApproved(true);
    setReturnStatus('Refund Approved');
  };

  const handleDeclineClaim = () => {
    // declined action
  };

  const getStatusBadge = (status) => {
    if (isRefundApproved || status === 'Refund Approved') {
      return {
        bg: 'bg-[#E8F8EE]',
        text: 'text-[#1E9A4B]',
        label: 'Refund Approved'
      };
    }
    switch (status) {
      case 'Inspecting':
        return {
          bg: 'bg-[#F3EFFE]',
          text: 'text-[#7C3AED]',
          label: 'Inspecting'
        };
      case 'Awaiting Product':
      default:
        return {
          bg: 'bg-[#FEF5ED]',
          text: 'text-[#D97706]',
          label: 'Awaiting Product'
        };
    }
  };

  const badgeInfo = getStatusBadge(returnStatus);

  return (
    <div 
      className="flex-1 h-screen bg-[#FFFFFF] flex flex-col overflow-y-auto font-['Inter',sans-serif] text-[#111111] select-none"
    >
      {/* Top Header Row */}
      <div className="w-full flex items-center justify-between px-6 sm:px-10 pt-8 pb-6 border-b border-[#EEEEEE]/50">
        <div className="flex flex-col">
          <div className="flex items-center gap-3">
            <h1 className="text-[24px] font-medium text-[#000000] tracking-[-0.05em] leading-none m-0">
              Claim #RT11025
            </h1>
            <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-[12px] font-medium ${badgeInfo.bg} ${badgeInfo.text}`}>
              {badgeInfo.label}
            </span>
          </div>
          <span className="text-[14px] font-normal text-[#7F7E83] mt-2">
            Nov 20, 2026 at 4:36PM
          </span>
        </div>

        {/* Right Header Buttons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="h-[51px] px-8 rounded-[88px] border border-[#EEEEEE] bg-white hover:bg-[#FAFAFA] active:bg-[#F2F2F2] flex items-center justify-center text-[16px] font-normal tracking-[-0.05em] text-[#000000] cursor-pointer transition-all"
          >
            Print
          </button>

          <button
            type="button"
            onClick={() => setIsStatusModalOpen(true)}
            className="h-[51px] px-8 rounded-[88px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white text-[16px] font-normal tracking-[-0.05em] flex items-center justify-center cursor-pointer transition-all shadow-xs"
          >
            Update
          </button>

          <button
            type="button"
            onClick={() => navigateTo('returns')}
            className="w-[51px] h-[51px] rounded-full bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white flex items-center justify-center cursor-pointer transition-all shadow-xs"
            title="Back to Returns"
          >
            <LogOut className="w-5 h-5 text-white" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="w-full p-6 sm:p-10 flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Column (Return Items, Delivery and Customer Details, Financial Summary) */}
        <div className="flex-1 w-full flex flex-col gap-8">
          {/* Section 1: Return Items */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[20px] font-medium text-[#000000] tracking-[-0.03em] m-0">
              Return Items
            </h2>

            <div className="w-full bg-white border border-[#ECECEC] rounded-[16px] p-5 flex flex-col gap-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
              {/* Item 1 */}
              <div className="flex items-center justify-between pb-4 border-b border-[#ECECEC]/60">
                <div className="flex items-center gap-4">
                  <img 
                    src={cropFrontImg} 
                    alt="Black Satin Lace-up Crop Top" 
                    className="w-14 h-16 rounded-[8px] object-cover bg-[#F9F9F9]"
                  />
                  <div className="flex flex-col">
                    <span className="text-[15px] font-medium text-[#000000] tracking-tight">
                      Black Satin Lace-up Crop Top
                    </span>
                    <span className="text-[13px] text-[#7F7E83] mt-0.5">
                      Size: M / Color: Black
                    </span>
                    <span className="text-[12px] text-[#7F7E83] mt-0.5">
                      Order ID: AL11025
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-12 sm:gap-16">
                  <span className="text-[14px] text-[#000000]">Qty 1</span>
                  <span className="text-[15px] font-medium text-[#000000]">Rs.6500</span>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-4">
                  <img 
                    src={yellowDressImg} 
                    alt="Yellow Tie-Up Dress" 
                    className="w-14 h-16 rounded-[8px] object-cover bg-[#F9F9F9]"
                  />
                  <div className="flex flex-col">
                    <span className="text-[15px] font-medium text-[#000000] tracking-tight">
                      Yellow Tie-Up Dress
                    </span>
                    <span className="text-[13px] text-[#7F7E83] mt-0.5">
                      Size: M / Color: Yellow
                    </span>
                    <span className="text-[12px] text-[#7F7E83] mt-0.5">
                      Order ID: AL11025
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-12 sm:gap-16">
                  <span className="text-[14px] text-[#000000]">Qty 1</span>
                  <span className="text-[15px] font-medium text-[#000000]">Rs.6500</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Delivery and Customer Details */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[20px] font-medium text-[#000000] tracking-[-0.03em] m-0">
              Delivery and Customer Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Customer Name */}
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-normal text-[#7F7E83]">
                  Customer name
                </label>
                <div className="h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] flex items-center text-[14px] text-[#000000] bg-white">
                  {customerName}
                </div>
              </div>

              {/* Shipping address */}
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-normal text-[#7F7E83]">
                  Shipping address
                </label>
                <div className="h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] flex items-center text-[14px] text-[#000000] bg-white">
                  {shippingAddress}
                </div>
              </div>

              {/* Email address */}
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-normal text-[#7F7E83]">
                  Email address
                </label>
                <div className="h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] flex items-center text-[14px] text-[#000000] bg-white">
                  {emailAddress}
                </div>
              </div>

              {/* Contact number */}
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-normal text-[#7F7E83]">
                  Contact number
                </label>
                <div className="h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] flex items-center text-[14px] text-[#000000] bg-white">
                  {contactNumber}
                </div>
              </div>

              {/* Reason */}
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-normal text-[#7F7E83]">
                  Reason
                </label>
                <div className="h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] flex items-center text-[14px] text-[#000000] bg-white">
                  {returnReason}
                </div>
              </div>

              {/* Payment Information */}
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-normal text-[#7F7E83]">
                  Payment Information
                </label>
                <div className="h-[48px] px-6 rounded-[35px] border border-[#EEEEEE] flex items-center text-[14px] text-[#000000] bg-white">
                  {paymentInfo}
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Financial Summary */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[20px] font-medium text-[#000000] tracking-[-0.03em] m-0">
              Financial Summary
            </h2>

            <div className="w-full bg-white border border-[#ECECEC] rounded-[16px] p-6 flex flex-col gap-3 shadow-[0_1px_3px_rgba(0,0,0,0.02)] text-[14px]">
              <div className="flex items-center justify-between">
                <span className="text-[#000000]">Subtotal</span>
                <span className="text-[#000000]">Rs.13,000</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#000000]">Shipping Est</span>
                <span className="text-[#000000]">Rs.350</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#000000]">Applied Discount</span>
                <span className="text-[#000000]">Rs.0</span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#ECECEC] text-[15px] font-medium">
                <span className="text-[#000000]">Total</span>
                <span className="text-[#000000]">Rs.13,350</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Return Status Stepper + Atelier Operations) */}
        <div className="w-full lg:w-[400px] flex flex-col gap-8">
          {/* Return Status Stepper Card */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[20px] font-medium text-[#000000] tracking-[-0.03em] m-0">
              Return Status
            </h2>

            <div className="w-full bg-white border border-[#ECECEC] rounded-[16px] p-6 flex flex-col gap-6 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
              {/* Stepper Timeline */}
              <div className="relative flex flex-col gap-6">
                {/* Connecting Line */}
                <div 
                  className={`absolute left-[7px] top-[14px] bottom-[14px] w-[2px] transition-colors ${
                    isRefundApproved ? 'bg-[#10B981]' : 'bg-[#E5E5E5]'
                  }`} 
                />

                {/* Step 1: Order Returned */}
                <div className="relative flex items-start gap-4 z-10">
                  <div className={`w-4 h-4 rounded-full mt-0.5 flex-shrink-0 flex items-center justify-center ${
                    isRefundApproved ? 'bg-[#10B981]' : 'bg-[#000000]'
                  }`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                  <div className="flex-1 flex items-start justify-between">
                    <div>
                      <div className="text-[14px] font-medium text-[#000000]">Order Returned</div>
                      <div className="text-[12px] text-[#7F7E83] mt-0.5">Order Returned by customer</div>
                    </div>
                    <span className="text-[12px] text-[#7F7E83]">Nov 20, 5:30 PM</span>
                  </div>
                </div>

                {/* Step 2: Reverse Tracking */}
                <div className="relative flex items-start gap-4 z-10">
                  <div className={`w-4 h-4 rounded-full mt-0.5 flex-shrink-0 flex items-center justify-center ${
                    isRefundApproved ? 'bg-[#10B981]' : 'bg-[#000000]'
                  }`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                  <div className="flex-1 flex items-start justify-between">
                    <div>
                      <div className="text-[14px] font-medium text-[#000000]">Reverse Tracking</div>
                      <div className="text-[12px] text-[#7F7E83] mt-0.5">Reverse tracking number recieved</div>
                    </div>
                    <span className="text-[12px] text-[#7F7E83]">Nov 20, 5:30 PM</span>
                  </div>
                </div>

                {/* Step 3: Return Received */}
                <div className="relative flex items-start gap-4 z-10">
                  {isRefundApproved || returnStatus === 'Inspecting' ? (
                    <div className={`w-4 h-4 rounded-full mt-0.5 flex-shrink-0 flex items-center justify-center ${
                      isRefundApproved ? 'bg-[#10B981]' : 'bg-[#000000]'
                    }`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                  ) : (
                    <div className="w-4 h-4 rounded-full mt-0.5 flex-shrink-0 border-2 border-[#000000] bg-white" />
                  )}
                  <div className="flex-1 flex items-start justify-between">
                    <div>
                      <div className="text-[14px] font-medium text-[#000000]">Return Received</div>
                      <div className="text-[12px] text-[#7F7E83] mt-0.5">Waiting for the return package</div>
                    </div>
                    <span className="text-[12px] text-[#7F7E83]">
                      {isRefundApproved || returnStatus === 'Inspecting' ? 'Nov 30, 5:30 PM' : 'Current'}
                    </span>
                  </div>
                </div>

                {/* Step 4: Verifying the Product */}
                <div className="relative flex items-start gap-4 z-10">
                  {isRefundApproved ? (
                    <div className="w-4 h-4 rounded-full mt-0.5 flex-shrink-0 flex items-center justify-center bg-[#10B981]">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                  ) : returnStatus === 'Inspecting' ? (
                    <div className="w-4 h-4 rounded-full mt-0.5 flex-shrink-0 border-2 border-[#000000] bg-white" />
                  ) : (
                    <div className="w-4 h-4 rounded-full mt-0.5 flex-shrink-0 border border-[#D1D1D1] bg-white" />
                  )}
                  <div className="flex-1 flex items-start justify-between">
                    <div>
                      <div className={`text-[14px] font-medium ${returnStatus === 'Inspecting' || isRefundApproved ? 'text-[#000000]' : 'text-[#7F7E83]'}`}>
                        Verifying the Product
                      </div>
                      <div className="text-[12px] text-[#7F7E83] mt-0.5">Checking tags are untack and undamaged</div>
                    </div>
                    <span className="text-[12px] text-[#7F7E83]">
                      {isRefundApproved ? 'Dec 01, 4:00 PM' : returnStatus === 'Inspecting' ? 'Current' : 'Upcoming'}
                    </span>
                  </div>
                </div>

                {/* Step 5: Refund Approved */}
                <div className="relative flex items-start gap-4 z-10">
                  {isRefundApproved ? (
                    <div className="w-4 h-4 rounded-full mt-0.5 flex-shrink-0 flex items-center justify-center bg-[#10B981]">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                  ) : (
                    <div className="w-4 h-4 rounded-full mt-0.5 flex-shrink-0 border border-[#D1D1D1] bg-white" />
                  )}
                  <div className="flex-1 flex items-start justify-between">
                    <div>
                      <div className={`text-[14px] font-medium ${isRefundApproved ? 'text-[#10B981]' : 'text-[#7F7E83]'}`}>
                        Refund Approved
                      </div>
                      <div className="text-[12px] text-[#7F7E83] mt-0.5">Refund approved by the store</div>
                    </div>
                    <span className="text-[12px] text-[#7F7E83]">
                      {isRefundApproved ? 'Dec 02, 12:00 PM' : 'Upcoming'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Update Button inside status card */}
              <button
                type="button"
                onClick={() => setIsStatusModalOpen(true)}
                className="w-full h-[48px] rounded-[35px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white text-[14px] font-normal tracking-[-0.02em] cursor-pointer transition-all mt-2"
              >
                Update
              </button>
            </div>
          </div>

          {/* Atelier Operations Section */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[20px] font-medium text-[#000000] tracking-[-0.03em] m-0">
              Atelier Operations
            </h2>

            {isRefundApproved ? (
              /* Approved Message matching Screenshot 5 */
              <div className="pt-6 pb-2 text-center text-[22px] font-medium text-[#10B981] tracking-[-0.03em] transition-all animate-in fade-in">
                You Have Approved the Refund!
              </div>
            ) : (
              /* Operations Buttons matching Screenshot 2 & 3 */
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={handleApproveRefund}
                  className="w-full h-[51px] rounded-[88px] bg-[#E8F8EE] hover:bg-[#DCF5E5] active:bg-[#CEF0DA] text-[#1E9A4B] text-[15px] font-normal tracking-[-0.03em] flex items-center justify-center cursor-pointer transition-colors"
                >
                  Approve Visa Refund
                </button>

                <button
                  type="button"
                  onClick={handleDeclineClaim}
                  className="w-full h-[51px] rounded-[88px] border border-[#FFD2D2] hover:bg-rose-50 active:bg-rose-100 text-[#E11D48] text-[15px] font-normal tracking-[-0.03em] flex items-center justify-center cursor-pointer transition-colors"
                >
                  Decline Return Claim
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Return Status Modal (Screenshot 4) */}
      {isStatusModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-[24px] p-6 sm:p-8 max-w-[460px] w-full relative shadow-2xl flex flex-col gap-6">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsStatusModalOpen(false)}
              className="w-8 h-8 rounded-full bg-[#1B1B1B] hover:bg-black text-white flex items-center justify-center absolute right-6 top-6 cursor-pointer transition-colors"
              title="Close"
            >
              <X className="w-4 h-4 text-white" strokeWidth={2.5} />
            </button>

            {/* Modal Header */}
            <div className="flex flex-col">
              <div className="flex items-center gap-3">
                <h3 className="text-[20px] font-medium text-[#000000] tracking-tight m-0">
                  Return Status
                </h3>
                <span className={`inline-flex items-center justify-center px-3 py-0.5 rounded-full text-[12px] font-medium ${badgeInfo.bg} ${badgeInfo.text}`}>
                  {badgeInfo.label}
                </span>
              </div>
              <span className="text-[13px] text-[#7F7E83] mt-1.5 font-normal">
                Nov 20, 2026 at 4:36PM
              </span>
            </div>

            {/* Action Toggles: Mark as Recieved vs Mark as Verifying */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedModalAction('Mark as Recieved')}
                className={`h-[48px] rounded-[35px] text-[14px] font-normal tracking-[-0.02em] transition-all cursor-pointer flex items-center justify-center ${
                  selectedModalAction === 'Mark as Recieved'
                    ? 'bg-[#1B1B1B] text-white'
                    : 'bg-white border border-[#EEEEEE] text-[#000000] hover:bg-neutral-50'
                }`}
              >
                Mark as Recieved
              </button>

              <button
                type="button"
                onClick={() => setSelectedModalAction('Mark as Verifying')}
                className={`h-[48px] rounded-[35px] text-[14px] font-normal tracking-[-0.02em] transition-all cursor-pointer flex items-center justify-center ${
                  selectedModalAction === 'Mark as Verifying'
                    ? 'bg-[#1B1B1B] text-white'
                    : 'bg-white border border-[#EEEEEE] text-[#000000] hover:bg-neutral-50'
                }`}
              >
                Mark as Verifying
              </button>
            </div>

            {/* Confirm Button */}
            <button
              type="button"
              onClick={handleStatusConfirm}
              className="w-full h-[52px] rounded-[42px] bg-[#1B1B1B] hover:bg-black active:scale-[0.98] text-white text-[16px] font-medium tracking-[-0.02em] cursor-pointer transition-all mt-2"
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReturnDetailPage;

