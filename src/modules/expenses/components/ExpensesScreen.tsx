"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Button } from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import { Skeleton } from "../../../shared/components/ui/Skeleton";
import { Badge } from "../../../shared/components/ui/Badge";
import { Input } from "../../../shared/components/ui/Input";
import { useToast, useDrawer } from "../../../providers/UIProvider";
import { 
  getExpenses, 
  getExpenseStats, 
  saveExpense, 
  deleteExpense,
  FinancialStats 
} from "../../../services/api";
import { Expense } from "../../../data/mockData";
import { 
  TrendingDown, 
  Plus, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  IndianRupee,
  Wallet,
  PieChart,
  Trash2,
  Edit2,
  AlertCircle,
  Activity
} from "lucide-react";

const CATEGORIES = [
  { value: "raw_material", label: "Raw Material", emoji: "🥬" },
  { value: "salary", label: "Salary", emoji: "👨‍🍳" },
  { value: "rent", label: "Rent", emoji: "🏠" },
  { value: "utilities", label: "Utilities", emoji: "💡" },
  { value: "maintenance", label: "Maintenance", emoji: "🔧" },
  { value: "marketing", label: "Marketing", emoji: "📢" },
  { value: "packaging", label: "Packaging", emoji: "📦" },
  { value: "other", label: "Other", emoji: "📋" },
];

