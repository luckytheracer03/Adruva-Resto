"use client";

import React from "react";
import { useCustomerUI } from "../context/CustomerUIProvider";
import { Drawer } from "@/shared/components/ui/Drawer";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cart, updateQuantity, removeFromCart, cartTotal } = useCustomerUI();
  const router = useRouter();

  const handleCheckout = () => {
    setIsCartOpen(false);
    router.push("/customer/summary");
  };

  return (
    <Drawer
      isOpen={isCartOpen}
      onClose={() => setIsCartOpen(false)}
      title="Review Order"
      side="bottom"
      className="h-[80vh] bg-bg/95 backdrop-blur-2xl rounded-t-3xl border-t border-white/5"
    >
      <div className="flex flex-col h-full overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[50vh] text-center gap-4">
              <div className="h-20 w-20 rounded-full bg-surface-hover flex items-center justify-center text-text-muted">
                <ShoppingCart size={40} />
              </div>
              <div>
                <p className="font-black text-text uppercase italic tracking-tighter">Your bag is empty</p>
                <p className="text-xs text-text-muted">Add some delicious items from the menu!</p>
              </div>
              <Button variant="primary" onClick={() => setIsCartOpen(false)} className="rounded-full px-8">
                Browse Menu
              </Button>
            </div>
          ) : (
            cart.map((item) => (
              <Card key={item.id} className="p-4 bg-surface/50 border-white/5 flex flex-col gap-3 group">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-text uppercase tracking-tight">{item.name}</h3>
                    <p className="text-xs font-black text-primary italic">₹{item.price}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="h-8 w-8 rounded-lg bg-danger/10 text-danger flex items-center justify-center hover:bg-danger hover:text-white transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 bg-surface-hover p-1 rounded-xl border border-border/40">
                    <button 
                      className="h-8 w-8 rounded-lg bg-surface flex items-center justify-center text-text shadow-sm hover:text-primary active:scale-90 transition-all font-bold"
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-black w-4 text-center">{item.qty}</span>
                    <button 
                      className="h-8 w-8 rounded-lg bg-surface flex items-center justify-center text-text shadow-sm hover:text-primary active:scale-90 transition-all font-bold"
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="text-sm font-black text-text">₹{item.price * item.qty}</p>
                </div>
              </Card>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 bg-surface border-t border-border/40 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-text-muted font-bold">
                <span>Items Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-text-muted font-bold">
                <span>Tax (GST 5%)</span>
                <span>₹{Math.round(cartTotal * 0.05)}</span>
              </div>
              <div className="flex items-center justify-between text-base text-text font-black uppercase italic border-t border-border/20 pt-2">
                <span>Est. Total</span>
                <span className="text-primary tracking-tighter">₹{cartTotal + Math.round(cartTotal * 0.05)}</span>
              </div>
            </div>

            <Button 
              variant="primary" 
              className="w-full h-14 rounded-2xl flex items-center justify-center gap-3 text-lg font-black italic uppercase tracking-widest shadow-2xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
              onClick={handleCheckout}
            >
              Continue to Pay
              <ArrowRight size={20} />
            </Button>
            <p className="text-[10px] text-center text-text-muted font-bold opacity-60">
              By proceeding, you agree to our terms of service
            </p>
          </div>
        )}
      </div>
    </Drawer>
  );
};
