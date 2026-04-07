"use client";

import React, { useState, useEffect } from "react";
import { Button } from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import { Badge } from "../../../shared/components/ui/Badge";
import { Skeleton } from "../../../shared/components/ui/Skeleton";
import { Input } from "../../../shared/components/ui/Input";
import { useToast, useModal, useDrawer } from "../../../providers/UIProvider";
import { getTables, updateTableStatus, addTables, deleteTable } from "../../../services/api";
import { CheckCircle2, AlertTriangle, QrCode, Link as LinkIcon, Trash2, Plus, Users, Clock, Loader2 } from "lucide-react";

export interface Table {
  id: string;
  name: string;
  status: "free" | "occupied" | "reserved" | "cleaning";
  capacity: number;
}

export const TablesScreen = () => {
  const toast = useToast();
  const { openModal, closeModal } = useModal();
  const { openDrawer, closeDrawer } = useDrawer();

  const [tables, setTables] = useState<Table[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [bulkCount, setBulkCount] = useState("1");

  useEffect(() => {
    const fetchTables = async () => {
      setLoading(true);
      const res = await getTables();
      if (res.success) setTables(res.data);
      setLoading(false);
    };
    fetchTables();
  }, []);

  const changeStatus = async (tableId: string, newStatus: Table["status"]) => {
    setTables(prev => prev.map(t => t.id === tableId ? { ...t, status: newStatus } : t));
    const response = await updateTableStatus(tableId, newStatus);
    if(response.success) toast.info(`Table ${tableId.split('-')[1]} is ${newStatus}`);
  };

  const handleCreateTables = async () => {
    const num = parseInt(bulkCount);
    if(isNaN(num) || num < 1) return toast.error("Enter a valid number");
    
    setAdding(true);
    const response = await addTables(num);
    if (response.success) {
      setTables(prev => [...prev, ...response.data]);
      toast.success(response.message);
      setBulkCount("1");
    }
    setAdding(false);
  };

  const checkDelete = (table: Table) => {
    openModal({
      title: "Remove Table Region",
      content: (
        <div className="space-y-4">
           <p className="text-sm text-text-muted">Are you sure you want to completely remove <strong className="text-text">{table.name}</strong> from the floor layout? This cannot be undone.</p>
           <div className="flex gap-3">
             <Button variant="secondary" className="flex-1 font-bold h-12" onClick={closeModal}>Cancel</Button>
             <Button variant="danger" className="flex-1 font-bold h-12" onClick={async () => {
                await deleteTable(table.id);
                setTables(prev => prev.filter(t => t.id !== table.id));
                toast.success(`${table.name} removed permanently.`);
                closeModal();
             }}>
               Remove Table
             </Button>
           </div>
        </div>
      )
    });
  };

  const openEditDrawer = (table: Table) => {
    openDrawer({
      side: "right",
      title: "Edit Table Configuration",
      content: (
        <div className="space-y-6 flex flex-col h-full bg-bg pb-6">
           <div className="space-y-4">
               <div>
                  <label className="text-sm font-bold text-text mb-1 block">Table Name / Number</label>
                  <Input defaultValue={table.name} id={`edit-name-${table.id}`} placeholder="e.g. T1 or Balcony 1" className="h-12" />
               </div>
               <div>
                  <label className="text-sm font-bold text-text mb-1 block">Capacity (Seating)</label>
                  <Input type="number" defaultValue={table.capacity} id={`edit-cap-${table.id}`} className="h-12" />
               </div>
           </div>
           
           <div className="mt-auto pt-4 border-t border-border">
              <Button variant="primary" className="w-full h-12 font-bold" onClick={() => {
                 const newName = (document.getElementById(`edit-name-${table.id}`) as HTMLInputElement)?.value || table.name;
                 const newCap = parseInt((document.getElementById(`edit-cap-${table.id}`) as HTMLInputElement)?.value) || table.capacity;
                 
                 setTables(prev => prev.map(t => t.id === table.id ? { ...t, name: newName, capacity: newCap } : t));
                 toast.success(`${newName} configuration updated successfully!`);
                 // Close drawer is provided globally but we don't have direct access to closeDrawer inside from openDrawer content unless imported or provided. Wait, we destructured closeDrawer!
                 closeDrawer();
              }}>Save Configuration</Button>
           </div>
        </div>
      )
    });
  };

  const generateQR = (table: Table) => {
    openModal({
      title: `Table QR: ${table.name}`,
      content: (
        <div className="flex flex-col items-center p-4">
           <div className="p-8 bg-white border border-border shadow-lg rounded-2xl mb-6">
              <QrCode className="w-40 h-40 text-text" />
           </div>
           <h3 className="font-bold text-lg text-text mb-2">Scan to Order & Pay</h3>
           <p className="text-sm text-text-muted text-center mb-6">Customers can scan this code to access the digital menu pinned to {table.name}.</p>
           
           <div className="w-full flex gap-3">
             <Button variant="outline" className="flex-1 h-12 font-bold" onClick={() => {toast.success("PDF Downloaded"); closeModal();}}>Download</Button>
             <Button variant="primary" className="flex-1 h-12 font-bold" onClick={() => {toast.info("Link Copied!"); closeModal();}}>Copy Link</Button>
           </div>
        </div>
      )
    });
  };

  // KPIs
  const stats = {
    total: tables.length,
    free: tables.filter(t => t.status === "free").length,
    occupied: tables.filter(t => t.status === "occupied").length,
    reserved: tables.filter(t => t.status === "reserved").length,
    cleaning: tables.filter(t => t.status === "cleaning").length,
  };

  const statusConfigs = {
    free: { color: "text-success", bg: "bg-success/10", border: "border-success", label: "Free", icon: CheckCircle2 },
    occupied: { color: "text-primary", bg: "bg-primary/10", border: "border-primary", label: "Occupied", icon: Users },
    reserved: { color: "text-warning", bg: "bg-warning/10", border: "border-warning", label: "Reserved", icon: Clock },
    cleaning: { color: "text-text-muted", bg: "bg-surface-hover/50", border: "border-border", label: "Cleaning", icon: Loader2 },
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
       {/* HEADER */}
       <div className="flex flex-col mb-4 md:mb-6 p-4 pb-0 md:p-6 md:pb-0 shrink-0">
         <h1 className="text-2xl font-bold text-text">Floor Layout</h1>
         <p className="text-sm text-text-muted mt-1">Manage tables, track status, and generate QR codes</p>
       </div>

       {loading ? (
          <div className="p-4 md:px-6 space-y-6">
            <div className="flex gap-3 overflow-x-hidden"><Skeleton className="h-20 w-32 shrink-0" /><Skeleton className="h-20 w-32 shrink-0" /></div>
            <Skeleton className="h-10 w-48" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4"><Skeleton className="h-64" /><Skeleton className="h-64" /></div>
          </div>
       ) : (
          <div className="flex flex-col flex-1 overflow-hidden">
            
            {/* KPI STATS STRIP (Horizontal Scrolling) */}
            <div className="flex overflow-x-auto gap-3 px-4 md:px-6 pb-2 scrollbar-none shrink-0">
               <div className="flex flex-col items-center justify-center min-w-[120px] p-3 rounded-2xl bg-surface border-2 border-primary/20 shadow-sm">
                 <span className="text-3xl font-extrabold text-primary">{stats.total}</span>
                 <span className="text-xs font-bold text-text-muted uppercase tracking-wider mt-1">Total</span>
               </div>
               <div className="flex flex-col items-center justify-center min-w-[120px] p-3 rounded-2xl bg-surface border border-border shadow-sm">
                 <span className="text-3xl font-extrabold text-success">{stats.free}</span>
                 <span className="text-xs font-bold text-text-muted uppercase tracking-wider mt-1">Free</span>
               </div>
               <div className="flex flex-col items-center justify-center min-w-[120px] p-3 rounded-2xl bg-surface border border-border shadow-sm">
                 <span className="text-3xl font-extrabold text-primary">{stats.occupied}</span>
                 <span className="text-xs font-bold text-text-muted uppercase tracking-wider mt-1">Occupied</span>
               </div>
               <div className="flex flex-col items-center justify-center min-w-[120px] p-3 rounded-2xl bg-surface border border-border shadow-sm">
                 <span className="text-3xl font-extrabold text-warning">{stats.reserved}</span>
                 <span className="text-xs font-bold text-text-muted uppercase tracking-wider mt-1">Reserved</span>
               </div>
               <div className="flex flex-col items-center justify-center min-w-[120px] p-3 rounded-2xl bg-surface border border-border shadow-sm">
                 <span className="text-3xl font-extrabold text-text-muted">{stats.cleaning}</span>
                 <span className="text-xs font-bold text-text-muted uppercase tracking-wider mt-1">Cleaning</span>
               </div>
            </div>

            {/* ADD MODULE */}
            <div className="flex gap-3 px-4 md:px-6 py-4 shrink-0">
               <Input 
                 type="number" 
                 value={bulkCount} 
                 onChange={(e) => setBulkCount(e.target.value)} 
                 className="w-20 text-center font-bold text-lg h-12 bg-surface" 
               />
               <Button variant="primary" className="h-12 shadow-md shadow-primary/20 font-bold" onClick={handleCreateTables} disabled={adding}>
                 {adding ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Plus className="w-5 h-5 mr-2" />} Add Tables
               </Button>
            </div>

            {/* TABLE CARDS GRID */}
            <div className="flex-1 overflow-y-auto px-4 md:px-6 pb-24 border-t border-border/50 pt-4 bg-surface-hover/5">
               <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {tables.map(table => {
                    const cfg = statusConfigs[table.status];
                    const Icon = cfg.icon;

                    return (
                      <Card key={table.id} padding="none" className={`flex flex-col overflow-hidden transition-all duration-300 border-2 bg-surface modern-glass ${cfg.bg} ${cfg.border} shadow-sm hover:shadow-md`}>
                        
                        {/* Header Box */}
                        <div className="p-4 flex flex-col items-center border-b border-border/50 bg-white/40 dark:bg-black/20">
                           <div className={`w-14 h-14 rounded-2xl mb-3 flex items-center justify-center border-2 bg-surface ${cfg.color} ${cfg.border}`}>
                             <Icon className="w-6 h-6" />
                           </div>
                           <h2 className="text-2xl font-black text-text tracking-tight">{table.name}</h2>
                           <p className="text-xs text-text-muted font-medium mt-1">Cap: {table.capacity} Pax</p>
                        </div>

                        {/* Status Label Standard */}
                        <div className="p-3 pb-0">
                           <div className={`w-full py-2.5 flex justify-center items-center rounded-xl font-bold text-sm tracking-wide shadow-sm inset-ring-1 inset-ring-white/10 ${cfg.bg} ${cfg.border} text-text border`}>
                             {table.status.toUpperCase()}
                           </div>
                        </div>

                        {/* Toggles Strip */}
                        <div className="p-3 pt-4 border-b border-border/50">
                           <div className="grid grid-cols-2 gap-2 mb-2">
                             <button onClick={() => changeStatus(table.id, "free")} className={`py-2 rounded-lg text-xs font-bold transition-all border ${table.status === 'free' ? 'bg-success text-white border-success shadow-md' : 'bg-surface hover:bg-surface-hover text-text border-border'}`}>Free</button>
                             <button onClick={() => changeStatus(table.id, "occupied")} className={`py-2 rounded-lg text-xs font-bold transition-all border ${table.status === 'occupied' ? 'bg-primary text-white border-primary shadow-md' : 'bg-surface hover:bg-surface-hover text-text border-border'}`}>Occupied</button>
                           </div>
                           <div className="grid grid-cols-2 gap-2">
                             <button onClick={() => changeStatus(table.id, "reserved")} className={`py-2 rounded-lg text-xs font-bold transition-all border ${table.status === 'reserved' ? 'bg-warning text-white border-warning shadow-md' : 'bg-surface hover:bg-surface-hover text-text border-border'}`}>Reserved</button>
                             <button onClick={() => changeStatus(table.id, "cleaning")} className={`py-2 rounded-lg text-xs font-bold transition-all border ${table.status === 'cleaning' ? 'bg-text text-bg border-text shadow-md' : 'bg-surface hover:bg-surface-hover text-text border-border'}`}>Cleaning</button>
                           </div>
                        </div>

                        {/* Quick Actions Footer */}
                        <div className="bg-surface/80 p-3 mt-auto flex gap-2 shrink-0">
                           <button onClick={() => openEditDrawer(table)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-surface border border-border hover:bg-surface-hover hover:border-primary/50 transition-all font-bold text-xs text-text">
                             Edit
                           </button>
                           <button onClick={() => generateQR(table)} className="w-[50px] flex items-center justify-center py-2 rounded-xl bg-surface border border-border hover:bg-surface-hover hover:border-primary/50 transition-all font-bold text-xs text-text">
                             <QrCode className="w-4 h-4" />
                           </button>
                           <button onClick={() => checkDelete(table)} className="w-[50px] flex items-center justify-center rounded-xl bg-danger/10 border border-danger/30 hover:bg-danger/20 transition-all text-danger">
                             <Trash2 className="w-4 h-4" />
                           </button>
                        </div>

                      </Card>
                    )
                  })}
               </div>
            </div>

          </div>
       )}
    </div>
  );
};