export const ExpensesScreen = () => {
  const toast = useToast();
  const { openDrawer, closeDrawer } = useDrawer();

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [stats, setStats] = useState<FinancialStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date());

  const monthStr = useMemo(() => {
    const y = selectedMonth.getFullYear();
    const m = String(selectedMonth.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}`;
  }, [selectedMonth]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const [resExp, resStats] = await Promise.all([
      getExpenses(monthStr),
      getExpenseStats(monthStr)
    ]);
    if (resExp.success) setExpenses(resExp.data);
    if (resStats.success) setStats(resStats.data);
    setLoading(false);
  }, [monthStr]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!active) return;
      fetchData();
    };
    load();
    return () => { active = false; };
  }, [fetchData]);

  const handleMonthChange = (dir: number) => {
    const next = new Date(selectedMonth);
    next.setMonth(next.getMonth() + dir);
    setSelectedMonth(next);
  };

  const handleEditExpense = (expense?: Expense) => {
    const isNew = !expense;
    openDrawer({
      side: "right",
      title: isNew ? "Log New Expense" : "Edit Expense Record",
      content: (
        <ExpenseForm 
            initial={expense} 
            onSave={async (data) => {
                const res = await saveExpense(data);
                if (res.success) {
                    toast.success("Expense record updated.");
                    fetchData();
                    closeDrawer();
                }
            }}
        />
      )
    });
  };

  const handleDelete = async (id: string) => {
    const res = await deleteExpense(id);
    if (res.success) {
        toast.warning("Expense deleted.");
        fetchData();
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
       {/* HEADER */}
       <div className="flex flex-col space-y-6 p-4 md:p-6 shrink-0 border-b border-border/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
                <h1 className="text-2xl font-bold text-text flex items-center gap-2"><Wallet className="w-6 h-6 text-primary" /> Expense Management</h1>
                <div className="flex items-center gap-3 mt-1">
                   <button onClick={() => handleMonthChange(-1)} className="p-1 hover:bg-surface-hover rounded-lg transition-colors"><ChevronLeft size={18} /></button>
                   <span className="text-sm font-bold text-text-muted uppercase tracking-widest flex items-center gap-2"><CalendarIcon size={14} /> {selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                   <button onClick={() => handleMonthChange(1)} className="p-1 hover:bg-surface-hover rounded-lg transition-colors"><ChevronRight size={18} /></button>
                </div>
             </div>
             <div className="flex gap-2">
                <Button variant="ghost" className="h-11 font-bold" onClick={() => toast.info("Exporting CSV report...")}><Download className="w-4 h-4 mr-2" /> Export</Button>
                <Button variant="primary" className="h-11 font-bold" onClick={() => handleEditExpense()}><Plus className="w-4 h-4 mr-2" /> Add Expense</Button>
             </div>
          </div>

          {/* KPI CARDS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
             { [
               { label: "Total Revenue", val: stats?.revenue ?? 0, icon: <Activity className="text-success" />, bg: "from-success/5" },
               { label: "Total Expenses", val: stats?.expenses ?? 0, icon: <TrendingDown className="text-danger" />, bg: "from-danger/5" },
               { label: "Net Profit", val: stats?.profit ?? 0, icon: <IndianRupee className={(stats?.profit ?? 0) >= 0 ? "text-success" : "text-danger"} />, bg: "from-primary/5" },
               { label: "Inventory Value", val: stats?.inventoryValue ?? 0, icon: <PieChart className="text-warning" />, bg: "from-warning/5" }
             ].map((kpi, idx) => (
                <Card key={idx} className={`p-4 border-none shadow-sm bg-linear-to-br ${kpi.bg} to-surface relative overflow-hidden group`}>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{kpi.label}</p>
                    {loading ? <Skeleton className="h-8 w-24 mt-2" /> : (
                        <p className={`text-xl font-black mt-1 ${idx === 2 && ((stats?.profit ?? 0) < 0) ? 'text-danger' : 'text-text'}`}>
                            ₹{Math.abs(kpi.val).toLocaleString()}
                        </p>
                    )}
                    <div className="absolute top-4 right-4 opacity-30 group-hover:opacity-100 transition-opacity">
                        {kpi.icon}
                    </div>
                </Card>
             )) }
          </div>
       </div>

       {loading ? (
          <div className="p-6 space-y-4"><Skeleton className="h-64" /><Skeleton className="h-10 w-full" /></div>
       ) : (
          <div className="flex flex-col flex-1 overflow-hidden bg-surface-hover/20">
             
             {/* ANALYTICS SECTION */}
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-4 md:p-6 shrink-0">
                <Card className="lg:col-span-2 p-5 border-none shadow-sm bg-surface">
                   <div className="flex justify-between items-center mb-6">
                      <h3 className="font-bold text-text flex items-center gap-2"><PieChart size={16} className="text-primary" /> Category Distribution</h3>
                      <Badge variant="info">Top: {CATEGORIES.find(c => c.value === 'raw_material')?.label}</Badge>
                   </div>
                   <div className="space-y-4">
                      {CATEGORIES.slice(0, 5).map((cat, idx) => {
                        const amount = expenses.filter(e => e.category === cat.value).reduce((s, e) => s + e.amount, 0);
                        const total = stats?.expenses || 1;
                        const perc = (amount / total) * 100;
                        return (
                           <div key={idx} className="space-y-1.5">
                              <div className="flex justify-between text-xs font-bold">
                                 <span className="flex items-center gap-2">{cat.emoji} {cat.label}</span>
                                 <span className="text-text-muted">₹{amount.toLocaleString()} ({perc.toFixed(0)}%)</span>
                              </div>
                              <div className="h-1.5 bg-surface-hover rounded-full overflow-hidden">
                                 <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${perc}%` }} />
                              </div>
                           </div>
                        );
                      })}
                   </div>
                </Card>
                
                <Card className="p-5 border-none shadow-sm bg-linear-to-br from-primary to-primary-hover text-white flex flex-col justify-between">
                   <div>
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80">Projected Margin</p>
                      <p className="text-4xl font-black mt-2">{(stats?.profitMargin ?? 0).toFixed(1)}%</p>
                   </div>
                   <div className="mt-4 p-3 bg-white/10 rounded-xl">
                      <p className="text-[10px] font-bold opacity-70">INSIGHT</p>
                      <p className="text-xs font-medium leading-relaxed mt-1">
                         {(stats?.profitMargin ?? 0) > 30 
                            ? "Performance is optimal. Maintain current spending rate." 
                            : "Expense spike detected. Audit inventory waste logs."}
                      </p>
                   </div>
                </Card>
             </div>

             {/* EXPENSE LIST */}
             <div className="flex-1 overflow-y-auto px-4 md:px-6 pb-24">
                <h3 className="text-sm font-bold text-text-muted uppercase tracking-widest mb-4">Detailed Transaction History</h3>
                <div className="space-y-3">
                   {expenses.map((exp) => {
                      const cat = CATEGORIES.find(c => c.value === exp.category) || CATEGORIES[7];
                      return (
                         <div key={exp.id} className="group bg-surface border border-border p-4 rounded-2xl flex items-center gap-4 hover:shadow-lg hover:border-primary/30 transition-all">
                            <div className="w-12 h-12 rounded-xl bg-surface-hover flex items-center justify-center text-2xl">
                               {cat.emoji}
                            </div>
                            <div className="flex-1 min-w-0">
                               <div className="flex items-center gap-2">
                                  <p className="font-bold text-text truncate">{cat.label}</p>
                                  <Badge variant="info" className="text-[9px] uppercase">{exp.paymentMethod}</Badge>
                               </div>
                               <p className="text-xs text-text-muted truncate mt-0.5">{exp.notes || "No additional notes"}</p>
                               <p className="text-[10px] text-text-muted flex items-center gap-1 mt-1 font-medium"><CalendarIcon size={10} /> {new Date(exp.expenseDate).toLocaleDateString()}</p>
                            </div>
                            <div className="text-right">
                               <p className="font-black text-text text-lg">₹{exp.amount.toLocaleString()}</p>
                               <div className="flex gap-1 justify-end mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button onClick={() => handleEditExpense(exp)} className="p-1.5 hover:bg-primary/10 text-primary rounded-lg transition-colors"><Edit2 size={12} /></button>
                                  <button onClick={() => handleDelete(exp.id)} className="p-1.5 hover:bg-danger/10 text-danger rounded-lg transition-colors"><Trash2 size={12} /></button>
                               </div>
                            </div>
                         </div>
                      );
                   })}
                   {expenses.length === 0 && (
                      <div className="text-center py-20 bg-surface rounded-3xl border border-dashed border-border opacity-60">
                         <AlertCircle className="mx-auto w-8 h-8 mb-3" />
                         <p className="font-bold">No expenses logged for this month.</p>
                      </div>
                   )}
                </div>
             </div>
          </div>
       )}
    </div>
  );
};

