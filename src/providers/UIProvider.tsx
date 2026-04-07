"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { Toast, ToastProps } from "../shared/components/ui/Toast";
import { Modal } from "../shared/components/ui/Modal";
import { Drawer } from "../shared/components/ui/Drawer";

// --- Types ---
type ToastMessage = Omit<ToastProps, "id" | "onClose">;

interface GlobalModalState {
  isOpen: boolean;
  title?: string;
  content: ReactNode | null;
  className?: string;
}

interface GlobalDrawerState {
  isOpen: boolean;
  title?: string;
  content: ReactNode | null;
  side?: "left" | "right";
  className?: string;
}

interface UIContextType {
  // Toast
  addToast: (toast: ToastMessage) => void;
  // Modal
  openModal: (options: Omit<GlobalModalState, "isOpen">) => void;
  closeModal: () => void;
  // Drawer
  openDrawer: (options: Omit<GlobalDrawerState, "isOpen">) => void;
  closeDrawer: () => void;
}

// --- Context ---
const UIContext = createContext<UIContextType | undefined>(undefined);

// --- Hooks ---
export const useToast = () => {
  const context = useContext(UIContext);
  if (!context) throw new Error("useToast must be used within UIProvider");
  return {
    success: (msg: string, title?: string) => context.addToast({ type: "success", message: msg, title }),
    error: (msg: string, title?: string) => context.addToast({ type: "error", message: msg, title }),
    warning: (msg: string, title?: string) => context.addToast({ type: "warning", message: msg, title }),
    info: (msg: string, title?: string) => context.addToast({ type: "info", message: msg, title }),
  };
};

export const useModal = () => {
  const context = useContext(UIContext);
  if (!context) throw new Error("useModal must be used within UIProvider");
  return { openModal: context.openModal, closeModal: context.closeModal };
};

export const useDrawer = () => {
  const context = useContext(UIContext);
  if (!context) throw new Error("useDrawer must be used within UIProvider");
  return { openDrawer: context.openDrawer, closeDrawer: context.closeDrawer };
};

// --- Provider ---
export const UIProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<(ToastProps & { id: string })[]>([]);
  const [modal, setModal] = useState<GlobalModalState>({ isOpen: false, content: null });
  const [drawer, setDrawer] = useState<GlobalDrawerState>({ isOpen: false, content: null });

  const addToast = useCallback((toastMsg: ToastMessage) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { ...toastMsg, id }]);
    // Auto dismiss after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const openModal = useCallback((options: Omit<GlobalModalState, "isOpen">) => {
    setModal({ isOpen: true, ...options });
  }, []);

  const closeModal = useCallback(() => {
    setModal((prev) => ({ ...prev, isOpen: false }));
    // Wait for transition before clearing content
    setTimeout(() => setModal({ isOpen: false, content: null }), 300);
  }, []);

  const openDrawer = useCallback((options: Omit<GlobalDrawerState, "isOpen">) => {
    setDrawer({ isOpen: true, ...options });
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawer((prev) => ({ ...prev, isOpen: false }));
    setTimeout(() => setDrawer({ isOpen: false, content: null }), 300);
  }, []);

  return (
    <UIContext.Provider value={{ addToast, openModal, closeModal, openDrawer, closeDrawer }}>
      {children}
      
      {/* GLOBAL MOUNTS */}
      
      {/* 1. Modal Mount */}
      <Modal isOpen={modal.isOpen} onClose={closeModal} title={modal.title} className={modal.className}>
        {modal.content}
      </Modal>

      {/* 2. Drawer Mount */}
      <Drawer isOpen={drawer.isOpen} onClose={closeDrawer} title={drawer.title} side={drawer.side} className={drawer.className}>
        {drawer.content}
      </Drawer>

      {/* 3. Toast Queue Mount */}
      <div className="fixed top-4 right-4 z-100 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <Toast 
            key={toast.id}
            id={toast.id}
            title={toast.title}
            message={toast.message}
            type={toast.type} 
            onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
          />
        ))}
      </div>
    </UIContext.Provider>
  );
};
