"use client";

import React, { useState, useEffect } from "react";
import { Button } from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import { Skeleton } from "../../../shared/components/ui/Skeleton";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "../../../shared/components/ui/Table";
import { Badge } from "../../../shared/components/ui/Badge";
import { Input } from "../../../shared/components/ui/Input";
import { useToast, useModal, useDrawer } from "../../../providers/UIProvider";
import { getInventory, updateStock, getSuppliers, logWaste, getWasteLogs } from "../../../services/api";
import { InventoryItem, Supplier, WasteLog } from "../../../data/mockData";
import { 
  Package, 
  AlertTriangle, 
  Truck, 
  Trash2, 
  Plus, 
  Search, 
  ArrowUpDown, 
  History,
  MoreVertical,
  FlaskConical,
  ShieldAlert
} from "lucide-react";

export const InventoryScreen = () => {
  const toast = useToast();
  const { openModal, closeModal } = useModal();
  const { openDrawer, closeDrawer } = useDrawer();

  const [activeTab, setActiveTab] = useState<"stock" | "suppliers" | "waste">("stock");
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [wasteLogs, setWasteLogs] = useState<WasteLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [resInv, resSup, resWaste] = await Promise.all([
        getInventory(), 
        getSuppliers(),
        getWasteLogs()
      ]);
      if (resInv.success) setItems(resInv.data);
      if (resSup.success) setSuppliers(resSup.data);
      if (resWaste.success) setWasteLogs(resWaste.data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleAdjustStock = (item: InventoryItem) => {
    openModal({
      title: `Adjust Stock: ${item.name}`,
      content: (
        <div className="space-y-4">
          <p className="text-sm text-text-muted">Current Stock: <span className="font-bold text-text">{item.stock} {item.unit}</span></p>
          <div className="space-y-2">
            <label className="text-sm font-bold text-text">New Quantity ({item.unit})</label>
            <Input type="number" id="new-qty" defaultValue={item.stock} className="h-12" />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1 h-12" onClick={closeModal}>Cancel</Button>
            <Button variant="primary" className="flex-1 h-12" onClick={async () => {
              const qtyInput = document.getElementById("new-qty") as HTMLInputElement;
              const qty = parseFloat(qtyInput.value);
              const res = await updateStock(item.id, qty);
              if (res.success) {
                setItems(prev => prev.map(i => i.id === item.id ? { ...i, stock: qty } : i));
                toast.success("Stock level updated!");
                closeModal();
              }
            }}>Save Adjustment</Button>
          </div>
        </div>
      )
    });
  };

  const handleLogWaste = (item: InventoryItem) => {
    openDrawer({
      side: "right",
      title: "Log Waste / Spoilage",
      content: (
        <div className="flex flex-col h-full space-y-6">
           <div className="p-4 bg-danger/5 border border-danger/10 rounded-2xl flex items-center gap-3">
              <ShieldAlert className="w-6 h-6 text-danger" />
              <div>
                <p className="text-sm font-bold text-text">Logging Waste for {item.name}</p>
                <p className="text-xs text-text-muted">This will deduct from current stock permanently.</p>
              </div>
           </div>

           <div className="space-y-4">
              <div>
                 <label className="text-sm font-bold text-text mb-1 block">Wasted Quantity ({item.unit})</label>
                 <Input type="number" id="waste-qty" placeholder="0.00" className="h-12" />
              </div>
              <div>
                 <label className="text-sm font-bold text-text mb-1 block">Reason for Waste</label>
                 <select id="waste-reason" className="w-full h-12 rounded-xl border border-border bg-surface px-4 text-sm outline-none focus:border-danger transition-colors">
                    <option value="Spoilage">Spoilage / Expired</option>
                    <option value="Damage">Physical Damage</option>
                    <option value="Quality">Quality Rejection</option>
                    <option value="Theft">Unaccounted / Theft</option>
                 </select>
              </div>
           </div>

           <div className="mt-auto border-t border-border pt-4">
              <Button variant="danger" className="w-full h-12 font-bold" onClick={async () => {
                 const qtyInput = document.getElementById("waste-qty") as HTMLInputElement;
                 const qty = parseFloat(qtyInput.value);
                 const reasonSelect = document.getElementById("waste-reason") as HTMLSelectElement;
                 const reason = reasonSelect.value;
                 if(!qty || qty <= 0) return toast.error("Enter valid quantity");
                 
                 const res = await logWaste({ 
                    itemName: item.name, 
                    qty, 
                    unit: item.unit, 
                    reason, 
                    date: new Date().toISOString().split('T')[0] 
                 });
                 if (res.success) {
                    setItems(prev => prev.map(i => i.id === item.id ? { ...i, stock: Math.max(0, i.stock - qty) } : i));
                    toast.warning(`Wastage Logged: ${qty}${item.unit} deducted.`);
                    closeDrawer();
                 }
              }}>Remove from Stock</Button>
           </div>
        </div>
      )
    });
  };

  const lowStockItems = items.filter(i => i.stock <= i.minLevel);
  const filteredItems = items.filter(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="flex flex-col h-full overflow-hidden">
       {/* HEADER & STATS */}
       <div className="flex flex-col space-y-6 p-4 md:p-6 shrink-0 border-b border-border/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
                <h1 className="text-2xl font-bold text-text flex items-center gap-2"><Package className="w-6 h-6 text-primary" /> Inventory Management</h1>
                <p className="text-sm text-text-muted mt-1">Real-time stock tracking and ingredient optimization.</p>
             </div>
             <div className="flex gap-2">
                <Button variant="ghost" className="h-11 font-bold"><History className="w-4 h-4 mr-2" /> History</Button>
                <Button variant="primary" className="h-11 font-bold" onClick={() => toast.info("Bulk upload service starting...")}><Plus className="w-4 h-4 mr-2" /> New Item</Button>
             </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             <Card className="p-4 border-none shadow-sm bg-linear-to-br from-surface to-surface-hover relative overflow-hidden group">
                <div className="absolute -right-2 -top-2 text-primary/5 group-hover:scale-110 transition-transform">
                   <Package size={80} />
                </div>
                <p className="text-xs font-bold text-text-muted uppercase tracking-wider">Total SKUs</p>
                <p className="text-2xl font-black text-text mt-1">{items.length}</p>
             </Card>
             <Card className={`p-4 border-none shadow-sm relative overflow-hidden group ${lowStockItems.length > 0 ? 'bg-danger/10' : 'bg-surface'}`}>
                <div className="absolute -right-2 -top-2 text-danger/5 group-hover:scale-110 transition-transform">
                   <AlertTriangle size={80} />
                </div>
                <p className="text-xs font-bold text-text-muted uppercase tracking-wider">Low Stock Alerts</p>
                <p className={`text-2xl font-black mt-1 ${lowStockItems.length > 0 ? 'text-danger' : 'text-text'}`}>{lowStockItems.length}</p>
             </Card>
             <Card className="p-4 border-none shadow-sm bg-linear-to-br from-surface to-surface-hover relative overflow-hidden group">
                <div className="absolute -right-2 -top-2 text-success/5 group-hover:scale-110 transition-transform">
                   <Truck size={80} />
                </div>
                <p className="text-xs font-bold text-text-muted uppercase tracking-wider">Suppliers</p>
                <p className="text-2xl font-black text-text mt-1">{suppliers.length}</p>
             </Card>
             <Card className="p-4 border-none shadow-sm bg-linear-to-br from-surface to-surface-hover relative overflow-hidden group">
                <div className="absolute -right-2 -top-2 text-warning/5 group-hover:scale-110 transition-transform">
                   <FlaskConical size={80} />
                </div>
                <p className="text-xs font-bold text-text-muted uppercase tracking-wider">Ingred. Maps</p>
                <p className="text-2xl font-black text-text mt-1">12/48</p>
             </Card>
          </div>
       </div>

       {loading ? (
          <div className="p-6 space-y-4"><Skeleton className="h-64" /><Skeleton className="h-10 w-full" /></div>
       ) : (
          <div className="flex flex-col flex-1 overflow-hidden bg-surface-hover/20">
             
             {/* TABS & FILTERS */}
             <div className="flex flex-col sm:flex-row items-center justify-between p-4 gap-4 shrink-0 bg-surface border-b border-border/50">
                <div className="flex p-1 bg-surface-hover rounded-xl w-full sm:w-fit">
                   <button onClick={() => setActiveTab("stock")} className={`flex-1 sm:px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'stock' ? 'bg-white shadow-sm text-primary' : 'text-text-muted hover:text-text'}`}>Stock Matrix</button>
                   <button onClick={() => setActiveTab("suppliers")} className={`flex-1 sm:px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'suppliers' ? 'bg-white shadow-sm text-primary' : 'text-text-muted hover:text-text'}`}>Suppliers</button>
                   <button onClick={() => setActiveTab("waste")} className={`flex-1 sm:px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'waste' ? 'bg-white shadow-sm text-primary' : 'text-text-muted hover:text-text'}`}>Waste Logs</button>
                </div>

                <div className="relative w-full sm:w-72">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                   <input 
                      type="text" 
                      placeholder="Search inventory..." 
                      className="w-full h-10 pl-10 pr-4 bg-surface-hover border border-border rounded-xl text-sm outline-none focus:border-primary transition-colors"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                   />
                </div>
             </div>

             {/* DATA AREA */}
             <div className="flex-1 overflow-y-auto p-4 md:p-6 pb-24">
                {activeTab === "stock" && (
                   <div className="bg-surface rounded-2xl border border-border overflow-hidden shadow-sm">
                      <Table>
                         <TableHeader>
                            <TableRow>
                               <TableHead>Item Name <ArrowUpDown className="w-3 h-3 inline ml-1" /></TableHead>
                               <TableHead>Category</TableHead>
                               <TableHead className="text-right">Stock Level</TableHead>
                               <TableHead className="text-right">Status</TableHead>
                               <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                         </TableHeader>
                         <TableBody>
                            {filteredItems.map(item => (
                               <TableRow key={item.id} className="group hover:bg-surface-hover/50">
                                  <TableCell className="font-bold text-text">{item.name}</TableCell>
                                  <TableCell><Badge variant="default" className="bg-surface-hover">{item.category}</Badge></TableCell>
                                  <TableCell className="text-right font-medium">
                                     <span className={item.stock <= item.minLevel ? 'text-danger font-black animate-pulse' : 'text-text'}>
                                        {item.stock} {item.unit}
                                     </span>
                                  </TableCell>
                                  <TableCell className="text-right">
                                     <Badge variant={item.stock === 0 ? 'danger' : item.stock <= item.minLevel ? 'warning' : 'success'}>
                                        {item.stock === 0 ? "Out of Stock" : item.stock <= item.minLevel ? "Low Stock" : "Healthy"}
                                     </Badge>
                                  </TableCell>
                                  <TableCell className="text-right">
                                     <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Button variant="secondary" className="h-8 w-8 p-0" onClick={() => handleAdjustStock(item)}><Plus className="w-4 h-4" /></Button>
                                        <Button variant="ghost" className="h-8 w-8 p-0 text-danger hover:bg-danger/10" onClick={() => handleLogWaste(item)}><Trash2 className="w-4 h-4" /></Button>
                                        <Button variant="ghost" className="h-8 w-8 p-0"><MoreVertical className="w-4 h-4" /></Button>
                                     </div>
                                  </TableCell>
                               </TableRow>
                            ))}
                         </TableBody>
                      </Table>
                   </div>
                )}

                {activeTab === "suppliers" && (
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {suppliers.map(sup => (
                         <Card key={sup.id} className="p-5 border border-border bg-surface hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                               <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-xl">
                                  {sup.name.charAt(0)}
                               </div>
                               <Badge variant="default">{sup.category}</Badge>
                            </div>
                            <h3 className="font-bold text-lg text-text mb-1">{sup.name}</h3>
                            <p className="text-sm text-text-muted flex items-center gap-2"><Truck className="w-4 h-4" /> {sup.contact}</p>
                            <div className="mt-4 pt-4 border-t border-border flex gap-2">
                               <Button variant="primary" className="flex-1 text-xs h-9">Contact</Button>
                               <Button variant="secondary" className="px-3 h-9"><MoreVertical className="w-4 h-4" /></Button>
                            </div>
                         </Card>
                      ))}
                   </div>
                )}

                {activeTab === "waste" && (
                   <div className="bg-surface rounded-2xl border border-danger/20 overflow-hidden shadow-sm">
                      <div className="p-4 border-b border-danger/10 bg-danger/5 flex justify-between items-center">
                         <h3 className="font-bold text-danger flex items-center gap-2"><ShieldAlert className="w-4 h-4" /> Recent Waste Logs</h3>
                         <span className="text-xs text-danger/70 font-bold uppercase tracking-widest">Awaiting Manager Audit</span>
                      </div>
                      <Table>
                         <TableHeader>
                            <TableRow>
                               <TableHead>Item</TableHead>
                               <TableHead>Qty Wasted</TableHead>
                               <TableHead>Reason</TableHead>
                               <TableHead className="text-right">Date</TableHead>
                            </TableRow>
                         </TableHeader>
                         <TableBody>
                            {wasteLogs.map(log => (
                               <TableRow key={log.id}>
                                  <TableCell className="font-bold">{log.itemName}</TableCell>
                                  <TableCell className="text-danger font-bold">-{log.qty} {log.unit}</TableCell>
                                  <TableCell><Badge variant="danger" className="bg-danger/10">{log.reason}</Badge></TableCell>
                                  <TableCell className="text-right text-text-muted text-xs font-medium">{log.date}</TableCell>
                               </TableRow>
                            ))}
                         </TableBody>
                      </Table>
                   </div>
                )}
             </div>
          </div>
       )}
    </div>
  );
};
