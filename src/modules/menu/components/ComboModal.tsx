"use client";

import React, { useState } from "react";
import { Button } from "../../../shared/components/ui/Button";
import { Input } from "../../../shared/components/ui/Input";
import { MenuItem, Combo } from "../../../data/mockData";
import { useToast } from "../../../providers/UIProvider";
import { Search, ImagePlus, CheckCircle2, ChevronRight } from "lucide-react";

interface ComboModalProps {
  items: MenuItem[];
  onSave: (combo: Partial<Combo>) => void;
  onClose: () => void;
}

export const ComboModal: React.FC<ComboModalProps> = ({ items, onSave, onClose }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const toast = useToast();

  const toggleItem = (id: string) => {
    setSelectedItemIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSave = () => {
    if (!name.trim()) {
      toast.error("Combo name is required");
      return;
    }
    if (selectedItemIds.length === 0) {
      toast.error("Select at least one item for the combo");
      return;
    }
    if (price < 0) {
      toast.error("Combo price cannot be negative");
      return;
    }
    onSave({ name, description, price, itemIds: selectedItemIds });
    onClose();
  };

  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 py-6 h-full max-h-[80vh]">
      <div className="space-y-4 pr-1">
        <div className="space-y-1.5">
          <Input value={name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)} placeholder="Combo name" className="h-12 border-border focus:border-primary/50 text-base font-bold" />
        </div>
        <div className="space-y-1.5">
          <Input value={description} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDescription(e.target.value)} placeholder="Description (optional)" className="h-10 text-sm font-medium" />
        </div>
        <div className="space-y-1.5">
          <Input 
            type="number" 
            min={0}
            value={price} 
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPrice(Math.max(0, Number(e.target.value)))} 
            placeholder="Combo Price (₹)" 
            prefix="₹" 
            className="h-12 text-lg font-black text-primary" 
          />
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-[10px] font-black text-text-muted uppercase tracking-widest flex items-center gap-2">
          <ImagePlus size={14} /> Combo Image
        </label>
        <div className="h-24 rounded-2xl bg-surface-hover border-2 border-dashed border-border flex items-center justify-center gap-2 cursor-pointer hover:bg-primary/5 hover:border-primary/50 transition-all text-text-muted hover:text-primary">
           <ImagePlus size={20} />
           <span className="text-xs font-bold">Upload combo image</span>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col gap-3">
        <div className="flex items-center justify-between">
           <label className="text-[10px] font-black text-text-muted uppercase tracking-widest">Select Items</label>
           <span className="text-[10px] font-bold text-primary">{selectedItemIds.length} Selected</span>
        </div>
        
        <div className="relative">
           <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
           <input 
             className="w-full bg-surface-hover/50 h-10 pl-9 pr-4 rounded-xl border border-border text-xs focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all font-medium" 
             placeholder="Search items to add..."
             value={searchQuery}
             onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
           />
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                selectedItemIds.includes(item.id) 
                  ? "bg-primary/5 border-primary shadow-sm" 
                  : "bg-surface border-border hover:border-primary/40"
              }`}
            >
              <div className="flex items-center gap-3">
                 <div className={`h-8 w-8 rounded-lg flex items-center justify-center transition-colors ${
                   selectedItemIds.includes(item.id) ? "bg-primary text-white" : "bg-surface-hover text-text-muted"
                 }`}>
                    {selectedItemIds.includes(item.id) ? <CheckCircle2 size={16} /> : <div className="h-4 w-4 rounded-full border-2 border-border" />}
                 </div>
                 <div className="text-left">
                    <p className={`text-sm font-bold ${selectedItemIds.includes(item.id) ? "text-primary" : "text-text"}`}>{item.name}</p>
                    <p className="text-[10px] font-black text-text-muted italic opacity-60">₹{item.price}</p>
                 </div>
              </div>
              <ChevronRight size={14} className={selectedItemIds.includes(item.id) ? "text-primary" : "text-text-muted opacity-0 group-hover:opacity-100"} />
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-border mt-auto">
         <Button 
           variant="primary" 
           className="w-full h-14 font-black uppercase tracking-widest text-base bg-primary shadow-xl shadow-primary/20"
           onClick={handleSave}
         >
           Create Combo Pack
         </Button>
      </div>
    </div>
  );
};
