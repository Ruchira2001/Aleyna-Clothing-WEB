import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const Toast = ({ toast, onClose }) => {
  if (!toast) return null;

  const isSuccess = toast.type === 'success' || !toast.type;
  const isError = toast.type === 'error';
  const isInfo = toast.type === 'info';

  return (
    <div className="fixed top-6 right-6 z-[9999] max-w-[420px] min-w-[320px] bg-white border border-[#E5E5E5] rounded-[16px] p-4 shadow-[0_12px_32px_rgba(0,0,0,0.12)] flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top-3 duration-200 select-none">
      <div className="flex items-center gap-3">
        {isSuccess && (
          <div className="w-9 h-9 rounded-full bg-[#E8F8EE] text-[#1E9A4B] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5 stroke-[2.2]" />
          </div>
        )}
        {isError && (
          <div className="w-9 h-9 rounded-full bg-[#FEECEC] text-[#DC2626] flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5 stroke-[2.2]" />
          </div>
        )}
        {isInfo && (
          <div className="w-9 h-9 rounded-full bg-[#F3F4F6] text-[#111111] flex items-center justify-center shrink-0">
            <Info className="w-5 h-5 stroke-[2.2]" />
          </div>
        )}

        <div className="flex flex-col">
          <span className="text-[14px] font-medium text-[#111111] leading-snug">
            {isSuccess ? 'Success' : isError ? 'Error' : 'Notice'}
          </span>
          <span className="text-[12px] text-[#71717A] mt-0.5 leading-snug">
            {toast.message}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="w-7 h-7 rounded-full text-[#71717A] hover:text-black hover:bg-neutral-100 flex items-center justify-center cursor-pointer transition-colors border-none bg-transparent shrink-0"
        title="Close"
      >
        <X className="w-4 h-4 stroke-[2]" />
      </button>
    </div>
  );
};

export default Toast;

