import React from "react";
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from "lucide-react";

export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastProps {
  id: string;
  title?: string;
  message: string;
  type?: ToastType;
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({ title, message, type = "info", onClose }) => {
  const getIcon = () => {
    switch (type) {
      case "success": return <CheckCircle2 className="w-5 h-5 text-success" />;
      case "error": return <AlertCircle className="w-5 h-5 text-danger" />;
      case "warning": return <AlertTriangle className="w-5 h-5 text-warning" />;
      case "info": return <Info className="w-5 h-5 text-info" />;
    }
  };

  const getBorderColor = () => {
    switch (type) {
      case "success": return "border-success/20";
      case "error": return "border-danger/20";
      case "warning": return "border-warning/20";
      case "info": return "border-info/20";
    }
  };

  return (
    <div className={`flex items-start gap-3 p-4 bg-surface border ${getBorderColor()} shadow-lg rounded-xl max-w-sm pointer-events-auto transform transition-all data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full`}>
      <div className="shrink-0 mt-0.5">
        {getIcon()}
      </div>
      <div className="flex-1 min-w-0 pr-4">
        {title && <h4 className="font-semibold text-text text-sm mb-0.5">{title}</h4>}
        <p className="text-sm text-text-muted break-words leading-snug">{message}</p>
      </div>
      {onClose && (
        <button onClick={onClose} className="p-1 rounded-md hover:bg-surface-hover text-text-muted shrink-0 -mr-2 -mt-2 transition-colors">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
