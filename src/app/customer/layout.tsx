"use client";

import React from "react";
import { CustomerUIProvider } from "@/modules/customer/context/CustomerUIProvider";
import { CartDrawer } from "@/modules/customer/components/CartDrawer";

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <CustomerUIProvider>
      <div className="min-h-screen bg-bg font-sans max-w-md mx-auto relative overflow-x-hidden border-x border-border/20 shadow-[0_0_100px_-20px_rgba(0,0,0,0.5)]">
        <main className="relative z-10">
          {children}
        </main>
        <CartDrawer />
      </div>
    </CustomerUIProvider>
  );
}
