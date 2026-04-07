"use client";

import React, { useState } from "react";
import { Card } from "../../../shared/components/ui/Card";
import { Button } from "../../../shared/components/ui/Button";
import { CheckCircle2, Clock, ChefHat, BellRing } from "lucide-react";

type OrderStatus = "New" | "Accepted" | "Preparing" | "Ready";

interface KOTOrder {
  id: string;
  table: string;
  time: string;
  status: OrderStatus;
  items: { name: string; qty: number; notes?: string }[];
}

const mockOrders: KOTOrder[] = [
  {
    id: "KOT-101", table: "Table 04", time: "12:30 PM", status: "New",
    items: [{ name: "Paneer Butter Masala", qty: 2 }, { name: "Butter Naan", qty: 4 }]
  },
  {
    id: "KOT-102", table: "Table 12", time: "12:25 PM", status: "Accepted",
    items: [{ name: "Veg Hakka Noodles", qty: 1 }, { name: "Manchurian Dry", qty: 1 }]
  },
  {
    id: "KOT-103", table: "VIP Room 1", time: "12:15 PM", status: "Preparing",
    items: [{ name: "Tandoori Platter", qty: 1 }, { name: "Fresh Lime Soda", qty: 3, notes: "No Ice" }]
  }
];

export const KitchenScreen = () => {
  const [orders, setOrders] = useState<KOTOrder[]>(mockOrders);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [filter, setFilter] = useState<"All" | OrderStatus>("All");

  const handleStatusUpdate = (id: string, currentStatus: OrderStatus) => {
    let nextStatus: OrderStatus = "Accepted";
    if (currentStatus === "New") nextStatus = "Accepted";
    else if (currentStatus === "Accepted") nextStatus = "Preparing";
    else if (currentStatus === "Preparing") nextStatus = "Ready";

    if (nextStatus === "Ready") {
      // Show mock notification for Waiter & Cashier
      const notif = `Order ${id} is Ready! Cashier and Waiter notified.`;
      setNotifications(prev => [notif, ...prev]);
      setTimeout(() => setNotifications(prev => prev.filter(n => n !== notif)), 4000);
    }

    setOrders(prev => prev.map(o => (o.id === id ? { ...o, status: nextStatus } : o)));
  };

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case "New": return "bg-primary/10 text-primary border-primary/20";
      case "Accepted": return "bg-info/10 text-info border-info/20";
      case "Preparing": return "bg-warning/10 text-warning border-warning/20";
      case "Ready": return "bg-success/10 text-success border-success/20";
    }
  };

  const getActionText = (status: OrderStatus) => {
    switch (status) {
      case "New": return "Accept Order";
      case "Accepted": return "Start Preparing";
      case "Preparing": return "Mark as Ready";
      case "Ready": return "Completed";
    }
  };

  const filteredOrders = filter === "All" ? orders : orders.filter(o => o.status === filter);

  return (
    <div className="flex flex-col h-full gap-4 relative pb-16 md:pb-0">
      
      {/* Toast Notifications Overlay */}
      <div className="absolute top-0 right-0 z-50 flex flex-col gap-2 pointer-events-none">
        {notifications.map((msg, i) => (
          <div key={i} className="bg-success text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
            <BellRing className="w-4 h-4" />
            <span className="text-sm font-medium">{msg}</span>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-3 overflow-x-auto pb-3 pt-1 px-1 scrollbar-none shrink-0 w-full">
        {(["All", "New", "Accepted", "Preparing", "Ready"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2.5 rounded-xl text-base font-semibold whitespace-nowrap transition-all border-2 ${
              filter === f 
                ? "bg-primary text-white border-primary shadow-md scale-100 ring-2 ring-primary/20" 
                : "bg-surface text-text border-border hover:bg-surface-hover hover:border-text/30 shadow-sm scale-95 opacity-80 hover:opacity-100"
            }`}
          >
            {f} <span className={`ml-1 text-xs px-2 py-0.5 rounded-md ${filter === f ? "bg-white/20 text-white" : "bg-text/10 text-text"}`}>{f === "All" ? orders.length : orders.filter(o => o.status === f).length}</span>
          </button>
        ))}
      </div>

      <Card className="flex-1 p-0 overflow-hidden flex flex-col bg-surface border-border modern-glass modern-rounded">
        <div className="p-4 border-b border-border bg-surface-hover/30 shrink-0 flex items-center justify-between">
           <h2 className="font-semibold text-text flex items-center gap-2">
             <ChefHat className="w-5 h-5 text-primary" /> Active Kitchen Orders
           </h2>
           <span className="text-sm text-text-muted font-medium">{orders.filter(o => o.status !== "Ready").length} Pending</span>
        </div>
        
        <div className="flex-1 overflow-auto p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-max items-start">
            {filteredOrders.map((order) => (
              <Card key={order.id} padding="none" className="flex flex-col border border-border shadow-sm overflow-hidden h-full modern-rounded bg-surface">
                
                {/* Header */}
                <div className="p-3 border-b border-border bg-surface-hover/30 flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-text">{order.table}</h3>
                    <p className="text-xs text-text-muted font-medium">#{order.id}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded border ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-text-muted font-medium">
                      <Clock className="w-3 h-3" /> {order.time}
                    </span>
                  </div>
                </div>

                {/* Items */}
                <div className="flex-1 p-3 space-y-2.5 overflow-y-auto">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex gap-2 items-start border-b border-border/40 pb-2 last:border-0 last:pb-0">
                      <div className="bg-surface-hover text-text font-bold text-sm px-2 rounded min-w-[28px] text-center border border-border/50">
                        {item.qty}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-text">{item.name}</p>
                        {item.notes && <p className="text-xs text-danger font-medium mt-0.5">• {item.notes}</p>}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer Action */}
                <div className="p-3 bg-surface-hover/20 border-t border-border shrink-0">
                  <Button 
                    variant={order.status === "Ready" ? "secondary" : "primary"}
                    className="w-full font-bold"
                    disabled={order.status === "Ready"}
                    onClick={() => handleStatusUpdate(order.id, order.status)}
                  >
                    {order.status === "Ready" && <CheckCircle2 className="w-4 h-4 mr-2" />}
                    {getActionText(order.status)}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Card>

    </div>
  );
};
