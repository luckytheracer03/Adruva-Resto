"use client";

import { useEffect, useState } from "react";
import { getSettings, updateSettings, RestaurantSettings } from "@/services/api";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { Badge } from "@/shared/components/ui/Badge";
import { useToast } from "@/providers/UIProvider";
import { 
  Store, 
  Clock, 
  LayoutDashboard, 
  Receipt, 
  CreditCard, 
  Printer, 
  Save,
  Plus
} from "lucide-react";

export const SettingsScreen = () => {
  const toast = useToast();
  const [settings, setSettings] = useState<RestaurantSettings | null>(null);
  const [activeTab, setActiveTab] = useState<"profile" | "hours" | "tables" | "tax" | "payments" | "printers">("profile");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await getSettings();
        if (res.success) setSettings(res.data);
      } catch {
        toast.error("Failed to load restaurant configuration.");
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, [toast]);

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    try {
      const res = await updateSettings(settings);
      if (res.success) {
        toast.success("All settings synchronized to cloud successfully.");
      }
    } catch {
      toast.error("Save operation failed. Please check your connectivity.");
    } finally {
      setSaving(false);
    }
  };

  const updateProfile = (field: keyof RestaurantSettings["profile"], value: string) => {
    if (!settings) return;
    setSettings({
      ...settings,
      profile: { ...settings.profile, [field]: value }
    });
  };

  const updateHours = (index: number, field: keyof RestaurantSettings["hours"][0], value: string | boolean) => {
    if (!settings) return;
    const newHours = [...settings.hours];
    newHours[index] = { ...newHours[index], [field]: value };
    setSettings({ ...settings, hours: newHours });
  };

  if (loading || !settings) return (
    <div className="flex items-center justify-center h-[60vh]">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>
  );

  const tabs = [
    { id: "profile", label: "Store Profile", icon: <Store size={18}/> },
    { id: "hours", label: "Operating Hours", icon: <Clock size={18}/> },
    { id: "tables", label: "Table Layout", icon: <LayoutDashboard size={18}/> },
    { id: "tax", label: "Tax Configuration", icon: <Receipt size={18}/> },
    { id: "payments", label: "Payment Gateway", icon: <CreditCard size={18}/> },
    { id: "printers", label: "Printer Settings", icon: <Printer size={18}/> },
  ];

  return (
    <div className="p-4 md:p-8 max-w-(--breakpoint-2xl) mx-auto pb-24 space-y-6">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <h1 className="text-2xl font-black text-text italic uppercase tracking-tighter">Configuration Hub</h1>
          <p className="text-sm text-text-muted">Master controls for your restaurant ecosystem</p>
        </div>
        <Button 
          variant="primary" 
          onClick={handleSave} 
          disabled={saving}
          className="flex items-center gap-2 group px-6 py-2"
        >
          {saving ? <div className="animate-spin h-4 w-4 border-2 border-white rounded-full border-t-transparent" /> : <Save size={18} />}
          {saving ? "Syncing..." : "Publish Changes"}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Nav */}
        <Card className="lg:col-span-3 p-2 bg-surface/50 backdrop-blur-xl border border-white/5 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "profile" | "hours" | "tables" | "tax" | "payments" | "printers")}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab.id 
                  ? "bg-primary text-white shadow-xl shadow-primary/20 translate-x-1" 
                  : "text-text-muted hover:text-text hover:bg-surface-hover"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </Card>

        {/* Content Area */}
        <Card className="lg:col-span-9 p-8 min-h-[500px] animate-in fade-in slide-in-from-right-4 duration-500 overflow-hidden">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-text-muted uppercase tracking-widest">Restaurant Name</label>
                  <Input value={settings.profile.name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateProfile("name", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-text-muted uppercase tracking-widest">Business Phone</label>
                  <Input value={settings.profile.phone} onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateProfile("phone", e.target.value)} />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-black text-text-muted uppercase tracking-widest">Public Address</label>
                  <Input value={settings.profile.address} onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateProfile("address", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-text-muted uppercase tracking-widest">Admin Email</label>
                  <Input value={settings.profile.email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateProfile("email", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-text-muted uppercase tracking-widest">Brand Logo URL</label>
                  <Input value={settings.profile.logo} onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateProfile("logo", e.target.value)} placeholder="https://..." />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {settings.hours.map((h, i: number) => (
                <div key={i} className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${h.isClosed ? 'bg-surface-hover/50 border-border' : 'border-border/60 hover:border-primary/40'}`}>
                  <div className="w-24 font-bold text-text">{h.day}</div>
                  <div className="flex-1 flex items-center gap-4">
                    <Input 
                      type="time" 
                      className="max-w-[150px]" 
                      value={h.open} 
                      disabled={h.isClosed} 
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateHours(i, "open", e.target.value)}
                    />
                    <span className="text-text-muted">to</span>
                    <Input 
                      type="time" 
                      className="max-w-[150px]" 
                      value={h.close} 
                      disabled={h.isClosed} 
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateHours(i, "close", e.target.value)}
                    />
                  </div>
                  <button 
                    onClick={() => updateHours(i, "isClosed", !h.isClosed)}
                    className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${h.isClosed ? 'bg-danger/20 border-danger text-danger' : 'border-success text-success'}`}
                  >
                    {h.isClosed ? "Closed" : "Open"}
                  </button>
                </div>
              ))}
            </div>

          {activeTab === "tax" && (
            <div className="space-y-8 max-w-md">
              <div className="flex items-center justify-between p-4 bg-surface-hover rounded-2xl border border-border">
                <div>
                  <h4 className="font-bold text-text">GST Compliance</h4>
                  <p className="text-[11px] text-text-muted">Apply tax markers to all invoices</p>
                </div>
                <button 
                  onClick={() => setSettings({...settings, tax: {...settings.tax, gstEnabled: !settings.tax.gstEnabled}})}
                  className={`relative w-12 h-6 rounded-full transition-colors ${settings.tax.gstEnabled ? 'bg-primary' : 'bg-surface'}`}
                >
                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${settings.tax.gstEnabled ? 'translate-x-6' : ''}`} />
                </button>
              </div>

            <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-text-muted uppercase tracking-widest">GSTIN Number</label>
                  <Input value={settings.tax.gstNumber} disabled={!settings.tax.gstEnabled} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSettings({...settings, tax: {...settings.tax, gstNumber: e.target.value}})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-text-muted uppercase tracking-widest">Service Charge %</label>
                    <Input type="number" value={settings.tax.serviceCharge} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSettings({...settings, tax: {...settings.tax, serviceCharge: Number(e.target.value)}})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-text-muted uppercase tracking-widest">Default VAT %</label>
                    <Input type="number" value={settings.tax.vatPercent} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSettings({...settings, tax: {...settings.tax, vatPercent: Number(e.target.value)}})} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "payments" && (
            <div className="space-y-8 max-w-lg">
               <div className="p-6 bg-linear-to-br from-primary/5 to-primary/10 rounded-3xl border border-primary/20 space-y-2">
                  <h4 className="font-bold text-text">Payment Gateway Sync</h4>
                  <p className="text-xs text-text-muted italic">Secure your settlement pipeline using production keys.</p>
               </div>

               <div className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-xs font-black text-text-muted uppercase tracking-widest">UPI VPA Address</label>
                    <Input placeholder="merchant@upi" value={settings.payments.upiId} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSettings({...settings, payments: {...settings.payments, upiId: e.target.value}})} />
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-black text-text-muted uppercase tracking-widest">Razorpay API Key</label>
                    <Input type="password" value={settings.payments.razorpayKey} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSettings({...settings, payments: {...settings.payments, razorpayKey: e.target.value}})} />
                 </div>
                 <div className="flex items-center gap-2">
                   <input 
                    type="checkbox" 
                    checked={settings.payments.codEnabled} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSettings({...settings, payments: {...settings.payments, codEnabled: e.target.checked}})}
                    className="w-4 h-4 rounded border-border"
                   />
                   <label className="text-sm font-bold text-text">Enable Cash On Delivery (COD)</label>
                 </div>
               </div>
            </div>
          )}

          {activeTab === "printers" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-text">Hardware Registry</h3>
                  <p className="text-xs text-text-muted">Manage thermal and KDS printers</p>
                </div>
                <Button size="sm" onClick={() => toast.success("Scanning network for new hardware...")} className="flex gap-2">
                  <Plus size={14}/> Add Printer
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {settings.printers.map((p) => (
                  <Card key={p.id} className="p-5 flex flex-col gap-3 relative group">
                    <div className="flex items-center justify-between">
                      <div className="h-10 w-10 rounded-xl bg-surface-hover flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                        <Printer size={20} />
                      </div>
                      <Badge variant={p.status === 'Online' ? 'success' : 'danger'}>{p.status}</Badge>
                    </div>
                    <div>
                      <h4 className="font-bold text-text">{p.name}</h4>
                      <p className="text-xs font-mono text-text-muted">{p.ip}</p>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <Button variant="secondary" size="sm" className="flex-1 text-[10px]" onClick={() => toast.success("Test signal sent to " + p.name)}>Test Print</Button>
                      <Button variant="ghost" size="sm" className="font-bold text-danger">Remove</Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "tables" && (
            <div className="flex flex-col items-center justify-center h-[300px] text-center space-y-4">
              <div className="p-5 bg-surface-hover rounded-full text-primary">
                <LayoutDashboard size={48} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-text">Table Layout Engine</h4>
                <p className="text-sm text-text-muted max-w-xs">You can configure zones, table mapping and seating capacities in the dedicated Tables module.</p>
              </div>
              <Button onClick={() => window.location.href = '/tables'}>Go to Table Management</Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
