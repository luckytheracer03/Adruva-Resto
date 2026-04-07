import React, { useEffect } from "react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export const Modal = ({ isOpen, onClose, title, children, className = "max-w-md" }: ModalProps) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      {/* Overlay to close */}
      <div className="absolute inset-0" onClick={onClose}></div>
      
      {/* Modal Dialog */}
      <div className={`relative w-full bg-surface border border-border shadow-2xl transition-all duration-300 modern-glass modern-rounded flex flex-col ${className}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-border">
          {title && <h2 className="text-lg font-semibold text-text">{title}</h2>}
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-surface-hover text-text-muted hover:text-text transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Content */}
        <div className="p-4 md:p-6 flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};
