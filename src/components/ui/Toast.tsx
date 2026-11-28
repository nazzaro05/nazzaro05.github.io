import React from 'react';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] print:hidden animate-modal-enter"
    >
      <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-ink text-canvas text-sm font-medium shadow-lg border border-line-strong whitespace-nowrap">
        <Check size={15} className="shrink-0" />
        <span>{message}</span>
      </div>
    </div>
  );
};

export default Toast;
