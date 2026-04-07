"use client";

import React from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { CheckCircle2, History, UtensilsCrossed, Star, Share2 } from "lucide-react";
import { useRouter } from "next/navigation";

export const PaymentConfirmation = () => {
  const router = useRouter();
  const [orderId, setOrderId] = React.useState("");

  React.useEffect(() => {
    setOrderId((Math.floor(Math.random() * 8999) + 1000).toString());
  }, []);

  return (
    <div className="min-h-screen bg-bg p-6 flex flex-col items-center justify-center gap-8 text-center animate-in fade-in duration-700">
      <div className="relative">
        <div className="h-32 w-32 rounded-full bg-success/10 flex items-center justify-center text-success animate-bounce duration-1000">
          <CheckCircle2 size={64} />
        </div>
        <div className="absolute -top-4 -right-4 h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary animate-pulse">
          <UtensilsCrossed size={20} />
        </div>
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-black text-text uppercase italic tracking-tighter">Order Placed!</h1>
        <p className="text-sm font-bold text-text-muted max-w-[240px]">
          Your chef has been notified and prep is underway for <span className="text-primary italic font-black">Table T1</span>.
        </p>
      </div>

      <Card className="p-6 bg-surface/50 border-white/5 w-full space-y-6">
        <div className="space-y-1">
          <p className="text-[10px] font-black text-text-muted uppercase tracking-widest">Order Reference</p>
          <p className="text-2xl font-black text-text tracking-tighter italic">#ORD-{orderId}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-surface-hover border border-border/40 hover:border-primary transition-colors flex flex-col items-center gap-2">
            <History size={20} className="text-indigo-500" />
            <span className="text-[10px] font-black uppercase">Estimated Time</span>
            <span className="text-sm font-black italic">12-15 Mins</span>
          </div>
          <div className="p-4 rounded-2xl bg-surface-hover border border-border/40 hover:border-primary transition-colors flex flex-col items-center gap-2">
            <CheckCircle2 size={20} className="text-success" />
            <span className="text-[10px] font-black uppercase">Tokens Earned</span>
            <span className="text-sm font-black italic">45 Points</span>
          </div>
        </div>

        <div className="space-y-4 pt-2">
          <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
                <Star size={20} />
              </div>
              <div className="text-left">
                <p className="text-xs font-black text-text uppercase tracking-tighter italic">Rate our experience</p>
                <p className="text-[9px] font-bold text-text-muted uppercase">And win a free dessert</p>
              </div>
            </div>
            <Button variant="secondary" size="sm" className="h-8 rounded-lg text-[9px] font-black px-3 uppercase tracking-wider">Rate Now</Button>
          </div>
        </div>
      </Card>

      <div className="w-full space-y-3">
        <Button 
          variant="primary" 
          className="w-full h-14 rounded-2xl flex items-center justify-center gap-3 text-sm font-black italic uppercase tracking-widest shadow-2xl shadow-primary/40 active:scale-[0.98] transition-all"
          onClick={() => router.push("/customer")}
        >
          Return to Menu
          <Share2 size={16} />
        </Button>
        <p className="text-[10px] font-bold text-text-muted opacity-60 uppercase tracking-widest">
            A copy of your receipt has been sent to the counter.
        </p>
      </div>
    </div>
  );
};
