import React from 'react';
import { AlertTriangle, CheckCircle2, HelpCircle, X } from 'lucide-react';

export const ConfirmModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = 'Are you sure?', 
  message = 'Please confirm this action to proceed.', 
  confirmText = 'Confirm', 
  cancelText = 'Cancel', 
  type = 'danger' 
}) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[10000] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 select-none"
      style={{
        animation: 'confirmFadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards'
      }}
    >
      <style>{`
        @keyframes confirmFadeIn {
          from { opacity: 0; transform: scale(0.97); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
      <div className="w-full max-w-[440px] bg-white rounded-[24px] p-6 sm:p-7 shadow-2xl border border-[#EEEEEE] flex flex-col relative">
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-neutral-100 text-[#111111] hover:bg-neutral-200 flex items-center justify-center absolute right-5 top-5 transition-colors cursor-pointer border-none"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3.5 mb-3">
          <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
            type === 'danger' 
              ? 'bg-[#FEECEC] text-[#DC2626]' 
              : type === 'success'
              ? 'bg-[#E8F8EE] text-[#1E9A4B]'
              : 'bg-neutral-100 text-[#111111]'
          }`}>
            {type === 'danger' && <AlertTriangle className="w-5 h-5 stroke-[2.2]" />}
            {type === 'success' && <CheckCircle2 className="w-5 h-5 stroke-[2.2]" />}
            {type === 'info' && <HelpCircle className="w-5 h-5 stroke-[2.2]" />}
          </div>
          <div>
            <h3 className="text-[18px] font-semibold text-[#111111] tracking-[-0.03em] m-0">
              {title}
            </h3>
          </div>
        </div>

        <p className="text-[14px] text-[#71717A] leading-relaxed mb-6 font-normal">
          {message}
        </p>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-[46px] rounded-[35px] border border-[#EEEEEE] bg-white hover:bg-neutral-50 text-[#111111] text-[14px] font-medium tracking-[-0.03em] transition-all cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={() => {
              if (onConfirm) onConfirm();
              onClose();
            }}
            className={`h-[46px] rounded-[35px] text-white text-[14px] font-medium tracking-[-0.03em] transition-all cursor-pointer active:scale-[0.98] ${
              type === 'danger'
                ? 'bg-[#DC2626] hover:bg-red-700'
                : 'bg-[#111111] hover:bg-black'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;

