import React, { useEffect } from "react";
import { X } from "lucide-react";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  side?: "left" | "right" | "bottom";
  children: React.ReactNode;
  className?: string;
}

export const Drawer: React.FC<DrawerProps> = ({ 
  isOpen, 
  onClose, 
  title, 
  side = "right", 
  children, 
  className = "" 
}) => {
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

  const sideClasses = {
    right: "top-0 bottom-0 right-0 w-full sm:w-[400px] border-l",
    left: "top-0 bottom-0 left-0 w-full sm:w-[400px] border-r",
    bottom: "bottom-0 left-0 right-0 h-[80vh] w-full rounded-t-3xl border-t"
  };

  return (
    <div className="fixed inset-0 z-50 flex bg-black/70 backdrop-blur-md transition-opacity duration-300">
      {/* Overlay */}
      <div className="absolute inset-0" onClick={onClose} />
      
      {/* Drawer Panel */}
      <div 
        className={`absolute bg-surface border-border shadow-2xl flex flex-col transition-all duration-300 ease-in-out ${sideClasses[side]} ${className}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
          {title && <h2 className="text-lg font-bold text-text">{title}</h2>}
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-surface-hover text-text-muted hover:text-text transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Content */}
        <div className="p-4 flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};
