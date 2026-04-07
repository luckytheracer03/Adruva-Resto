"use client";

import React, { useState } from "react";
import { Card } from "../../../shared/components/ui/Card";
import { Button } from "../../../shared/components/ui/Button";
import { Input } from "../../../shared/components/ui/Input";
import { Search, ScanBarcode, Minus, Plus, Trash2, Printer, Banknote, CreditCard, ChevronRight, Activity, ArrowLeft, ShoppingCart } from "lucide-react";
import { useModal, useToast } from "../../../providers/UIProvider";

// Mock Product Catalog
const catalog = [
  { id: "M1", name: "Paneer Butter Masala", price: 320, category: "Mains" },
  { id: "M2", name: "Butter Naan", price: 60, category: "Mains" },
  { id: "M3", name: "Dal Makhani", price: 240, category: "Mains" },
  { id: "S1", name: "Veg Crispy", price: 180, category: "Starters" },
  { id: "S2", name: "Chicken Tikka", price: 290, category: "Starters" },
  { id: "D1", name: "Fresh Lime Soda", price: 80, category: "Drinks" },
  { id: "D2", name: "Cold Coffee", price: 120, category: "Drinks" },
];

interface CartItem {
  id: string;
  name: string;
  price: number;
  category: string;
  qty: number;
}