/**
 * EXPENSE ENTRY FORM
 */
const ExpenseForm = ({ initial, onSave }: { initial?: Expense, onSave: (data: Omit<Expense, "id" | "createdAt"> & { id?: string }) => void }) => {
    const [amount, setAmount] = useState(initial?.amount || "");
    const [category, setCategory] = useState(initial?.category || "raw_material");
    const [paymentMethod, setPaymentMethod] = useState(initial?.paymentMethod || "cash");
    const [expenseDate, setExpenseDate] = useState(initial?.expenseDate || new Date().toISOString().split('T')[0]);
    const [notes, setNotes] = useState(initial?.notes || "");

    return (
        <div className="flex flex-col h-full space-y-6">
            <div className="p-4 bg-primary/5 rounded-2xl space-y-4">
                <div>
                   <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1 block">Expense Amount (₹)</label>
                   <Input 
                      type="number" 
                      value={amount} 
                      onChange={(e) => setAmount(e.target.value)} 
                      placeholder="0.00" 
                      className="h-14 text-2xl font-black bg-white" 
                   />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1 block">Category</label>
                        <select 
                            value={category} 
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full h-11 px-3 bg-white border border-border rounded-xl text-sm"
                        >
                            {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.emoji} {c.label}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1 block">Payment Method</label>
                        <select 
                            value={paymentMethod} 
                            onChange={(e) => setPaymentMethod(e.target.value as Expense["paymentMethod"])}
                            className="w-full h-11 px-3 bg-white border border-border rounded-xl text-sm"
                        >
                            <option value="cash">Cash</option>
                            <option value="upi">UPI / Online</option>
                            <option value="card">Card</option>
                            <option value="bank">Bank Transfer</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1 block">Transaction Date</label>
                    <Input type="date" value={expenseDate} onChange={(e) => setExpenseDate(e.target.value)} className="h-11 bg-white" />
                </div>

                <div>
                    <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1 block">Notes / Description</label>
                    <Input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. Supplier payment for April" className="h-11 bg-white" />
                </div>
            </div>

            <div className="mt-auto">
                <Button 
                    variant="primary" 
                    className="w-full h-14 font-black text-lg shadow-xl" 
                    onClick={() => {
                        if (!amount) return;
                        onSave({
                            id: initial?.id,
                            amount: Number(amount),
                            category,
                            paymentMethod,
                            expenseDate,
                            notes,
                            ownerId: "admin"
                        });
                    }}
                >
                    {initial ? "Confirm Update" : "Confirm Entry"}
                </Button>
            </div>
        </div>
    );
};
