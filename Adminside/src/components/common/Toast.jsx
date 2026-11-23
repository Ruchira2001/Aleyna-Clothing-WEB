import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const Toast = ({ toast, onClose }) => {
  if (!toast) return null;

  const isSuccess = toast.type === 'success' || !toast.type;
  const isError = toast.type === 'error';
  const isInfo = toast.type === 'info';

  return (
    <div 
      className="fixed top-6 right-6 z-[99999] max-w-[420px] min-w-[320px] bg-white border border-[#E5E5E5] rounded-[18px] p-4 shadow-[0_16px_40px_rgba(0,0,0,0.12)] flex items-center justify-between gap-3 select-none"
      style={{
        animation: 'toastSlideIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards'
      }}
    >
      <style>{`
        @keyframes toastSlideIn {
          from {
            opacity: 0;
            transform: translateY(-16px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
      <div className="flex items-center gap-3">
        {isSuccess && (
          <div className="w-9 h-9 rounded-full bg-[#E8F8EE] text-[#1E9A4B] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5 stroke-[2.4]" />
          </div>
        )}
        {isError && (
          <div className="w-9 h-9 rounded-full bg-[#FEECEC] text-[#DC2626] flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5 stroke-[2.4]" />
          </div>
        )}
        {isInfo && (
          <div className="w-9 h-9 rounded-full bg-[#F3F4F6] text-[#111111] flex items-center justify-center shrink-0">
            <Info className="w-5 h-5 stroke-[2.4]" />
          </div>
        )}

        <div className="flex flex-col">
          <span className="text-[13px] font-semibold text-[#111111] leading-tight">
            {toast.title || (isSuccess ? 'Success' : isError ? 'Error' : 'Notification')}
          </span>
          <span className="text-[13px] text-[#555555] mt-0.5 leading-snug">
            {toast.message}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="w-7 h-7 rounded-full text-[#71717A] hover:text-black hover:bg-neutral-100 flex items-center justify-center cursor-pointer transition-colors border-none bg-transparent shrink-0 ml-1"
        title="Close"
      >
        <X className="w-4 h-4 stroke-[2]" />
      </button>
    </div>
  );
};

export default Toast;