export const PosScreen = () => {
  const { openModal, closeModal } = useModal();
  const toast = useToast();

  const [activeView, setActiveView] = useState<"catalog" | "checkout">("catalog");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCatalog = catalog.filter(c => 
    (activeCategory === "All" || c.category === activeCategory) &&
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddToCart = (item: Omit<CartItem, 'qty'>) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === item.id);
      if (existing) {
        return prev.map(p => p.id === item.id ? { ...p, qty: p.qty + 1 } : p);
      }
      return [...prev, { ...item, qty: 1 }];
    });
    // Tiny toast to assure user something happened if they tap fast
    toast.info(`Added ${item.name}`);
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(p => {
      if (p.id === id) {
        const newQty = p.qty + delta;
        return newQty > 0 ? { ...p, qty: newQty } : p;
      }
      return p;
    }));
  };

  const removeItem = (id: string) => setCart(prev => prev.filter(p => p.id !== id));

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  const handleProcessPayment = () => {
    toast.success("Payment Processed! Generating Receipt...");
    closeModal();
    setCart([]);
    setActiveView("catalog");
  };

  const openPaymentTerminal = () => {
    openModal({
      title: "Payment Terminal",
      content: (
        <div className="space-y-4">
          <div className="p-6 bg-primary/10 rounded-2xl flex flex-col items-center justify-center border border-primary/20">
             <span className="text-text-muted font-semibold text-sm">Amount Due</span>
             <span className="text-4xl font-extrabold text-primary tracking-tight">₹{total.toFixed(2)}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={handleProcessPayment} className="flex items-center justify-center p-4 rounded-xl border-2 border-border hover:border-primary hover:bg-primary/5 transition-colors font-bold text-text group">
               <Banknote className="w-5 h-5 mr-2 text-text-muted group-hover:text-primary transition-colors" /> Cash
            </button>
            <button onClick={handleProcessPayment} className="flex items-center justify-center p-4 rounded-xl border-2 border-border hover:border-primary hover:bg-primary/5 transition-colors font-bold text-text group">
               <CreditCard className="w-5 h-5 mr-2 text-text-muted group-hover:text-primary transition-colors" /> Card / UPI
            </button>
          </div>
        </div>
      )
    });
  };

  const handleEodSettlement = () => {
    openModal({
      title: "End-of-Day Settlement",
      content: (
        <div className="space-y-4">
           <div className="space-y-2 text-sm font-medium">
              <div className="flex justify-between p-3 rounded-lg bg-surface-hover border border-border">
                <span className="text-text-muted">Total Cash Sales</span>
                <span className="text-text font-bold">₹12,450.00</span>
              </div>
              <div className="flex justify-between p-3 rounded-lg bg-surface-hover border border-border">
                <span className="text-text-muted">Total Digital Sales</span>
                <span className="text-text font-bold">₹34,890.00</span>
              </div>
              <div className="flex justify-between p-3 rounded-lg bg-success/10 border border-success/30 text-success">
                <span>Gross Income</span>
                <span className="font-bold text-lg">₹47,340.00</span>
              </div>
           </div>
           
           <p className="text-xs text-text-muted text-center pt-2">Closing the register will print the Z-Report and reset daily counters to zero.</p>
           <Button variant="danger" className="w-full font-bold" onClick={() => { 
             toast.success("Z-Report Printed. Counters Reset."); 
             closeModal(); 
           }}>
             Confirm & Close Register
           </Button>
        </div>
      )
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] md:h-full relative overflow-hidden bg-bg">
      
      {/* --------------------------- */}
      {/* VIEW 1: CATALOG SECTION     */}
      {/* --------------------------- */}
      {activeView === "catalog" && (
        <div className="flex-1 flex flex-col h-full gap-4 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-text transition-colors">Point of Sale</h1>
              <p className="text-text-muted text-sm mt-1 transition-colors">Select items to add to cart</p>
            </div>
            <Button variant="ghost" className="border-2 border-primary/20 text-primary font-bold" onClick={handleEodSettlement}>
              <Activity className="w-4 h-4 mr-2" /> EOD Settlement
            </Button>
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <Input 
                placeholder="Search items..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 modern-glass" 
              />
            </div>
            <Button variant="secondary" className="shrink-0 h-12 w-12" onClick={() => toast.warning("Scanner Initialized")}>
              <ScanBarcode className="w-5 h-5 text-text" />
            </Button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none w-full">
            {["All", "Starters", "Mains", "Drinks"].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all border-2 ${
                  activeCategory === cat 
                    ? "bg-primary text-white border-primary shadow-md scale-100" 
                    : "bg-surface text-text border-border hover:bg-surface-hover scale-95 opacity-80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* CSS Grid Items with Extra Bottom Padding for floating cart */}
          <div className="flex-1 overflow-y-auto pb-24 pr-1">
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
              {filteredCatalog.map(item => (
                <button 
                  key={item.id}
                  onClick={() => handleAddToCart(item)}
                  className="flex flex-col text-left p-4 rounded-xl bg-surface border border-border shadow-sm active:scale-95 transition-all modern-glass"
                >
                  <div className="flex-1">
                    <h3 className="font-bold text-text leading-tight">{item.name}</h3>
                    <p className="text-xs text-text-muted mt-1 uppercase tracking-wide font-medium">{item.category}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/50 flex justify-between items-center w-full">
                    <span className="font-bold text-lg text-primary">₹{item.price}</span>
                    <Plus className="w-5 h-5 text-text-muted" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Floating 'Proceed to Checkout' Bar */}
          {cart.length > 0 && (
            <div className="absolute bottom-4 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-[500px] z-10 animate-in slide-in-from-bottom border border-primary/20">
              <Button 
                variant="primary" 
                className="w-full h-16 rounded-2xl shadow-2xl flex justify-between items-center px-6 text-lg"
                onClick={() => setActiveView("checkout")}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 px-3 py-1 rounded-lg text-sm">{totalItems} ITEMS</div>
                  <span className="font-bold">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>Proceed</span>
                  <ChevronRight className="w-5 h-5" />
                </div>
              </Button>
            </div>
          )}
        </div>
      )}

      {/* --------------------------- */}
      {/* VIEW 2: CHECKOUT SECTION    */}
      {/* --------------------------- */}
      {activeView === "checkout" && (
        <div className="flex-1 flex flex-col h-full animate-in slide-in-from-right duration-200 w-full max-w-3xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="ghost" onClick={() => setActiveView("catalog")} className="px-2">
              <ArrowLeft className="w-5 h-5 text-text" />
            </Button>
            <h1 className="text-2xl font-bold text-text">Register / Cart</h1>
          </div>

          <Card padding="none" className="w-full flex flex-col h-full bg-surface border-border modern-glass modern-rounded overflow-hidden">
            {/* Cart List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-text-muted/60">
                  <ShoppingCart className="w-16 h-16 mb-4 opacity-20" />
                  <p className="font-medium text-lg">Cart is empty</p>
                  <Button variant="outline" className="mt-4" onClick={() => setActiveView("catalog")}>
                    Back to Menu
                  </Button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex flex-col gap-3 p-4 rounded-xl border border-border bg-surface-hover/30">
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-base text-text leading-tight">{item.name}</span>
                      <span className="font-bold text-base text-primary">₹{item.price * item.qty}</span>
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <div className="flex items-center gap-4 bg-surface border border-border rounded-lg p-1 shadow-sm">
                        <button onClick={() => updateQty(item.id, -1)} className="p-2 hover:bg-surface-hover rounded-md text-text"><Minus className="w-4 h-4" /></button>
                        <span className="font-bold text-base w-4 text-center text-text">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="p-2 hover:bg-surface-hover rounded-md text-text"><Plus className="w-4 h-4" /></button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="p-3 text-text-muted hover:text-danger hover:bg-danger/10 rounded-lg transition-colors">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Checkout Calculations */}
            <div className="p-5 bg-surface/50 border-t border-border shrink-0 space-y-3">
              <div className="flex justify-between text-base font-medium text-text-muted">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-medium text-text-muted">
                 <span>GST (5%)</span>
                 <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-border/50 my-2"></div>
              <div className="flex justify-between items-center pb-4">
                <span className="text-xl font-bold text-text">Total</span>
                <span className="text-3xl font-bold text-primary">₹{total.toFixed(2)}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                 <Button variant="secondary" className="h-14 font-bold bg-surface-hover border-border shadow-sm text-text" onClick={() => toast.success("Receipt sent to printer!")} disabled={cart.length === 0}>
                   <Printer className="w-5 h-5 mr-2" /> Print
                 </Button>
                 <Button variant="primary" className="h-14 font-bold shadow-md shadow-primary/20 hover:scale-[1.02] transition-transform" onClick={openPaymentTerminal} disabled={cart.length === 0}>
                   Pay Now <ChevronRight className="w-5 h-5 ml-1" />
                 </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

    </div>
  );
};
