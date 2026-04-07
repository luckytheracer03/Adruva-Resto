"use client";

import React, { useState, useEffect } from "react";
import { Button } from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import { Badge } from "../../../shared/components/ui/Badge";
import { Skeleton } from "../../../shared/components/ui/Skeleton";
import { useToast, useDrawer, useModal } from "../../../providers/UIProvider";
import { getOnlineOrders, updateOrderStatus } from "../../../services/api";
import { Clock, ChefHat, CheckCircle2, Bike, XCircle, AlertTriangle, MoreVertical } from "lucide-react";

export interface OrderItem {
  name: string;
  qty: number;
  instructions: string;
}

export interface Order {
  id: string;
  source: string;
  status: "new" | "preparing" | "ready" | "dispatched";
  customerName: string;
  total: number;
  timestamp: string;
  rider?: { name: string; phone: string };
  items: OrderItem[];
}

export const OnlineOrdersScreen = () => {
  const toast = useToast();
  const { openDrawer } = useDrawer();
  const { openModal, closeModal } = useModal();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [autoAccept, setAutoAccept] = useState(true);
  const [activeTab, setActiveTab] = useState<Order["status"]>("new");

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      const res = await getOnlineOrders();
      if (res.success) setOrders(res.data);
      setLoading(false);
    };
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: Order["status"]) => {
    // optimistic update
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    const response = await updateOrderStatus(orderId, newStatus);
    if(response.success) {
      toast.success(response.message);
    }
  };

  const handleCancelClick = (order: Order) => {
    openModal({
      title: `Cancel Order ${order.id}`,
      content: (
        <div className="space-y-4">
           <div className="p-4 bg-danger/10 border border-danger/30 rounded-xl flex items-start gap-3">
             <AlertTriangle className="w-5 h-5 text-danger shrink-0 mt-0.5" />
             <p className="text-sm text-danger font-medium">Cancelling an aggregated order will automatically initiate a customer refund process via the aggregator API.</p>
           </div>
           
           <div>
             <label className="text-sm font-bold text-text mb-1 block">Reason for Cancellation</label>
             <select className="flex h-12 w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-danger/20">
                <option>Items out of stock</option>
                <option>Restaurant closing</option>
                <option>Too busy to prepare</option>
                <option>Customer requested cancellation</option>
             </select>
           </div>
           
           <Button variant="danger" className="w-full font-bold h-12 mt-4" onClick={() => {
             handleStatusChange(order.id, "dispatched"); // remove from view essentially or mark cancelled
             setOrders(prev => prev.filter(o => o.id !== order.id)); // Hard remove from UI mock
             toast.error(`Order ${order.id} Cancelled. Refund Initiated.`);
             closeModal();
           }}>
             Confirm Cancellation
           </Button>
        </div>
      )
    });
  };

  const viewOrderDetails = (order: Order) => {
    openDrawer({
      side: "right",
      title: order.id,
      content: (
        <div className="flex flex-col h-full pb-6">
          <div className="flex justify-between items-center mb-6">
             <Badge variant={order.source === "Zomato" ? "danger" : order.source === "Swiggy" ? "warning" : "primary"}>
               {order.source}
             </Badge>
             <span className="font-medium text-text-muted">{order.timestamp}</span>
          </div>

          <div className="bg-surface-hover/50 p-4 rounded-xl border border-border mb-6">
             <p className="text-sm text-text-muted mb-1">Customer</p>
             <h3 className="font-bold text-lg text-text">{order.customerName}</h3>
          </div>

          <h4 className="font-bold text-text mb-3 uppercase tracking-wider text-xs">Order Items</h4>
          <div className="space-y-2 flex-1 overflow-y-auto">
            {order.items.map((item, idx) => (
              <div key={idx} className="bg-surface p-3 border border-border rounded-lg shadow-sm">
                 <div className="flex justify-between items-start">
                   <div className="flex gap-3 items-center">
                     <span className="bg-surface-hover border border-border font-bold text-sm h-6 w-6 flex items-center justify-center rounded-md">
                       {item.qty}
                     </span>
                     <span className="font-semibold text-text">{item.name}</span>
                   </div>
                 </div>
                 {item.instructions && (
                   <p className="mt-2 text-sm text-warning bg-warning/10 p-2 rounded-md font-medium">
                     Note: {item.instructions}
                   </p>
                 )}
              </div>
            ))}
          </div>

          <div className="pt-4 mt-auto border-t border-border">
             <div className="flex justify-between items-center mb-4">
                <span className="font-bold text-text-muted">Total Amount</span>
                <span className="text-2xl font-bold text-primary">₹{order.total}</span>
             </div>
             <Button variant="danger" className="w-full bg-danger/10 text-danger border border-danger/20 hover:bg-danger hover:text-white" onClick={() => handleCancelClick(order)}>
               Cancel & Refund Order
             </Button>
          </div>
        </div>
      )
    });
  };

  const tabs: {id: Order["status"], label: string, icon: any}[] = [
    { id: "new", label: "New", icon: AlertTriangle },
    { id: "preparing", label: "Preparing", icon: ChefHat },
    { id: "ready", label: "Ready", icon: CheckCircle2 },
    { id: "dispatched", label: "Dispatched", icon: Bike },
  ];

  const filteredOrders = orders.filter(o => o.status === activeTab);

  return (
    <div className="flex flex-col h-full overflow-hidden">
       {/* HEADER & GLOBALS */}
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-4 md:px-6 bg-surface border-b border-border z-10 shrink-0 gap-4">
         <div>
           <h1 className="text-2xl font-bold text-text">Online Orders</h1>
           <p className="text-sm text-text-muted mt-1">Multi-channel aggregation & pipeline.</p>
         </div>
         
         <div className="flex items-center gap-3 bg-surface-hover border border-border p-2 rounded-xl">
            <span className="text-sm font-bold text-text">Auto-Accept</span>
            <div 
              className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${autoAccept ? 'bg-success' : 'bg-surface border border-border'}`}
              onClick={() => {
                setAutoAccept(!autoAccept);
                toast.info(`Auto Accept ${!autoAccept ? 'Enabled' : 'Disabled'}`);
              }}
            >
               <div className={`w-4 h-4 bg-white rounded-full transition-transform ${autoAccept ? 'translate-x-6' : 'translate-x-0'}`} />
            </div>
         </div>
       </div>

       {loading ? (
          <div className="p-4 space-y-4">
            <div className="flex gap-2"><Skeleton className="h-10 w-24" /><Skeleton className="h-10 w-24" /></div>
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
       ) : (
          <div className="flex flex-col flex-1 overflow-hidden">
             
             {/* PIPELINE TABS (Mobile Friendly Scrollable) */}
             <div className="flex overflow-x-auto gap-2 p-4 bg-surface-hover/30 border-b border-border shrink-0 scrollbar-none">
                {tabs.map(tab => {
                   const count = orders.filter(o => o.status === tab.id).length;
                   const isActive = activeTab === tab.id;
                   const Icon = tab.icon;
                   return (
                     <button
                       key={tab.id}
                       onClick={() => setActiveTab(tab.id)}
                       className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold flex-shrink-0 transition-all border ${
                         isActive 
                          ? "bg-surface border-primary text-primary shadow-sm" 
                          : "bg-surface/50 border-transparent text-text-muted hover:bg-surface hover:text-text"
                       }`}
                     >
                       <Icon className={`w-4 h-4 ${isActive ? 'text-primary' : ''}`} />
                       {tab.label}
                       <span className={`ml-1 px-1.5 py-0.5 rounded-md text-xs ${isActive ? 'bg-primary/10' : 'bg-surface-hover text-text'}`}>
                         {count}
                       </span>
                     </button>
                   );
                })}
             </div>

             {/* ORDER CARDS */}
             <div className="flex-1 overflow-y-auto p-4 md:p-6 pb-24 md:pb-6 bg-surface-hover/10 space-y-4">
                {filteredOrders.length === 0 ? (
                  <div className="h-[40vh] flex flex-col items-center justify-center border-2 border-dashed border-border rounded-2xl bg-surface/50">
                    <Clock className="w-12 h-12 text-text-muted/30 mb-3" />
                    <p className="text-text-muted font-medium">No orders in {activeTab} stage.</p>
                  </div>
                ) : (
                  filteredOrders.map(order => (
                    <Card key={order.id} padding="md" className="bg-surface border border-border shadow-sm flex flex-col relative overflow-hidden">
                       
                       {/* Top Banner mapping aggregator */}
                       <div className={`absolute top-0 left-0 w-1 h-full ${order.source === 'Zomato' ? 'bg-[#E23744]' : order.source === 'Swiggy' ? 'bg-[#FC8019]' : 'bg-primary'}`} />

                       <div className="pl-3 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                          {/* Order Meta */}
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                               <div className="flex items-center gap-2">
                                 <Badge variant={order.source === "Zomato" ? "danger" : order.source === "Swiggy" ? "warning" : "primary"}>
                                    {order.source}
                                 </Badge>
                                 <span className="text-sm font-bold text-text">#{order.id}</span>
                               </div>
                               <span className="text-sm text-text-muted font-medium flex items-center gap-1"><Clock className="w-3 h-3"/> {order.timestamp}</span>
                            </div>
                            
                            <h3 className="font-bold text-text text-lg">{order.customerName}</h3>
                            <p className="text-sm text-text-muted mt-1">
                              {order.items.length} Items • ₹{order.total}
                            </p>
                            
                            {/* Warning Indicator for instructions */}
                            {order.items.some(i => i.instructions) && (
                              <div className="mt-2 text-xs font-bold text-warning flex items-center gap-1 bg-warning/10 px-2 py-1 rounded w-fit">
                                <AlertTriangle className="w-3 h-3" /> Note Included
                              </div>
                            )}

                            {order.rider && (
                              <div className="mt-3 p-2 bg-surface-hover rounded-lg border border-border flex items-center gap-3">
                                <Bike className="w-4 h-4 text-primary" />
                                <div>
                                  <p className="text-xs font-bold text-text">Rider: {order.rider.name}</p>
                                  <p className="text-[10px] text-text-muted">{order.rider.phone}</p>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* ACTION BUTTONS (Option B: One-Click Workflow) */}
                          <div className="w-full sm:w-[200px] flex flex-col gap-2 shrink-0 border-t border-border sm:border-t-0 pt-4 sm:pt-0">
                             
                             {order.status === "new" && (
                               <Button variant="primary" className="h-12 w-full font-bold shadow-md shadow-primary/20" onClick={() => handleStatusChange(order.id, "preparing")}>
                                 <ChefHat className="w-4 h-4 mr-2" /> Start Prep
                               </Button>
                             )}
                             {order.status === "preparing" && (
                               <Button variant="success" className="h-12 w-full font-bold shadow-md shadow-success/20 text-white" onClick={() => handleStatusChange(order.id, "ready")}>
                                 <CheckCircle2 className="w-4 h-4 mr-2" /> Mark Ready
                               </Button>
                             )}
                             {order.status === "ready" && (
                               <Button variant="primary" className="h-12 w-full font-bold shadow-md shadow-primary/20" onClick={() => handleStatusChange(order.id, "dispatched")}>
                                 <Bike className="w-4 h-4 mr-2" /> Dispatch
                               </Button>
                             )}

                             {/* View Details triggers Drawer */}
                             <Button variant="secondary" className="h-12 w-full font-bold bg-surface-hover" onClick={() => viewOrderDetails(order)}>
                               View Details
                             </Button>
                          </div>
                       </div>
                    </Card>
                  ))
                )}
             </div>
          </div>
       )}
    </div>
  );
};
