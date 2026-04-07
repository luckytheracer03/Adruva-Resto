"use client";

import React, { useState } from "react";
import { useCustomerUI } from "../context/CustomerUIProvider";
import { submitCustomerOrder } from "@/services/api";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { ArrowLeft, CreditCard, Wallet, Smartphone, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/providers/UIProvider";

export const OrderSummary = () => {
  const { cart, cartTotal, clearCart } = useCustomerUI();
  const router = useRouter();
  const toast = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const gst = Math.round(cartTotal * 0.05);
  const serviceCharge = Math.round(cartTotal * 0.05);
  const finalTotal = cartTotal + gst + serviceCharge;

  const handlePlaceOrder = async () => {
    setIsSubmitting(true);
    try {
      const res = await submitCustomerOrder({
        customerName: "Table T1",
        total: finalTotal,
        items: cart.map(i => ({ name: i.name, qty: i.qty, instructions: i.instructions }))
      });
      if (res.success) {
        toast.success("Order received! Chef is starting prep.");
        clearCart();
        router.push("/customer/success");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0 && !isSubmitting) {
    router.push("/customer");
    return null;
  }

  return (
    <div className="min-h-screen bg-bg p-4 flex flex-col gap-6 pb-24">
      <div className="flex items-center gap-4">
        <button onClick={() => router.back()} className="h-10 w-10 rounded-full bg-surface-hover flex items-center justify-center text-text shadow-sm transition-transform active:scale-90">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-black text-text uppercase italic tracking-tighter">Order Summary</h1>
      </div>

      <div className="space-y-4">
        <h2 className="text-[10px] font-black text-text-muted uppercase tracking-widest pl-2">Ordered Items</h2>
        <Card className="p-4 bg-surface/50 border-white/5 space-y-3">
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-3">
                <span className="h-6 w-6 rounded bg-primary/10 text-primary flex items-center justify-center text-[10px] font-black">{item.qty}x</span>
                <span className="font-bold text-text">{item.name}</span>
              </div>
              <span className="font-black text-text-muted">₹{item.price * item.qty}</span>
            </div>
          ))}
        </Card>

        <h2 className="text-[10px] font-black text-text-muted uppercase tracking-widest pl-2">Bill Details</h2>
        <Card className="p-5 bg-surface/50 border-white/5 space-y-4">
          <div className="space-y-2 text-xs font-bold text-text-muted">
            <div className="flex justify-between">
              <span>Item Total</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="flex justify-between">
              <span>GST (5%)</span>
              <span>₹{gst}</span>
            </div>
            <div className="flex justify-between">
              <span>Service Charge (5%)</span>
              <span>₹{serviceCharge}</span>
            </div>
          </div>
          <div className="flex justify-between items-center text-lg font-black italic uppercase border-t border-border/20 pt-4 text-text">
            <span>To Pay</span>
            <span className="text-primary tracking-tighter">₹{finalTotal}</span>
          </div>
        </Card>

        <h2 className="text-[10px] font-black text-text-muted uppercase tracking-widest pl-2">Select Payment Method</h2>
        <div className="grid grid-cols-1 gap-3">
          {[
            { id: 'upi', label: 'UPI / GPay / PhonePe', icon: <Smartphone className="text-primary" /> },
            { id: 'card', label: 'Credit / Debit Card', icon: <CreditCard className="text-indigo-500" /> },
            { id: 'cod', label: 'Cash at Counter', icon: <Wallet className="text-amber-500" /> }
          ].map((m) => (
            <Card key={m.id} className="p-4 bg-surface/50 border-white/5 hover:border-primary/40 cursor-pointer flex items-center justify-between group active:scale-[0.99] transition-transform">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-surface-hover flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  {m.icon}
                </div>
                <span className="text-sm font-bold text-text">{m.label}</span>
              </div>
              <div className="h-5 w-5 rounded-full border-2 border-border group-hover:border-primary flex items-center justify-center">
                {m.id === 'upi' && <div className="h-2.5 w-2.5 rounded-full bg-primary" />}
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="fixed bottom-6 left-4 right-4 z-30 space-y-3">
        <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-text-muted opacity-80 uppercase tracking-widest">
          <ShieldCheck size={12} className="text-success" />
          Secure 256-bit payment encryption
        </div>
        <Button 
          variant="primary" 
          disabled={isSubmitting}
          className="w-full h-14 rounded-2xl flex items-center justify-center gap-3 text-lg font-black italic uppercase tracking-widest shadow-2xl shadow-primary/40 active:scale-[0.98] transition-all"
          onClick={handlePlaceOrder}
        >
          {isSubmitting ? (
            <div className="flex items-center gap-3">
              <div className="animate-spin h-5 w-5 border-2 border-white rounded-full border-t-transparent" />
              Verifying Payment...
            </div>
          ) : (
            <>
              Confirm & Pay ₹{finalTotal}
              <CheckCircle2 size={20} />
            </>
          )}
        </Button>
      </div>
    </div>
  );
};
