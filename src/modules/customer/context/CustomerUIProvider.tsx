"use client";

import React, { createContext, useContext, useState, useMemo } from "react";
import { MenuItem } from "@/data/mockData";

export interface CartItem extends MenuItem {
  qty: number;
  instructions: string;
}

interface CustomerUIContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, instructions?: string) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CustomerUIContext = createContext<CustomerUIContextType | undefined>(undefined);

export const CustomerUIProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartTotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  }, [cart]);

  const cartCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.qty, 0);
  }, [cart]);

  const addToCart = (item: MenuItem, instructions: string = "") => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1, instructions }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.id === itemId) {
        const newQty = Math.max(1, i.qty + delta);
        return { ...i, qty: newQty };
      }
      return i;
    }));
  };

  const clearCart = () => setCart([]);

  return (
    <CustomerUIContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount,
      isCartOpen,
      setIsCartOpen
    }}>
      {children}
    </CustomerUIContext.Provider>
  );
};

export const useCustomerUI = () => {
  const context = useContext(CustomerUIContext);
  if (!context) throw new Error("useCustomerUI must be used within CustomerUIProvider");
  return context;
};
