"use client";

import { useEffect, useState, useMemo } from "react";
import { 
  getSalesTrend, 
  getItemPerformance, 
  getStaffPerformance,
  SalesTrendEntry,
  ItemStat,
  StaffPerformanceStat
} from "@/services/api";
import { Card } from "@/shared/components/ui/Card";
import { Badge } from "@/shared/components/ui/Badge";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { useToast } from "@/providers/UIProvider";
import { 
  TrendingUp, 
  Package, 
  Users, 
  FileText, 
  Download, 
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Star
} from "lucide-react";

export const AnalyticsScreen = () => {
  const toast = useToast();
  const [activeTab, setActiveTab] = useState<"sales" | "items" | "staff" | "reports">("sales");
  const [loading, setLoading] = useState(true);
  
  const [salesData, setSalesData] = useState<SalesTrendEntry[]>([]);
  const [itemStats, setItemStats] = useState<ItemStat[]>([]);
  const [staffStats, setStaffStats] = useState<StaffPerformanceStat[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [salesRes, itemsRes, staffRes] = await Promise.all([
          getSalesTrend("weekly"),
          getItemPerformance(),
          getStaffPerformance()
        ]);
        
        if (salesRes.success) setSalesData(salesRes.data);
        if (itemsRes.success) setItemStats(itemsRes.data);
        if (staffRes.success) setStaffStats(staffRes.data);
      } catch (error) {
        toast.error("Failed to sync analytics engine.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalRevenue = useMemo(() => salesData.reduce((sum, d) => sum + d.revenue, 0), [salesData]);
  const avgBill = totalRevenue / 142; // Mocked order count for avg

  const renderSalesTab = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-lg font-bold text-text">Weekly Revenue Trend</h3>
            <p className="text-sm text-text-muted">Net sales across all channels</p>
          </div>
          <Badge variant="success" className="flex items-center gap-1">
            <TrendingUp size={12} /> +12.4%
          </Badge>
        </div>
        
        {/* Custom SVG Line/Area Chart Mock */}
        <div className="relative h-64 w-full flex items-end justify-between gap-2 pt-10">
          {salesData.map((day, idx) => {
            const height = (day.revenue / 100000) * 100;
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                <div className="relative w-full flex items-end justify-center group-hover:scale-x-110 transition-transform">
                  <div 
                    className="w-full max-w-[40px] bg-linear-to-t from-primary/20 to-primary rounded-t-lg transition-all duration-1000 ease-out h-0"
                    style={{ height: loading ? '0%' : `${height}%` }}
                  >
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-surface border border-border px-2 py-1 rounded text-[10px] font-bold shadow-xl z-10 whitespace-nowrap">
                      ₹{day.revenue.toLocaleString()}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-medium text-text-muted uppercase tracking-wider">{day.label}</span>
              </div>
            );
          })}
          {/* Grid Lines */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none -z-10 opacity-20">
            {[1,2,3,4].map(line => <div key={line} className="w-full border-t border-border border-dashed" />)}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-5 flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-success/10 text-success">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-xs text-text-muted uppercase font-bold">Peak Sales Day</p>
            <h4 className="text-xl font-bold text-text">Saturday</h4>
          </div>
        </Card>
        <Card className="p-5 flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-orange-500/10 text-orange-500">
            <Package size={24} />
          </div>
          <div>
            <p className="text-xs text-text-muted uppercase font-bold">Highest Grossing Cat</p>
            <h4 className="text-xl font-bold text-text">Mains (62%)</h4>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderItemsTab = () => (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-surface-hover/50">
            <tr>
              <th className="p-4 text-xs font-bold text-text-muted uppercase tracking-wider">Menu Item</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase tracking-wider text-center">Orders</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase tracking-wider text-right">Revenue</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase tracking-wider text-right">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {itemStats.map((item, i) => (
              <tr key={i} className="hover:bg-surface-hover/30 transition-colors">
                <td className="p-4">
                  <span className="font-bold text-text">{item.name}</span>
                </td>
                <td className="p-4 text-center font-medium text-text-muted">{item.qty}</td>
                <td className="p-4 text-right font-bold text-text">₹{item.revenue.toLocaleString()}</td>
                <td className="p-4 text-right">
                  <div className={`inline-flex items-center gap-1 text-[11px] font-bold ${i < 2 ? 'text-success' : 'text-text-muted'}`}>
                    {i < 2 ? <TrendingUp size={12} /> : null} {i < 2 ? 'HOT' : 'Stable'}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );

  const renderStaffTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {staffStats.map((staff, i) => (
        <Card key={i} className="p-5 flex flex-col gap-4 relative overflow-hidden group hover:border-primary/50 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform" />
          
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-linear-to-br from-primary to-indigo-600 flex items-center justify-center text-white font-bold text-xl">
              {staff.name.charAt(0)}
            </div>
            <div>
              <h4 className="font-bold text-text">{staff.name}</h4>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star size={12} fill="currentColor" />
                <span className="text-[11px] font-bold">{staff.rating.toFixed(1)} Rating</span>
              </div>
            </div>
            <div className="ml-auto">
              <Badge variant="success">Top Performer</Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-2">
            <div className="bg-surface-hover p-3 rounded-xl border border-border/50">
              <p className="text-[10px] text-text-muted uppercase font-bold tracking-widest">Orders</p>
              <h5 className="text-lg font-black text-text">{staff.orders}</h5>
            </div>
            <div className="bg-surface-hover p-3 rounded-xl border border-border/50">
              <p className="text-[10px] text-text-muted uppercase font-bold tracking-widest">Revenue</p>
              <h5 className="text-lg font-black text-text">₹{staff.revenue.toLocaleString()}</h5>
            </div>
          </div>
          
          <Button variant="ghost" size="sm" className="w-full mt-2">View Full Dossier</Button>
        </Card>
      ))}
    </div>
  );

  const renderReportsTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="lg:col-span-4 p-6 space-y-6">
        <div>
          <h3 className="text-lg font-bold text-text">Report Builder</h3>
          <p className="text-sm text-text-muted">Custom data filtering engine</p>
        </div>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-black text-text-muted uppercase tracking-widest">Module Scope</label>
            <select className="w-full bg-surface-hover border border-border rounded-xl p-3 text-sm focus:ring-2 ring-primary outline-none text-text">
              <option>Sales & Revenue</option>
              <option>Inventory & Wastage</option>
              <option>Staff Performance</option>
              <option>CRM Interaction</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-black text-text-muted uppercase tracking-widest">Date Range</label>
            <div className="grid grid-cols-2 gap-2">
              <Input type="date" className="p-2" />
              <Input type="date" className="p-2" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-text-muted uppercase tracking-widest">Format</label>
            <div className="flex gap-2">
              <Button variant="secondary" className="flex-1 py-6">PDF</Button>
              <Button variant="secondary" className="flex-1 py-6">Excel</Button>
            </div>
          </div>

          <Button className="w-full py-6 flex items-center justify-center gap-2" onClick={() => toast.success("Compiling custom dataset... Report will download shortly.")}>
            <TrendingUp size={18} /> Run Report
          </Button>
        </div>
      </Card>

      <div className="lg:col-span-8 space-y-4">
        <label className="text-xs font-black text-text-muted uppercase tracking-widest block mb-1">Generated Records</label>
        {[1,2,3].map(i => (
          <Card key={i} className="p-4 flex items-center justify-between border-l-4 border-l-primary group">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-surface-hover flex items-center justify-center text-primary">
                <FileText size={20} />
              </div>
              <div>
                <h4 className="font-bold text-text">EOD_Settlement_APR_{12-i}.xlsx</h4>
                <p className="text-[11px] text-text-muted">Generated by Admin | 2.4 MB | Last updated 12h ago</p>
              </div>
            </div>
            <button className="p-2 rounded-lg hover:bg-surface-hover text-text-muted hover:text-primary transition-colors">
              <Download size={18} />
            </button>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-(--breakpoint-2xl) mx-auto pb-24">
      {/* Top Glass KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", val: `₹${totalRevenue.toLocaleString()}`, trend: "+12%", icon: <TrendingUp />, color: "success" },
          { label: "Total Orders", val: "1,248", trend: "+5.2%", icon: <Package />, color: "primary" },
          { label: "Avg Bill Value", val: `₹${avgBill.toFixed(0)}`, trend: "-2.1%", icon: <Users />, color: "orange" },
          { label: "Staff Payouts", val: "₹1.4L", trend: "+0%", icon: <Star />, color: "indigo" },
        ].map((kpi, i) => (
          <Card key={i} className="p-5 border-l-4 group hover:-translate-y-1 transition-all" style={{ borderLeftColor: `var(--${kpi.color})` }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">{kpi.label}</span>
              <div className={`text-${kpi.color} opacity-60 group-hover:opacity-100 transition-opacity`}>
                {kpi.icon}
              </div>
            </div>
            <div className="flex items-end justify-between">
              <h2 className="text-2xl font-black text-text">{kpi.val}</h2>
              <span className={`text-[11px] font-bold ${kpi.trend.startsWith('+') ? 'text-success' : 'text-danger'}`}>
                {kpi.trend}
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* Tabs Layout */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex gap-1 p-1 bg-surface-hover rounded-2xl border border-border">
            {[
              { id: "sales", label: "Sales Trends", icon: <TrendingUp size={14}/> },
              { id: "items", label: "Item Performance", icon: <Package size={14}/> },
              { id: "staff", label: "Staff Leaderboard", icon: <Users size={14}/> },
              { id: "reports", label: "Custom Reports", icon: <FileText size={14}/> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab.id 
                    ? "bg-surface text-primary shadow-lg ring-1 ring-border" 
                    : "text-text-muted hover:text-text hover:bg-surface/50"
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" className="flex items-center gap-2">
              <Filter size={14} /> Filter
            </Button>
            <Button variant="primary" size="sm" className="flex items-center gap-2">
              <Download size={14} /> Export All
            </Button>
          </div>
        </div>

        <div className="min-h-[400px]">
          {activeTab === "sales" && renderSalesTab()}
          {activeTab === "items" && renderItemsTab()}
          {activeTab === "staff" && renderStaffTab()}
          {activeTab === "reports" && renderReportsTab()}
        </div>
      </div>
    </div>
  );
};
