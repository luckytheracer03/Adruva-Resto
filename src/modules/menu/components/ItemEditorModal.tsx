"use client";

import React, { useState } from "react";
import { Button } from "../../../shared/components/ui/Button";
import { Input } from "../../../shared/components/ui/Input";
import { Category, MenuItem } from "../../../data/mockData";
import { useToast } from "../../../providers/UIProvider";
import { ImagePlus, Plus, X, Tag, Layers, Share2, Eye } from "lucide-react";

interface ItemEditorModalProps {
  item?: MenuItem;
  categories: Category[];
  onSave: (item: Partial<MenuItem>) => void;
  onClose: () => void;
}

export const ItemEditorModal: React.FC<ItemEditorModalProps> = ({ item, categories, onSave, onClose }) => {
  const [activeTab, setActiveTab] = useState<"Basic" | "Tags" | "Variants" | "Addons">("Basic");
  const [formData, setFormData] = useState<Partial<MenuItem>>(item || {
    name: "",
    description: "",
    price: 0,
    mrp: 0,
    categoryId: categories[0]?.id || "",
    isVeg: true,
    taxType: "Inclusive",
    stockCount: 0,
    lowStockThreshold: 5,
    isActive: true,
    isFeatured: false,
    availableFrom: "",
    availableTo: "",
    tags: [],
    variants: [],
    addons: []
  });

  const toast = useToast();

  const handleSave = () => {
    if (!formData.name?.trim()) {
      toast.error("Item name is required");
      return;
    }
    if ((formData.price || 0) < 0 || (formData.mrp || 0) < 0) {
      toast.error("Prices cannot be negative");
      return;
    }
    if ((formData.stockCount || 0) < 0 || (formData.lowStockThreshold || 0) < 0) {
      toast.error("Quantities cannot be negative");
      return;
    }
    onSave(formData);
    onClose();
  };

  const tabs = ["Basic", "Tags", "Variants", "Addons"] as const;

  return (
    <div className="flex flex-col md:flex-row gap-8 h-full max-h-[85vh]">
      {/* Scrollable Form Content */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-6 scrollbar-thin">
        {/* Tab Navigation */}
        <div className="flex gap-1 p-1 bg-surface-hover rounded-xl border border-border sticky top-0 z-10">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                activeTab === tab 
                  ? "bg-surface text-primary shadow-sm" 
                  : "text-text-muted hover:text-text"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]">
          {activeTab === "Basic" && (
            <div className="space-y-4 animate-in fade-in slide-in-from-left-2 duration-300">
              <div className="space-y-1.5">
                <label className="text-xs font-black text-text uppercase tracking-widest pl-1">Name</label>
                <Input 
                  value={formData.name} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, name: e.target.value })} 
                  placeholder="e.g. Paneer Tikka" 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-black text-text uppercase tracking-widest pl-1">Description</label>
                <textarea 
                  className="w-full h-24 p-3 rounded-xl border border-border bg-surface text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  value={formData.description}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Short description shown on menu cards"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-text uppercase tracking-widest pl-1">Selling Price</label>
                  <Input 
                    type="number" 
                    value={formData.price} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, price: Number(e.target.value) })} 
                    prefix="₹"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-text-muted uppercase tracking-widest pl-1 opacity-60">Original Price / MRP</label>
                  <Input 
                    type="number" 
                    value={formData.mrp} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, mrp: Number(e.target.value) })} 
                    placeholder="Optional"
                    prefix="₹"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-text uppercase tracking-widest pl-1">Stock Quantity</label>
                  <Input 
                    type="number" 
                    min={0}
                    value={formData.stockCount} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, stockCount: Math.max(0, Number(e.target.value)) })} 
                    placeholder="Leave blank for open stock"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-text uppercase tracking-widest pl-1">Low Stock Threshold</label>
                  <Input 
                    type="number" 
                    min={0}
                    value={formData.lowStockThreshold} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, lowStockThreshold: Math.max(0, Number(e.target.value)) })} 
                    placeholder="Optional"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-text uppercase tracking-widest pl-1">Available From</label>
                  <Input 
                    type="time" 
                    value={formData.availableFrom} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, availableFrom: e.target.value })} 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-text uppercase tracking-widest pl-1">Available To</label>
                  <Input 
                    type="time" 
                    value={formData.availableTo} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, availableTo: e.target.value })} 
                  />
                </div>
              </div>

              {/* Toggle Section */}
              <div className="grid grid-cols-3 gap-3">
                <button 
                  onClick={() => setFormData({ ...formData, isVeg: !formData.isVeg })}
                  className={`p-4 rounded-2xl border-2 transition-all text-left flex flex-col gap-2 ${formData.isVeg ? 'bg-primary/5 border-primary' : 'bg-surface border-border hover:border-gray-300'}`}
                >
                  <span className="text-[10px] font-black uppercase text-text tracking-wider">Veg Item</span>
                  <p className="text-[9px] text-text-muted leading-tight">Green badge on card</p>
                  <div className={`w-10 h-5 rounded-full relative transition-colors mt-1 ${formData.isVeg ? 'bg-primary' : 'bg-gray-200'}`}>
                    <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${formData.isVeg ? 'left-6' : 'left-1'}`} />
                  </div>
                </button>

                <button 
                  onClick={() => setFormData({ ...formData, isFeatured: !formData.isFeatured })}
                  className={`p-4 rounded-2xl border-2 transition-all text-left flex flex-col gap-2 ${formData.isFeatured ? 'bg-primary/5 border-primary' : 'bg-surface border-border hover:border-gray-300'}`}
                >
                  <span className="text-[10px] font-black uppercase text-text tracking-wider">Featured</span>
                  <p className="text-[9px] text-text-muted leading-tight">Highlight with a star</p>
                  <div className={`w-10 h-5 rounded-full relative transition-colors mt-1 ${formData.isFeatured ? 'bg-primary' : 'bg-gray-200'}`}>
                    <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${formData.isFeatured ? 'left-6' : 'left-1'}`} />
                  </div>
                </button>

                <button 
                  onClick={() => setFormData({ ...formData, isActive: !formData.isActive })}
                  className={`p-4 rounded-2xl border-2 transition-all text-left flex flex-col gap-2 ${formData.isActive ? 'bg-primary/5 border-primary' : 'bg-surface border-border hover:border-gray-300'}`}
                >
                  <span className="text-[10px] font-black uppercase text-text tracking-wider">Available</span>
                  <p className="text-[9px] text-text-muted leading-tight">Toggle item visibility</p>
                  <div className={`w-10 h-5 rounded-full relative transition-colors mt-1 ${formData.isActive ? 'bg-primary' : 'bg-gray-200'}`}>
                    <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${formData.isActive ? 'left-6' : 'left-1'}`} />
                  </div>
                </button>
              </div>

              {/* Image Section */}
              <div className="space-y-3 pt-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-black text-text uppercase tracking-widest pl-1">Item image</label>
                  <p className="text-[9px] text-text-muted pl-1">Uploaded images are compressed to WebP automatically</p>
                </div>
                <div className="h-40 rounded-3xl border-2 border-dashed border-border bg-surface-hover/30 flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-primary/5 hover:border-primary/50 transition-all group">
                   <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-text-muted group-hover:text-primary transition-colors">
                      <ImagePlus size={24} />
                   </div>
                   <div className="text-center">
                      <p className="text-xs font-bold text-text">Choose image</p>
                      <p className="text-[10px] text-text-muted">Square or landscape images work best for cards</p>
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "Tags" && (
            <div className="space-y-4 animate-in fade-in slide-in-from-left-2 duration-300">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold flex items-center gap-2">
                  <Tag size={16} className="text-primary" /> Tags
                </h3>
                <Button size="sm" variant="secondary" className="h-8 text-[10px] uppercase font-black tracking-widest">
                  <Plus size={14} className="mr-1" /> New Tag
                </Button>
              </div>
              <div className="p-12 border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-center gap-2">
                <div className="w-12 h-12 rounded-full bg-surface-hover flex items-center justify-center text-text-muted">
                  <Tag size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-text-muted">No tags yet</p>
                  <p className="text-[10px] text-text-muted uppercase">Assign labels like &quot;Spicy&quot;, &quot;Chef Special&quot;</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "Variants" && (
            <div className="space-y-4 animate-in fade-in slide-in-from-left-2 duration-300">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold flex items-center gap-2">
                  <Layers size={16} className="text-primary" /> Variant Groups
                </h3>
                <Button size="sm" variant="primary" className="h-8 text-[10px] uppercase font-black tracking-widest bg-primary">
                  <Plus size={14} className="mr-1" /> Group
                </Button>
              </div>
              <div className="space-y-3">
                <div className="relative group">
                  <Input placeholder="e.g. Size, Crust Type" className="pr-20" />
                  <Button variant="ghost" className="absolute right-1 top-1 h-8 px-3 text-xs font-bold text-primary hover:bg-primary/5">
                    + Add
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "Addons" && (
            <div className="space-y-4 animate-in fade-in slide-in-from-left-2 duration-300">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold flex items-center gap-2">
                  <Share2 size={16} className="text-primary" /> Addon Groups
                </h3>
                <Button size="sm" variant="primary" className="h-8 text-[10px] uppercase font-black tracking-widest bg-primary">
                  <Plus size={14} className="mr-1" /> Group
                </Button>
              </div>
              <div className="p-4 bg-surface-hover/30 rounded-2xl border border-border space-y-4">
                <div className="flex items-center justify-between font-bold text-sm">
                  <div className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full bg-primary" />
                     <span>Extra Sauces</span>
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-danger hover:bg-danger/5"><X size={16} /></Button>
                </div>
                <Button variant="secondary" className="w-full h-10 border-dashed border-primary/30 text-primary hover:bg-primary/5 font-bold text-xs">
                  + Add Addon
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Live Preview Sidebar (Desktop Only) */}
      <div className="hidden lg:block w-[300px] bg-surface-hover/30 rounded-2xl border border-border p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
           <h3 className="text-xs font-black uppercase text-text-muted tracking-widest flex items-center gap-2">
             <Eye size={14} /> Live Preview
           </h3>
           <span className="bg-success/10 text-success text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest">Active</span>
        </div>
        
        {/* Mock Card Preview */}
        <div className="bg-surface rounded-2xl border border-border p-3 shadow-xl space-y-3 pointer-events-none">
          <div className="aspect-video rounded-xl bg-surface-hover flex items-center justify-center text-text-muted overflow-hidden">
             <ImagePlus size={32} opacity={0.3} />
          </div>
          <div className="space-y-1">
             <div className="flex items-center gap-2">
               <span className={`w-3 h-3 rounded-full border ${formData.isVeg ? 'bg-success/20 border-success' : 'border-danger bg-danger/20'} flex items-center justify-center`}>
                  <div className={`w-1 h-1 rounded-full ${formData.isVeg ? 'bg-success' : 'bg-danger'}`} />
               </span>
               <span className="text-[10px] font-black text-text-muted uppercase">Veg</span>
             </div>
             <h4 className="font-bold text-sm text-text truncate">{formData.name || "Item name"}</h4>
             <p className="text-[10px] text-text-muted font-medium line-clamp-2 leading-relaxed">
               {formData.description || "Item description preview..."}
             </p>
          </div>
          <div className="flex items-end justify-between pt-2">
             <div className="space-y-0.5">
               <div className="flex items-center gap-2">
                 <span className="text-base font-black text-text">₹{formData.price}</span>
                 {formData.mrp && formData.mrp > Number(formData.price || 0) && (
                   <span className="text-xs text-text-muted line-through opacity-50">₹{formData.mrp}</span>
                 )}
               </div>
               <span className="text-[9px] font-bold text-text-muted opacity-60">Tax {formData.taxType}</span>
             </div>
             <div className="flex gap-1">
               <div className="w-8 h-8 rounded-lg bg-surface-hover flex items-center justify-center text-text-muted"><Share2 size={12}/></div>
             </div>
          </div>
        </div>

        <div className="space-y-3 pt-4">
           <div className="flex items-center gap-3 text-xs font-bold text-text-muted">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary"><Tag size={14}/></div>
              {formData.tags?.length || 0} Tags set
           </div>
           <div className="flex items-center gap-3 text-xs font-bold text-text-muted">
              <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-500"><Layers size={14}/></div>
              {formData.variants?.length || 0} Variants set
           </div>
        </div>
      </div>

      {/* Floating Action Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-surface via-surface to-transparent md:bg-surface md:border-t md:border-border mt-auto flex gap-4">
        <Button variant="secondary" className="flex-1 md:flex-initial px-8 font-bold h-12" onClick={onClose}>Cancel</Button>
        <Button variant="primary" className="flex-2 md:flex-initial px-12 font-bold h-12 bg-[#FF5C00] hover:bg-[#E65300] shadow-lg shadow-[#FF5C00]/20" onClick={handleSave}>
          Save Item
        </Button>
      </div>
    </div>
  );
};
